# Changed — Bundle Modifications Report (Part 091 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `91 / 140` (**391** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 090](part-090.md) · [Part 092 →](part-092.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (193 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 101. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5442) · [Before (L5442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5442)

```diff
-               children: ["NEXT: LEVEL ", null !== (wK = AK.campaignNext) && void 0 !== wK ? wK : 1]
+               children: ["NEXT: LEVEL ", null !== (dw = ow.campaignNext) && void 0 !== dw ? dw : 1]
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5449` → after: `L5449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5449) · [Before (L5449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5449)

```diff
-           }) : `PLAY LEVEL ${null!==(iK=AK.campaignNext)&&void 0!==iK?iK:1}`,
+           }) : `PLAY LEVEL ${null!==(xw=ow.campaignNext)&&void 0!==xw?xw:1}`,
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460) · [Before (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460)

```diff
-           status: AK.pitOpen ? AK.pitReady ? `${AK.pitReady} READY` : "POWER-UPS" : null !== (aK = AK.pitNote) && void 0 !== aK ? aK : "LOCKED",
+           status: ow.pitOpen ? ow.pitReady ? `${ow.pitReady} READY` : "POWER-UPS" : null !== (Kw = ow.pitNote) && void 0 !== Kw ? Kw : "LOCKED",
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5471` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5471) · [Before (L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5471)

```diff
-           status: AK.todayRank ? `YOU #${AK.todayRank} ${pK[0]}` : "ALL-TIME BEST",
+           status: ow.todayRank ? `YOU #${ow.todayRank} ${sw[0]}` : "ALL-TIME BEST",
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5487) · [Before (L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5487)

```diff
-         VK = null !== (wK = null === XK || void 0 === XK || null === (iK = XK.mine) || void 0 === iK ? void 0 : iK.rank) && void 0 !== wK ? wK : null;
+         Ow = null !== (dw = null === vw || void 0 === vw || null === (xw = vw.mine) || void 0 === xw ? void 0 : xw.rank) && void 0 !== dw ? dw : null;
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5515) · [Before (L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5515)

```diff
-                 text: aK.best > 0 ? `${aK.best.toLocaleString()} M` : "SET A BEST!",
+                 text: Kw.best > 0 ? `${Kw.best.toLocaleString()} M` : "SET A BEST!",
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5562) · [Before (L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5562)

```diff
-       const XK = null !== (wK = aK.play) && void 0 !== wK ? wK : null,
+       const vw = null !== (dw = Kw.play) && void 0 !== dw ? dw : null,
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5642` → after: `L5642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5642) · [Before (L5642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5642)

```diff
-         children: [VK ? UK : QK(!0), (0, iA.jsxs)("div", {
+         children: [Ow ? Hw : Sw(!0), (0, oo.jsxs)("div", {
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5655) · [Before (L5655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5655)

```diff
-       const aK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.rows.slice(0, 3)) && void 0 !== wK ? wK : [],
+       const Kw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.rows.slice(0, 3)) && void 0 !== dw ? dw : [],
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5680` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5680) · [Before (L5680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5680)

```diff
-             className: `CdTodayRow${1===KK.rank?" CdTodayFirst":""}${KK.rank<=3?` CdTodayRank${KK.rank}`:""}${KK.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===ww.rank?" CdTodayFirst":""}${ww.rank<=3?` CdTodayRank${ww.rank}`:""}${ww.me?" CdTodayMe":""}`,
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5692` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5692) · [Before (L5692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5692)

```diff
-             className: "CdTodayRow CdTodayMe" + (iK.mine && iK.mine.rank <= 3 ? ` CdTodayRank${iK.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (xw.mine && xw.mine.rank <= 3 ? ` CdTodayRank${xw.mine.rank}` : ""),
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5701` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5701) · [Before (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5701)

```diff
-               children: iK.mine ? `${iK.mine.metres.toLocaleString()} m` : "no run yet"
+               children: xw.mine ? `${xw.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5721` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5721) · [Before (L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5721)

```diff
-         className: `CdQuest${iK?" CdQuestDaily":""}${aK?" CdQuestDone":""}${pK?" CdQuestExtra":""}`,
+         className: `CdQuest${xw?" CdQuestDaily":""}${Kw?" CdQuestDone":""}${sw?" CdQuestExtra":""}`,
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5754` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5754) · [Before (L5754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5754)

```diff
-           backgroundImage: `url(${pK})`
+           backgroundImage: `url(${sw})`
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5801) · [Before (L5801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5801)

```diff
-                 animationDelay: `${DA[wK]}ms`
+                 animationDelay: `${Ao[dw]}ms`
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5806` → after: `L5806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5806) · [Before (L5806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5806)

```diff
-                 "--at": `${aK}ms`
+                 "--at": `${Kw}ms`
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5817` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817) · [Before (L5817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817)

```diff
-                   animationDelay: `${aK}ms`
+                   animationDelay: `${Kw}ms`
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5825-L5827` → after: `L5825-L5827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5825-L5827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5825-L5827) · [Before (L5825-L5827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5825-L5827)

```diff
-                       "--a": `${iK}deg`,
-                       "--d": `${pK}em`,
-                       "--r": `${AK}deg`,
+                       "--a": `${xw}deg`,
+                       "--d": `${sw}em`,
+                       "--r": `${ow}deg`,
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5829` → after: `L5829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5829) · [Before (L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5829)

```diff
-                       animationDelay: `${aK+wK%3*40}ms`
+                       animationDelay: `${Kw+dw%3*40}ms`
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5854` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5854) · [Before (L5854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5854)

```diff
-           "--land": `${DA[iK]+JA}ms`
+           "--land": `${Ao[xw]+jo}ms`
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5885` → after: `L5885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5885) · [Before (L5885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5885)

```diff
-       const VK = aK.stars >= 3 && null !== (wK = aK.maxed) && void 0 !== wK ? wK : null,
+       const Ow = Kw.stars >= 3 && null !== (dw = Kw.maxed) && void 0 !== dw ? dw : null,
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5914` → after: `L5914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5914) · [Before (L5914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5914)

```diff
-         className: `CdResult CdFin${VK?" CdStarsMaxed":""}${"new"===VK?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${Ow?" CdStarsMaxed":""}${"new"===Ow?" CdResultMaxed":""}`,
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5917` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5917) · [Before (L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5917)

```diff
-           "--badge": `${MA}ms`
+           "--badge": `${ho}ms`
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5943) · [Before (L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5943)

```diff
-             animationDelay: `${tK}ms`
+             animationDelay: `${Yw}ms`
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5956) · [Before (L5956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5956)

```diff
-                   animationDelay: `${MA}ms`
+                   animationDelay: `${ho}ms`
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6124` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6124) · [Before (L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6124)

```diff
-             text: null !== (wK = null !== (iK = null === (pK = AK.gate) || void 0 === pK ? void 0 : pK.head) && void 0 !== iK ? iK : AK.head) && void 0 !== wK ? wK : VK.text,
+             text: null !== (dw = null !== (xw = null === (sw = ow.gate) || void 0 === sw ? void 0 : sw.head) && void 0 !== xw ? xw : ow.head) && void 0 !== dw ? dw : Ow.text,
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6133` → after: `L6133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6133) · [Before (L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6133)

```diff
-               text: `${AK.metres.toLocaleString()}`,
+               text: `${ow.metres.toLocaleString()}`,
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6196` → after: `L6196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6196) · [Before (L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6196)

```diff
-                 XK.press(`gate:${null!==(KK=null===(wK=AK.gate)||void 0===wK?void 0:wK.fix.id)&&void 0!==KK?KK:""}`)
+                 vw.press(`gate:${null!==(ww=null===(dw=ow.gate)||void 0===dw?void 0:dw.fix.id)&&void 0!==ww?ww:""}`)
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6271` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6271) · [Before (L6271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6271)

```diff
-             else if (SA.has(pK.code)) pK.repeat || iK.press(`warn:${wK.choices[AK.current].id}`);
+             else if (Zo.has(sw.code)) sw.repeat || xw.press(`warn:${dw.choices[ow.current].id}`);
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6312) · [Before (L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6312)

```diff
-                   iK.press(`warn:${KK.id}`)
+                   xw.press(`warn:${ww.id}`)
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6341` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6341) · [Before (L6341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6341)

```diff
-       return `rgb(${Math.round((iK>>16&255)*wK)}, ${Math.round((iK>>8&255)*wK)}, ${Math.round((255&iK)*wK)})`
+       return `rgb(${Math.round((xw>>16&255)*dw)}, ${Math.round((xw>>8&255)*dw)}, ${Math.round((255&xw)*dw)})`
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6351` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6351) · [Before (L6351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6351)

```diff
-         zU: VK
+         Jb: Ow
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6356` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6356) · [Before (L6356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6356)

```diff
-           animationDuration: `${pK}s`
+           animationDuration: `${sw}s`
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6366) · [Before (L6366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6366)

```diff
-           "--carDashTilt": `${aK}deg`
+           "--carDashTilt": `${Kw}deg`
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6370` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6370) · [Before (L6370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6370)

```diff
-           children: void 0 === VK ? rK : (0, iA.jsx)("div", {
+           children: void 0 === Ow ? Ww : (0, oo.jsx)("div", {
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6373` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6373) · [Before (L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6373)

```diff
-               transform: `rotateY(${VK}deg)`
+               transform: `rotateY(${Ow}deg)`
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6387) · [Before (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6387)

```diff
-         transform: `translate3d(${pK*iK}px, ${-aK*iK}px, ${AK*iK}px)`
+         transform: `translate3d(${sw*xw}px, ${-Kw*xw}px, ${ow*xw}px)`
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6389-L6390` → after: `L6389-L6390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6389-L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6389-L6390) · [Before (L6389-L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6389-L6390)

```diff
-         width: `${KK}px`,
-         height: `${iK}px`,
+         width: `${ww}px`,
+         height: `${xw}px`,
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6400` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6400) · [Before (L6400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6400)

```diff
-           style: WK(XK, VK, `translateZ(${rK/2}px)`, GA)
+           style: Cw(vw, Ow, `translateZ(${Ww/2}px)`, Lo)
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6402` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6402) · [Before (L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6402)

```diff
-           style: WK(XK, VK, `rotateY(180deg) translateZ(${rK/2}px)`, EA)
+           style: Cw(vw, Ow, `rotateY(180deg) translateZ(${Ww/2}px)`, go)
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6404` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6404) · [Before (L6404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6404)

```diff
-           style: WK(rK, VK, `rotateY(90deg) translateZ(${XK/2}px)`, kA)
+           style: Cw(Ww, Ow, `rotateY(90deg) translateZ(${vw/2}px)`, wv)
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6406) · [Before (L6406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6406)

```diff
-           style: WK(rK, VK, `rotateY(-90deg) translateZ(${XK/2}px)`, lA)
+           style: Cw(Ww, Ow, `rotateY(-90deg) translateZ(${vw/2}px)`, dv)
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6408` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408) · [Before (L6408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408)

```diff
-           style: WK(XK, rK, `rotateX(90deg) translateZ(${VK/2}px)`, TA)
+           style: Cw(vw, Ww, `rotateX(90deg) translateZ(${Ow/2}px)`, Bo)
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6410) · [Before (L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6410)

```diff
-           style: WK(XK, rK, `rotateX(-90deg) translateZ(${VK/2}px)`, nA)
+           style: Cw(vw, Ww, `rotateX(-90deg) translateZ(${Ow/2}px)`, xv)
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6433` → after: `L6433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433) · [Before (L6433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433)

```diff
-         aK = [aX([0, -3.2, 0], [7, 1, 9], "#33363b"), aX([0, -1.4, 0], [8, 2.6, 10], "#868c94"), aX([-2.6, .9, 0], [3.2, 2, 9.4], wK), aX([2.6, .9, 0], [3.2, 2, 9.4], wK), aX([0, 1.2, 0], [2, 2.4, 8], iK), aX([0, 3, .6], [3.6, 1.4, KK >= 3 ? 5.4 : 4], KK >= 3 ? wK : "#2b2e33"), a … [truncated]
+         Kw = [Wv([0, -3.2, 0], [7, 1, 9], "#33363b"), Wv([0, -1.4, 0], [8, 2.6, 10], "#868c94"), Wv([-2.6, .9, 0], [3.2, 2, 9.4], dw), Wv([2.6, .9, 0], [3.2, 2, 9.4], dw), Wv([0, 1.2, 0], [2, 2.4, 8], xw), Wv([0, 3, .6], [3.6, 1.4, ww >= 3 ? 5.4 : 4], ww >= 3 ? dw : "#2b2e33"), W … [truncated]
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6466` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6466) · [Before (L6466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6466)

```diff
-                 text: `${wK.index+1}/${wK.total}`,
+                 text: `${dw.index+1}/${dw.total}`,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6641` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6641) · [Before (L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6641)

```diff
-         className: `CdUpgrade CdUpgrade-${wK}`,
+         className: `CdUpgrade CdUpgrade-${dw}`,
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6649` → after: `L6649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6649) · [Before (L6649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6649)

```diff
-             zU: "speed" === wK ? void 0 : -58,
+             Jb: "speed" === dw ? void 0 : -58,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767) · [Before (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767)

```diff
-                 children: [(0, iA.jsx)(sX, {}), " ", iK.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(wK=iK.needs)&&void 0!==wK?wK:iK.index} FIRST`]
+                 children: [(0, oo.jsx)(cv, {}), " ", xw.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(dw=xw.needs)&&void 0!==dw?dw:xw.index} FIRST`]
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6781` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781) · [Before (L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781)

```diff
-             const AK = (null !== (aK = iK.stripStart) && void 0 !== aK ? aK : 0) + wK;
+             const ow = (null !== (Kw = xw.stripStart) && void 0 !== Kw ? Kw : 0) + dw;
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6783` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783) · [Before (L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783)

```diff
-               className: `CdLevelTile${AK===iK.index?" Current":""}${KK.open?"":" Locked"}${KK.open&&KK.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${ow===xw.index?" Current":""}${ww.open?"":" Locked"}${ww.open&&ww.stars>=3?" Maxed":""}`,
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6898-L6900` → after: `L6898-L6900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6898-L6900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900) · [Before (L6898-L6900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900)

```diff
-               aK.current.style.left = rK(WK), AK.current.style.left = rK(UK + wK.fix), "catch" === wK.phase ? (iK = "Coming", QK = "TRAIN COMING!") : WK > wK.zc + 2 ? (iK = "Won", QK = "YOU BEAT IT!") : KK >= 0 ? (iK = "Lead", QK = `YOU LEAD ${KK} m`) : (iK = "Behind", QK = `TRAI … [truncated]
-               const vK = `${iK}:${QK}`;
-               vK !== VK && (VK = vK, pK.current.className = `CdFreight CdFreight${iK}`, XK.current.textContent = QK)
+               Kw.current.style.left = Ww(Cw), ow.current.style.left = Ww(Hw + dw.fix), "catch" === dw.phase ? (xw = "Coming", Sw = "TRAIN COMING!") : Cw > dw.zc + 2 ? (xw = "Won", Sw = "YOU BEAT IT!") : ww >= 0 ? (xw = "Lead", Sw = `YOU LEAD ${ww} m`) : (xw = "Behind", Sw = `TRAI … [truncated]
+               const bw = `${xw}:${Sw}`;
+               bw !== Ow && (Ow = bw, sw.current.className = `CdFreight CdFreight${xw}`, vw.current.textContent = Sw)
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005) · [Before (L7005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005)

```diff
-         className: `CdLanes${UK?` CdLanes-${UK}`:""}${pK?" CdLanesOut":""}`,
+         className: `CdLanes${Hw?` CdLanes-${Hw}`:""}${sw?" CdLanesOut":""}`,
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7010` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010) · [Before (L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010)

```diff
-               className: `CdLanePip${iK}${KK===AK?" CdLaneMe":""}`
+               className: `CdLanePip${xw}${ww===ow?" CdLaneMe":""}`
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7117` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117) · [Before (L7117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117)

```diff
-                 keyLabel: `${pK+1}`,
+                 keyLabel: `${sw+1}`,
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7153` → after: `L7153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153) · [Before (L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153)

```diff
-         className: `CdUpgrade CdPerk-${wK.id}`,
+         className: `CdUpgrade CdPerk-${dw.id}`,
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7165` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165) · [Before (L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165)

```diff
-                 rotate: `${WK.tilt}deg`
+                 rotate: `${Cw.tilt}deg`
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7180` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180) · [Before (L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180)

```diff
-             children: wK.next ? `Next: ${wK.next}` : wK.now
+             children: dw.next ? `Next: ${dw.next}` : dw.now
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205-L7206` → after: `L7205-L7206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7205-L7206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205-L7206) · [Before (L7205-L7206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205-L7206)

```diff
-     var IX = iK(78),
-       LX = iK(26);
+     var Jv = xw(77),
+       pv = xw(14);
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7217` → after: `L7217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217) · [Before (L7217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(wK=iK.step)&&void 0!==wK?wK:0}${pK?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(dw=xw.step)&&void 0!==dw?dw:0}${sw?" CdCopPulse-quiet":""}`,
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7222` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222) · [Before (L7222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222)

```diff
-           className: `CdCopSide CdCopSide-${pK.kind} ${pK.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${sw.kind} ${sw.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7235` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235) · [Before (L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235)

```diff
-         className: `CdRival CdRival-${iK.kind}${pK?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${xw.kind}${sw?" CdRivalHold":""}`,
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7237` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237) · [Before (L7237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237)

```diff
-           "--hold": `${null!==(wK=iK.hold)&&void 0!==wK?wK:0}`
+           "--hold": `${null!==(dw=xw.hold)&&void 0!==dw?dw:0}`
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239) · [Before (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239)

```diff
-         children: ["cop" === iK.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", iK.who, " ", pK ? "PULL OVER!" : aK ? "ram" === aK.kind ? "RAM!" : "BOX-IN!" : "cop" === iK.kind ? `${iK.gap} m behind` : iK.gap >= 0 ? `${iK.gap} m ahead` : `you lead by ${-iK.gap} m`]
+         children: ["cop" === xw.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", xw.who, " ", sw ? "PULL OVER!" : Kw ? "ram" === Kw.kind ? "RAM!" : "BOX-IN!" : "cop" === xw.kind ? `${xw.gap} m behind` : xw.gap >= 0 ? `${xw.gap} m ahead` : `you lead by ${-xw.gap} m`]
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266) · [Before (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266)

```diff
-                 className: `CdKeyPip${iK}`
+                 className: `CdKeyPip${xw}`
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7272` → after: `L7272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272) · [Before (L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272)

```diff
-                 children: null !== (wK = pK.label) && void 0 !== wK ? wK : "KEY"
+                 children: null !== (dw = sw.label) && void 0 !== dw ? dw : "KEY"
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7276` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276) · [Before (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276)

```diff
-             className: `CdFuel${XK?" CdFuelCrit":aK<=.25?" CdFuelLow":aK<=.5&&aK>.4?" CdFuelHalf":""}${iK.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${vw?" CdFuelCrit":Kw<=.25?" CdFuelLow":Kw<=.5&&Kw>.4?" CdFuelHalf":""}${xw.fuelFast?" CdFuelFast":""}`,
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7283` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283) · [Before (L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283)

```diff
-                 "--p": `${Math.round(100*aK)}%`
+                 "--p": `${Math.round(100*Kw)}%`
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7291` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7291) · [Before (L7291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7291)

```diff
-     var bX = iK(1969);
+     var av = xw(2044);
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7447` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7447) · [Before (L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7447)

```diff
-       } = (0, LX.t)(["isTouchScreen"]);
+       } = (0, pv.o)(["isTouchScreen"]);
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7492) · [Before (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7492)

```diff
-         XK = null !== (wK = iK.finish) && void 0 !== wK ? wK : iK.best;
+         vw = null !== (dw = xw.finish) && void 0 !== dw ? dw : xw.best;
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7500` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7500) · [Before (L7500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7500)

```diff
-           QK !== wK && aK.current && (wK = QK, aK.current.textContent = QK.toLocaleString(), aK.current.dataset.t = aK.current.textContent, null === (WK = AK.current) || void 0 === WK || WK.style.setProperty("--p", `${Math.min(100,XK>0?QK/XK*100:0)}%`));
+           Sw !== dw && Kw.current && (dw = Sw, Kw.current.textContent = Sw.toLocaleString(), Kw.current.dataset.t = Kw.current.textContent, null === (Cw = ow.current) || void 0 === Cw || Cw.style.setProperty("--p", `${Math.min(100,vw>0?Sw/vw*100:0)}%`));
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7556` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7556) · [Before (L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7556)

```diff
-       const [XK, VK] = (0, vK.useState)([]), rK = (0, vK.useRef)(null), [QK, WK] = (0, vK.useState)(0), UK = (0, vK.useRef)(null !== (wK = null === pK || void 0 === pK ? void 0 : pK.id) && void 0 !== wK ? wK : 0);
+       const [vw, Ow] = (0, bw.useState)([]), Ww = (0, bw.useRef)(null), [Sw, Cw] = (0, bw.useState)(0), Hw = (0, bw.useRef)(null !== (dw = null === sw || void 0 === sw ? void 0 : sw.id) && void 0 !== dw ? dw : 0);
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7602` → after: `L7602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7602) · [Before (L7602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7602)

```diff
-         }, KK.id))), (0, bX.f)())]
+         }, ww.id))), (0, av.d)())]
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7623` → after: `L7623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7623) · [Before (L7623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7623)

```diff
-             transform: `translate(${VK}px, ${rK}px) scale(0.5)`,
+             transform: `translate(${Ow}px, ${Ww}px) scale(0.5)`,
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7626` → after: `L7626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7626) · [Before (L7626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7626)

```diff
-             transform: `translate(${VK}px, ${rK-70}px) scale(1.4)`,
+             transform: `translate(${Ow}px, ${Ww-70}px) scale(1.4)`,
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7631` → after: `L7631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7631) · [Before (L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7631)

```diff
-             transform: `translate(${QK}px, ${WK}px) scale(0.6)`,
+             transform: `translate(${Sw}px, ${Cw}px) scale(0.6)`,
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7702` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7702) · [Before (L7702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7702)

```diff
-         AK = (0, na.c)(),
+         ow = (0, wo.b)(),
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7746` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7746) · [Before (L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7746)

```diff
-             }, `${iK.result.kind}${iK.result.metres}${iK.result.coins}`), pK && (0, iA.jsx)(rX, {
+             }, `${xw.result.kind}${xw.result.metres}${xw.result.coins}`), sw && (0, oo.jsx)(bv, {
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7866` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7866) · [Before (L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7866)

```diff
-             wK && !(0, Ba.isTypingInInput)() && (KK.stopPropagation(), KK.repeat || pK || (0, la.s)() || ("dir" in wK ? iK.browse(wK.dir, !0) : (iK.press(wK.button), iK.takeTicket())))
+             dw && !(0, xo.isTypingInInput)() && (ww.stopPropagation(), ww.repeat || sw || (0, gK.q)() || ("dir" in dw ? xw.browse(dw.dir, !0) : (xw.press(dw.button), xw.takeTicket())))
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7962` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7962) · [Before (L7962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7962)

```diff
-           return null !== (KK = LK) && void 0 !== KK && KK.readDrawnPosition(aK, hK) ? hK[0] - (null !== (wK = null === (iK = AK) || void 0 === iK ? void 0 : iK.shiftAt(hK[2])) && void 0 !== wK ? wK : 0) : null
+           return null !== (ww = Ew) && void 0 !== ww && ww.readDrawnPosition(Kw, Jw) ? Jw[0] - (null !== (dw = null === (xw = ow) || void 0 === xw ? void 0 : xw.shiftAt(Jw[2])) && void 0 !== dw ? dw : 0) : null
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7998` → after: `L7998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7998) · [Before (L7998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7998)

```diff
-               null === (wK = qK) || void 0 === wK || wK.Nv(KK)
+               null === (dw = Nw) || void 0 === dw || dw.Gb(ww)
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8000` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8000) · [Before (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8000)

```diff
-           }), AK.water = UK, KK.setCrosshairShown(!1), HK = (0, sK.R)((0, vK.createElement)(GX, {
+           }), ow.water = Hw, ww.setCrosshairShown(!1), fw = (0, mw.O)((0, bw.createElement)(Lv, {
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8067` → after: `L8067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8067) · [Before (L8067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8067)

```diff
-                   return null !== (KK = null === (wK = tK) || void 0 === wK ? void 0 : wK.freightFront()) && void 0 !== KK ? KK : null
+                   return null !== (ww = null === (dw = Yw) || void 0 === dw ? void 0 : dw.freightFront()) && void 0 !== ww ? ww : null
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8077` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8077) · [Before (L8077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8077)

```diff
-               if (null === (bK = tK) || void 0 === bK || bK.iv(mK.x, mK.y, mK.z, mK.size, mK.growMs), mK.ball) null === (kK = uK) || void 0 === kK || kK.ball(mK.x, mK.y, mK.z, mK.size, mK.growMs, !0 === mK.lava, !0 === mK.meteor);
+               if (null === (Tw = Yw) || void 0 === Tw || Tw.lb(Gw.x, Gw.y, Gw.z, Gw.size, Gw.growMs), Gw.ball) null === (Bw = Vw) || void 0 === Bw || Bw.ball(Gw.x, Gw.y, Gw.z, Gw.size, Gw.growMs, !0 === Gw.lava, !0 === Gw.meteor);
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8089` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8089) · [Before (L8089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8089)

```diff
-               null === (MK = qK) || void 0 === MK || MK.Nv(mK), null === (dK = gK) || void 0 === dK || dK.Nv(mK);
+               null === (Aw = Nw) || void 0 === Aw || Aw.Gb(Gw), null === (hw = Pw) || void 0 === hw || hw.Gb(Gw);
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8092` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8092) · [Before (L8092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8092)

```diff
-               null === (fK = gK) || void 0 === fK || fK.Nv(mK);
+               null === (qw = Pw) || void 0 === qw || qw.Gb(Gw);
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8095` → after: `L8095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8095) · [Before (L8095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8095)

```diff
-               null === (eK = qK) || void 0 === eK || eK.setLights(mK.on, null !== (oK = mK.shade) && void 0 !== oK ? oK : 1), null === (FK = AK) || void 0 === FK || FK.Nv(mK);
+               null === (uw = Nw) || void 0 === uw || uw.setLights(Gw.on, null !== (rw = Gw.shade) && void 0 !== rw ? rw : 1), null === (lw = ow) || void 0 === lw || lw.Gb(Gw);
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8098` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8098) · [Before (L8098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8098)

```diff
-               OK.freight(null), null === (ZK = tK) || void 0 === ZK || ZK.clear(), null === (xK = uK) || void 0 === xK || xK.clear(), null === (yK = YK) || void 0 === yK || yK.clear(), null === (zK = AK) || void 0 === zK || zK.Nv(mK);
+               jw.freight(null), null === (kw = Yw) || void 0 === kw || kw.clear(), null === (Qw = Vw) || void 0 === Qw || Qw.clear(), null === (Rw = Iw) || void 0 === Rw || Rw.clear(), null === (zw = ow) || void 0 === zw || zw.Gb(Gw);
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8107` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8107) · [Before (L8107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8107)

```diff
-               null === (SK = AK) || void 0 === SK || SK.Nv(mK)
+               null === (ew = ow) || void 0 === ew || ew.Gb(Gw)
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8110` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8110) · [Before (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8110)

```diff
-         wv: () => {
+         rb: () => {
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8112` → after: `L8112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8112) · [Before (L8112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8112)

```diff
-           null === (KK = gK) || void 0 === KK || KK.wv()
+           null === (ww = Pw) || void 0 === ww || ww.rb()
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8120` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8120) · [Before (L8120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8120)

```diff
-               bK = Math.abs(iK) > 120 ? bK : bK + (Math.max(0, iK) - bK) * Math.min(1, KK / 120)
+               Tw = Math.abs(xw) > 120 ? Tw : Tw + (Math.max(0, xw) - Tw) * Math.min(1, ww / 120)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   66222: (KK, wK, iK) => {
+   65805: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6)

```diff
-       b: () => XK
+       d: () => vw
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var pK = iK(45790);
+     var sw = xw(45832);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const wK = null !== (KK = this.free.pop()) && void 0 !== KK ? KK : this.count++;
+         const dw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L29)

```diff
-         AK[VK] = wK - XK[0], AK[VK + 1] = iK - XK[1], AK[VK + 2] = aK - XK[2], AK[VK + pK.e] = 0, this.pool.markDirty(KK)
+         ow[Ow] = dw - vw[0], ow[Ow + 1] = xw - vw[1], ow[Ow + 2] = Kw - vw[2], ow[Ow + sw.c] = 0, this.pool.markDirty(ww)
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[KK * pK.b + pK.e] = 1, this.pool.markDirty(KK)
+         this.pool.records[ww * sw.b + sw.c] = 1, this.pool.markDirty(ww)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   66240: (KK, wK, iK) => {
+   65834: (ww, dw, xw) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var XK = iK(66222);
+     var vw = xw(65805);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L88)

```diff
-         this.api = KK, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new XK.b(KK, {
+         this.api = ww, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new vw.d(ww, {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L94)

```diff
-         if (KK.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${KK.id} with < 2 waypoints`);
+         if (ww.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ww.id} with < 2 waypoints`);
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L96)

```diff
-         if (!wK) return void(this.unshown.has(KK.itemName) || (this.unshown.add(KK.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${KK.itemName}"`)));
+         if (!dw) return void(this.unshown.has(ww.itemName) || (this.unshown.add(ww.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ww.itemName}"`)));
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L165) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L165)

```diff
-         const rK = null === (VK = this.api.vy(KK)) || void 0 === VK ? void 0 : VK.name;
+         const Ww = null === (Ow = this.api.Lk(ww)) || void 0 === Ow ? void 0 : Ow.name;
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L169)

```diff
-     var vK = iK(66249);
+     var bw = xw(65840);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L186)

```diff
-         wv: () => {
+         rb: () => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L194)

```diff
-   66252: (KK, wK, iK) => {
+   65845: (ww, dw, xw) => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196-L198` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196-L198) · [Before (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196-L198)

```diff
-       b: () => AK,
-       d: () => XK,
-       g: () => VK
+       c: () => ow,
+       g: () => vw,
+       j: () => Ow
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200-L201) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200-L201)

```diff
-     var pK = iK(66259),
-       aK = iK(29);
+     var sw = xw(65849),
+       Kw = xw(17);
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L216) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L216)

```diff
-         const AK = pK.c[wK];
+         const ow = sw.d[dw];
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L222)

```diff
-         this.OU({
+         this.Mb({
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L234)

```diff
-         const aK = pK.d[wK];
+         const Kw = sw.h[dw];
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L240)

```diff
-             }), null === this.view.reward) this.OU({
+             }), null === this.view.reward) this.Mb({
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             reward: null !== (AK = this.queued.shift()) && void 0 !== AK ? AK : null
+             reward: null !== (ow = this.queued.shift()) && void 0 !== ow ? ow : null
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L256)

```diff
-           this.rewardTimer = null, this.OU({
+           this.rewardTimer = null, this.Mb({
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-             reward: null !== (KK = this.queued.shift()) && void 0 !== KK ? KK : null
+             reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L266) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L266)

```diff
-         this.view = KK, aK.m.OU(AK, KK)
+         this.view = ww, Kw.m.Mb(ow, ww)
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L270)

```diff
-   66249: (KK, wK, iK) => {
+   65840: (ww, dw, xw) => {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L274) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L274)

```diff
-     var pK = iK(59);
+     var sw = xw(66);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L278-L281` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L278-L281) · [Before (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L278-L281)

```diff
-     var VK = iK(2305),
-       rK = iK(1838),
-       QK = iK(5036),
-       WK = iK(66252);
+     var Ow = xw(2424),
+       Ww = xw(1878),
+       Sw = xw(5027),
+       Cw = xw(65845);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L289)

```diff
-           !KK || wK || vK || "loading" === UK || (wK = !0, (0, VK.d)({
+           !ww || dw || bw || "loading" === Hw || (dw = !0, (0, Ow.h)({
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L294) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L294)

```diff
-         jK = new WK.g;
+         Dw = new Cw.j;
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L298)

```diff
-           iK.e(231).then((() => iK(68698))).then((KK => {
+           xw.e(231).then((() => xw(68352))).then((ww => {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L302)

```diff
-             vK || (tK = (0, QK.R)((0, pK.createElement)(wK, {
+             bw || (Yw = (0, Sw.O)((0, sw.createElement)(dw, {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L319)

```diff
-   66259: (KK, wK, iK) => {
+   65849: (ww, dw, xw) => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L324` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L323-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323-L324) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L324)

```diff
-       f: () => XK
+       h: () => Ow,
+       j: () => vw
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L391) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L391)

```diff
-       text: `A free ${aK} is waiting for you`,
+       text: `A free ${Kw} is waiting for you`,
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L395) · [Before (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L395)

```diff
-       text: `Here's your ${aK}`,
+       text: `Here's your ${Kw}`,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L402)

```diff
-     pK.flatMap((KK => [...AK[KK].steps.map((wK => `${KK}:${wK.key}`)), `${KK}:done`]))
+     sw.flatMap((ww => [...ow[ww].steps.map((dw => `${ww}:${dw.key}`)), `${ww}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   66252: (KK, wK, iK) => {
+   65845: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6-L8)

```diff
-       b: () => AK,
-       d: () => XK,
-       g: () => VK
+       c: () => ow,
+       g: () => vw,
+       j: () => Ow
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11)

```diff
-     var pK = iK(66259),
-       aK = iK(29);
+     var sw = xw(65849),
+       Kw = xw(17);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26)

```diff
-         const AK = pK.c[wK];
+         const ow = sw.d[dw];
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L32)

```diff
-         this.OU({
+         this.Mb({
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const aK = pK.d[wK];
+         const Kw = sw.h[dw];
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.OU({
+             }), null === this.view.reward) this.Mb({
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (AK = this.queued.shift()) && void 0 !== AK ? AK : null
+             reward: null !== (ow = this.queued.shift()) && void 0 !== ow ? ow : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.OU({
+           this.rewardTimer = null, this.Mb({
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (KK = this.queued.shift()) && void 0 !== KK ? KK : null
+             reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = KK, aK.m.OU(AK, KK)
+         this.view = ww, Kw.m.Mb(ow, ww)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   66249: (KK, wK, iK) => {
+   65840: (ww, dw, xw) => {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var pK = iK(59);
+     var sw = xw(66);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var VK = iK(2305),
-       rK = iK(1838),
-       QK = iK(5036),
-       WK = iK(66252);
+     var Ow = xw(2424),
+       Ww = xw(1878),
+       Sw = xw(5027),
+       Cw = xw(65845);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !KK || wK || vK || "loading" === UK || (wK = !0, (0, VK.d)({
+           !ww || dw || bw || "loading" === Hw || (dw = !0, (0, Ow.h)({
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104)

```diff
-         jK = new WK.g;
+         Dw = new Cw.j;
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           iK.e(231).then((() => iK(68698))).then((KK => {
+           xw.e(231).then((() => xw(68352))).then((ww => {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             vK || (tK = (0, QK.R)((0, pK.createElement)(wK, {
+             bw || (Yw = (0, Sw.O)((0, sw.createElement)(dw, {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   66259: (KK, wK, iK) => {
+   65849: (ww, dw, xw) => {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133-L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L134)

```diff
-       f: () => XK
+       h: () => Ow,
+       j: () => vw
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${aK} is waiting for you`,
+       text: `A free ${Kw} is waiting for you`,
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${aK}`,
+       text: `Here's your ${Kw}`,
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     pK.flatMap((KK => [...AK[KK].steps.map((wK => `${KK}:${wK.key}`)), `${KK}:done`]))
+     sw.flatMap((ww => [...ow[ww].steps.map((dw => `${ww}:${dw.key}`)), `${ww}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   66268: (KK, wK, iK) => {
+   65854: (ww, dw, xw) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (184 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   39838: (KK, wK, iK) => {
+   39935: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6)

```diff
-       e: () => XK
+       b: () => vw
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L8)

```diff
-     var pK = iK(1340),
+     var sw = xw(1412),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L10)

```diff
-       AK = iK(1368);
+       ow = xw(1446);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L29)

```diff
-   39565: (KK, wK, iK) => {
+   39637: (ww, dw, xw) => {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L31)

```diff
-       d: () => LK,
+       e: () => Ew,
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L33-L34)

```diff
-       l: () => IK,
-       p: () => jK
+       k: () => yw,
+       o: () => Dw
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L36)

```diff
-     var pK = iK(1340),
+     var sw = xw(1412),
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L38-L46` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L38-L46) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L38-L46)

```diff
-       AK = iK(59),
-       XK = iK(78),
-       VK = iK(1865),
-       rK = iK(1974),
-       QK = iK(1862),
-       WK = iK(1591),
-       UK = iK(1496),
-       vK = iK(39573),
-       sK = iK(1368);
+       ow = xw(66),
+       vw = xw(77),
+       Ow = xw(1921),
+       Ww = xw(2053),
+       Sw = xw(1912),
+       Cw = xw(1664),
+       Hw = xw(1567),
+       bw = xw(39644),
+       mw = xw(1446);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L49-L51` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L49-L51) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L49-L51)

```diff
-       const [wK, iK] = (0, AK.useState)((() => (0, vK.r)(KK)));
-       return (0, AK.useEffect)((() => (iK((0, vK.r)(KK)), (0, vK.Q)((() => {
-         iK((0, vK.r)(KK))
+       const [dw, xw] = (0, ow.useState)((() => (0, bw.n)(ww)));
+       return (0, ow.useEffect)((() => (xw((0, bw.n)(ww)), (0, bw.F)((() => {
+         xw((0, bw.n)(ww))
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L70) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L70)

```diff
-       const iK = (0, vK.v)(KK),
+       const xw = (0, bw.p)(ww),
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L72) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L72)

```diff
-       return !iK.slice(pK + 1).some((wK => (0, vK.F)(KK, wK)))
+       return !xw.slice(sw + 1).some((dw => (0, bw.u)(ww, dw)))
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L82)

```diff
-       const rK = wK && (0, vK.C)(aK, AK),
+       const Ww = dw && (0, bw.t)(Kw, ow),
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L84)

```diff
-         UK = XK ? pK : iK;
+         Hw = vw ? sw : xw;
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L87)

```diff
-         null === VK || void 0 === VK || VK(), (0, vK.y)(aK, AK)
+         null === Ow || void 0 === Ow || Ow(), (0, bw.q)(Kw, ow)
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L89-L90) · [Before (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L89-L90)

```diff
-         (0, vK.n)(aK)
-       }), (0, WK.m)("popup", null !== UK && void 0 !== UK ? UK : iK, sK, wK && null !== UK, null, rK ? void 0 : "controller:menusSkipTutorial")
+         (0, bw.k)(Kw)
+       }), (0, Cw.s)("popup", null !== Hw && void 0 !== Hw ? Hw : xw, mw, dw && null !== Hw, null, Ww ? void 0 : "controller:menusSkipTutorial")
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L103)

```diff
-       } = (0, UK.C)(), VK = cK(wK, iK);
+       } = (0, Hw.I)(), Ow = Mw(dw, xw);
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L110)

```diff
-           children: [(0, vK.C)(wK, iK) && (0, sK.jsx)(rK.h, {
+           children: [(0, bw.t)(dw, xw) && (0, mw.jsx)(Ww.h, {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L113) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L113)

```diff
-               null === AK || void 0 === AK || AK(), (0, vK.y)(wK, iK)
+               null === ow || void 0 === ow || ow(), (0, bw.q)(dw, xw)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L119)

```diff
-               (0, vK.h)(iK)
+               (0, bw.g)(xw)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126)

```diff
-               (0, vK.n)(wK)
+               (0, bw.k)(dw)
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L257) · [Before (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L257)

```diff
-       }), (0, QK.i)())
+       }), (0, Sw.o)())
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L298)

```diff
-       }), (0, QK.i)()) : null
+       }), (0, Sw.o)()) : null
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301)

```diff
-   66408: (KK, wK, iK) => {
+   65991: (ww, dw, xw) => {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307-L308) · [Before (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307-L308)

```diff
-         this.OU = KK, this.beforeOpen = wK, this.afterClose = iK, this.open = !1, this.Ij = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.Ij && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.Mb = ww, this.beforeOpen = dw, this.afterClose = xw, this.open = !1, this.kD = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.kD && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L326) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L326)

```diff
-         this.open = !1, this.emit(), this.Ij = !0
+         this.open = !1, this.emit(), this.kD = !0
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L332) · [Before (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L332)

```diff
-         this.Ij || (this.snapshot = this.buildSnapshot(), this.OU(this.snapshot))
+         this.kD || (this.snapshot = this.buildSnapshot(), this.Mb(this.snapshot))
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L336) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L336)

```diff
-   66276: (KK, wK, iK) => {
+   65859: (ww, dw, xw) => {
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L340-L345` → after: `L340-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L340-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340-L345) · [Before (L340-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340-L345)

```diff
-     var pK = iK(59);
-     var aK = iK(26),
-       AK = iK(2904),
-       XK = iK(29),
-       VK = iK(5036),
-       rK = iK(1340),
+     var sw = xw(66);
+     var Kw = xw(14),
+       ow = xw(2985),
+       vw = xw(17),
+       Ow = xw(5027),
+       Ww = xw(1412),
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L347-L357` → after: `L347-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L347-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L347-L357) · [Before (L347-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L347-L357)

```diff
-       WK = iK(1966),
-       UK = iK(1496),
-       vK = iK(7700),
-       sK = iK(1995),
-       jK = iK(1974),
-       tK = iK(2908),
-       RK = iK(1862),
-       cK = iK(2713),
-       PK = iK(2796),
-       uK = iK(137);
-     const YK = iK(66279),
+       Cw = xw(2038),
+       Hw = xw(1567),
+       bw = xw(7621),
+       mw = xw(2063),
+       Dw = xw(2053),
+       Yw = xw(2991),
+       tw = xw(1912),
+       Mw = xw(2797),
+       nw = xw(2877),
+       Vw = xw(149);
+     const Iw = xw(65867),
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L362-L364` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L362-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L362-L364) · [Before (L362-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L362-L364)

```diff
-       const iK = wK ? KK : `${KK}-uncaught`,
-         pK = (0, uK.b)(qK, iK);
-       return void 0 !== pK || gK.has(iK) || (gK.add(iK), console.warn(`Containment Breach has no mugshot ${iK}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), pK
+       const xw = dw ? ww : `${ww}-uncaught`,
+         sw = (0, Vw.e)(Nw, xw);
+       return void 0 !== sw || Pw.has(xw) || (Pw.add(xw), console.warn(`Containment Breach has no mugshot ${xw}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), sw
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L366) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L366)

```diff
-     var LK = iK(1368);
+     var Ew = xw(1446);
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L383) · [Before (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L383)

```diff
-       const UK = `${aK}Title`;
-       return (0, LK.jsx)(vK.b, {
+       const Hw = `${Kw}Title`;
+       return (0, Ew.jsx)(bw.d, {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L403) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L403)

```diff
-             }), XK, (0, LK.jsx)(jK.j, {
+             }), vw, (0, Ew.jsx)(Dw.i, {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L435) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L435)

```diff
-       return (0, sK.b)(aK, !iK), (0, LK.jsx)("span", {
+       return (0, mw.e)(Kw, !xw), (0, Ew.jsx)("span", {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L455) · [Before (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L455)

```diff
-       return (0, LK.jsx)(RK.d, {
+       return (0, Ew.jsx)(tw.g, {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L489) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L489)

```diff
-       } = (0, UK.C)(), XK = (0, PK.h)("itemInfo", (KK => KK[iK])), {
+       } = (0, Hw.I)(), vw = (0, nw.j)("itemInfo", (ww => ww[xw])), {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L515-L516` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L515-L516) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L515-L516)

```diff
-           }), (0, LK.jsx)(cK.b, {
-             text: null !== (wK = null === XK || void 0 === XK ? void 0 : XK.displayName) && void 0 !== wK ? wK : iK,
+           }), (0, Ew.jsx)(Mw.c, {
+             text: null !== (dw = null === vw || void 0 === vw ? void 0 : vw.displayName) && void 0 !== dw ? dw : xw,
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L521)

```diff
-           children: [void 0 !== VK && (0, LK.jsx)(cK.b, {
+           children: [void 0 !== Ow && (0, Ew.jsx)(Mw.c, {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L528)

```diff
-               children: AK(`${HK}:chipDroppedBy`)
+               children: ow(`${fw}:chipDroppedBy`)
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L537) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L537)

```diff
-             children: AK(`${HK}:chipYouHave`)
+             children: ow(`${fw}:chipYouHave`)
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L543) · [Before (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L543)

```diff
-             }), ` / ${pK.toLocaleString()}`]
+             }), ` / ${sw.toLocaleString()}`]
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L621) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L621)

```diff
-     var eK = iK(66408);
+     var uw = xw(65991);
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L641-L643` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L641-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L641-L643) · [Before (L641-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L641-L643)

```diff
-         codexAnyDifficulty: `${HK}:codexNeedsAny`,
-         codexNormalOnly: `${HK}:codexNeedsNormal`,
-         codexHardOnly: `${HK}:codexNeedsHard`
+         codexAnyDifficulty: `${fw}:codexNeedsAny`,
+         codexNormalOnly: `${fw}:codexNeedsNormal`,
+         codexHardOnly: `${fw}:codexNeedsHard`
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L651-L653` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L651-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L651-L653) · [Before (L651-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L651-L653)

```diff
-         codexContained: `${HK}:codexContainedBadge`,
-         codexEncountered: `${HK}:codexEncounteredBadge`,
-         codexUnidentified: `${HK}:codexUnidentifiedBadge`
+         codexContained: `${fw}:codexContainedBadge`,
+         codexEncountered: `${fw}:codexEncounteredBadge`,
+         codexUnidentified: `${fw}:codexUnidentifiedBadge`
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663) · [Before (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663)

```diff
-       } = (0, UK.C)();
+       } = (0, Hw.I)();
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L673-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L673-L674) · [Before (L673-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L673-L674)

```diff
-       } = (0, UK.C)();
-       return "codexUnidentified" === KK.codexEntryState ? wK(`${HK}:codexUnidentifiedName`) : KK.codexEntryName
+       } = (0, Hw.I)();
+       return "codexUnidentified" === ww.codexEntryState ? dw(`${fw}:codexUnidentifiedName`) : ww.codexEntryName
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L755) · [Before (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L755)

```diff
-       } = (0, UK.C)();
+       } = (0, Hw.I)();
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L758) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L758)

```diff
-         children: [pK(`${HK}:codexProgress`, {
+         children: [sw(`${fw}:codexProgress`, {
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L779) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L779)

```diff
-       } = (0, UK.C)(), aK = "codexContained" === wK.codexEntryState;
+       } = (0, Hw.I)(), Kw = "codexContained" === dw.codexEntryState;
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L786) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L786)

```diff
-             children: pK(`${HK}:codexFileNumber`, {
+             children: sw(`${fw}:codexFileNumber`, {
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L803) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L803)

```diff
-               children: [pK(`${HK}:codexContainments`, {
+               children: [sw(`${fw}:codexContainments`, {
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L811) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L811)

```diff
-               children: pK(`${HK}:codexContainedBadge`)
+               children: sw(`${fw}:codexContainedBadge`)
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L823) · [Before (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L823)

```diff
-                 children: pK(`${HK}:codexRedacted`)
+                 children: sw(`${fw}:codexRedacted`)
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L828) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L828)

```diff
-                 children: pK(`${HK}:codexHintLabel`)
+                 children: sw(`${fw}:codexHintLabel`)
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L845) · [Before (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L845)

```diff
-       const iK = (0, WK.i)(oK, wK.getSnapshot()),
+       const xw = (0, Cw.j)(rw, dw.getSnapshot()),
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L848) · [Before (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L848)

```diff
-         } = (0, UK.C)();
+         } = (0, Hw.I)();
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L856) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L856)

```diff
-         title: pK(`${HK}:codexTitle`),
+         title: sw(`${fw}:codexTitle`),
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L875-L876` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L875-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L875-L876) · [Before (L875-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L875-L876)

```diff
-     var BK = iK(146),
-       Kw = iK(39838);
+     var wd = xw(161),
+       dd = xw(39935);
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1003` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1003) · [Before (L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1003)

```diff
-         loadoutSlotOptions: wK.loadoutSlotOptions.map((KK => null !== pK && KK.loadoutOptionId === pK.loadoutOptionId ? pK : KK))
+         loadoutSlotOptions: dw.loadoutSlotOptions.map((ww => null !== sw && ww.loadoutOptionId === sw.loadoutOptionId ? sw : ww))
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1007` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1007) · [Before (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1007)

```diff
-         loadoutSlots: KK.loadoutSlots.map((KK => KK === wK ? aK : KK))
+         loadoutSlots: ww.loadoutSlots.map((ww => ww === dw ? Kw : ww))
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1014) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1014)

```diff
-         loadoutPerks: KK.loadoutPerks.map((KK => KK.loadoutPerkId === wK.loadoutPerkId ? wK : KK))
+         loadoutPerks: ww.loadoutPerks.map((ww => ww.loadoutPerkId === dw.loadoutPerkId ? dw : ww))
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1078) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1078)

```diff
-         return (null !== (iK = wK.find((KK => KK.loadoutPerkEquipped))) && void 0 !== iK ? iK : wK[0]).loadoutPerkId
+         return (null !== (xw = dw.find((ww => ww.loadoutPerkEquipped))) && void 0 !== xw ? xw : dw[0]).loadoutPerkId
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1083-L1084` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1083-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1083-L1084) · [Before (L1083-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1083-L1084)

```diff
-     var Pw = iK(39565),
-       uw = iK(1591);
+     var Md = xw(39637),
+       nd = xw(1664);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1086-L1091` → after: `L1086-L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1086-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1086-L1091) · [Before (L1086-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1086-L1091)

```diff
-         loadoutPrimary: `${HK}:loadoutSlotPrimary`,
-         loadoutSecondary: `${HK}:loadoutSlotSecondary`,
-         loadoutOffensive: `${HK}:loadoutSlotOffensive`,
-         loadoutSelfHelp: `${HK}:loadoutSlotSelfHelp`,
-         loadoutArmour: `${HK}:loadoutSlotArmour`,
-         loadoutPerks: `${HK}:loadoutSlotPerks`
+         loadoutPrimary: `${fw}:loadoutSlotPrimary`,
+         loadoutSecondary: `${fw}:loadoutSlotSecondary`,
+         loadoutOffensive: `${fw}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${fw}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${fw}:loadoutSlotArmour`,
+         loadoutPerks: `${fw}:loadoutSlotPerks`
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1095` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1095) · [Before (L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1095)

```diff
-         Lj: "bottom",
+         QD: "bottom",
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1108` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1108) · [Before (L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1108)

```diff
-       return (iK, pK) => (null === KK || void 0 === KK ? void 0 : KK.kind) === iK && KK.id === pK ? wK : void 0
+       return (xw, sw) => (null === ww || void 0 === ww ? void 0 : ww.kind) === xw && ww.id === sw ? dw : void 0
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1131` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1131) · [Before (L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1131)

```diff
-       const [aK, AK] = KK(`${HK}:${wK}`, {
+       const [Kw, ow] = ww(`${fw}:${dw}`, {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1150) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1150)

```diff
-       } = (0, UK.C)(), XK = wK.loadout, VK = wK.open ? XK.loadoutWalkthrough.map((KK => ({
+       } = (0, Hw.I)(), vw = dw.loadout, Ow = dw.open ? vw.loadoutWalkthrough.map((ww => ({
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1170) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1170)

```diff
-           kind: "Lj",
+           kind: "QD",
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1178) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1178)

```diff
-           return `${KK.kind}:${KK.id}`
+           return `${ww.kind}:${ww.id}`
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1211-L1212` → after: `L1211-L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1211-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1211-L1212) · [Before (L1211-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1211-L1212)

```diff
-       } = (0, UK.C)(), VK = (0, pK.useRef)(wK);
-       return VK.current = wK, (0, uw.m)("popup", VK, aK), (0, LK.jsxs)(Pw.h, {
+       } = (0, Hw.I)(), Ow = (0, sw.useRef)(dw);
+       return Ow.current = dw, (0, nd.s)("popup", Ow, Kw), (0, Ew.jsxs)(Md.h, {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1226-L1227` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1226-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1226-L1227) · [Before (L1226-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1226-L1227)

```diff
-             children: XK(`${HK}:operatorName`)
-           }), (0, LK.jsx)(jK.j, {
+             children: vw(`${fw}:operatorName`)
+           }), (0, Ew.jsx)(Dw.i, {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1229` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1229) · [Before (L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1229)

```diff
-             ariaLabel: XK(`${HK}:loadoutWalkthroughClose`),
+             ariaLabel: vw(`${fw}:loadoutWalkthroughClose`),
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1247) · [Before (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1247)

```diff
-       } = (0, UK.C)();
+       } = (0, Hw.I)();
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1250) · [Before (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1250)

```diff
-         children: pK(`${HK}:loadoutFree`)
+         children: sw(`${fw}:loadoutFree`)
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1268-L1270` → after: `L1268-L1270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1268-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1268-L1270) · [Before (L1268-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1268-L1270)

```diff
-       loadoutStatFireRate: `${HK}:loadoutUnitPerMinute`,
-       loadoutStatReload: `${HK}:loadoutUnitSeconds`,
-       loadoutStatResupply: `${HK}:loadoutUnitSeconds`
+       loadoutStatFireRate: `${fw}:loadoutUnitPerMinute`,
+       loadoutStatReload: `${fw}:loadoutUnitSeconds`,
+       loadoutStatResupply: `${fw}:loadoutUnitSeconds`
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1274) · [Before (L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1274)

```diff
-       return "loadoutStatPotency" === KK.loadoutStatKind ? (0, BK.A)(KK.loadoutStatValue) : String(KK.loadoutStatValue)
+       return "loadoutStatPotency" === ww.loadoutStatKind ? (0, wd.D)(ww.loadoutStatValue) : String(ww.loadoutStatValue)
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1284` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1284) · [Before (L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1284)

```diff
-       } = (0, UK.C)(), aK = iK.loadoutOptionTiers, AK = null === (wK = aK[0]) || void 0 === wK ? void 0 : wK.loadoutTierStats.map((KK => KK.loadoutStatKind));
+       } = (0, Hw.I)(), Kw = xw.loadoutOptionTiers, ow = null === (dw = Kw[0]) || void 0 === dw ? void 0 : dw.loadoutTierStats.map((ww => ww.loadoutStatKind));
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1300-L1301` → after: `L1300-L1301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1300-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1300-L1301) · [Before (L1300-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1300-L1301)

```diff
-               children: pK(`${HK}:loadoutTier`, {
-                 tier: (0, BK.A)(wK + 1)
+               children: sw(`${fw}:loadoutTier`, {
+                 tier: (0, wd.D)(dw + 1)
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1311) · [Before (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1311)

```diff
-                 children: [pK(`${HK}:${KK}`), wK && (0, LK.jsx)("span", {
+                 children: [sw(`${fw}:${ww}`), dw && (0, Ew.jsx)("span", {
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1350) · [Before (L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1350)

```diff
-       } = (0, UK.C)(), XK = wK.loadout, VK = aK.loadoutOptionOwnedTier, rK = aK.loadoutOptionTiers.length, QK = pK.loadoutSlotEquippedId === aK.loadoutOptionId, WK = VK < rK ? aK.loadoutOptionTiers[VK].loadoutTierCost : null, vK = null !== WK && iw(XK, WK), sK = aK.loadoutOptionI … [truncated]
+       } = (0, Hw.I)(), vw = dw.loadout, Ow = Kw.loadoutOptionOwnedTier, Ww = Kw.loadoutOptionTiers.length, Sw = sw.loadoutSlotEquippedId === Kw.loadoutOptionId, Cw = Ow < Ww ? Kw.loadoutOptionTiers[Ow].loadoutTierCost : null, bw = null !== Cw && sd(vw, Cw), mw = Kw.loadoutOptionI … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1355-L1356` → after: `L1355-L1356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1355-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1355-L1356) · [Before (L1355-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1355-L1356)

```diff
-           status: 0 === VK ? AK(`${HK}:loadoutLocked`) : rK > 1 ? AK(`${HK}:loadoutTier`, {
-             tier: (0, BK.A)(VK)
+           status: 0 === Ow ? ow(`${fw}:loadoutLocked`) : Ww > 1 ? ow(`${fw}:loadoutTier`, {
+             tier: (0, wd.D)(Ow)
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1373) · [Before (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1373)

```diff
-             }), (0, LK.jsx)(jK.k, {
+             }), (0, Ew.jsx)(Dw.m, {
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1378-L1379` → after: `L1378-L1379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1378-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1378-L1379) · [Before (L1378-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1378-L1379)

```diff
-               children: 0 === VK ? AK(`${HK}:loadoutUnlock`) : AK(`${HK}:loadoutUpgrade`, {
-                 tier: (0, BK.A)(VK + 1)
+               children: 0 === Ow ? ow(`${fw}:loadoutUnlock`) : ow(`${fw}:loadoutUpgrade`, {
+                 tier: (0, wd.D)(Ow + 1)
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1384` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1384) · [Before (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1384)

```diff
-             children: AK(`${HK}:loadoutMaxed`)
+             children: ow(`${fw}:loadoutMaxed`)
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1390) · [Before (L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1390)

```diff
-             children: AK(`${HK}:loadoutEquip`)
+             children: ow(`${fw}:loadoutEquip`)
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1404) · [Before (L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1404)

```diff
-       } = (0, UK.C)(), AK = wK.loadout, XK = Aw(AK), VK = pK.loadoutPerkId, rK = Iw();
+       } = (0, Hw.I)(), ow = dw.loadout, vw = vd(ow), Ow = sw.loadoutPerkId, Ww = Pd();
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1409` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1409) · [Before (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1409)

```diff
-           status: pK.loadoutPerkOwned ? null : aK(`${HK}:loadoutLocked`),
+           status: sw.loadoutPerkOwned ? null : Kw(`${fw}:loadoutLocked`),
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1423) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1423)

```diff
-             }), (0, LK.jsx)(jK.k, {
+             }), (0, Ew.jsx)(Dw.m, {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1428) · [Before (L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1428)

```diff
-               children: aK(`${HK}:loadoutUnlock`)
+               children: Kw(`${fw}:loadoutUnlock`)
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1435` → after: `L1435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1435) · [Before (L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1435)

```diff
-             children: aK(`${HK}:loadoutEquip`)
+             children: Kw(`${fw}:loadoutEquip`)
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1438-L1439` → after: `L1438-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1438-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1438-L1439) · [Before (L1438-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1438-L1439)

```diff
-             children: aK(`${HK}:loadoutSocketsFullHint`)
-           }), pK.loadoutPerkEquipped && (0, LK.jsx)(jK._, {
+             children: Kw(`${fw}:loadoutSocketsFullHint`)
+           }), sw.loadoutPerkEquipped && (0, Ew.jsx)(Dw.Y, {
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1444) · [Before (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1444)

```diff
-             children: aK(`${HK}:loadoutUnequip`)
+             children: Kw(`${fw}:loadoutUnequip`)
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1460` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1460) · [Before (L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1460)

```diff
-       } = (0, UK.C)();
+       } = (0, Hw.I)();
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1473) · [Before (L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1473)

```diff
-           children: XK(`${HK}:loadoutEquippedBadge`)
+           children: vw(`${fw}:loadoutEquippedBadge`)
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1515) · [Before (L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1515)

```diff
-       } = (0, UK.C)(), aK = wK.loadout, AK = Iw();
+       } = (0, Hw.I)(), Kw = dw.loadout, ow = Pd();
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1518` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1518) · [Before (L1518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1518)

```diff
-         "aria-label": pK(`${HK}:loadoutKit`),
+         "aria-label": sw(`${fw}:loadoutKit`),
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1542` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1542) · [Before (L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1542)

```diff
-                 }), aK && (0, LK.jsx)(Kw.e, {
+                 }), Kw && (0, Ew.jsx)(dd.b, {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1566` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1566) · [Before (L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1566)

```diff
-       } = (0, UK.C)(), aK = wK.loadout, AK = aK.loadoutPerks.filter((KK => KK.loadoutPerkEquipped)), XK = Iw();
+       } = (0, Hw.I)(), Kw = dw.loadout, ow = Kw.loadoutPerks.filter((ww => ww.loadoutPerkEquipped)), vw = Pd();
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1583` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1583) · [Before (L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1583)

```diff
-             children: pK(`${HK}:loadoutPerkCount`, {
+             children: sw(`${fw}:loadoutPerkCount`, {
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1606) · [Before (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1606)

```diff
-                 children: iK ? iK.loadoutPerkName : pK(`${HK}:loadoutPerkSocketEmpty`)
+                 children: xw ? xw.loadoutPerkName : sw(`${fw}:loadoutPerkSocketEmpty`)
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1628` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1628) · [Before (L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1628)

```diff
-       } = (0, UK.C)();
+       } = (0, Hw.I)();
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1640) · [Before (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1640)

```diff
-           children: WK(`${HK}:loadoutEquippedBadge`)
+           children: Cw(`${fw}:loadoutEquippedBadge`)
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1643-L1644` → after: `L1643-L1644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1643-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1643-L1644) · [Before (L1643-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1643-L1644)

```diff
-           children: WK(`${HK}:loadoutLocked`)
-         }), !AK && (0, LK.jsx)(Kw.e, {
+           children: Cw(`${fw}:loadoutLocked`)
+         }), !ow && (0, Ew.jsx)(dd.b, {
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1668) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1668)

```diff
-           buttonRef: aK("Lj", KK.loadoutPerkId),
+           buttonRef: Kw("QD", ww.loadoutPerkId),
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1685) · [Before (L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1685)

```diff
-           buttonRef: aK("Lj", KK.loadoutOptionId),
+           buttonRef: Kw("QD", ww.loadoutOptionId),
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1710)

```diff
-       const iK = (0, WK.i)(sw, wK.getSnapshot()),
+       const xw = (0, Cw.j)(Dd, dw.getSnapshot()),
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1713` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1713) · [Before (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1713)

```diff
-         } = (0, UK.C)();
+         } = (0, Hw.I)();
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1722) · [Before (L1722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1722)

```diff
-           title: pK(`${HK}:loadoutTitle`),
+           title: sw(`${fw}:loadoutTitle`),
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1731-L1732` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1731-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1731-L1732) · [Before (L1731-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1731-L1732)

```diff
-               children: pK(`${HK}:loadoutRadioBadge`)
-             }), null !== aK && pK(`${HK}:${aK.loadoutNoticeKey}`, {
+               children: sw(`${fw}:loadoutRadioBadge`)
+             }), null !== Kw && sw(`${fw}:${Kw.loadoutNoticeKey}`, {
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1734` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1734) · [Before (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1734)

```diff
-               tier: (0, BK.A)(aK.loadoutNoticeTier),
+               tier: (0, wd.D)(Kw.loadoutNoticeTier),
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1786) · [Before (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1786)

```diff
-           return KK.locatorEntryArmed === iK ? KK : {
+           return ww.locatorEntryArmed === xw ? ww : {
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1821` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1821) · [Before (L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1821)

```diff
-         return (null !== (wK = iK.find((KK => KK.locatorEntryArmed))) && void 0 !== wK ? wK : iK[0]).locatorEntryId
+         return (null !== (dw = xw.find((ww => ww.locatorEntryArmed))) && void 0 !== dw ? dw : xw[0]).locatorEntryId
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1834-L1836` → after: `L1834-L1836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1834-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1834-L1836) · [Before (L1834-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1834-L1836)

```diff
-         locatorContained: `${HK}:locatorFlavourContained`,
-         locatorEncountered: `${HK}:locatorFlavourEncountered`,
-         locatorUnseen: `${HK}:locatorFlavourUnseen`
+         locatorContained: `${fw}:locatorFlavourContained`,
+         locatorEncountered: `${fw}:locatorFlavourEncountered`,
+         locatorUnseen: `${fw}:locatorFlavourUnseen`
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1840-L1841` → after: `L1840-L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1840-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1840-L1841) · [Before (L1840-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1840-L1841)

```diff
-         codexNormalOnly: `${HK}:locatorAttunedNormal`,
-         codexHardOnly: `${HK}:locatorAttunedHard`
+         codexNormalOnly: `${fw}:locatorAttunedNormal`,
+         codexHardOnly: `${fw}:locatorAttunedHard`
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1865` → after: `L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1865) · [Before (L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1865)

```diff
-       } = (0, UK.C)();
+       } = (0, Hw.I)();
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1868` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1868) · [Before (L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1868)

```diff
-         children: iK(`${HK}:locatorArmedBadge`)
+         children: xw(`${fw}:locatorArmedBadge`)
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1871` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1871) · [Before (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1871)

```diff
-         children: iK(`${HK}:locatorOwnedBadge`)
+         children: xw(`${fw}:locatorOwnedBadge`)
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1897` → after: `L1897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1897) · [Before (L1897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1897)

```diff
-       } = (0, UK.C)(), AK = pK.locatorEntryId, XK = wK.locators.locatorEntries.find((KK => KK.locatorEntryArmed && KK !== pK));
+       } = (0, Hw.I)(), ow = sw.locatorEntryId, vw = dw.locators.locatorEntries.find((ww => ww.locatorEntryArmed && ww !== sw));
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1900` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1900) · [Before (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1900)

```diff
-         children: [pK.locatorEntryArmed && (0, LK.jsx)(jK._, {
+         children: [sw.locatorEntryArmed && (0, Ew.jsx)(Dw.Y, {
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1905` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1905) · [Before (L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1905)

```diff
-           children: aK(`${HK}:locatorDisarm`)
+           children: Kw(`${fw}:locatorDisarm`)
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1911` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1911) · [Before (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1911)

```diff
-           children: aK(`${HK}:locatorArm`)
+           children: Kw(`${fw}:locatorArm`)
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1917) · [Before (L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1917)

```diff
-           }), (0, LK.jsx)(jK.k, {
+           }), (0, Ew.jsx)(Dw.m, {
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1922) · [Before (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1922)

```diff
-             children: aK(`${HK}:locatorBuy`)
+             children: Kw(`${fw}:locatorBuy`)
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1926) · [Before (L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1926)

```diff
-           children: aK(`${HK}:locatorReplacesHint`, {
+           children: Kw(`${fw}:locatorReplacesHint`, {
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1953) · [Before (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1953)

```diff
-       } = (0, UK.C)(), AK = lw[pK.locatorEntryDifficulty];
+       } = (0, Hw.I)(), ow = gd[sw.locatorEntryDifficulty];
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1964) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1964)

```diff
-             name: aK(`${HK}:locatorName`, {
+             name: Kw(`${fw}:locatorName`, {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1972` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1972) · [Before (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1972)

```diff
-             children: aK(pK.locatorEntryArmed ? `${HK}:locatorFlavourArmed` : kw[pK.locatorEntryStanding])
+             children: Kw(sw.locatorEntryArmed ? `${fw}:locatorFlavourArmed` : Ld[sw.locatorEntryStanding])
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1978` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1978) · [Before (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1978)

```diff
-             children: aK(`${HK}:locatorUsage`)
+             children: Kw(`${fw}:locatorUsage`)
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1992` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1992) · [Before (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1992)

```diff
-       const iK = (0, WK.i)(Gw, wK.getSnapshot()),
+       const xw = (0, Cw.j)(Xd, dw.getSnapshot()),
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1995` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1995) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1995)

```diff
-         } = (0, UK.C)(),
+         } = (0, Hw.I)(),
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2003` → after: `L2003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2003) · [Before (L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2003)

```diff
-         title: pK(`${HK}:locatorTitle`),
+         title: sw(`${fw}:locatorTitle`),
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2013-L2014` → after: `L2013-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2013-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2013-L2014) · [Before (L2013-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2013-L2014)

```diff
-             children: pK(`${HK}:locatorKeeperName`)
-           }), null !== XK && pK(`${HK}:${XK.locatorNoticeKey}`, {
+             children: sw(`${fw}:locatorKeeperName`)
+           }), null !== vw && sw(`${fw}:${vw.locatorNoticeKey}`, {
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2065` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2065) · [Before (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2065)

```diff
-     var Vi = iK(45804);
+     var Wx = xw(45842);
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2076` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2076) · [Before (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2076)

```diff
-         }), Vi.c), this.sendMessageToServer(KK), this.notify(), !0)
+         }), Wx.b), this.sendMessageToServer(ww), this.notify(), !0)
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2093` → after: `L2093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2093) · [Before (L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2093)

```diff
-     var Qi = iK(66411);
+     var Cx = xw(65996);
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2115) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2115)

```diff
-           KK && (0, VK.l)()
+           ww && (0, Ow.n)()
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2121` → after: `L2121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2121) · [Before (L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2121)

```diff
-           XK.m.OU(sw, KK, !0)
+           vw.m.Mb(Dd, ww, !0)
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2124` → after: `L2124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2124) · [Before (L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2124)

```diff
-           XK.m.OU(oK, KK, !0)
+           vw.m.Mb(rw, ww, !0)
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2127` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2127) · [Before (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2127)

```diff
-           XK.m.OU(Gw, KK, !0)
+           vw.m.Mb(Xd, ww, !0)
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2132` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2132) · [Before (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2132)

```diff
-           KK = wK, iK = (0, VK.R)(null, {
+           ww = dw, xw = (0, Ow.O)(null, {
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2141` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2141) · [Before (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2141)

```diff
-           }), rK = (0, AK.f)(Ui)
+           }), Ww = (0, ow.e)(bx)
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2144` → after: `L2144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2144) · [Before (L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2144)

```diff
-           "containmentLoadout" === KK ? sK.BU(wK) : "containmentLoadoutClose" === KK ? sK.isOpen() && (sK.close(), (0, VK.k)()) : "containmentCodex" === KK ? jK.BU(wK) : "containmentLocator" === KK && tK.BU(wK)
+           "containmentLoadout" === ww ? mw.qb(dw) : "containmentLoadoutClose" === ww ? mw.isOpen() && (mw.close(), (0, Ow.m)()) : "containmentCodex" === ww ? Dw.qb(dw) : "containmentLocator" === ww && Yw.qb(dw)
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2146-L2147` → after: `L2146-L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2146-L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2146-L2147) · [Before (L2146-L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2146-L2147)

```diff
-         wv: () => {
-           wK || aK.e.get("loadingOverlayVisible") || (wK = !0, KK.sendMessageToServer("containmentEntered", null))
+         rb: () => {
+           dw || Kw.c.get("loadingOverlayVisible") || (dw = !0, ww.sendMessageToServer("containmentEntered", null))
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2158` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2158) · [Before (L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2158)

```diff
-   39573: (KK, wK, iK) => {
+   39644: (ww, dw, xw) => {
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2160` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2160) · [Before (L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2160)

```diff
-       C: () => DK,
+       B: () => jw,
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2169` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2165) · [Before (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2169)

```diff
-       j: () => VK,
+       k: () => Aw,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2171` → after: `L2167-L2170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2167-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2167-L2170) · [Before (L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2171)

```diff
-       r: () => hK,
+       p: () => Pw,
+       q: () => aw,
+       t: () => iw,
+       u: () => fw,
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2173` → after: `L2172-L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2172-L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2172-L2173) · [Before (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2173)

```diff
-       y: () => JK
+       y: () => qw,
+       z: () => uw
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2175` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2175) · [Before (L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2175)

```diff
-     var pK = iK(36);
+     var sw = xw(30);
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2210)

```diff
-         const KK = pK.f.getItem(QK);
+         const ww = sw.k.getItem(Sw);
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2217` → after: `L2217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2217) · [Before (L2217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2217)

```diff
-           ..."object" === typeof KK && null !== KK ? KK : {}
+           ..."object" === typeof ww && null !== ww ? ww : {}
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2228` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2228) · [Before (L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2228)

```diff
-       }, pK.f.setItem(QK, vK))
+       }, sw.k.setItem(Sw, bw))
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2232` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2232) · [Before (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2232)

```diff
-       return "docsOverview" === KK ? AK : "aiHelperOverview" === KK ? XK : sK ? aK[sK] : []
+       return "docsOverview" === ww ? ow : "aiHelperOverview" === ww ? vw : mw ? Kw[mw] : []
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2246` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2246) · [Before (L2246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2246)

```diff
-           return RK ? RK.name === KK : "welcome" === KK
+           return tw ? tw.name === ww : "welcome" === ww
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2255` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2255) · [Before (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2255)

```diff
-       return null !== (wK = gK(KK).find((wK => HK(KK, wK)))) && void 0 !== wK ? wK : null
+       return null !== (dw = Pw(ww).find((dw => fw(ww, dw)))) && void 0 !== dw ? dw : null
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2307` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2307) · [Before (L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2307)

```diff
-       const iK = wK ? KK : sK === KK ? null : sK;
+       const xw = dw ? ww : mw === ww ? null : mw;
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2321` → after: `L2321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2321) · [Before (L2321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2321)

```diff
-   66279: (KK, wK, iK) => {
+   65867: (ww, dw, xw) => {
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2323-L2344` → after: `L2323-L2344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2323-L2344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2323-L2344) · [Before (L2323-L2344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2323-L2344)

```diff
-       "./breach-zero-uncaught.webp": 66281,
-       "./breach-zero.webp": 66288,
-       "./brood-father-uncaught.webp": 66292,
-       "./brood-father.webp": 66298,
-       "./carousel-uncaught.webp": 66306,
-       "./carousel.webp": 66311,
-       "./deadlock-uncaught.webp": 66315,
-       "./deadlock.webp": 66323,
-       "./doom-warlord-uncaught.webp": 66326,
-       "./doom-warlord.webp": 66335,
-       "./frost-revenant-uncaught.webp": 66339,
-       "./frost-revenant.webp": 66344,
-       "./hollow-choir-uncaught.webp": 66350,
-       "./hollow-choir.webp": 66352,
-       "./magma-warden-uncaught.webp": 66357,
-       "./magma-warden.webp": 66361,
- ... (6 more removed lines; see GitHub link above)
+       "./breach-zero-uncaught.webp": 65870,
+       "./breach-zero.webp": 65879,
+       "./brood-father-uncaught.webp": 65886,
+       "./brood-father.webp": 65892,
+       "./carousel-uncaught.webp": 65897,
+       "./carousel.webp": 65904,
+       "./deadlock-uncaught.webp": 65908,
+       "./deadlock.webp": 65911,
+       "./doom-warlord-uncaught.webp": 65914,
+       "./doom-warlord.webp": 65922,
+       "./frost-revenant-uncaught.webp": 65924,
+       "./frost-revenant.webp": 65927,
+       "./hollow-choir-uncaught.webp": 65935,
+       "./hollow-choir.webp": 65939,
+       "./magma-warden-uncaught.webp": 65942,
+       "./magma-warden.webp": 65949,
+ ... (6 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2361) · [Before (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2361)

```diff
-     }, aK.resolve = AK, KK.exports = aK, aK.id = 66279
+     }, Kw.resolve = ow, ww.exports = Kw, Kw.id = 65867
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2363` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2363) · [Before (L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2363)

```diff
-   66281: (KK, wK, iK) => {
+   65870: (ww, dw, xw) => {
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2366` → after: `L2366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2366) · [Before (L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2366)

```diff
-   66288: (KK, wK, iK) => {
+   65879: (ww, dw, xw) => {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2369` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2369) · [Before (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2369)

```diff
-   66292: (KK, wK, iK) => {
+   65886: (ww, dw, xw) => {
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2372` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2372) · [Before (L2372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2372)

```diff
-   66298: (KK, wK, iK) => {
+   65892: (ww, dw, xw) => {
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2375` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2375) · [Before (L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2375)

```diff
-   66306: (KK, wK, iK) => {
+   65897: (ww, dw, xw) => {
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2378) · [Before (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2378)

```diff
-   66311: (KK, wK, iK) => {
+   65904: (ww, dw, xw) => {
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2381` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2381) · [Before (L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2381)

```diff
-   66315: (KK, wK, iK) => {
+   65908: (ww, dw, xw) => {
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2384) · [Before (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2384)

```diff
-   66323: (KK, wK, iK) => {
+   65911: (ww, dw, xw) => {
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2387) · [Before (L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2387)

```diff
-   66326: (KK, wK, iK) => {
+   65914: (ww, dw, xw) => {
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2390` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2390) · [Before (L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2390)

```diff
-   66335: (KK, wK, iK) => {
+   65922: (ww, dw, xw) => {
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2393` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2393) · [Before (L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2393)

```diff
-   66339: (KK, wK, iK) => {
+   65924: (ww, dw, xw) => {
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2396` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2396) · [Before (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2396)

```diff
-   66344: (KK, wK, iK) => {
+   65927: (ww, dw, xw) => {
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2399) · [Before (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2399)

```diff
-   66350: (KK, wK, iK) => {
+   65935: (ww, dw, xw) => {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2402) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2402)

```diff
-   66352: (KK, wK, iK) => {
+   65939: (ww, dw, xw) => {
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2405` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2405) · [Before (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2405)

```diff
-   66357: (KK, wK, iK) => {
+   65942: (ww, dw, xw) => {
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2408` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2408) · [Before (L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2408)

```diff
-   66361: (KK, wK, iK) => {
+   65949: (ww, dw, xw) => {
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2411` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2411) · [Before (L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2411)

```diff
-   66366: (KK, wK, iK) => {
+   65953: (ww, dw, xw) => {
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2414` → after: `L2414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2414) · [Before (L2414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2414)

```diff
-   66373: (KK, wK, iK) => {
+   65956: (ww, dw, xw) => {
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2417` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2417) · [Before (L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2417)

```diff
-   66381: (KK, wK, iK) => {
+   65964: (ww, dw, xw) => {
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2420` → after: `L2420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2420) · [Before (L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2420)

```diff
-   66388: (KK, wK, iK) => {
+   65971: (ww, dw, xw) => {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2423` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2423) · [Before (L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2423)

```diff
-   66396: (KK, wK, iK) => {
+   65976: (ww, dw, xw) => {
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2426) · [Before (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2426)

```diff
-   66404: (KK, wK, iK) => {
+   65985: (ww, dw, xw) => {
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2429) · [Before (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2429)

```diff
-   66411: KK => {
+   65996: ww => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4)

```diff
-   66418: (KK, wK, iK) => {
+   66001: (ww, dw, xw) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4)

```diff
-   66423: (KK, wK, iK) => {
+   66003: (ww, dw, xw) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (116 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4)

```diff
-   42830: (KK, wK, iK) => {
+   42888: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L6-L7)

```diff
-       c: () => RK,
-       g: () => PK,
+       e: () => tw,
+       h: () => nw,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L9-L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L9) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L9-L10)

```diff
-       k: () => YK,
-       o: () => vK,
+       m: () => Iw,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L11-L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L12)

```diff
-       r: () => cK
+       t: () => Vw,
+       v: () => Mw
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22)

```diff
-     var pK = iK(39786),
-       aK = iK(5036),
-       AK = iK(5038),
-       XK = iK(13716),
-       VK = iK(1966),
-       rK = iK(7344),
-       QK = iK(59),
-       WK = iK(78),
-       UK = iK(1368);
+     var sw = xw(39867),
+       Kw = xw(5027),
+       ow = xw(5035),
+       vw = xw(13466),
+       Ow = xw(2038),
+       Ww = xw(7286),
+       Sw = xw(66),
+       Cw = xw(77),
+       Hw = xw(1446);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26)

```diff
-       return (0, VK.i)(aK.f, (0, aK.z)()), (0, UK.jsx)(UK.Fragment, {
+       return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36)

```diff
-       (0, VK.i)(aK.f, (0, aK.z)());
+       (0, Ow.j)(Kw.e, (0, Kw.z)());
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41)

```diff
-         iK || (null === rK || void 0 === rK || null === (KK = rK.onClose) || void 0 === KK || KK.call(rK), (0, AK.h)())
-       }), [iK, rK]), (0, QK.useEffect)((() => iK ? (0, XK.e)(AK.o, AK.c) : void 0), [iK]), (0, UK.jsx)(pK.c, {
+         xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
+       }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L51)

```diff
-       return wK || (wK = new rK.b, jK.set(KK, wK)), wK
+       return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61)

```diff
-         id: `clientGameHud-${wK}`,
+         id: `clientGameHud-${dw}`,
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69)

```diff
-       return (0, rK.e)(tK(KK))
+       return (0, Ww.f)(Yw(ww))
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L80)

```diff
-     const uK = new rK.b;
+     const Vw = new Ww.e;
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83)

```diff
-       const KK = (0, rK.e)(uK);
+       const ww = (0, Ww.f)(Vw);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87)

```diff
-           "--top-hud-floor": `${KK}px`
+           "--top-hud-floor": `${ww}px`
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95)

```diff
-   39786: (KK, wK, iK) => {
+   39867: (ww, dw, xw) => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100)

```diff
-     var pK = iK(7706),
-       aK = iK(7692);
+     var sw = xw(7630),
+       Kw = xw(7617);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111)

```diff
-       return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
+       return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114)

```diff
-   42840: (KK, wK, iK) => {
+   42896: (ww, dw, xw) => {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L116)

```diff
-       e: () => XK,
+       d: () => vw,
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L118)

```diff
-       j: () => AK
+       l: () => ow
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L120) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L120)

```diff
-     var pK = iK(59);
+     var sw = xw(66);
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L131)

```diff
-       return `${Math.floor(KK/60)}:${String(KK%60).padStart(2,"0")}`
+       return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L140) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L140)

```diff
-           iK((wK => (null === wK || void 0 === wK ? void 0 : wK.endsAt) === KK && wK.value === pK ? wK : {
+           xw((dw => (null === dw || void 0 === dw ? void 0 : dw.endsAt) === ww && dw.value === sw ? dw : {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L159)

```diff
-   42857: (KK, wK, iK) => {
+   42921: (ww, dw, xw) => {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L161) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L161)

```diff
-       e: () => aK
+       d: () => Kw
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L188)

```diff
-   13716: (KK, wK, iK) => {
+   13466: (ww, dw, xw) => {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L191) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L191)

```diff
-       e: () => aK
+       f: () => Kw
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L208)

```diff
-   66449: (KK, wK, iK) => {
+   66037: (ww, dw, xw) => {
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L214) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L214)

```diff
-       } = iK, XK = null !== (pK = KK.text) && void 0 !== pK ? pK : KK, VK = (XK.x / 100 - .5) * aK, rK = (XK.y / 100 - .5) * AK, QK = aK / 2 - wK.x;
+       } = xw, vw = null !== (sw = ww.text) && void 0 !== sw ? sw : ww, Ow = (vw.x / 100 - .5) * Kw, Ww = (vw.y / 100 - .5) * ow, Sw = Kw / 2 - dw.x;
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L219)

```diff
-       const WK = Math.min(0 === VK ? 1 / 0 : QK / Math.abs(VK), rK > 0 ? (AK / 2 - wK.bottom) / rK : rK < 0 ? (wK.top - AK / 2) / rK : 1 / 0);
+       const Cw = Math.min(0 === Ow ? 1 / 0 : Sw / Math.abs(Ow), Ww > 0 ? (ow / 2 - dw.bottom) / Ww : Ww < 0 ? (dw.top - ow / 2) / Ww : 1 / 0);
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L229)

```diff
-       d: () => pK
+       e: () => sw
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L232)

```diff
-   66111: (KK, wK, iK) => {
+   65709: (ww, dw, xw) => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L234)

```diff
-       e: () => aK
+       c: () => Kw
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L240)

```diff
-       return 0 !== wK && Math.abs(iK - wK) < pK ? wK : iK
+       return 0 !== dw && Math.abs(xw - dw) < sw ? dw : xw
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L243) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L243)

```diff
-   66442: (KK, wK, iK) => {
+   66029: (ww, dw, xw) => {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L245)

```diff
-       c: () => rK
+       d: () => Ww
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L247-L251` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L247-L251) · [Before (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L247-L251)

```diff
-     var pK = iK(42857),
-       aK = iK(1496),
-       AK = iK(1538),
-       XK = iK(66215),
-       VK = iK(66449);
+     var sw = xw(42921),
+       Kw = xw(1567),
+       ow = xw(1619),
+       vw = xw(65793),
+       Ow = xw(66037);
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L258) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L258)

```diff
-         }, this.render = null, this.Ij = !1, this.Mq = () => {
+         }, this.render = null, this.kD = !1, this.mV = () => {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263)

```diff
-         }, window.addEventListener("resize", this.Mq), null === (iK = window.visualViewport) || void 0 === iK || iK.addEventListener("resize", this.Mq)
+         }, window.addEventListener("resize", this.mV), null === (xw = window.visualViewport) || void 0 === xw || xw.addEventListener("resize", this.mV)
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L270)

```diff
-           null === (pK = this.markers.get(KK)) || void 0 === pK || pK.stopObserving(), this.markers.delete(KK), wK && !this.Ij ? (this.markers.set(KK, this.mount(wK)), this.refs.set(KK, iK)) : this.refs.delete(KK)
+           null === (sw = this.markers.get(ww)) || void 0 === sw || sw.stopObserving(), this.markers.delete(ww), dw && !this.kD ? (this.markers.set(ww, this.mount(dw)), this.refs.set(ww, xw)) : this.refs.delete(ww)
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L282)

```diff
-         AK && (AK.target ??= [0, 0, 0], AK.target[0] = wK, AK.target[1] = iK, AK.target[2] = pK, this.place(AK), this.Ra(AK, aK && Math.hypot(wK - aK[0], iK - aK[1], pK - aK[2])))
+         ow && (ow.target ??= [0, 0, 0], ow.target[0] = dw, ow.target[1] = xw, ow.target[2] = sw, this.place(ow), this.jK(ow, Kw && Math.hypot(dw - Kw[0], xw - Kw[1], sw - Kw[2])))
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290)

```diff
-         this.Ij = !0, window.removeEventListener("resize", this.Mq), null === (KK = window.visualViewport) || void 0 === KK || KK.removeEventListener("resize", this.Mq);
+         this.kD = !0, window.removeEventListener("resize", this.mV), null === (ww = window.visualViewport) || void 0 === ww || ww.removeEventListener("resize", this.mV);
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L307-L308) · [Before (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L307-L308)

```diff
-           rK = null !== AK && void 0 !== AK ? AK : wK.projectWorldPosToScreenPos(KK.target),
-           QK = (0, VK.d)({
+           Ww = null !== ow && void 0 !== ow ? ow : dw.projectWorldPosToScreenPos(ww.target),
+           Sw = (0, Ow.e)({
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L318) · [Before (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L318)

```diff
-         (null === KK.metres || (0, pK.e)(wK, KK.metres, KK.metresShownAt)) && (KK.metres = Math.round(wK), KK.metresShownAt = iK, KK.distance.textContent = (0, aK.z)(AK.g.get().getCurrentLanguageCode(), this.distanceKey, {
+         (null === ww.metres || (0, sw.d)(dw, ww.metres, ww.metresShownAt)) && (ww.metres = Math.round(dw), ww.metresShownAt = xw, ww.distance.textContent = (0, Kw.D)(ow.f.get().getCurrentLanguageCode(), this.distanceKey, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L353)

```diff
-   66425: (KK, wK, iK) => {
+   66012: (ww, dw, xw) => {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L358-L364` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L358-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358-L364) · [Before (L358-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358-L364)

```diff
-     var aK = iK(59),
-       AK = iK(5036),
-       XK = iK(66431),
-       VK = iK(10583),
-       rK = iK(42844),
-       QK = iK(2477),
-       WK = iK(29);
+     var Kw = xw(66),
+       ow = xw(5027),
+       vw = xw(66019),
+       Ow = xw(10386),
+       Ww = xw(42899),
+       Sw = xw(2579),
+       Cw = xw(17);
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L458)

```diff
-         for (let XK = 0; XK < 4; XK++) iK.push((aK = XK * wK + .35, AK = (XK + 1) * wK - .35, tK(`M${vK+(pK=6+KK)*Math.cos(aK)} ${vK+pK*Math.sin(aK)} A${pK} ${pK} 0 0 1 ${vK+pK*Math.cos(AK)} ${vK+pK*Math.sin(AK)}`, 2)));
+         for (let vw = 0; vw < 4; vw++) xw.push((Kw = vw * dw + .35, ow = (vw + 1) * dw - .35, Yw(`M${bw+(sw=6+ww)*Math.cos(Kw)} ${bw+sw*Math.sin(Kw)} A${sw} ${sw} 0 0 1 ${bw+sw*Math.cos(ow)} ${bw+sw*Math.sin(ow)}`, 2)));
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L463) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L463)

```diff
-       marksman: KK => [tK(`M${26-KK/2} ${39+KK/2} L32 33 L${38+KK/2} ${39+KK/2}`, 2), sK(14 - KK, vK, 24 - KK, vK, 1.5), sK(40 + KK, vK, 50 + KK, vK, 1.5), sK(14 - KK, 30, 14 - KK, 34, 1.5), sK(50 + KK, 30, 50 + KK, 34, 1.5)],
+       marksman: ww => [Yw(`M${26-ww/2} ${39+ww/2} L32 33 L${38+ww/2} ${39+ww/2}`, 2), mw(14 - ww, bw, 24 - ww, bw, 1.5), mw(40 + ww, bw, 50 + ww, bw, 1.5), mw(14 - ww, 30, 14 - ww, 34, 1.5), mw(50 + ww, 30, 50 + ww, 34, 1.5)],
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L472) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L472)

```diff
-           ]) iK.push(tK(`M${vK+pK*wK} ${vK+aK*(wK-5)} L${vK+pK*wK} ${vK+aK*wK} L${vK+pK*(wK-5)} ${vK+aK*wK}`, 2));
+           ]) xw.push(Yw(`M${bw+sw*dw} ${bw+Kw*(dw-5)} L${bw+sw*dw} ${bw+Kw*dw} L${bw+sw*(dw-5)} ${bw+Kw*dw}`, 2));
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L485-L487` → after: `L485-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L485-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L485-L487) · [Before (L485-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L485-L487)

```diff
-       } = KK, aK = `<${wK}`;
-       for (const [AK, XK] of Object.entries(iK)) aK += ` ${AK}="${XK}"`;
-       return void 0 === pK ? `${aK}/>` : `${aK}>${pK}</${wK}>`
+       } = ww, Kw = `<${dw}`;
+       for (const [ow, vw] of Object.entries(xw)) Kw += ` ${ow}="${vw}"`;
+       return void 0 === sw ? `${Kw}/>` : `${Kw}>${sw}</${dw}>`
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L512) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L512)

```diff
-         } = this, AK = aK.isAlive(this.localPlayerId) && null !== (iK = null === (pK = aK.vy(this.localPlayerId)) || void 0 === pK ? void 0 : pK.name) && void 0 !== iK ? iK : null, XK = (VK = AK) && UK[VK] || null;
+         } = this, ow = Kw.isAlive(this.localPlayerId) && null !== (xw = null === (sw = Kw.Lk(this.localPlayerId)) || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : null, vw = (Ow = ow) && Hw[Ow] || null;
```
