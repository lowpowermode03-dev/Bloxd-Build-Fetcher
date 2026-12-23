# Changed — Bundle Modifications Report (Part 108 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `108 / 199` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 107](part-107.md) · [Part 109 →](part-109.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (2891 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1138. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13950-L13955` → after: `L13966-L13971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R13966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L13966-L13971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L13966-L13971) · [Before (L13950-L13955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13950-L13955)

```diff
-         function Pg(kk, mk) {
-           var Gk, Qk, hk, ck, xk;
-           const Hk = null === (Gk = kk[mk.event]) || void 0 === Gk ? void 0 : Gk.trim(),
-             Jk = -1 === mk.value ? "" : null !== (Qk = null === (hk = kk[mk.value]) || void 0 === hk ? void 0 : hk.trim()) && void 0 !== Qk ? Qk : "",
-             dk = new RegExp(`^(${Ug})\\b`).exec(null !== (ck = null === (xk = kk[mk.players]) || void 0 === xk ? void 0 : xk.trim()) && void 0 !== ck ? ck : "");
-           return void 0 === Hk || "" === Hk || null === dk ? null : [og(dk[1]), "" === Jk ? Hk : `${Hk}: ${Jk}`]
+         function Ag(VV, GV) {
+           var FV, kV, iV, lV, fV;
+           const KV = null === (FV = VV[GV.event]) || void 0 === FV ? void 0 : FV.trim(),
+             yV = -1 === GV.value ? "" : null !== (kV = null === (iV = VV[GV.value]) || void 0 === iV ? void 0 : iV.trim()) && void 0 !== kV ? kV : "",
+             IV = new RegExp(`^(${eg})\\b`).exec(null !== (lV = null === (fV = VV[GV.players]) || void 0 === fV ? void 0 : fV.trim()) && void 0 !== lV ? lV : "");
+           return void 0 === KV || "" === KV || null === IV ? null : [tg(IV[1]), "" === yV ? KV : `${KV}: ${yV}`]
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13958-L13965` → after: `L13974-L13981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R13974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L13974-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L13974-L13981) · [Before (L13958-L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13958-L13965)

```diff
-         function Lg(kk) {
-           const mk = new Map,
-             Gk = new Map,
-             Qk = new Set,
-             hk = (kk, mk) => {
-               var Qk;
-               const hk = null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [];
-               hk.includes(mk) || Gk.set(kk, [...hk, mk])
+         function Tg(VV) {
+           const GV = new Map,
+             FV = new Map,
+             kV = new Set,
+             iV = (VV, GV) => {
+               var kV;
+               const iV = null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [];
+               iV.includes(GV) || FV.set(VV, [...iV, GV])
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13967-L13968` → after: `L13983-L13984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R13983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L13983-L13984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L13983-L13984) · [Before (L13967-L13968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13967-L13968)

```diff
-             ck = kk => {
-               mk.set(`${Rg(kk.from)} > ${Rg(kk.to)}`, kk)
+             lV = VV => {
+               GV.set(`${qg(VV.from)} > ${qg(VV.to)}`, VV)
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13970-L13981` → after: `L13986-L13997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R13986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L13986-L13997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L13986-L13997) · [Before (L13970-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13970-L13981)

```diff
-           let xk = null;
-           for (const Hk of kk.split(/\r?\n/)) {
-             for (const mk of (0, Nc.g)(Hk, Cg, Nc.q)) Qk.add(Number(mk[1]));
-             if (Hk.startsWith("|")) {
-               const kk = Hk.split("|"),
-                 mk = kk.findIndex((kk => pg.test(kk))),
-                 Gk = kk.findIndex((kk => /^\s*event\s*$/i.test(kk)));
-               if (-1 !== mk && -1 !== Gk) {
-                 xk = {
-                   event: Gk,
-                   value: kk.findIndex((kk => /^\s*value\s*$/i.test(kk))),
-                   players: mk
+           let fV = null;
+           for (const KV of VV.split(/\r?\n/)) {
+             for (const GV of (0, Hl.d)(KV, Og, Hl.m)) kV.add(Number(GV[1]));
+             if (KV.startsWith("|")) {
+               const VV = KV.split("|"),
+                 GV = VV.findIndex((VV => wg.test(VV))),
+                 FV = VV.findIndex((VV => /^\s*event\s*$/i.test(VV)));
+               if (-1 !== GV && -1 !== FV) {
+                 fV = {
+                   event: FV,
+                   value: VV.findIndex((VV => /^\s*value\s*$/i.test(VV))),
+                   players: GV
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13985-L13986` → after: `L14001-L14002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14001-L14002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14001-L14002) · [Before (L13985-L13986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13985-L13986)

```diff
-               const Qk = null === xk ? null : Pg(kk, xk);
-               null !== Qk && hk(...Qk);
+               const kV = null === fV ? null : Ag(VV, fV);
+               null !== kV && iV(...kV);
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13989-L13995` → after: `L14005-L14011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14005-L14011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14005-L14011) · [Before (L13989-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13989-L13995)

```diff
-             xk = null;
-             const kk = lg.exec(Hk);
-             null !== kk && ck({
-               from: kk[1],
-               to: kk[2],
-               fromPlayers: og(kk[4]),
-               toPlayers: og(kk[3])
+             fV = null;
+             const VV = Yg.exec(KV);
+             null !== VV && lV({
+               from: VV[1],
+               to: VV[2],
+               fromPlayers: tg(VV[4]),
+               toPlayers: tg(VV[3])
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L13997-L14001` → after: `L14013-L14017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14013-L14017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14013-L14017) · [Before (L13997-L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L13997-L14001)

```diff
-             for (const mk of Hk.matchAll(gg)) ck({
-               from: mk[2],
-               to: mk[4],
-               fromPlayers: og(mk[1]),
-               toPlayers: og(mk[3])
+             for (const GV of KV.matchAll(gg)) lV({
+               from: GV[2],
+               to: GV[4],
+               fromPlayers: tg(GV[1]),
+               toPlayers: tg(GV[3])
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14003-L14005` → after: `L14019-L14021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14019-L14021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14019-L14021) · [Before (L14003-L14005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14003-L14005)

```diff
-             for (const mk of (0, Nc.t)(Hk, /\s+(?=[A-Z])/g, (0, Nc.r)(".;")))
-               if (pg.test(mk))
-                 for (const kk of mk.matchAll(qg)) hk(og(kk[2]), kk[1].trim())
+             for (const GV of (0, Hl.s)(KV, /\s+(?=[A-Z])/g, (0, Hl.q)(".;")))
+               if (wg.test(GV))
+                 for (const VV of GV.matchAll(og)) iV(tg(VV[2]), VV[1].trim())
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14008-L14039` → after: `L14024-L14055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14024-L14055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14024-L14055) · [Before (L14008-L14039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14008-L14039)

```diff
-             steps: [...mk.values()],
-             allTimeEvents: Gk,
-             ratios: Qk
-           }
-         }
- 
-         function ig(kk) {
-           const mk = (0, gJ.n)(kk).trim(),
-             Gk = mk.lastIndexOf(": ");
-           if (Gk <= 0) return [mk];
-           const Qk = mk.slice(0, Gk),
-             hk = mk.slice(Gk + 2);
-           return /^-?\d+$/.test(hk) ? [mk, ...(0, Bc.H)(Qk, hk)] : /[a-z]{3}/i.test(hk) ? [mk, hk] : [mk]
-         }
- 
-         function Ig(kk, mk) {
- ... (16 more removed lines; see GitHub link above)
+             steps: [...GV.values()],
+             allTimeEvents: FV,
+             ratios: kV
+           }
+         }
+ 
+         function cg(VV) {
+           const GV = (0, oy.k)(VV).trim(),
+             FV = GV.lastIndexOf(": ");
+           if (FV <= 0) return [GV];
+           const kV = GV.slice(0, FV),
+             iV = GV.slice(FV + 2);
+           return /^-?\d+$/.test(iV) ? [GV, ...(0, Pl.J)(kV, iV)] : /[a-z]{3}/i.test(iV) ? [GV, iV] : [GV]
+         }
+ 
+         function pg(VV, GV) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14041-L14047` → after: `L14057-L14063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14057-L14063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14057-L14063) · [Before (L14041-L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14041-L14047)

```diff
-               dk = Gk.allTimeEvents.get(Hk);
-             if (!Jk || !mk.has(Hk) || void 0 === dk) return [];
-             const Zk = kk.slice(...(0, Bc.K)(kk, ck)),
-               jk = new Set((0, Nc.g)(Zk, Tg, vg).flatMap((kk => {
-                 var Qk;
-                 const hk = og(kk[1]);
-                 return mk.has(hk) ? (null !== (Qk = Gk.allTimeEvents.get(hk)) && void 0 !== Qk ? Qk : []).map(Rg) : []
+               IV = FV.allTimeEvents.get(KV);
+             if (!yV || !GV.has(KV) || void 0 === IV) return [];
+             const dV = VV.slice(...(0, Pl.K)(VV, lV)),
+               XV = new Set((0, Hl.d)(dV, ag, Bg).flatMap((VV => {
+                 var kV;
+                 const iV = tg(VV[1]);
+                 return GV.has(iV) ? (null !== (kV = FV.allTimeEvents.get(iV)) && void 0 !== kV ? kV : []).map(qg) : []
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14049-L14052` → after: `L14065-L14068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14065-L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14065-L14068) · [Before (L14049-L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14049-L14052)

```diff
-               Mk = new Set(dk.map(Rg)),
-               nk = Gk.steps.find((kk => {
-                 const mk = Ig(Zk, kk.to) && !jk.has(Rg(kk.to));
-                 return Mk.has(Rg(kk.from)) && (mk || (0, Nc.g)(Zk, new RegExp(`${kk.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Nc.m)("\\d,")).length > 0)
+               MV = new Set(IV.map(qg)),
+               LV = FV.steps.find((VV => {
+                 const GV = pg(dV, VV.to) && !XV.has(qg(VV.to));
+                 return MV.has(qg(VV.from)) && (GV || (0, Hl.d)(dV, new RegExp(`${VV.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Hl.i)("\\d,")).length > 0)
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14054-L14057` → after: `L14070-L14073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14070-L14073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14070-L14073) · [Before (L14054-L14057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14054-L14057)

```diff
-             if (void 0 !== nk) return nk.fromPlayers === Hk ? [] : [{
-               start: ck,
-               end: xk,
-               text: nk.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== LV) return LV.fromPlayers === KV ? [] : [{
+               start: lV,
+               end: fV,
+               text: LV.fromPlayers.toLocaleString("en-US")
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14059-L14071` → after: `L14075-L14087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14075-L14087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14075-L14087) · [Before (L14059-L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14059-L14071)

```diff
-             const ek = Gk.steps.some((kk => [kk.from, kk.to].some((kk => function(kk, mk) {
-                 return ig(mk).some((mk => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,Bc.B)(mk)}(?![\\w]|\\.\\d)`, "i").test(kk)))
-               }(Zk, kk))))),
-               Xk = Gk.steps.some((kk => [kk.from, kk.to].some((kk => jk.has(Rg(kk)) && Ig(Zk, kk)))));
-             if (!ek || Xk || /\bthan\b/i.test(Zk)) return [];
-             const Uk = function(kk, mk, Gk) {
-               const Qk = kk.lastIndexOf("(", mk),
-                 hk = kk.indexOf(")", Gk);
-               if (-1 !== Qk && -1 !== hk && !kk.slice(Qk, hk).includes(")")) {
-                 const mk = Sg.exec(kk.slice(0, hk + 1));
-                 if (null !== mk && mk.index <= Qk && mk.index + mk[0].length === hk + 1) return {
-                   start: mk.index,
-                   end: hk + 1,
+             const jV = FV.steps.some((VV => [VV.from, VV.to].some((VV => function(VV, GV) {
+                 return cg(GV).some((GV => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,Pl.C)(GV)}(?![\\w]|\\.\\d)`, "i").test(VV)))
+               }(dV, VV))))),
+               RV = FV.steps.some((VV => [VV.from, VV.to].some((VV => XV.has(qg(VV)) && pg(dV, VV)))));
+             if (!jV || RV || /\bthan\b/i.test(dV)) return [];
+             const eV = function(VV, GV, FV) {
+               const kV = VV.lastIndexOf("(", GV),
+                 iV = VV.indexOf(")", FV);
+               if (-1 !== kV && -1 !== iV && !VV.slice(kV, iV).includes(")")) {
+                 const GV = mg.exec(VV.slice(0, iV + 1));
+                 if (null !== GV && GV.index <= kV && GV.index + GV[0].length === iV + 1) return {
+                   start: GV.index,
+                   end: iV + 1,
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14075-L14084` → after: `L14091-L14100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14091-L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14091-L14100) · [Before (L14075-L14084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14075-L14084)

```diff
-               if (!ug.test(kk.slice(Gk))) return null;
-               const ck = Dg.exec(kk.slice(0, mk)),
-                 xk = null === ck ? mk : ck.index,
-                 Hk = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(kk.slice(0, xk)),
-                 Jk = kk.slice(Gk).replace(/^\s+(?:of\s+)?/i, ""),
-                 dk = kk.length - Jk.length;
-               return Hk ? {
-                 start: xk,
-                 end: dk + 1,
-                 text: Jk.charAt(0).toUpperCase()
+               if (!Dg.test(VV.slice(FV))) return null;
+               const lV = Cg.exec(VV.slice(0, GV)),
+                 fV = null === lV ? GV : lV.index,
+                 KV = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(VV.slice(0, fV)),
+                 yV = VV.slice(FV).replace(/^\s+(?:of\s+)?/i, ""),
+                 IV = VV.length - yV.length;
+               return KV ? {
+                 start: fV,
+                 end: IV + 1,
+                 text: yV.charAt(0).toUpperCase()
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14086-L14087` → after: `L14102-L14103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14102-L14103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14102-L14103) · [Before (L14086-L14087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14086-L14087)

```diff
-                 start: xk,
-                 end: dk,
+                 start: fV,
+                 end: IV,
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14090-L14091` → after: `L14106-L14107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14106-L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14106-L14107) · [Before (L14090-L14091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14090-L14091)

```diff
-             }(kk, ck, xk);
-             return null === Uk ? [] : [Uk]
+             }(VV, lV, fV);
+             return null === eV ? [] : [eV]
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14094` → after: `L14110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14110) · [Before (L14094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14094)

```diff
-         const wg = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+         const Jg = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14097-L14104` → after: `L14113-L14120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14113-L14120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14113-L14120) · [Before (L14097-L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14097-L14104)

```diff
-         function Yg(kk, mk, Gk) {
-           return 0 === mk.ratios.size ? [] : (0, Nc.g)(kk, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Nc.q).flatMap((Qk => {
-             var hk;
-             const ck = Qk.index + Qk[0].length,
-               xk = wg.exec(kk.slice(ck)),
-               Hk = Gk.every((kk => {
-                 let [mk, Gk] = kk;
-                 return Gk <= Qk.index || mk >= ck
+         function ug(VV, GV, FV) {
+           return 0 === GV.ratios.size ? [] : (0, Hl.d)(VV, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Hl.m).flatMap((kV => {
+             var iV;
+             const lV = kV.index + kV[0].length,
+               fV = Jg.exec(VV.slice(lV)),
+               KV = FV.every((VV => {
+                 let [GV, FV] = VV;
+                 return FV <= kV.index || GV >= lV
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14106-L14111` → after: `L14122-L14127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14122-L14127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14122-L14127) · [Before (L14106-L14111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14106-L14111)

```diff
-             if (null === xk || !Hk || !mk.ratios.has(Number(Qk[1]))) return [];
-             const Jk = null !== (hk = xk[2]) && void 0 !== hk ? hk : "";
-             return ("" === Jk || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Jk)) && ("" !== Jk || Eg.test(kk.slice(Math.max(0, Qk.index - 80), Qk.index))) ? [{
-               start: ck,
-               end: ck + xk[0].length,
-               text: `${xk[1]}as many${Jk} as`
+             if (null === fV || !KV || !GV.ratios.has(Number(kV[1]))) return [];
+             const yV = null !== (iV = fV[2]) && void 0 !== iV ? iV : "";
+             return ("" === yV || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(yV)) && ("" !== yV || Eg.test(VV.slice(Math.max(0, kV.index - 80), kV.index))) ? [{
+               start: lV,
+               end: lV + fV[0].length,
+               text: `${fV[1]}as many${yV} as`
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14115-L14141` → after: `L14131-L14157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14131-L14157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14131-L14157) · [Before (L14115-L14141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14115-L14141)

```diff
-         const Og = 50,
-           Kg = lJ,
-           bg = 3,
-           tg = .1,
-           Bg = .05,
-           Ng = 2,
-           Wg = 7,
-           Vg = 7,
-           zg = 14,
-           Ag = 7,
-           yg = 2;
- 
-         function Fg(kk) {
-           var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk;
-           const nk = Cn(kk),
-             ek = kk.stats,
- ... (11 more removed lines; see GitHub link above)
+         const rg = 50,
+           Zg = Oy,
+           Wg = 3,
+           vg = .1,
+           Sg = .05,
+           Pg = 2,
+           Hg = 7,
+           ng = 7,
+           xg = 14,
+           sg = 7,
+           Ng = 2;
+ 
+         function zg(VV) {
+           var GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV;
+           const LV = qL(VV),
+             jV = VV.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14143-L14144` → after: `L14159-L14160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14159-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14159-L14160) · [Before (L14143-L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14143-L14144)

```diff
-               isBranch: !kk.isChain,
-               isOrLater: kk.isOrLater,
+               isBranch: !VV.isChain,
+               isOrLater: VV.isOrLater,
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14147-L14155` → after: `L14163-L14171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14163-L14171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14163-L14171) · [Before (L14147-L14155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14147-L14155)

```diff
-             Ck = nk.progressions.flatMap((kk => {
-               const mk = mk => (0, gJ.j)(kk.eventType, mk);
-               return kk.steps.flatMap((Gk => Gk.reached !== Gk.to.players ? [] : [{
-                 from: mk(Gk.from.value),
-                 to: mk(Gk.to.value),
-                 fromPlayers: Gk.from.players,
-                 toPlayers: Gk.to.players,
-                 share: 100 * Gk.share,
-                 group: `${kk.gameCategory}/${kk.eventType}`,
+             OV = LV.progressions.flatMap((VV => {
+               const GV = GV => (0, oy.i)(VV.eventType, GV);
+               return VV.steps.flatMap((FV => FV.reached !== FV.to.players ? [] : [{
+                 from: GV(FV.from.value),
+                 to: GV(FV.to.value),
+                 fromPlayers: FV.from.players,
+                 toPlayers: FV.to.players,
+                 share: 100 * FV.share,
+                 group: `${VV.gameCategory}/${VV.eventType}`,
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14159-L14160` → after: `L14175-L14176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14175-L14176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14175-L14176) · [Before (L14159-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14159-L14160)

```diff
-                   gameCategory: kk.gameCategory,
-                   eventType: kk.eventType,
+                   gameCategory: VV.gameCategory,
+                   eventType: VV.eventType,
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14165-L14166` → after: `L14181-L14182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14181-L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14181-L14182) · [Before (L14165-L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14165-L14166)

```diff
-           let Rk = null;
-           if ("dropoff" === (null === pk || void 0 === pk ? void 0 : pk.kind)) Rk = {
+           let tV = null;
+           if ("dropoff" === (null === wV || void 0 === wV ? void 0 : wV.kind)) tV = {
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14168` → after: `L14184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14184) · [Before (L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14168)

```diff
-             minute: pk.minute.minute
+             minute: wV.minute.minute
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14170` → after: `L14186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14186) · [Before (L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14170)

```diff
-           else if ("flowStep" === (null === pk || void 0 === pk ? void 0 : pk.kind)) Rk = {
+           else if ("flowStep" === (null === wV || void 0 === wV ? void 0 : wV.kind)) tV = {
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14172-L14173` → after: `L14188-L14189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14188-L14189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14188-L14189) · [Before (L14172-L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14172-L14173)

```diff
-             from: (0, gJ.n)(pk.step.from),
-             to: (0, gJ.n)(pk.step.to)
+             from: (0, oy.k)(wV.step.from),
+             to: (0, oy.k)(wV.step.to)
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14175` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14191) · [Before (L14175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14175)

```diff
-           else if ("progressStep" === (null === pk || void 0 === pk ? void 0 : pk.kind)) {
+           else if ("progressStep" === (null === wV || void 0 === wV ? void 0 : wV.kind)) {
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14177-L14179` → after: `L14193-L14195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14193-L14195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14193-L14195) · [Before (L14177-L14179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14177-L14179)

```diff
-               eventType: kk
-             } = pk.progression;
-             Rk = {
+               eventType: VV
+             } = wV.progression;
+             tV = {
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14181-L14182` → after: `L14197-L14198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14197-L14198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14197-L14198) · [Before (L14181-L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14181-L14182)

```diff
-               from: (0, gJ.j)(kk, pk.step.from.value),
-               to: (0, gJ.j)(kk, pk.step.to.value)
+               from: (0, oy.i)(VV, wV.step.from.value),
+               to: (0, oy.i)(VV, wV.step.to.value)
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14184` → after: `L14200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14200) · [Before (L14184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14184)

```diff
-           } else "playsFalling" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (Rk = {
+           } else "playsFalling" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (tV = {
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14187-L14190` → after: `L14203-L14206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14203-L14206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14203-L14206) · [Before (L14187-L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14187-L14190)

```diff
-           const Pk = null === ek ? [] : (0, xm.R)(ek).slice(-zg),
-             Lk = null !== (xk = null === Xk || void 0 === Xk ? void 0 : Xk.avgSessionMs) && void 0 !== xk ? xk : null,
-             ik = null !== (Hk = null === Xk || void 0 === Xk ? void 0 : Xk.sessionsPerPlayer) && void 0 !== Hk ? Hk : null,
-             Ik = null !== (Jk = null === Xk || void 0 === Xk ? void 0 : Xk.avgDailyPlays) && void 0 !== Jk ? Jk : null;
+           const qV = null === jV ? [] : (0, lG.Y)(jV).slice(-xg),
+             AV = null !== (fV = null === RV || void 0 === RV ? void 0 : RV.avgSessionMs) && void 0 !== fV ? fV : null,
+             TV = null !== (KV = null === RV || void 0 === RV ? void 0 : RV.sessionsPerPlayer) && void 0 !== KV ? KV : null,
+             cV = null !== (yV = null === RV || void 0 === RV ? void 0 : RV.avgDailyPlays) && void 0 !== yV ? yV : null;
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14192-L14197` → after: `L14208-L14213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14208-L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14208-L14213) · [Before (L14192-L14197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14192-L14197)

```diff
-             dailyPlays: Ik,
-             weeklyPlayers: null === ek || ek.rankingWindow.days !== Vg ? null : ek.rankingWindow.uniquePlayers,
-             sessions: null === gk || null === lk ? null : {
-               days: gk.days,
-               percents: lk.points.map((kk => kk.percent)),
-               typicalPercents: null !== (dk = null === (Zk = kk.baseline) || void 0 === Zk ? void 0 : Zk.dropoffCurve.survivalPercents.map((kk => kk.p50))) && void 0 !== dk ? dk : []
+             dailyPlays: cV,
+             weeklyPlayers: null === jV || jV.rankingWindow.days !== ng ? null : jV.rankingWindow.uniquePlayers,
+             sessions: null === gV || null === YV ? null : {
+               days: gV.days,
+               percents: YV.points.map((VV => VV.percent)),
+               typicalPercents: null !== (IV = null === (dV = VV.baseline) || void 0 === dV ? void 0 : dV.dropoffCurve.survivalPercents.map((VV => VV.p50))) && void 0 !== IV ? IV : []
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14199-L14201` → after: `L14215-L14217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14215-L14217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14215-L14217) · [Before (L14199-L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14199-L14201)

```diff
-             averageSessionMinutes: null === Lk ? null : {
-               now: Lk / 6e4,
-               typical: null === Uk ? null : Uk.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === AV ? null : {
+               now: AV / 6e4,
+               typical: null === eV ? null : eV.sessionMs.p50 / 6e4
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14203-L14206` → after: `L14219-L14222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14219-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14219-L14222) · [Before (L14203-L14206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14203-L14206)

```diff
-             sessionsPerPlayer: null === ik || null === ek ? null : {
-               now: ik,
-               typical: null !== (jk = null === Uk || void 0 === Uk ? void 0 : Uk.sessionsPerPlayer.p50) && void 0 !== jk ? jk : null,
-               days: ek.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === TV || null === jV ? null : {
+               now: TV,
+               typical: null !== (XV = null === eV || void 0 === eV ? void 0 : eV.sessionsPerPlayer.p50) && void 0 !== XV ? XV : null,
+               days: jV.sessionsPerPlayerWindowDays
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14208-L14210` → after: `L14224-L14226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14224-L14226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14224-L14226) · [Before (L14208-L14210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14208-L14210)

```diff
-             playsPerDay: null === Ik ? null : {
-               now: Ik,
-               typical: "playsFalling" === (null === pk || void 0 === pk ? void 0 : pk.kind) ? pk.previous : null !== (Mk = null === Uk || void 0 === Uk ? void 0 : Uk.dailyPlays.p50) && void 0 !== Mk ? Mk : null
+             playsPerDay: null === cV ? null : {
+               now: cV,
+               typical: "playsFalling" === (null === wV || void 0 === wV ? void 0 : wV.kind) ? wV.previous : null !== (MV = null === eV || void 0 === eV ? void 0 : eV.dailyPlays.p50) && void 0 !== MV ? MV : null
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14213-L14214` → after: `L14229-L14230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14229-L14230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14229-L14230) · [Before (L14213-L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14213-L14214)

```diff
-               plays: Pk.flatMap((kk => null === kk.plays ? [] : [kk.plays])),
-               sessionMinutes: Pk.flatMap((kk => null === kk.avgSessionMs ? [] : [kk.avgSessionMs / 6e4]))
+               plays: qV.flatMap((VV => null === VV.plays ? [] : [VV.plays])),
+               sessionMinutes: qV.flatMap((VV => null === VV.avgSessionMs ? [] : [VV.avgSessionMs / 6e4]))
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14216-L14222` → after: `L14232-L14238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14232-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14232-L14238) · [Before (L14216-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14216-L14222)

```diff
-             flowSteps: qk,
-             progressSteps: Ck,
-             problem: Rk,
-             deaths: TM(kk),
-             heatmapEvents: kk.heatmaps.map((kk => ({
-               gameCategory: kk.gameCategoryId,
-               eventTypes: [...new Set(kk.events.map((kk => kk.eventType)))]
+             flowSteps: oV,
+             progressSteps: OV,
+             problem: tV,
+             deaths: DM(VV),
+             heatmapEvents: VV.heatmaps.map((VV => ({
+               gameCategory: VV.gameCategoryId,
+               eventTypes: [...new Set(VV.events.map((VV => VV.eventType)))]
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14224-L14225` → after: `L14240-L14241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14240-L14241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14240-L14241) · [Before (L14224-L14225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14224-L14225)

```diff
-             places: VU(kk),
-             loggedValues: Vc(kk)
+             places: ne(VV),
+             loggedValues: xl(VV)
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14229-L14232` → after: `L14245-L14248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14245-L14248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14245-L14248) · [Before (L14229-L14232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14229-L14232)

```diff
-         function fg(kk) {
-           return [...kk.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((kk => {
-             const mk = SG(kk[1]);
-             return null === mk ? [] : [mk.key]
+         function bg(VV) {
+           return [...VV.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((VV => {
+             const GV = aF(VV[1]);
+             return null === GV ? [] : [GV.key]
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14236-L14238` → after: `L14252-L14254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14252-L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14252-L14254) · [Before (L14236-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14236-L14238)

```diff
-         function rg(kk) {
-           const mk = kk => kk.flatMap((kk => [kk.text, ...mk(kk.children)]));
-           return kk.blocks.flatMap((kk => "paragraph" === kk.kind ? [kk.text] : "list" === kk.kind ? mk(kk.items) : []))
+         function hg(VV) {
+           const GV = VV => VV.flatMap((VV => [VV.text, ...GV(VV.children)]));
+           return VV.blocks.flatMap((VV => "paragraph" === VV.kind ? [VV.text] : "list" === VV.kind ? GV(VV.items) : []))
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14241-L14243` → after: `L14257-L14259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14257-L14259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14257-L14259) · [Before (L14241-L14243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14241-L14243)

```diff
-         function sg(kk, mk) {
-           const Gk = (0, Bc.h)(mk.toLowerCase());
-           return (0, Nc.g)(kk.toLowerCase(), new RegExp(`${Gk}(?![\\w])`), (0, Nc.m)("\\w")).length > 0
+         function Qg(VV, GV) {
+           const FV = (0, Pl.f)(GV.toLowerCase());
+           return (0, Hl.d)(VV.toLowerCase(), new RegExp(`${FV}(?![\\w])`), (0, Hl.i)("\\w")).length > 0
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14246-L14250` → after: `L14262-L14266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14262-L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14262-L14266) · [Before (L14246-L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14246-L14250)

```diff
-         function kl(kk, mk, Gk) {
-           var Qk;
-           const hk = kk.filter((kk => sg(mk, kk.from) && sg(mk, kk.to))).sort(((kk, mk) => mk.fromPlayers - kk.fromPlayers)),
-             ck = null === Gk || "flowStep" !== Gk.kind && "progressStep" !== Gk.kind ? void 0 : kk.find((kk => kk.from === Gk.from && kk.to === Gk.to));
-           return void 0 === ck || 0 !== hk.length && !hk.includes(ck) ? null !== (Qk = hk[0]) && void 0 !== Qk ? Qk : null : ck
+         function VY(VV, GV, FV) {
+           var kV;
+           const iV = VV.filter((VV => Qg(GV, VV.from) && Qg(GV, VV.to))).sort(((VV, GV) => GV.fromPlayers - VV.fromPlayers)),
+             lV = null === FV || "flowStep" !== FV.kind && "progressStep" !== FV.kind ? void 0 : VV.find((VV => VV.from === FV.from && VV.to === FV.to));
+           return void 0 === lV || 0 !== iV.length && !iV.includes(lV) ? null !== (kV = iV[0]) && void 0 !== kV ? kV : null : lV
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14253-L14254` → after: `L14269-L14270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14269-L14270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14269-L14270) · [Before (L14253-L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14253-L14254)

```diff
-         function ml(kk) {
-           return kk < 100 ? Math.max(10, 10 * Math.round(kk / 10)) : Number(kk.toPrecision(2))
+         function GY(VV) {
+           return VV < 100 ? Math.max(10, 10 * Math.round(VV / 10)) : Number(VV.toPrecision(2))
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14257-L14258` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14273-L14274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14273-L14274) · [Before (L14257-L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14257-L14258)

```diff
-         function Gl(kk) {
-           return kk < 1e3 ? Math.round(kk) : Number(kk.toPrecision(2))
+         function FY(VV) {
+           return VV < 1e3 ? Math.round(VV) : Number(VV.toPrecision(2))
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14261-L14263` → after: `L14277-L14279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14277-L14279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14277-L14279) · [Before (L14261-L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14261-L14263)

```diff
-         function Ql(kk, mk) {
-           const Gk = Math.max(bg, null === mk ? 0 : (mk - kk) * tg);
-           return Math.min(99, Math.round(kk + Gk))
+         function kY(VV, GV) {
+           const FV = Math.max(Wg, null === GV ? 0 : (GV - VV) * vg);
+           return Math.min(99, Math.round(VV + FV))
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14266-L14267` → after: `L14282-L14283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14282-L14283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14282-L14283) · [Before (L14266-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14266-L14267)

```diff
-         function hl(kk, mk, Gk) {
-           return kk + Math.max(kk * Bg, null === mk ? 0 : (mk - kk) * tg, Gk)
+         function iY(VV, GV, FV) {
+           return VV + Math.max(VV * Sg, null === GV ? 0 : (GV - VV) * vg, FV)
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14269` → after: `L14285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14285) · [Before (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14269)

```diff
-         const cl = {
+         const lY = {
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14280-L14284` → after: `L14296-L14300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14296-L14300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14296-L14300) · [Before (L14280-L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14280-L14284)

```diff
-           xl = `(\\d{1,2}|${Object.keys(cl).join("|")})`,
-           Hl = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xl}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           Jl = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b|\\b${xl}[\\s-]*minute mark\\b`, "i"),
-           dl = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           Zl = [2, 5, 10, 20, 30];
+           fY = `(\\d{1,2}|${Object.keys(lY).join("|")})`,
+           KY = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${fY}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${fY}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           yY = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${fY}[\\s-]*min(?:ute)?s?\\b|\\b${fY}[\\s-]*minute mark\\b`, "i"),
+           IY = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${fY}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           dY = [2, 5, 10, 20, 30];
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14286-L14288` → after: `L14302-L14304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14302-L14304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14302-L14304) · [Before (L14286-L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14286-L14288)

```diff
-         function jl(kk) {
-           var mk;
-           return null !== (mk = cl[kk.toLowerCase()]) && void 0 !== mk ? mk : Number(kk)
+         function XY(VV) {
+           var GV;
+           return null !== (GV = lY[VV.toLowerCase()]) && void 0 !== GV ? GV : Number(VV)
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14291-L14292` → after: `L14307-L14308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14307-L14308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14307-L14308) · [Before (L14291-L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14291-L14292)

```diff
-         function Ml(kk, mk) {
-           return null === mk || mk * kk < Og ? null : {
+         function MY(VV, GV) {
+           return null === GV || GV * VV < rg ? null : {
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14294-L14295` → after: `L14310-L14311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14310-L14311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14310-L14311) · [Before (L14294-L14295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14294-L14295)

```diff
-             days: kk,
-             count: ml(mk * kk),
+             days: VV,
+             count: GY(GV * VV),
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14300-L14303` → after: `L14316-L14319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14316-L14319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14316-L14319) · [Before (L14300-L14303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14300-L14303)

```diff
-         function nl(kk) {
-           if (kk.length < Ag) return null;
-           const mk = kk.slice(1).reduce(((mk, Gk, Qk) => mk + (Gk - kk[Qk]) ** 2), 0) / (2 * (kk.length - 1)),
-             Gk = kk.slice(-Wg);
+         function LY(VV) {
+           if (VV.length < sg) return null;
+           const GV = VV.slice(1).reduce(((GV, FV, kV) => GV + (FV - VV[kV]) ** 2), 0) / (2 * (VV.length - 1)),
+             FV = VV.slice(-Hg);
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14305-L14307` → after: `L14321-L14323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14321-L14323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14321-L14323) · [Before (L14305-L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14305-L14307)

```diff
-             low: Math.min(...Gk),
-             high: Math.max(...Gk),
-             averageMargin: yg * Math.sqrt(mk / Wg)
+             low: Math.min(...FV),
+             high: Math.max(...FV),
+             averageMargin: Ng * Math.sqrt(GV / Hg)
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14311-L14312` → after: `L14327-L14328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14327-L14328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14327-L14328) · [Before (L14311-L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14311-L14312)

```diff
-         function el(kk, mk) {
-           return null === kk || kk <= 0 || kk * Wg < Og ? null : null !== mk ? {
+         function jY(VV, GV) {
+           return null === VV || VV <= 0 || VV * Hg < rg ? null : null !== GV ? {
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14314` → after: `L14330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14330) · [Before (L14314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14314)

```diff
-             days: Wg,
+             days: Hg,
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14316-L14317` → after: `L14332-L14333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14332-L14333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14332-L14333) · [Before (L14316-L14317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14316-L14317)

```diff
-               low: mk.low,
-               high: mk.high
+               low: GV.low,
+               high: GV.high
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14321` → after: `L14337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14337) · [Before (L14321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14321)

```diff
-             days: Math.min(Wg, Math.max(Ng, Math.ceil(Og / kk))),
+             days: Math.min(Hg, Math.max(Pg, Math.ceil(rg / VV))),
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14326-L14336` → after: `L14342-L14352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14342-L14352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14342-L14352) · [Before (L14326-L14336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14326-L14336)

```diff
-         function Xl(kk, mk) {
-           var Gk, Qk;
-           const hk = (null !== kk && void 0 !== kk ? kk : "").split("\n").filter((kk => "" !== kk.trim())),
-             ck = 1 === hk.length ? (0, qd.f)(hk[0]) : null;
-           if (null === ck || null === mk) return null;
-           let xk = ck.path,
-             Hk = null !== (Gk = mk.get(xk)) && void 0 !== Gk ? Gk : null;
-           if (null === Hk && !xk.includes(".")) {
-             const kk = [...mk].filter((kk => {
-               let [mk] = kk;
-               return mk.endsWith(`.${ck.path}`)
+         function RY(VV, GV) {
+           var FV, kV;
+           const iV = (null !== VV && void 0 !== VV ? VV : "").split("\n").filter((VV => "" !== VV.trim())),
+             lV = 1 === iV.length ? (0, qI.k)(iV[0]) : null;
+           if (null === lV || null === GV) return null;
+           let fV = lV.path,
+             KV = null !== (FV = GV.get(fV)) && void 0 !== FV ? FV : null;
+           if (null === KV && !fV.includes(".")) {
+             const VV = [...GV].filter((VV => {
+               let [GV] = VV;
+               return GV.endsWith(`.${lV.path}`)
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14338` → after: `L14354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14354) · [Before (L14338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14338)

```diff
-             xk = 1 === kk.length ? kk[0][0] : xk, Hk = 1 === kk.length ? kk[0][1] : null
+             fV = 1 === VV.length ? VV[0][0] : fV, KV = 1 === VV.length ? VV[0][1] : null
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14340-L14343` → after: `L14356-L14359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14356-L14359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14356-L14359) · [Before (L14340-L14343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14340-L14343)

```diff
-           const Jk = null === Hk ? null : null === (Qk = (0, qd.f)(Hk)) || void 0 === Qk ? void 0 : Qk.value,
-             dk = kk => kk.replace(/\s+/g, "");
-           if (null === Hk || void 0 === Jk || null === Jk || dk(Jk) === dk(ck.value)) return null;
-           const Zk = xk.lastIndexOf(".");
+           const yV = null === KV ? null : null === (kV = (0, qI.k)(KV)) || void 0 === kV ? void 0 : kV.value,
+             IV = VV => VV.replace(/\s+/g, "");
+           if (null === KV || void 0 === yV || null === yV || IV(yV) === IV(lV.value)) return null;
+           const dV = fV.lastIndexOf(".");
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14345-L14346` → after: `L14361-L14362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14361-L14362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14361-L14362) · [Before (L14345-L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14345-L14346)

```diff
-             line: Hk,
-             inside: -1 === Zk ? null : xk.slice(0, Zk)
+             line: KV,
+             inside: -1 === dV ? null : fV.slice(0, dV)
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14350-L14355` → after: `L14366-L14371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14366-L14371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14366-L14371) · [Before (L14350-L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14350-L14355)

```diff
-         function Ul(kk) {
-           var mk, Gk;
-           const Qk = null === kk ? null : null !== (mk = null !== (Gk = (0, Nc.g)(kk, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Nc.m)("\\w.,"))[0]) && void 0 !== Gk ? Gk : (0, Nc.g)(kk, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === Qk ? null : {
-             now: Number(Qk[1].replace(/,/g, "")),
-             target: Number(Qk[2].replace(/,/g, ""))
+         function eY(VV) {
+           var GV, FV;
+           const kV = null === VV ? null : null !== (GV = null !== (FV = (0, Hl.d)(VV, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Hl.i)("\\w.,"))[0]) && void 0 !== FV ? FV : (0, Hl.d)(VV, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === kV ? null : {
+             now: Number(kV[1].replace(/,/g, "")),
+             target: Number(kV[2].replace(/,/g, ""))
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14359-L14360` → after: `L14375-L14376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14375-L14376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14375-L14376) · [Before (L14359-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14359-L14360)

```diff
-         function gl(kk) {
-           return "playersStillPlaying" === kk ? "sessionDropoff" : kk
+         function gY(VV) {
+           return "playersStillPlaying" === VV ? "sessionDropoff" : VV
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14363-L14365` → after: `L14379-L14381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14379-L14381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14379-L14381) · [Before (L14363-L14365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14363-L14365)

```diff
-         function ll(kk, mk, Gk, Qk) {
-           let hk = null;
-           if (null !== mk) hk = gl(mk.statKey) === gl(Gk) ? Ul(mk.change) : null;
+         function YY(VV, GV, FV, kV) {
+           let iV = null;
+           if (null !== GV) iV = gY(GV.statKey) === gY(FV) ? eY(GV.change) : null;
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14367-L14387` → after: `L14383-L14403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14383-L14403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14383-L14403) · [Before (L14367-L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14367-L14387)

```diff
-             var ck;
-             const mk = rg(kk).find((kk => /\b(check|target|aim)\b/i.test(kk) && null !== Ul(kk)));
-             hk = null !== (ck = Ul(kk.target)) && void 0 !== ck ? ck : Ul(null !== mk && void 0 !== mk ? mk : null)
-           }
-           return null === hk || ! function(kk, mk) {
-             return Math.abs(kk - mk) <= (mk >= 10 ? Math.max(.5, .01 * mk) : .05) + 1e-9
-           }(hk.now, Qk) || hk.target <= Qk ? null : hk.target
-         }
- 
-         function pl(kk, mk, Gk, Qk) {
-           var hk, ck, xk;
-           const Hk = function(kk, mk) {
-             const Gk = null === kk.target ? void 0 : fg(kk.target)[0];
-             if (void 0 !== Gk) return Gk;
-             if (null !== mk) return mk.statKey;
-             const Qk = rg(kk).find((kk => /\b(check|target|aim)\b/i.test(kk) && fg(kk).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var lV;
+             const GV = hg(VV).find((VV => /\b(check|target|aim)\b/i.test(VV) && null !== eY(VV)));
+             iV = null !== (lV = eY(VV.target)) && void 0 !== lV ? lV : eY(null !== GV && void 0 !== GV ? GV : null)
+           }
+           return null === iV || ! function(VV, GV) {
+             return Math.abs(VV - GV) <= (GV >= 10 ? Math.max(.5, .01 * GV) : .05) + 1e-9
+           }(iV.now, kV) || iV.target <= kV ? null : iV.target
+         }
+ 
+         function wY(VV, GV, FV, kV) {
+           var iV, lV, fV;
+           const KV = function(VV, GV) {
+             const FV = null === VV.target ? void 0 : bg(VV.target)[0];
+             if (void 0 !== FV) return FV;
+             if (null !== GV) return GV.statKey;
+             const kV = hg(VV).find((VV => /\b(check|target|aim)\b/i.test(VV) && bg(VV).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14390-L14409` → after: `L14406-L14425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14406-L14425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14406-L14425) · [Before (L14390-L14409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14390-L14409)

```diff
-                 var hk, ck, xk;
-                 const kk = Qk.sessions;
-                 if (null === kk) return null;
-                 const Gk = function(kk) {
-                     var mk;
-                     if (null === kk) return null;
-                     if (/\bfirst minute\b/i.test(kk)) return 1;
-                     const Gk = kk.replace(/\[\[[^\]]*\]\]/g, ""),
-                       Qk = null !== (mk = (0, Nc.g)(Gk, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Nc.m)("\\w."))[0]) && void 0 !== mk ? mk : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Gk);
-                     return null === Qk ? null : Number(Qk[1])
-                   }(mk.target),
-                   Hk = null === Gk ? function(kk, mk) {
-                     var Gk;
-                     if (null === kk) return null;
-                     const Qk = kk => kk >= 1 && void 0 !== mk[kk],
-                       hk = dl.exec(kk);
- ... (4 more removed lines; see GitHub link above)
+                 var iV, lV, fV;
+                 const VV = kV.sessions;
+                 if (null === VV) return null;
+                 const FV = function(VV) {
+                     var GV;
+                     if (null === VV) return null;
+                     if (/\bfirst minute\b/i.test(VV)) return 1;
+                     const FV = VV.replace(/\[\[[^\]]*\]\]/g, ""),
+                       kV = null !== (GV = (0, Hl.d)(FV, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Hl.i)("\\w."))[0]) && void 0 !== GV ? GV : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(FV);
+                     return null === kV ? null : Number(kV[1])
+                   }(GV.target),
+                   KV = null === FV ? function(VV, GV) {
+                     var FV;
+                     if (null === VV) return null;
+                     const kV = VV => VV >= 1 && void 0 !== GV[VV],
+                       iV = IY.exec(VV);
+ ... (4 more added lines; see GitHub link above)
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14413-L14420` → after: `L14429-L14436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14429-L14436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14429-L14436) · [Before (L14413-L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14413-L14420)

```diff
-                     for (const Hk of Hl) {
-                       const mk = Hk.exec(kk);
-                       if (null !== mk) {
-                         const kk = jl(mk[1]),
-                           Gk = Zl.find((mk => mk > kk && Qk(mk)));
-                         return void 0 === Gk ? null : {
-                           minutes: Gk,
-                           after: kk
+                     for (const KV of KY) {
+                       const GV = KV.exec(VV);
+                       if (null !== GV) {
+                         const VV = XY(GV[1]),
+                           FV = dY.find((GV => GV > VV && kV(GV)));
+                         return void 0 === FV ? null : {
+                           minutes: FV,
+                           after: VV
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14424-L14427` → after: `L14440-L14443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14440-L14443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14440-L14443) · [Before (L14424-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14424-L14427)

```diff
-                     const ck = Jl.exec(kk),
-                       xk = null === ck ? null : jl(null !== (Gk = ck[1]) && void 0 !== Gk ? Gk : ck[2]);
-                     return null !== xk && Qk(xk) ? {
-                       minutes: xk,
+                     const lV = yY.exec(VV),
+                       fV = null === lV ? null : XY(null !== (FV = lV[1]) && void 0 !== FV ? FV : lV[2]);
+                     return null !== fV && kV(fV) ? {
+                       minutes: fV,
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14430-L14435` → after: `L14446-L14451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14446-L14451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14446-L14451) · [Before (L14430-L14435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14430-L14435)

```diff
-                   }(mk.title, kk.percents) : null,
-                   Jk = null !== (hk = null !== Gk && void 0 !== Gk ? Gk : null === Hk || void 0 === Hk ? void 0 : Hk.minutes) && void 0 !== hk ? hk : "dropoff" === (null === (ck = Qk.problem) || void 0 === ck ? void 0 : ck.kind) ? Qk.problem.minute : xm.h,
-                   dk = kk.percents[Jk],
-                   Zk = Ml(kk.days, Qk.dailyPlays);
-                 return void 0 === dk || Jk < 1 || null === Zk ? null : {
-                   measure: null === Hk || null === Hk.after ? {
+                   }(GV.title, VV.percents) : null,
+                   yV = null !== (iV = null !== FV && void 0 !== FV ? FV : null === KV || void 0 === KV ? void 0 : KV.minutes) && void 0 !== iV ? iV : "dropoff" === (null === (lV = kV.problem) || void 0 === lV ? void 0 : lV.kind) ? kV.problem.minute : lG.j,
+                   IV = VV.percents[yV],
+                   dV = MY(VV.days, kV.dailyPlays);
+                 return void 0 === IV || yV < 1 || null === dV ? null : {
+                   measure: null === KV || null === KV.after ? {
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14437` → after: `L14453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14453) · [Before (L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14437)

```diff
-                     minutes: Jk
+                     minutes: yV
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14440-L14441` → after: `L14456-L14457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14456-L14457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14456-L14457) · [Before (L14440-L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14440-L14441)

```diff
-                     minutes: Jk,
-                     after: Hk.after
+                     minutes: yV,
+                     after: KV.after
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14443-L14445` → after: `L14459-L14461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14459-L14461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14459-L14461) · [Before (L14443-L14445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14443-L14445)

```diff
-                   now: Math.round(dk),
-                   helped: Ql(dk, null !== (xk = kk.typicalPercents[Jk]) && void 0 !== xk ? xk : null),
-                   wait: Zk
+                   now: Math.round(IV),
+                   helped: kY(IV, null !== (fV = VV.typicalPercents[yV]) && void 0 !== fV ? fV : null),
+                   wait: dV
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14449-L14454` → after: `L14465-L14470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14465-L14470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14465-L14470) · [Before (L14449-L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14449-L14454)

```diff
-                 const kk = kl(Qk.flowSteps, Gk, Qk.problem);
-                 if (null === kk || kk.fromPlayers < Kg) return null;
-                 const mk = function(kk, mk, Gk) {
-                     const Qk = Math.max(mk.fromPlayers, ...kk.filter((kk => kk.group === mk.group)).map((kk => kk.fromPlayers)));
-                     return null === Gk || Gk <= 0 || Qk <= Gk ? {
-                       players: mk.fromPlayers,
+                 const VV = VY(kV.flowSteps, FV, kV.problem);
+                 if (null === VV || VV.fromPlayers < Zg) return null;
+                 const GV = function(VV, GV, FV) {
+                     const kV = Math.max(GV.fromPlayers, ...VV.filter((VV => VV.group === GV.group)).map((VV => VV.fromPlayers)));
+                     return null === FV || FV <= 0 || kV <= FV ? {
+                       players: GV.fromPlayers,
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14457` → after: `L14473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14473) · [Before (L14457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14457)

```diff
-                       players: mk.fromPlayers * Gk / Qk,
+                       players: GV.fromPlayers * FV / kV,
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14460-L14462` → after: `L14476-L14478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14476-L14478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14476-L14478) · [Before (L14460-L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14460-L14462)

```diff
-                   }(Qk.flowSteps, kk, Qk.weeklyPlayers),
-                   hk = mk.isScaled && mk.players < 100 ? Math.round(mk.players) : ml(mk.players),
-                   ck = {
+                   }(kV.flowSteps, VV, kV.weeklyPlayers),
+                   iV = GV.isScaled && GV.players < 100 ? Math.round(GV.players) : GY(GV.players),
+                   lV = {
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14464-L14465` → after: `L14480-L14481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14480-L14481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14480-L14481) · [Before (L14464-L14465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14464-L14465)

```diff
-                     days: Vg,
-                     count: hk,
+                     days: ng,
+                     count: iV,
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14471-L14473` → after: `L14487-L14489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14487-L14489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14487-L14489) · [Before (L14471-L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14471-L14473)

```diff
-                     from: kk.from,
-                     to: kk.to,
-                     isOrLater: kk.isOrLater
+                     from: VV.from,
+                     to: VV.to,
+                     isOrLater: VV.isOrLater
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14475-L14477` → after: `L14491-L14493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14491-L14493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14491-L14493) · [Before (L14475-L14477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14475-L14477)

```diff
-                   now: Math.round(kk.share),
-                   helped: Ql(kk.share, Cl(Qk.flowSteps, kk)),
-                   wait: ck
+                   now: Math.round(VV.share),
+                   helped: kY(VV.share, OY(kV.flowSteps, VV)),
+                   wait: lV
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14481-L14485` → after: `L14497-L14501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14497-L14501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14497-L14501) · [Before (L14481-L14485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14481-L14485)

```diff
-                 const kk = kl(Qk.progressSteps, Gk, Qk.problem);
-                 if (null === kk || kk.fromPlayers < Kg) return null;
-                 const mk = Ql(kk.share, Cl(Qk.progressSteps, kk)),
-                   hk = null !== Qk.weeklyPlayers ? 2 * Qk.weeklyPlayers / Vg : null === Qk.dailyPlays ? 1 / 0 : 2 * Qk.dailyPlays,
-                   ck = ml(Math.max(Og, Math.min(.1 * kk.fromPlayers, hk)));
+                 const VV = VY(kV.progressSteps, FV, kV.problem);
+                 if (null === VV || VV.fromPlayers < Zg) return null;
+                 const GV = kY(VV.share, OY(kV.progressSteps, VV)),
+                   iV = null !== kV.weeklyPlayers ? 2 * kV.weeklyPlayers / ng : null === kV.dailyPlays ? 1 / 0 : 2 * kV.dailyPlays,
+                   lV = GY(Math.max(rg, Math.min(.1 * VV.fromPlayers, iV)));
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14489-L14492` → after: `L14505-L14508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14505-L14508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14505-L14508) · [Before (L14489-L14492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14489-L14492)

```diff
-                     from: kk.from,
-                     to: kk.to,
-                     fromPlayers: kk.fromPlayers,
-                     toPlayers: kk.toPlayers
+                     from: VV.from,
+                     to: VV.to,
+                     fromPlayers: VV.fromPlayers,
+                     toPlayers: VV.toPlayers
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14494-L14496` → after: `L14510-L14512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14510-L14512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14510-L14512) · [Before (L14494-L14496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14494-L14496)

```diff
-                   selection: kk.selection,
-                   now: Math.round(kk.share),
-                   helped: mk,
+                   selection: VV.selection,
+                   now: Math.round(VV.share),
+                   helped: GV,
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14499-L14503` → after: `L14515-L14519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14515-L14519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14515-L14519) · [Before (L14499-L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14499-L14503)

```diff
-                     at: kk.from,
-                     players: kk.fromPlayers + ck,
-                     more: ck,
-                     helpedAt: kk.to,
-                     helpedPlayers: ql(kk.toPlayers, mk, ck)
+                     at: VV.from,
+                     players: VV.fromPlayers + lV,
+                     more: lV,
+                     helpedAt: VV.to,
+                     helpedPlayers: oY(VV.toPlayers, GV, lV)
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14508-L14513` → after: `L14524-L14529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14524-L14529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14524-L14529) · [Before (L14508-L14513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14508-L14513)

```diff
-                 var Hk;
-                 const kk = Qk.playsPerDay,
-                   mk = nl(Qk.dailySeries.plays),
-                   Gk = el(Qk.dailyPlays, mk);
-                 if (null === kk || null === Gk) return null;
-                 const hk = Math.max(hl(kk.now, kk.typical, 1), kk.now + (null !== (Hk = null === mk || void 0 === mk ? void 0 : mk.averageMargin) && void 0 !== Hk ? Hk : 0));
+                 var KV;
+                 const VV = kV.playsPerDay,
+                   GV = LY(kV.dailySeries.plays),
+                   FV = jY(kV.dailyPlays, GV);
+                 if (null === VV || null === FV) return null;
+                 const iV = Math.max(iY(VV.now, VV.typical, 1), VV.now + (null !== (KV = null === GV || void 0 === GV ? void 0 : GV.averageMargin) && void 0 !== KV ? KV : 0));
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14518-L14521` → after: `L14534-L14537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14534-L14537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14534-L14537) · [Before (L14518-L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14518-L14521)

```diff
-                   now: Math.round(kk.now),
-                   helped: hk < 1e3 ? Math.round(hk) : Number(hk.toPrecision(3)),
-                   wait: "days" === Gk.kind && null !== Gk.swing ? {
-                     ...Gk,
+                   now: Math.round(VV.now),
+                   helped: iV < 1e3 ? Math.round(iV) : Number(iV.toPrecision(3)),
+                   wait: "days" === FV.kind && null !== FV.swing ? {
+                     ...FV,
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14523-L14524` → after: `L14539-L14540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14539-L14540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14539-L14540) · [Before (L14523-L14524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14523-L14524)

```diff
-                       low: Gl(Gk.swing.low),
-                       high: Gl(Gk.swing.high)
+                       low: FY(FV.swing.low),
+                       high: FY(FV.swing.high)
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14526` → after: `L14542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14542) · [Before (L14526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14526)

```diff
-                   } : Gk
+                   } : FV
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14530-L14535` → after: `L14546-L14551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14546-L14551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14546-L14551) · [Before (L14530-L14535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14530-L14535)

```diff
-                 var Jk;
-                 const kk = Qk.averageSessionMinutes,
-                   mk = nl(Qk.dailySeries.sessionMinutes),
-                   Gk = el(Qk.dailyPlays, mk);
-                 if (null === kk || null === Gk) return null;
-                 const hk = kk => Math.round(10 * kk) / 10;
+                 var yV;
+                 const VV = kV.averageSessionMinutes,
+                   GV = LY(kV.dailySeries.sessionMinutes),
+                   FV = jY(kV.dailyPlays, GV);
+                 if (null === VV || null === FV) return null;
+                 const iV = VV => Math.round(10 * VV) / 10;
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14540-L14543` → after: `L14556-L14559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14556-L14559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14556-L14559) · [Before (L14540-L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14540-L14543)

```diff
-                   now: hk(kk.now),
-                   helped: hk(Math.max(hl(kk.now, kk.typical, .1), kk.now + (null !== (Jk = null === mk || void 0 === mk ? void 0 : mk.averageMargin) && void 0 !== Jk ? Jk : 0))),
-                   wait: "days" === Gk.kind && null !== Gk.swing ? {
-                     ...Gk,
+                   now: iV(VV.now),
+                   helped: iV(Math.max(iY(VV.now, VV.typical, .1), VV.now + (null !== (yV = null === GV || void 0 === GV ? void 0 : GV.averageMargin) && void 0 !== yV ? yV : 0))),
+                   wait: "days" === FV.kind && null !== FV.swing ? {
+                     ...FV,
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14545-L14546` → after: `L14561-L14562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14561-L14562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14561-L14562) · [Before (L14545-L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14545-L14546)

```diff
-                       low: hk(Gk.swing.low),
-                       high: hk(Gk.swing.high)
+                       low: iV(FV.swing.low),
+                       high: iV(FV.swing.high)
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14548` → after: `L14564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14564) · [Before (L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14548)

```diff
-                   } : Gk
+                   } : FV
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14552-L14555` → after: `L14568-L14571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14568-L14571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14568-L14571) · [Before (L14552-L14555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14552-L14555)

```diff
-                 const kk = Qk.sessionsPerPlayer,
-                   mk = null === kk ? null : Ml(kk.days, Qk.dailyPlays);
-                 if (null === kk || null === mk) return null;
-                 const Gk = kk => Math.round(100 * kk) / 100;
+                 const VV = kV.sessionsPerPlayer,
+                   GV = null === VV ? null : MY(VV.days, kV.dailyPlays);
+                 if (null === VV || null === GV) return null;
+                 const FV = VV => Math.round(100 * VV) / 100;
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14559` → after: `L14575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14575) · [Before (L14559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14559)

```diff
-                     days: kk.days
+                     days: VV.days
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14561-L14563` → after: `L14577-L14579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14577-L14579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14577-L14579) · [Before (L14561-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14561-L14563)

```diff
-                   now: Gk(kk.now),
-                   helped: Gk(kk.now + Math.max(.05, null === kk.typical ? 0 : (kk.typical - kk.now) * tg)),
-                   wait: mk
+                   now: FV(VV.now),
+                   helped: FV(VV.now + Math.max(.05, null === VV.typical ? 0 : (VV.typical - VV.now) * vg)),
+                   wait: GV
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14569-L14573` → after: `L14585-L14589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14585-L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14585-L14589) · [Before (L14569-L14573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14569-L14573)

```diff
-           }(Hk, kk, [null !== (hk = kk.title) && void 0 !== hk ? hk : "", ...rg(kk), null !== (ck = kk.target) && void 0 !== ck ? ck : ""].join("\n"), mk);
-           if (null === Jk) return null;
-           const dk = ll(kk, Gk, Hk, Jk.now);
-           let Zk = null === dk ? Jk.helped : Math.min(Jk.helped, dk);
-           if (null !== dk && dk - Zk < (Zk - Jk.now) / 2 && (Zk = dk), Zk <= Jk.now) return null;
+           }(KV, VV, [null !== (iV = VV.title) && void 0 !== iV ? iV : "", ...hg(VV), null !== (lV = VV.target) && void 0 !== lV ? lV : ""].join("\n"), GV);
+           if (null === yV) return null;
+           const IV = YY(VV, FV, KV, yV.now);
+           let dV = null === IV ? yV.helped : Math.min(yV.helped, IV);
+           if (null !== IV && IV - dV < (dV - yV.now) / 2 && (dV = IV), dV <= yV.now) return null;
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14575-L14579` → after: `L14591-L14595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14591-L14595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14591-L14595) · [Before (L14575-L14579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14575-L14579)

```diff
-             measure: jk
-           } = Jk, Mk = "players" === Jk.wait.kind && "progressStep" === jk.kind ? {
-             ...Jk.wait,
-             helpedPlayers: ql(jk.toPlayers, Zk, Jk.wait.more)
-           } : Jk.wait;
+             measure: XV
+           } = yV, MV = "players" === yV.wait.kind && "progressStep" === XV.kind ? {
+             ...yV.wait,
+             helpedPlayers: oY(XV.toPlayers, dV, yV.wait.more)
+           } : yV.wait;
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14581-L14587` → after: `L14597-L14603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14597-L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14597-L14603) · [Before (L14581-L14587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14581-L14587)

```diff
-             statKey: Hk,
-             ...Jk,
-             selection: null !== (xk = Jk.selection) && void 0 !== xk ? xk : null,
-             helped: Zk,
-             goal: dk,
-             wait: Mk,
-             undo: Xl(kk.code, Qk)
+             statKey: KV,
+             ...yV,
+             selection: null !== (fV = yV.selection) && void 0 !== fV ? fV : null,
+             helped: dV,
+             goal: IV,
+             wait: MV,
+             undo: RY(VV.code, kV)
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14591-L14592` → after: `L14607-L14608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14607-L14608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14607-L14608) · [Before (L14591-L14592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14591-L14592)

```diff
-         function ql(kk, mk, Gk) {
-           return Math.round(kk + mk / 100 * Gk)
+         function oY(VV, GV, FV) {
+           return Math.round(VV + GV / 100 * FV)
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14595-L14601` → after: `L14611-L14617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14611-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14611-L14617) · [Before (L14595-L14601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14595-L14601)

```diff
-         function Cl(kk, mk) {
-           return function(kk) {
-             if (0 === kk.length) return null;
-             const mk = [...kk].sort(((kk, mk) => kk - mk)),
-               Gk = Math.floor(mk.length / 2);
-             return mk.length % 2 === 1 ? mk[Gk] : (mk[Gk - 1] + mk[Gk]) / 2
-           }(kk.filter((kk => kk !== mk && kk.group === mk.group && !kk.isBranch && kk.fromPlayers >= Kg)).map((kk => kk.share)))
+         function OY(VV, GV) {
+           return function(VV) {
+             if (0 === VV.length) return null;
+             const GV = [...VV].sort(((VV, GV) => VV - GV)),
+               FV = Math.floor(GV.length / 2);
+             return GV.length % 2 === 1 ? GV[FV] : (GV[FV - 1] + GV[FV]) / 2
+           }(VV.filter((VV => VV !== GV && VV.group === GV.group && !VV.isBranch && VV.fromPlayers >= Zg)).map((VV => VV.share)))
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14604-L14605` → after: `L14620-L14621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14620-L14621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14620-L14621) · [Before (L14604-L14605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14604-L14605)

```diff
-         function ol(kk) {
-           return kk.toLocaleString("en-US", {
+         function tY(VV) {
+           return VV.toLocaleString("en-US", {
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14610-L14611` → after: `L14626-L14627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14626-L14627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14626-L14627) · [Before (L14610-L14611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14610-L14611)

```diff
-         function Rl(kk, mk) {
-           return 1 === kk ? mk("last 1 minute or more") : `${mk("last")} ${kk} ${mk("minutes or more")}`
+         function qY(VV, GV) {
+           return 1 === VV ? GV("last 1 minute or more") : `${GV("last")} ${VV} ${GV("minutes or more")}`
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14614` → after: `L14630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14630) · [Before (L14614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14614)

```diff
-         function Pl(kk) {
+         function AY(VV) {
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14616-L14617` → after: `L14632-L14633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14632-L14633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14632-L14633) · [Before (L14616-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14616-L14617)

```diff
-             stat: kk.statKey,
-             selection: kk.selection
+             stat: VV.statKey,
+             selection: VV.selection
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14621` → after: `L14637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14637) · [Before (L14621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14621)

```diff
-         function Ll(kk, mk) {
+         function TY(VV, GV) {
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14623-L14628` → after: `L14639-L14644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14639-L14644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14639-L14644) · [Before (L14623-L14628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14623-L14628)

```diff
-             measure: Gk,
-             now: Qk,
-             wait: hk
-           } = kk, ck = "players" === hk.kind || 7 === hk.days ? mk("in a week") : `${mk("in")} ${hk.days} ${mk("days")}`;
-           let xk;
-           switch (Gk.kind) {
+             measure: FV,
+             now: kV,
+             wait: iV
+           } = VV, lV = "players" === iV.kind || 7 === iV.days ? GV("in a week") : `${GV("in")} ${iV.days} ${GV("days")}`;
+           let fV;
+           switch (FV.kind) {
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14630` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14646) · [Before (L14630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14630)

```diff
-               xk = [`${mk("if more than")} ${Qk} ${mk("in 100")} ${mk("sessions")} ${Rl(Gk.minutes,mk)}`];
+               fV = [`${GV("if more than")} ${kV} ${GV("in 100")} ${GV("sessions")} ${qY(FV.minutes,GV)}`];
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14633-L14637` → after: `L14649-L14653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14649-L14653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14649-L14653) · [Before (L14633-L14637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14633-L14637)

```diff
-               xk = [`${mk("if more players at")} `, {
-                 code: Gk.from
-               }, ` ${mk("reach")} `, {
-                 code: Gk.to
-               }, Gk.isOrLater ? ` ${mk("or a later one")}` : "", ` ${mk("than now")} (${Qk} ${mk("in 100")})`];
+               fV = [`${GV("if more players at")} `, {
+                 code: FV.from
+               }, ` ${GV("reach")} `, {
+                 code: FV.to
+               }, FV.isOrLater ? ` ${GV("or a later one")}` : "", ` ${GV("than now")} (${kV} ${GV("in 100")})`];
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14640` → after: `L14656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14656) · [Before (L14640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14640)

```diff
-               xk = [`${mk("if more players at")} ${Gk.from} ${mk("reach")} ${Gk.to} ${mk("than now")} (${Qk} ${mk("in 100")})`];
+               fV = [`${GV("if more players at")} ${FV.from} ${GV("reach")} ${FV.to} ${GV("than now")} (${kV} ${GV("in 100")})`];
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14643` → after: `L14659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14659) · [Before (L14643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14643)

```diff
-               xk = [mk("if most days have more plays than now")];
+               fV = [GV("if most days have more plays than now")];
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14646` → after: `L14662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14662) · [Before (L14646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14646)

```diff
-               xk = [`${mk("if sessions last longer than now")} (${ol(Qk)} ${mk("minutes")})`];
+               fV = [`${GV("if sessions last longer than now")} (${tY(kV)} ${GV("minutes")})`];
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14649-L14672` → after: `L14665-L14688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14665-L14688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14665-L14688) · [Before (L14649-L14672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14649-L14672)

```diff
-               xk = [mk("if players come back more often than now")]
-           }
-           return [`${mk("Check")} `, Pl(kk), ` ${ck}: `, ...xk, `, ${mk("it helped")}.`]
-         }
-         const il = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           Il = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           Tl = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function vl(kk) {
-           return il.test(kk) || Il.test(kk) && !Tl.test(kk)
-         }
- 
-         function Sl(kk) {
-           let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Gk = kk.steps.filter((kk => vl(kk.text))),
-             Qk = new Set(mk ? Gk.slice(1) : Gk);
- ... (8 more removed lines; see GitHub link above)
+               fV = [GV("if players come back more often than now")]
+           }
+           return [`${GV("Check")} `, AY(VV), ` ${lV}: `, ...fV, `, ${GV("it helped")}.`]
+         }
+         const cY = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           pY = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           aY = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function BY(VV) {
+           return cY.test(VV) || pY.test(VV) && !aY.test(VV)
+         }
+ 
+         function mY(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const FV = VV.steps.filter((VV => BY(VV.text))),
+             kV = new Set(GV ? FV.slice(1) : FV);
+ ... (8 more added lines; see GitHub link above)
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14676-L14716` → after: `L14692-L14732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14692-L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14692-L14732) · [Before (L14676-L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14676-L14716)

```diff
-             ...kk,
-             blocks: ck,
-             steps: kk.steps.filter(hk)
-           }
-         }
-         const ul = AJ,
-           Dl = 10,
-           al = 3,
-           wl = 8,
-           El = /tutorial|onboarding/i,
-           Yl = /event|flow|heatmap|order players/i,
-           Ol = .15,
-           Kl = .1,
-           bl = 3,
-           tl = .25,
-           Bl = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...VV,
+             blocks: lV,
+             steps: VV.steps.filter(iV)
+           }
+         }
+         const DY = by,
+           CY = 10,
+           UY = 3,
+           JY = 8,
+           EY = /tutorial|onboarding/i,
+           uY = /event|flow|heatmap|order players/i,
+           rY = .15,
+           ZY = .1,
+           WY = 3,
+           vY = .25,
+           SY = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14718` → after: `L14734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14734) · [Before (L14718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14718)

```diff
-               hk = (kk, mk) => {
+               iV = (VV, GV) => {
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14720-L14724` → after: `L14736-L14740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14736-L14740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14736-L14740) · [Before (L14720-L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14720-L14724)

```diff
-                   from: yl(kk.from),
-                   to: yl(kk.to),
-                   isOrLater: kk.isOrLater,
-                   fromPlayers: kk.fromPlayers,
-                   lost: kk.lost,
+                   from: NY(VV.from),
+                   to: NY(VV.to),
+                   isOrLater: VV.isOrLater,
+                   fromPlayers: VV.fromPlayers,
+                   lost: VV.lost,
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14728-L14730` → after: `L14744-L14746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14744-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14744-L14746) · [Before (L14728-L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14728-L14730)

```diff
-                   share: kk.share,
-                   players: (Gk = kk.fromPlayers, xk > 0 ? Math.min(Gk, xk) : Gk),
-                   later: mk
+                   share: VV.share,
+                   players: (FV = VV.fromPlayers, fV > 0 ? Math.min(FV, fV) : FV),
+                   later: GV
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14732` → after: `L14748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14748) · [Before (L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14732)

```diff
-                 var Gk
+                 var FV
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14734-L14741` → after: `L14750-L14757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14750-L14757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14750-L14757) · [Before (L14734-L14741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14734-L14741)

```diff
-               Hk = [ck.step, ck.mostLost, kk.lowestShare].filter((kk => null !== kk && Qk.includes(kk)));
-             return [...new Set(Hk)].map((mk => {
-               const Gk = function(kk, mk) {
-                   const Gk = new Set([mk]),
-                     Qk = [mk];
-                   for (; Qk.length > 0;) {
-                     const mk = Qk.shift();
-                     for (const hk of kk) hk.from !== mk || Gk.has(hk.to) || (Gk.add(hk.to), Qk.push(hk.to))
+               KV = [lV.step, lV.mostLost, VV.lowestShare].filter((VV => null !== VV && kV.includes(VV)));
+             return [...new Set(KV)].map((GV => {
+               const FV = function(VV, GV) {
+                   const FV = new Set([GV]),
+                     kV = [GV];
+                   for (; kV.length > 0;) {
+                     const GV = kV.shift();
+                     for (const iV of VV) iV.from !== GV || FV.has(iV.to) || (FV.add(iV.to), kV.push(iV.to))
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14743-L14746` → after: `L14759-L14762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14759-L14762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14759-L14762) · [Before (L14743-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14743-L14746)

```diff
-                   return Gk
-                 }(kk.steps, mk.to),
-                 ck = Qk.filter((kk => kk !== mk && Gk.has(kk.from)));
-               return hk(mk, ck.map((kk => hk(kk, []))))
+                   return FV
+                 }(VV.steps, GV.to),
+                 lV = kV.filter((VV => VV !== GV && FV.has(VV.from)));
+               return iV(GV, lV.map((VV => iV(VV, []))))
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14749` → after: `L14765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14765) · [Before (L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14749)

```diff
-           if ("progressStep" === (null === ck || void 0 === ck ? void 0 : ck.kind)) {
+           if ("progressStep" === (null === lV || void 0 === lV ? void 0 : lV.kind)) {
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14751-L14757` → after: `L14767-L14773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14767-L14773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14767-L14773) · [Before (L14751-L14757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14751-L14757)

```diff
-               progression: kk
-             } = ck, mk = kk.values[0].players, Gk = kk.steps.filter((kk => kk.from.players >= mk * Kl)), Qk = (Gk, Qk) => ({
-               from: Al(kk.eventType, Gk.from.value),
-               to: Al(kk.eventType, Gk.to.value),
-               isOrLater: Gk.reached > Gk.to.players,
-               fromPlayers: Gk.from.players,
-               lost: Gk.lost,
+               progression: VV
+             } = lV, GV = VV.values[0].players, FV = VV.steps.filter((VV => VV.from.players >= GV * ZY)), kV = (FV, kV) => ({
+               from: sY(VV.eventType, FV.from.value),
+               to: sY(VV.eventType, FV.to.value),
+               isOrLater: FV.reached > FV.to.players,
+               fromPlayers: FV.from.players,
+               lost: FV.lost,
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14761-L14762` → after: `L14777-L14778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14777-L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14777-L14778) · [Before (L14761-L14762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14761-L14762)

```diff
-                 gameCategory: kk.gameCategory,
-                 eventType: kk.eventType,
+                 gameCategory: VV.gameCategory,
+                 eventType: VV.eventType,
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14765-L14769` → after: `L14781-L14785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14781-L14785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14781-L14785) · [Before (L14765-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14765-L14769)

```diff
-               share: Gk.share,
-               players: Gk.from.players * Math.min(1, mk > 0 && xk > 0 ? xk / mk : 1),
-               later: Qk
-             }), hk = [ck.step, ck.mostLost, kk.lowestShare].filter((kk => null !== kk && Gk.includes(kk)));
-             return [...new Set(hk)].map((kk => Qk(kk, Gk.slice(Gk.indexOf(kk) + 1).map((kk => Qk(kk, []))))))
+               share: FV.share,
+               players: FV.from.players * Math.min(1, GV > 0 && fV > 0 ? fV / GV : 1),
+               later: kV
+             }), iV = [lV.step, lV.mostLost, VV.lowestShare].filter((VV => null !== VV && FV.includes(VV)));
+             return [...new Set(iV)].map((VV => kV(VV, FV.slice(FV.indexOf(VV) + 1).map((VV => kV(VV, []))))))
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14774-L14791` → after: `L14790-L14807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14790-L14807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14790-L14807) · [Before (L14774-L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14774-L14791)

```diff
-         function fl(kk, mk) {
-           const Gk = (0, gJ.n)(kk);
-           return Gk.startsWith(`${mk}: `) ? Gk.slice(mk.length + 2) : null
-         }
- 
-         function rl(kk, mk) {
-           var Gk, Qk;
-           const hk = function(kk) {
-             var mk, Gk, Qk, hk;
-             const ck = null !== (mk = null === (Gk = kk.playerTotals) || void 0 === Gk ? void 0 : Gk.playerTotals) && void 0 !== mk ? mk : {},
-               xk = null !== (Qk = null === (hk = kk.flow) || void 0 === hk ? void 0 : hk.edges) && void 0 !== Qk ? Qk : [];
-             let Hk = null;
-             return (0, gJ.c)(ck, ((mk, Gk, Qk) => {
-               var hk;
-               const ck = null === (hk = kk.worldCode) || void 0 === hk ? void 0 : hk.events.find((kk => kk.isLiteralType && kk.eventType === Gk));
-               if (!El.test(Gk) || void 0 === ck || null !== ck.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function bY(VV, GV) {
+           const FV = (0, oy.k)(VV);
+           return FV.startsWith(`${GV}: `) ? FV.slice(GV.length + 2) : null
+         }
+ 
+         function hY(VV, GV) {
+           var FV, kV;
+           const iV = function(VV) {
+             var GV, FV, kV, iV;
+             const lV = null !== (GV = null === (FV = VV.playerTotals) || void 0 === FV ? void 0 : FV.playerTotals) && void 0 !== GV ? GV : {},
+               fV = null !== (kV = null === (iV = VV.flow) || void 0 === iV ? void 0 : iV.edges) && void 0 !== kV ? kV : [];
+             let KV = null;
+             return (0, oy.b)(lV, ((GV, FV, kV) => {
+               var iV;
+               const lV = null === (iV = VV.worldCode) || void 0 === iV ? void 0 : iV.events.find((VV => VV.isLiteralType && VV.eventType === FV));
+               if (!EY.test(FV) || void 0 === lV || null !== lV.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14793-L14794` → after: `L14809-L14810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14809-L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14809-L14810) · [Before (L14793-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14793-L14794)

```diff
-                     value: mk,
-                     players: Gk
+                     value: GV,
+                     players: FV
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14796-L14797` → after: `L14812-L14813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14812-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14812-L14813) · [Before (L14796-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14796-L14797)

```diff
-                 })).sort(((kk, mk) => mk.players - kk.players)),
-                 dk = new Map(Jk.map(((kk, mk) => {
+                 })).sort(((VV, GV) => GV.players - VV.players)),
+                 IV = new Map(yV.map(((VV, GV) => {
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14799-L14801` → after: `L14815-L14817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14815-L14817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14815-L14817) · [Before (L14799-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14799-L14801)

```diff
-                     value: Gk
-                   } = kk;
-                   return [Gk, mk]
+                     value: FV
+                   } = VV;
+                   return [FV, GV]
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14803` → after: `L14819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14819) · [Before (L14803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14803)

```diff
-                 Zk = Jk.every((kk => {
+                 dV = yV.every((VV => {
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14805-L14807` → after: `L14821-L14823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14821-L14823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14821-L14823) · [Before (L14805-L14807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14805-L14807)

```diff
-                     value: mk
-                   } = kk;
-                   return ck.values.includes(mk)
+                     value: GV
+                   } = VV;
+                   return lV.values.includes(GV)
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14809` → after: `L14825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14825) · [Before (L14809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14809)

```diff
-                 jk = Jk.slice(1).every(((kk, mk) => {
+                 XV = yV.slice(1).every(((VV, GV) => {
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14811-L14813` → after: `L14827-L14829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14827-L14829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14827-L14829) · [Before (L14811-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14811-L14813)

```diff
-                     players: Gk
-                   } = kk;
-                   return Gk < Jk[mk].players
+                     players: FV
+                   } = VV;
+                   return FV < yV[GV].players
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14815-L14819` → after: `L14831-L14835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14831-L14835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14831-L14835) · [Before (L14815-L14819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14815-L14819)

```diff
-                 Mk = xk.some((kk => {
-                   var mk, Qk;
-                   const hk = dk.get(null !== (mk = fl(kk.from, Gk)) && void 0 !== mk ? mk : ""),
-                     ck = dk.get(null !== (Qk = fl(kk.to, Gk)) && void 0 !== Qk ? Qk : "");
-                   return void 0 !== hk && void 0 !== ck && hk > ck
+                 MV = fV.some((VV => {
+                   var GV, kV;
+                   const iV = IV.get(null !== (GV = bY(VV.from, FV)) && void 0 !== GV ? GV : ""),
+                     lV = IV.get(null !== (kV = bY(VV.to, FV)) && void 0 !== kV ? kV : "");
+                   return void 0 !== iV && void 0 !== lV && iV > lV
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14821-L14825` → after: `L14837-L14841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14837-L14841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14837-L14841) · [Before (L14821-L14825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14821-L14825)

```diff
-                 nk = null === Hk || Jk[0].players > Hk.values[0].players;
-               Jk.length >= al && Zk && jk && !Mk && nk && (Hk = {
-                 gameCategory: mk,
-                 eventType: Gk,
-                 values: Jk
+                 LV = null === KV || yV[0].players > KV.values[0].players;
+               yV.length >= UY && dV && XV && !MV && LV && (KV = {
+                 gameCategory: GV,
+                 eventType: FV,
+                 values: yV
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14827-L14830` → after: `L14843-L14846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14843-L14846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14843-L14846) · [Before (L14827-L14830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14827-L14830)

```diff
-             })), Hk
-           }(kk);
-           if (null === hk) return [];
-           const ck = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0,
+             })), KV
+           }(VV);
+           if (null === iV) return [];
+           const lV = null !== (FV = null === (kV = VV.stats) || void 0 === kV ? void 0 : kV.rankingWindow.uniquePlayers) && void 0 !== FV ? FV : 0,
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14832-L14838` → after: `L14848-L14854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14848-L14854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14848-L14854) · [Before (L14832-L14838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14832-L14838)

```diff
-               values: xk,
-               eventType: Hk
-             } = hk,
-             Jk = xk[0].players,
-             dk = {
-               gameCategory: hk.gameCategory,
-               eventType: Hk,
+               values: fV,
+               eventType: KV
+             } = iV,
+             yV = fV[0].players,
+             IV = {
+               gameCategory: iV.gameCategory,
+               eventType: KV,
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14841-L14846` → after: `L14857-L14862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14857-L14862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14857-L14862) · [Before (L14841-L14846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14841-L14846)

```diff
-             Zk = xk.slice(1).flatMap(((kk, Gk) => {
-               const Qk = xk[Gk];
-               return Qk.players >= mk && Qk.players >= Jk * Kl ? [{
-                 from: Qk,
-                 to: kk,
-                 lost: Qk.players - kk.players
+             dV = fV.slice(1).flatMap(((VV, FV) => {
+               const kV = fV[FV];
+               return kV.players >= GV && kV.players >= yV * ZY ? [{
+                 from: kV,
+                 to: VV,
+                 lost: kV.players - VV.players
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14849-L14851` → after: `L14865-L14867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14865-L14867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14865-L14867) · [Before (L14849-L14851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14849-L14851)

```diff
-             jk = (kk, mk) => ({
-               from: kk.from.value,
-               to: kk.to.value,
+             XV = (VV, GV) => ({
+               from: VV.from.value,
+               to: VV.to.value,
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14853-L14854` → after: `L14869-L14870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14869-L14870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14869-L14870) · [Before (L14853-L14854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14853-L14854)

```diff
-               fromPlayers: kk.from.players,
-               lost: kk.lost,
+               fromPlayers: VV.from.players,
+               lost: VV.lost,
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14857-L14861` → after: `L14873-L14877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14873-L14877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14873-L14877) · [Before (L14857-L14861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14857-L14861)

```diff
-               selection: dk,
-               group: Hk,
-               share: kk.to.players / kk.from.players,
-               players: kk.from.players * Math.min(1, Jk > 0 && ck > 0 ? ck / Jk : 1),
-               later: mk
+               selection: IV,
+               group: KV,
+               share: VV.to.players / VV.from.players,
+               players: VV.from.players * Math.min(1, yV > 0 && lV > 0 ? lV / yV : 1),
+               later: GV
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14863-L14868` → after: `L14879-L14884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14879-L14884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14879-L14884) · [Before (L14863-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14863-L14868)

```diff
-             Mk = [...Zk].sort(((kk, mk) => mk.lost - kk.lost))[0],
-             nk = [...Zk].sort(((kk, mk) => kk.to.players / kk.from.players - mk.to.players / mk.from.players))[0];
-           return [...new Set([Mk, nk])].flatMap((kk => {
-             if (void 0 === kk) return [];
-             const mk = Zk.slice(Zk.indexOf(kk) + 1).map((kk => jk(kk, [])));
-             return [jk(kk, mk)]
+             MV = [...dV].sort(((VV, GV) => GV.lost - VV.lost))[0],
+             LV = [...dV].sort(((VV, GV) => VV.to.players / VV.from.players - GV.to.players / GV.from.players))[0];
+           return [...new Set([MV, LV])].flatMap((VV => {
+             if (void 0 === VV) return [];
+             const GV = dV.slice(dV.indexOf(VV) + 1).map((VV => XV(VV, [])));
+             return [XV(VV, GV)]
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14872` → after: `L14888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14888) · [Before (L14872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14872)

```diff
-         function sl(kk, mk) {
+         function QY(VV, GV) {
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14874-L14880` → after: `L14890-L14896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14890-L14896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14890-L14896) · [Before (L14874-L14880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14874-L14880)

```diff
-             share: Gk,
-             players: Qk,
-             later: hk,
-             ...ck
-           } = kk, xk = 1 - Gk - Ol;
-           return xk > 0 && Qk >= mk && ck.fromPlayers >= mk ? {
-             ...ck,
+             share: FV,
+             players: kV,
+             later: iV,
+             ...lV
+           } = VV, fV = 1 - FV - rY;
+           return fV > 0 && kV >= GV && lV.fromPlayers >= GV ? {
+             ...lV,
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14882` → after: `L14898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14898) · [Before (L14882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14882)

```diff
-             score: xk * Qk
+             score: fV * kV
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14886-L14891` → after: `L14902-L14907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14902-L14907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14902-L14907) · [Before (L14886-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14886-L14891)

```diff
-         function kp(kk, mk, Gk, Qk, hk, ck) {
-           if (Gk.length < al || Gk[0].players < Qk) return null;
-           const xk = Gk.slice(1).flatMap(((kk, mk) => {
-             const ck = Gk[mk],
-               xk = hk > 0 ? Math.min(ck.players, hk) : ck.players;
-             return ck.players >= Qk ? [(1 - Math.min(1, kk.players / ck.players) - Ol) * xk] : []
+         function Vw(VV, GV, FV, kV, iV, lV) {
+           if (FV.length < UY || FV[0].players < kV) return null;
+           const fV = FV.slice(1).flatMap(((VV, GV) => {
+             const lV = FV[GV],
+               fV = iV > 0 ? Math.min(lV.players, iV) : lV.players;
+             return lV.players >= kV ? [(1 - Math.min(1, VV.players / lV.players) - rY) * fV] : []
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14895-L14912` → after: `L14911-L14928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14911-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14911-L14928) · [Before (L14895-L14912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14895-L14912)

```diff
-             eventType: kk,
-             order: mk,
-             values: Gk.slice(0, wl),
-             hasMore: Gk.length > wl,
-             selection: ck,
-             score: (0, Jk.A)(xk, 0)
-           }
-         }
- 
-         function mp(kk, mk, Gk) {
-           var Qk, hk, ck, xk;
-           const Hk = null !== (Qk = null === (hk = kk.stats) || void 0 === hk ? void 0 : hk.rankingWindow.uniquePlayers) && void 0 !== Qk ? Qk : 0,
-             Jk = null !== (ck = null === (xk = mk.dropoff) || void 0 === xk ? void 0 : xk.mostAboveMedian) && void 0 !== ck ? ck : null;
-           if (null === Jk || Hk < Gk) return null;
-           const dk = MM(Jk);
-           if (null === dk.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: VV,
+             order: GV,
+             values: FV.slice(0, JY),
+             hasMore: FV.length > JY,
+             selection: lV,
+             score: (0, yV.Q)(fV, 0)
+           }
+         }
+ 
+         function Gw(VV, GV, FV) {
+           var kV, iV, lV, fV;
+           const KV = null !== (kV = null === (iV = VV.stats) || void 0 === iV ? void 0 : iV.rankingWindow.uniquePlayers) && void 0 !== kV ? kV : 0,
+             yV = null !== (lV = null === (fV = GV.dropoff) || void 0 === fV ? void 0 : fV.mostAboveMedian) && void 0 !== lV ? lV : null;
+           if (null === yV || KV < FV) return null;
+           const IV = RM(yV);
+           if (null === IV.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14914-L14917` → after: `L14930-L14933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14930-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14930-L14933) · [Before (L14914-L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14914-L14917)

```diff
-             minute: dk.minute,
-             ended: dk.endedPercent,
-             typicalEnded: dk.medianEndedPercent,
-             score: Zk / 100 * Hk
+             minute: IV.minute,
+             ended: IV.endedPercent,
+             typicalEnded: IV.medianEndedPercent,
+             score: dV / 100 * KV
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14921-L14922` → after: `L14937-L14938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14937-L14938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14937-L14938) · [Before (L14921-L14922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14921-L14922)

```diff
-         function Gp(kk, mk) {
-           const Gk = 1 === kk.events.filter((kk => kk.eventType === mk.eventType)).length;
+         function Fw(VV, GV) {
+           const FV = 1 === VV.events.filter((VV => VV.eventType === GV.eventType)).length;
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14924-L14926` → after: `L14940-L14942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14940-L14942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14940-L14942) · [Before (L14924-L14926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14924-L14926)

```diff
-             gameCategory: kk.gameCategoryId,
-             eventType: mk.eventType,
-             eventValue: Gk ? null : mk.eventValue
+             gameCategory: VV.gameCategoryId,
+             eventType: GV.eventType,
+             eventValue: FV ? null : GV.eventValue
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14930-L14934` → after: `L14946-L14950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14946-L14950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14946-L14950) · [Before (L14930-L14934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14930-L14934)

```diff
-         function Qp(kk, mk) {
-           var Gk, Qk;
-           const hk = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0,
-             ck = [...kk.heatmaps].sort(((kk, mk) => mk.players.totalCount - kk.players.totalCount))[0];
-           if (void 0 === ck || hk < mk) return null;
+         function kw(VV, GV) {
+           var FV, kV;
+           const iV = null !== (FV = null === (kV = VV.stats) || void 0 === kV ? void 0 : kV.rankingWindow.uniquePlayers) && void 0 !== FV ? FV : 0,
+             lV = [...VV.heatmaps].sort(((VV, GV) => GV.players.totalCount - VV.players.totalCount))[0];
+           if (void 0 === lV || iV < GV) return null;
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14936-L14943` → after: `L14952-L14959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14952-L14959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14952-L14959) · [Before (L14936-L14943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14936-L14943)

```diff
-             areas: xk,
-             total: Hk
-           } = wn(ck.players), Jk = xk[0];
-           if (void 0 === Jk || Hk <= 0 || Jk.count / Hk < tl) return null;
-           const dk = kk => ({
-               x: kk.x,
-               z: kk.z,
-               y: kk.busiestY
+             areas: fV,
+             total: KV
+           } = JL(lV.players), yV = fV[0];
+           if (void 0 === yV || KV <= 0 || yV.count / KV < vY) return null;
+           const IV = VV => ({
+               x: VV.x,
+               z: VV.z,
+               y: VV.busiestY
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14945` → after: `L14961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14961) · [Before (L14945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14945)

```diff
-             Zk = Jk.count / Hk;
+             dV = yV.count / KV;
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14948-L14953` → after: `L14964-L14969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14964-L14969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14964-L14969) · [Before (L14948-L14953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14948-L14953)

```diff
-             category: ck.gameCategoryId,
-             square: dk(Jk),
-             share: Zk,
-             next: xk.slice(1, 1 + Nl).filter((kk => kk.count / Hk >= Bl)).map((kk => ({
-               square: dk(kk),
-               share: kk.count / Hk
+             category: lV.gameCategoryId,
+             square: IV(yV),
+             share: dV,
+             next: fV.slice(1, 1 + PY).filter((VV => VV.count / KV >= SY)).map((VV => ({
+               square: IV(VV),
+               share: VV.count / KV
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14956` → after: `L14972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14972) · [Before (L14956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14956)

```diff
-               gameCategory: ck.gameCategoryId,
+               gameCategory: lV.gameCategoryId,
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14960-L14976` → after: `L14976-L14992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14976-L14992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14976-L14992) · [Before (L14960-L14976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14960-L14976)

```diff
-             score: (Zk - tl) * hk
-           }
-         }
-         const hp = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           cp = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function xp(kk, mk) {
-           var Gk, Qk, hk, ck;
-           if (! function(kk) {
-               var mk, Gk, Qk, hk;
-               const ck = kk.worldCode;
-               return [...(null !== (mk = null === ck || void 0 === ck ? void 0 : ck.functions) && void 0 !== mk ? mk : []).map((kk => kk.name)), ...(null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.constants) && void 0 !== Gk ? Gk : []).map((kk => kk.name)), ...(null !== … [truncated]
-             }(kk)) return null;
-           const xk = kk.heatmaps.some((kk => kk.players.totalCount > 0 || kk.events.some((kk => kk.heatmap.totalCount > 0)))),
-             Hk = kk.missing.some((kk => Yl.test(kk)));
-           if ((null !== (Gk = null === (Qk = kk.flow) || void 0 === Qk ? void 0 : Qk.edges.length) && void 0 !== Gk ? Gk : 0) > 0 || mk.progressions.length > 0 || xk || Hk) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (dV - vY) * iV
+           }
+         }
+         const iw = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           lw = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function fw(VV, GV) {
+           var FV, kV, iV, lV;
+           if (! function(VV) {
+               var GV, FV, kV, iV;
+               const lV = VV.worldCode;
+               return [...(null !== (GV = null === lV || void 0 === lV ? void 0 : lV.functions) && void 0 !== GV ? GV : []).map((VV => VV.name)), ...(null !== (FV = null === lV || void 0 === lV ? void 0 : lV.constants) && void 0 !== FV ? FV : []).map((VV => VV.name)), ...(null !== … [truncated]
+             }(VV)) return null;
+           const fV = VV.heatmaps.some((VV => VV.players.totalCount > 0 || VV.events.some((VV => VV.heatmap.totalCount > 0)))),
+             KV = VV.missing.some((VV => uY.test(VV)));
+           if ((null !== (FV = null === (kV = VV.flow) || void 0 === kV ? void 0 : kV.edges.length) && void 0 !== FV ? FV : 0) > 0 || GV.progressions.length > 0 || fV || KV) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14979` → after: `L14995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R14995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L14995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L14995) · [Before (L14979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14979)

```diff
-             line: zj(kk.worldCode, Jk),
+             line: zX(VV.worldCode, yV),
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14984-L14997` → after: `L15000-L15013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15000-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15000-L15013) · [Before (L14984-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14984-L14997)

```diff
-         function Hp(kk) {
-           var mk, Gk, Qk, hk;
-           const ck = Cn(kk),
-             xk = null !== (mk = null === (Gk = kk.stats) || void 0 === Gk ? void 0 : Gk.rankingWindow.uniquePlayers) && void 0 !== mk ? mk : 0,
-             Hk = xk >= Dl && xk < ul,
-             Jk = Hk ? Dl : ul,
-             dk = function(kk, mk) {
-               return kk.flatMap((kk => {
-                 const Gk = sl(kk, mk);
-                 if (null === Gk) return [];
-                 const Qk = kk.later.map((kk => sl(kk, mk))).filter((kk => null !== kk && kk.lost >= Gk.lost * Vl)).sort(((kk, mk) => mk.lost - kk.lost))[0];
-                 return [void 0 === Qk ? Gk : {
-                   ...Gk,
-                   next: Qk
+         function Kw(VV) {
+           var GV, FV, kV, iV;
+           const lV = qL(VV),
+             fV = null !== (GV = null === (FV = VV.stats) || void 0 === FV ? void 0 : FV.rankingWindow.uniquePlayers) && void 0 !== GV ? GV : 0,
+             KV = fV >= CY && fV < DY,
+             yV = KV ? CY : DY,
+             IV = function(VV, GV) {
+               return VV.flatMap((VV => {
+                 const FV = QY(VV, GV);
+                 if (null === FV) return [];
+                 const kV = VV.later.map((VV => QY(VV, GV))).filter((VV => null !== VV && VV.lost >= FV.lost * nY)).sort(((VV, GV) => GV.lost - VV.lost))[0];
+                 return [void 0 === kV ? FV : {
+                   ...FV,
+                   next: kV
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L14999-L15004` → after: `L15015-L15020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15015-L15020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15015-L15020) · [Before (L14999-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L14999-L15004)

```diff
-               })).sort(((kk, mk) => mk.score - kk.score)).slice(0, Wl)
-             }([...Fl(kk, ck, Jk), ...rl(kk, Jk)], Jk),
-             Zk = null !== (Qk = Hk ? function(kk, mk, Gk) {
-               var Qk, hk;
-               const ck = jM(null !== (Qk = null === (hk = kk.playerTotals) || void 0 === hk ? void 0 : hk.playerTotals) && void 0 !== Qk ? Qk : {}, mk)[0];
-               if (void 0 === ck) return null;
+               })).sort(((VV, GV) => GV.score - VV.score)).slice(0, HY)
+             }([...zY(VV, lV, yV), ...hY(VV, yV)], yV),
+             dV = null !== (kV = KV ? function(VV, GV, FV) {
+               var kV, iV;
+               const lV = jM(null !== (kV = null === (iV = VV.playerTotals) || void 0 === iV ? void 0 : iV.playerTotals) && void 0 !== kV ? kV : {}, GV)[0];
+               if (void 0 === lV) return null;
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15006-L15007` → after: `L15022-L15023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15022-L15023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15022-L15023) · [Before (L15006-L15007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15006-L15007)

```diff
-                 eventType: xk
-               } = ck, Hk = ck.values.map((kk => {
+                 eventType: fV
+               } = lV, KV = lV.values.map((VV => {
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15009-L15011` → after: `L15025-L15027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15025-L15027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15025-L15027) · [Before (L15009-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15009-L15011)

```diff
-                   value: mk,
-                   players: Gk
-                 } = kk;
+                   value: GV,
+                   players: FV
+                 } = VV;
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15013-L15014` → after: `L15029-L15030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15029-L15030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15029-L15030) · [Before (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15013-L15014)

```diff
-                   name: Al(xk, mk),
-                   players: Gk
+                   name: sY(fV, GV),
+                   players: FV
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15016-L15018` → after: `L15032-L15034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15032-L15034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15032-L15034) · [Before (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15016-L15018)

```diff
-               })), Jk = {
-                 gameCategory: ck.gameCategory,
-                 eventType: xk,
+               })), yV = {
+                 gameCategory: lV.gameCategory,
+                 eventType: fV,
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15020-L15022` → after: `L15036-L15038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15036-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15036-L15038) · [Before (L15020-L15022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15020-L15022)

```diff
-               }, dk = kp(xk, "number", Hk, mk, Gk, Jk), Zk = ck.steps.filter((kk => kk.from.players >= zl && 1 - kk.share > Ol)).sort(((kk, mk) => kk.share - mk.share || mk.lost - kk.lost))[0];
-               return "ladder" !== (null === dk || void 0 === dk ? void 0 : dk.kind) || void 0 === Zk ? dk : {
-                 ...dk,
+               }, IV = Vw(fV, "number", KV, GV, FV, yV), dV = lV.steps.filter((VV => VV.from.players >= xY && 1 - VV.share > rY)).sort(((VV, GV) => VV.share - GV.share || GV.lost - VV.lost))[0];
+               return "ladder" !== (null === IV || void 0 === IV ? void 0 : IV.kind) || void 0 === dV ? IV : {
+                 ...IV,
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15024-L15028` → after: `L15040-L15044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15040-L15044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15040-L15044) · [Before (L15024-L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15024-L15028)

```diff
-                   from: Al(xk, Zk.from.value),
-                   to: Al(xk, Zk.to.value),
-                   fromPlayers: Zk.from.players,
-                   reached: Zk.reached,
-                   isOrLater: Zk.reached > Zk.to.players
+                   from: sY(fV, dV.from.value),
+                   to: sY(fV, dV.to.value),
+                   fromPlayers: dV.from.players,
+                   reached: dV.reached,
+                   isOrLater: dV.reached > dV.to.players
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15031-L15038` → after: `L15047-L15054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15047-L15054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15047-L15054) · [Before (L15031-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15031-L15038)

```diff
-             }(kk, Jk, xk) : null) && void 0 !== Qk ? Qk : 0 === dk.length ? function(kk, mk, Gk) {
-               var Qk, hk;
-               let ck = null;
-               const xk = null !== (Qk = null === (hk = kk.playerTotals) || void 0 === hk ? void 0 : hk.playerTotals) && void 0 !== Qk ? Qk : {};
-               return (0, gJ.c)(xk, ((kk, Qk, hk) => {
-                 if (!El.test(Qk)) return;
-                 const xk = kp(Qk, "players", Object.entries(hk).map((kk => {
-                   let [mk, Gk] = kk;
+             }(VV, yV, fV) : null) && void 0 !== kV ? kV : 0 === IV.length ? function(VV, GV, FV) {
+               var kV, iV;
+               let lV = null;
+               const fV = null !== (kV = null === (iV = VV.playerTotals) || void 0 === iV ? void 0 : iV.playerTotals) && void 0 !== kV ? kV : {};
+               return (0, oy.b)(fV, ((VV, kV, iV) => {
+                 if (!EY.test(kV)) return;
+                 const fV = Vw(kV, "players", Object.entries(iV).map((VV => {
+                   let [GV, FV] = VV;
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15040-L15041` → after: `L15056-L15057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15056-L15057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15056-L15057) · [Before (L15040-L15041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15040-L15041)

```diff
-                     name: mk,
-                     players: Gk
+                     name: GV,
+                     players: FV
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15043-L15045` → after: `L15059-L15061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15059-L15061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15059-L15061) · [Before (L15043-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15043-L15045)

```diff
-                 })).sort(((kk, mk) => mk.players - kk.players)), mk, Gk, {
-                   gameCategory: kk,
-                   eventType: Qk,
+                 })).sort(((VV, GV) => GV.players - VV.players)), GV, FV, {
+                   gameCategory: VV,
+                   eventType: kV,
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15048-L15060` → after: `L15064-L15076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15064-L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15064-L15076) · [Before (L15048-L15060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15048-L15060)

```diff
-                 "ladder" === (null === xk || void 0 === xk ? void 0 : xk.kind) && (null === ck || xk.values[0].players > ck.values[0].players) && (ck = xk)
-               })), ck
-             }(kk, Jk, xk) : null,
-             jk = null === Zk ? dk : [Zk],
-             Mk = mp(kk, ck, Jk),
-             nk = null !== (hk = function(kk, mk) {
-               var Gk, Qk;
-               const hk = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0;
-               if (hk < mk) return null;
-               let ck = null;
-               for (const xk of kk.heatmaps)
-                 for (const Gk of xk.events) {
-                   if (!(0, uZ.k)(Gk.eventType) || null !== (0, UJ.h)(Gk.eventType, Gk.eventValue, kk.worldCode)) continue;
+                 "ladder" === (null === fV || void 0 === fV ? void 0 : fV.kind) && (null === lV || fV.values[0].players > lV.values[0].players) && (lV = fV)
+               })), lV
+             }(VV, yV, fV) : null,
+             XV = null === dV ? IV : [dV],
+             MV = Gw(VV, lV, yV),
+             LV = null !== (iV = function(VV, GV) {
+               var FV, kV;
+               const iV = null !== (FV = null === (kV = VV.stats) || void 0 === kV ? void 0 : kV.rankingWindow.uniquePlayers) && void 0 !== FV ? FV : 0;
+               if (iV < GV) return null;
+               let lV = null;
+               for (const fV of VV.heatmaps)
+                 for (const FV of fV.events) {
+                   if (!(0, Jd.j)(FV.eventType) || null !== (0, wy.j)(FV.eventType, FV.eventValue, VV.worldCode)) continue;
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15062-L15065` → after: `L15078-L15081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15078-L15081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15078-L15081) · [Before (L15062-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15062-L15065)

```diff
-                     areas: Qk,
-                     total: hk
-                   } = wn(Gk.heatmap), Hk = Qk[0];
-                   void 0 === Hk || hk < mk || Hk.count / hk < tl || null !== ck && Hk.count <= ck.count || (ck = {
+                     areas: kV,
+                     total: iV
+                   } = JL(FV.heatmap), KV = kV[0];
+                   void 0 === KV || iV < GV || KV.count / iV < vY || null !== lV && KV.count <= lV.count || (lV = {
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15067` → after: `L15083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15083) · [Before (L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15067)

```diff
-                     category: xk.gameCategoryId,
+                     category: fV.gameCategoryId,
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15069-L15071` → after: `L15085-L15087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15085-L15087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15085-L15087) · [Before (L15069-L15071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15069-L15071)

```diff
-                       x: Hk.x,
-                       z: Hk.z,
-                       y: Hk.busiestY
+                       x: KV.x,
+                       z: KV.z,
+                       y: KV.busiestY
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15073-L15076` → after: `L15089-L15092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15089-L15092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15089-L15092) · [Before (L15073-L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15073-L15076)

```diff
-                     count: Hk.count,
-                     total: hk,
-                     death: "" === Gk.eventValue ? null : `${Gk.eventType}: ${Gk.eventValue}`,
-                     selection: Gp(xk, Gk)
+                     count: KV.count,
+                     total: iV,
+                     death: "" === FV.eventValue ? null : `${FV.eventType}: ${FV.eventValue}`,
+                     selection: Fw(fV, FV)
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15079-L15081` → after: `L15095-L15097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15095-L15097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15095-L15097) · [Before (L15079-L15081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15079-L15081)

```diff
-               return null === ck ? null : {
-                 ...ck,
-                 score: (ck.count / ck.total - tl) * hk
+               return null === lV ? null : {
+                 ...lV,
+                 score: (lV.count / lV.total - vY) * iV
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15083-L15094` → after: `L15099-L15110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15099-L15110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15099-L15110) · [Before (L15083-L15094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15083-L15094)

```diff
-             }(kk, Jk)) && void 0 !== hk ? hk : Qp(kk, Jk),
-             ek = null !== Mk && (0 === jk.length || Mk.score > jk[0].score) ? [Mk, ...jk] : jk,
-             Xk = (null === nk ? ek : [...ek, nk]).map((kk => Hk ? {
-               ...kk,
-               fewPlayers: xk
-             } : kk)),
-             Uk = xp(kk, ck);
-           return null === Uk ? Xk : [...Xk, Uk]
-         }
- 
-         function Jp(kk) {
-           return ` ${kk.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const dp=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Zp(kk,mk){const Gk=Jp(mk);switch(kk.kind){case"step":{const mk=function(kk){var mk,Gk;return null!==(mk … [truncated]
+             }(VV, yV)) && void 0 !== iV ? iV : kw(VV, yV),
+             jV = null !== MV && (0 === XV.length || MV.score > XV[0].score) ? [MV, ...XV] : XV,
+             RV = (null === LV ? jV : [...jV, LV]).map((VV => KV ? {
+               ...VV,
+               fewPlayers: fV
+             } : VV)),
+             eV = fw(VV, lV);
+           return null === eV ? RV : [...RV, eV]
+         }
+ 
+         function yw(VV) {
+           return ` ${VV.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Iw=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function dw(VV,GV){const FV=yw(GV);switch(VV.kind){case"step":{const GV=function(VV){var GV,FV;return null!==(GV … [truncated]
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15096` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15112) · [Before (L15096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15096)

```diff
-             mk[1]
+             GV[1]
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15099` → after: `L15115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15115) · [Before (L15099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15099)

```diff
-             mk[2]
+             GV[2]
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15101` → after: `L15117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15117) · [Before (L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15101)

```diff
-           `]}(kk).some((kk=>function(kk,mk){const Gk=Jp(mk).trim();return""!==Gk&&kk.includes(`
+           `]}(VV).some((VV=>function(VV,GV){const FV=yw(GV).trim();return""!==FV&&VV.includes(`
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15103` → after: `L15119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15119) · [Before (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15103)

```diff
-             Gk
+             FV
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15105` → after: `L15121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15121) · [Before (L15105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15105)

```diff
-           `)}(Gk,kk)));return Qk(kk.to)||Qk(kk.from)&&null!==mk&&Gk.includes(`
+           `)}(FV,VV)));return kV(VV.to)||kV(VV.from)&&null!==GV&&FV.includes(`
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15107` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15123) · [Before (L15107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15107)

```diff
-             mk
+             GV
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15109` → after: `L15125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15125) · [Before (L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15109)

```diff
-           `)}case"deaths":case"place":{const{square:Gk}=kk;return function(kk){return[...kk.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((kk=>({x:Number(kk[1]),z:Number(kk[2])})))}(mk).some((kk=>function(kk,mk){return kk.x>=mk.x&&kk.x<mk.x+Sn&&kk.z>=m … [truncated]
+           `)}case"deaths":case"place":{const{square:FV}=VV;return function(VV){return[...VV.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((VV=>({x:Number(VV[1]),z:Number(VV[2])})))}(GV).some((VV=>function(VV,GV){return VV.x>=GV.x&&VV.x<GV.x+mL&&VV.z>=G … [truncated]
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15111` → after: `L15127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15127) · [Before (L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15111)

```diff
-             Qk
+             kV
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15115` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15131) · [Before (L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15115)

```diff
-             Qk
+             kV
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15119` → after: `L15135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15135) · [Before (L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15119)

```diff
-             Qk
+             kV
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15123` → after: `L15139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15139) · [Before (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15123)

```diff
-             Qk
+             kV
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15127` → after: `L15143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15143) · [Before (L15127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15127)

```diff
-             kk
+             VV
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15129` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15145) · [Before (L15129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15129)

```diff
-           `)))}}}function jp(kk,mk,Gk){if("young"===Gk){var Qk;const Gk=[kk.reduce(((kk,mk)=>"unseen"!==mk.kind&&(null===kk||mk.score>kk.score)?mk:kk),null),null!==(Qk=kk.find((kk=>"unseen"===kk.kind)))&&void 0!==Qk?Qk:null].find((kk=>null!==kk&&!Zp(kk,mk)));return void 0===Gk||n … [truncated]
+           `)))}}}function Xw(VV,GV,FV){if("young"===FV){var kV;const FV=[VV.reduce(((VV,GV)=>"unseen"!==GV.kind&&(null===VV||GV.score>VV.score)?GV:VV),null),null!==(kV=VV.find((VV=>"unseen"===VV.kind)))&&void 0!==kV?kV:null].find((VV=>null!==VV&&!dw(VV,GV)));return void 0===FV||n … [truncated]
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15131` → after: `L15147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15147) · [Before (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15131)

```diff
-             kk
+             VV
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15134` → after: `L15150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15150) · [Before (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15134)

```diff
-             Qk[2]
+             kV[2]
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15138` → after: `L15154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15154) · [Before (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15138)

```diff
-             kk
+             VV
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15141` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15157) · [Before (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15141)

```diff
-             mk
+             GV
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15145` → after: `L15161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15161) · [Before (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15145)

```diff
-             kk.x
+             VV.x
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15148` → after: `L15164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15164) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15148)

```diff
-             kk.x + Gk
+             VV.x + FV
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15150` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15166) · [Before (L15150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15150)

```diff
-             kk.z
+             VV.z
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15153` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15169) · [Before (L15153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15153)

```diff
-             kk.z + Gk
+             VV.z + FV
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15156` → after: `L15172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15172) · [Before (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15156)

```diff
-             mk ? ` (height y ${kk.y})` : ""
+             GV ? ` (height y ${VV.y})` : ""
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15160` → after: `L15176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15176) · [Before (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15160)

```diff
-             kk.x + mk
+             VV.x + GV
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15162` → after: `L15178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15178) · [Before (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15162)

```diff
-             kk.z + mk
+             VV.z + GV
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15166` → after: `L15182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15182) · [Before (L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15166)

```diff
-             mk("deaths")
+             GV("deaths")
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15168` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15184) · [Before (L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15168)

```diff
-           `];const Gk=kk.indexOf(": "),Qk=-1===Gk?null:function(kk){const mk=kk.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((kk=>""!==kk));return mk.length>0&&mk.length<=3&&mk.every((kk=>/^[A-Za-z]+$/.test(kk)&&!/^[a-z]{3,}ed$/i.test(kk)&&!Up.test(kk.toLowerCase()) … [truncated]
+           `];const FV=VV.indexOf(": "),kV=-1===FV?null:function(VV){const GV=VV.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((VV=>""!==VV));return GV.length>0&&GV.length<=3&&GV.every((VV=>/^[A-Za-z]+$/.test(VV)&&!/^[a-z]{3,}ed$/i.test(VV)&&!ew.test(VV.toLowerCase()) … [truncated]
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15170` → after: `L15186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15186) · [Before (L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15170)

```diff
-             mk("deaths logged as")
+             GV("deaths logged as")
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15174` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15190) · [Before (L15174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15174)

```diff
-             Qk
+             kV
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15177` → after: `L15193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15193) · [Before (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15177)

```diff
-             mk("deaths")
+             GV("deaths")
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15181` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15197) · [Before (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15181)

```diff
-             kk.to
+             VV.to
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15184` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15200) · [Before (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15184)

```diff
-             Gk("or later")
+             FV("or later")
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15188` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15204) · [Before (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15188)

```diff
-             (0, Bc.e)(kk.group)
+             (0, Pl.b)(VV.group)
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15190` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15206) · [Before (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15190)

```diff
-             kk.from
+             VV.from
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15193` → after: `L15209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15209) · [Before (L15193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15193)

```diff
-             kk.to
+             VV.to
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15197` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15213) · [Before (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15197)

```diff
-             (0, Bc.k)(kk.lost)
+             (0, Pl.h)(VV.lost)
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15200` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15216) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15200)

```diff
-             Gk("of the")
+             FV("of the")
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15203` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15219) · [Before (L15203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15203)

```diff
-             (0, Bc.k)(kk.fromPlayers)
+             (0, Pl.h)(VV.fromPlayers)
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15206` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15222) · [Before (L15206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15206)

```diff
-             Gk("players who reached")
+             FV("players who reached")
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15209` → after: `L15225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15225) · [Before (L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15209)

```diff
-             kk.from
+             VV.from
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15212` → after: `L15228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15228) · [Before (L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15212)

```diff
-             Gk("didn't reach")
+             FV("didn't reach")
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15215` → after: `L15231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15231) · [Before (L15215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15215)

```diff
-             hk
+             iV
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15217` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15233) · [Before (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15217)

```diff
-             Jk
+             yV
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15220` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15236) · [Before (L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15220)

```diff
-             ck
+             lV
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15223` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15239) · [Before (L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15223)

```diff
-             Gk("in 100 players who get to")
+             FV("in 100 players who get to")
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15226` → after: `L15242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15242) · [Before (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15226)

```diff
-             kk.from
+             VV.from
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15229` → after: `L15245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15245) · [Before (L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15229)

```diff
-             Gk("don't get to")
+             FV("don't get to")
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15232` → after: `L15248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15248) · [Before (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15232)

```diff
-             hk
+             iV
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15236` → after: `L15252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15252) · [Before (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15236)

```diff
-             ck
+             lV
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15239` → after: `L15255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15255) · [Before (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15239)

```diff
-             Gk("of every 100 players who reach")
+             FV("of every 100 players who reach")
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15242` → after: `L15258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15258) · [Before (L15242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15242)

```diff
-             kk.from
+             VV.from
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15244` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15260) · [Before (L15244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15244)

```diff
-             (0, Bc.k)(kk.fromPlayers)
+             (0, Pl.h)(VV.fromPlayers)
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15246` → after: `L15262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15262) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15246)

```diff
-             Gk("don't reach")
+             FV("don't reach")
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15249` → after: `L15265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15265) · [Before (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15249)

```diff
-             hk
+             iV
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15251` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15267) · [Before (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15251)

```diff
-             (0, Bc.k)(kk.fromPlayers - kk.lost)
+             (0, Pl.h)(VV.fromPlayers - VV.lost)
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15253` → after: `L15269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15269) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15253)

```diff
-             Jk
+             yV
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15257` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15273) · [Before (L15257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15257)

```diff
-             ck
+             lV
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15260` → after: `L15276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15276) · [Before (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15260)

```diff
-             Gk("of every 100 players who reach")
+             FV("of every 100 players who reach")
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15263` → after: `L15279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15279) · [Before (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15263)

```diff
-             kk.from
+             VV.from
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15266` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15282) · [Before (L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15266)

```diff
-             Gk("don't reach")
+             FV("don't reach")
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15269` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15285) · [Before (L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15269)

```diff
-             hk
+             iV
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15271` → after: `L15287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15287) · [Before (L15271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15271)

```diff
-               (0, Bc.k)(kk.lost)
+               (0, Pl.h)(VV.lost)
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15274` → after: `L15290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15290) · [Before (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15274)

```diff
-               Gk("of")
+               FV("of")
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15277` → after: `L15293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15293) · [Before (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15277)

```diff
-               (0, Bc.k)(kk.fromPlayers)
+               (0, Pl.h)(VV.fromPlayers)
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15279` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15295) · [Before (L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15279)

```diff
-               Jk
+               yV
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15282` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15298) · [Before (L15282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15282)

```diff
-             Gk("in")
+             FV("in")
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15285` → after: `L15301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15301) · [Before (L15285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15285)

```diff
-             kk.category
+             VV.category
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15289` → after: `L15305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15305) · [Before (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15289)

```diff
-             (0, Bc.k)(kk.count)
+             (0, Pl.h)(VV.count)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15292` → after: `L15308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15308) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15292)

```diff
-             Gk("of")
+             FV("of")
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15295` → after: `L15311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15311) · [Before (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15295)

```diff
-             (0, Bc.k)(kk.total)
+             (0, Pl.h)(VV.total)
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15297` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15313) · [Before (L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15297)

```diff
-           `:null,xk=Mp(kk.count,kk.total),Hk=gp(kk.death,Gk);return mk?{label:2*kk.count>kk.total?Gk("Most deaths"):Gk("Many deaths"),parts:[null!==ck&&void 0!==ck?ck:`
+           `:null,fV=Mw(VV.count,VV.total),KV=gw(VV.death,FV);return GV?{label:2*VV.count>VV.total?FV("Most deaths"):FV("Many deaths"),parts:[null!==lV&&void 0!==lV?lV:`
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15299` → after: `L15315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15315) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15299)

```diff
-             xk
+             fV
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15302` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15318) · [Before (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15302)

```diff
-             Gk("in 100")
+             FV("in 100")
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15306` → after: `L15322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15322) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15306)

```diff
-             Gk("happen near")
+             FV("happen near")
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15309` → after: `L15325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15325) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15309)

```diff
-             Xp(kk.square)
+             Rw(VV.square)
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15312` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15328) · [Before (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15312)

```diff
-             hk
+             iV
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15316` → after: `L15332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15332) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15316)

```diff
-             Gk("Death hotspot")
+             FV("Death hotspot")
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15319` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15335) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15319)

```diff
-             hk
+             iV
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15321` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15337) · [Before (L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15321)

```diff
-           `,parts:[null!==ck&&void 0!==ck?ck:`
+           `,parts:[null!==lV&&void 0!==lV?lV:`
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15323` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15339) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15323)

```diff
-             xk
+             fV
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15326` → after: `L15342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15342) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15326)

```diff
-             Gk("of every 100")
+             FV("of every 100")
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15330` → after: `L15346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15346) · [Before (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15330)

```diff
-             hk
+             iV
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15333` → after: `L15349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15349) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15333)

```diff
-             Gk("in the past week happened at")
+             FV("in the past week happened at")
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15336` → after: `L15352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15352) · [Before (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15336)

```diff
-             ep(kk.square)
+             jw(VV.square)
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15340` → after: `L15356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15356) · [Before (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15340)

```diff
-             Gk("in")
+             FV("in")
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15343` → after: `L15359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15359) · [Before (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15343)

```diff
-             kk.category
+             VV.category
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15347` → after: `L15363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15363) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15347)

```diff
-             Gk("near")
+             FV("near")
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15350` → after: `L15366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15366) · [Before (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15350)

```diff
-             Xp(kk.square)
+             Rw(VV.square)
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15353` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15369) · [Before (L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15353)

```diff
-             Qk
+             kV
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15355` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15371) · [Before (L15355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15355)

```diff
-             hk
+             iV
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15358` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15374) · [Before (L15358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15358)

```diff
-             Gk("in 100 minutes of play")
+             FV("in 100 minutes of play")
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15362` → after: `L15378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15378) · [Before (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15362)

```diff
-             ep(mk, !1)
+             jw(GV, !1)
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15364` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15380) · [Before (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15364)

```diff
-               Mp(Qk, 1)
+               Mw(kV, 1)
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15367` → after: `L15383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15383) · [Before (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15367)

```diff
-               Gk("of 100")
+               FV("of 100")
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15370` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15386) · [Before (L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15370)

```diff
-             Gk("Busiest place")
+             FV("Busiest place")
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15373` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15389) · [Before (L15373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15373)

```diff
-             Qk
+             kV
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15377` → after: `L15393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15393) · [Before (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15377)

```diff
-             ep(kk.square)
+             jw(VV.square)
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15379` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15395) · [Before (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15379)

```diff
-             Gk("with")
+             FV("with")
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15382` → after: `L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15398) · [Before (L15382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15382)

```diff
-             hk
+             iV
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15385` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15401) · [Before (L15385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15385)

```diff
-             Gk("of every 100 minutes played")
+             FV("of every 100 minutes played")
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15388` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15404) · [Before (L15388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15388)

```diff
-             0 === ck.length ? "" : `; ${Gk("next busiest")}: ${ck.join(", ")}`
+             0 === lV.length ? "" : `; ${FV("next busiest")}: ${lV.join(", ")}`
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15392` → after: `L15408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15408) · [Before (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15392)

```diff
-             Qk
+             kV
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15394` → after: `L15410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15410) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15394)

```diff
-             (0, Bc.k)(hk)
+             (0, Pl.h)(iV)
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15397` → after: `L15413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15413) · [Before (L15397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15397)

```diff
-             0 === mk ? ` ${Gk("players")}` : ""
+             0 === GV ? ` ${FV("players")}` : ""
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15401` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15417) · [Before (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15401)

```diff
-             Gk("Players per")
+             FV("Players per")
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15404` → after: `L15420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15420) · [Before (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15404)

```diff
-             kk.eventType
+             VV.eventType
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15407` → after: `L15423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15423) · [Before (L15407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15407)

```diff
-             Gk("event")
+             FV("event")
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15411` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15427) · [Before (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15411)

```diff
-             Gk("Players at each")
+             FV("Players at each")
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15414` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15430) · [Before (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15414)

```diff
-             kk.eventType
+             VV.eventType
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15417` → after: `L15433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15433) · [Before (L15417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15417)

```diff
-             np(ck.from, ck.to)
+             Lw(lV.from, lV.to)
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15420` → after: `L15436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15436) · [Before (L15420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15420)

```diff
-             ck.isOrLater ? ` ${Gk("or later")}` : ""
+             lV.isOrLater ? ` ${FV("or later")}` : ""
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15423` → after: `L15439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15439) · [Before (L15423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15423)

```diff
-             Gk("loses the most")
+             FV("loses the most")
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15425` → after: `L15441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15441) · [Before (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15425)

```diff
-             (0, Bc.k)(ck.fromPlayers)
+             (0, Pl.h)(lV.fromPlayers)
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15428` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15444) · [Before (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15428)

```diff
-             (0, Bc.k)(ck.reached)
+             (0, Pl.h)(lV.reached)
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15431` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15447) · [Before (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15431)

```diff
-             Gk("players")
+             FV("players")
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15435` → after: `L15451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15451) · [Before (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15435)

```diff
-             hk
+             iV
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15437` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15453) · [Before (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15437)

```diff
-             mk.join(", ")
+             GV.join(", ")
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15440` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15456) · [Before (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15440)

```diff
-             kk.hasMore ? ", \u2026" : ""
+             VV.hasMore ? ", \u2026" : ""
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15443` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15459) · [Before (L15443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15443)

```diff
-             xk
+             fV
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15447` → after: `L15463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15463) · [Before (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15447)

```diff
-             hk
+             iV
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15450` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15466) · [Before (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15450)

```diff
-             Gk("This line, first inside")
+             FV("This line, first inside")
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15453` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15469) · [Before (L15453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15453)

```diff
-             Gk("would log it")
+             FV("would log it")
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15456` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15472) · [Before (L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15456)

```diff
-             Gk("between minute")
+             FV("between minute")
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15459` → after: `L15475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15475) · [Before (L15459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15459)

```diff
-             kk.minute - 1
+             VV.minute - 1
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15462` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15478) · [Before (L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15462)

```diff
-             Gk("and")
+             FV("and")
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15465` → after: `L15481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15481) · [Before (L15465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15465)

```diff
-             kk.minute
+             VV.minute
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15469` → after: `L15485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15485) · [Before (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15469)

```diff
-             Gk("Minute")
+             FV("Minute")
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15472` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15488) · [Before (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15472)

```diff
-             kk.minute
+             VV.minute
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15476` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15492) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15476)

```diff
-             kk.ended
+             VV.ended
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15479` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15495) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15479)

```diff
-             Gk("in 100 plays end")
+             FV("in 100 plays end")
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15482` → after: `L15498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15498) · [Before (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15482)

```diff
-             Qk
+             kV
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15484` → after: `L15500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15500) · [Before (L15484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15484)

```diff
-             Gk("most games")
+             FV("most games")
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15486` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15502) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15486)

```diff
-             kk.typicalEnded
+             VV.typicalEnded
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15489` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15505) · [Before (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15489)

```diff
-             kk.ended
+             VV.ended
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15492` → after: `L15508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15508) · [Before (L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15492)

```diff
-             Gk("of every 100 sessions end")
+             FV("of every 100 sessions end")
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15495` → after: `L15511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15511) · [Before (L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15495)

```diff
-             Qk
+             kV
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15498` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15514) · [Before (L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15498)

```diff
-             Gk("in a typical Bloxd game")
+             FV("in a typical Bloxd game")
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15500` → after: `L15516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15516) · [Before (L15500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15500)

```diff
-             kk.typicalEnded
+             VV.typicalEnded
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15503` → after: `L15519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15519) · [Before (L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15503)

```diff
-             Gk("do")
+             FV("do")
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15507` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15523) · [Before (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15507)

```diff
-             Gk("Only")
+             FV("Only")
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15510` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15526) · [Before (L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15510)

```diff
-             (0, Bc.k)(kk.fewPlayers)
+             (0, Pl.h)(VV.fewPlayers)
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15513` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15529) · [Before (L15513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15513)

```diff
-             Gk("players this week, so this is a hint.")
+             FV("players this week, so this is a hint.")
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15517` → after: `L15533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15533) · [Before (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15517)

```diff
-             Gk("Only")
+             FV("Only")
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15520` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15536) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15520)

```diff
-             (0, Bc.k)(kk.fewPlayers)
+             (0, Pl.h)(VV.fewPlayers)
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15523` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15539) · [Before (L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15523)

```diff
-             Gk("players this week, so this is a hint:")
+             FV("players this week, so this is a hint:")
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15527` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15543) · [Before (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15527)

```diff
-             xk
+             fV
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15530` → after: `L15546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15546) · [Before (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15530)

```diff
-             hk
+             iV
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15532` → after: `L15548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15548) · [Before (L15532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15532)

```diff
-           `,...ck]:[xk,...Qk.parts]}}function qp(kk,mk){var Gk,Qk;const hk=null!==(Gk=null===(Qk=kk.stats)||void 0===Qk?void 0:Qk.rankingWindow.uniquePlayers)&&void 0!==Gk?Gk:0;return kk.heatmaps.flatMap((Gk=>Gk.events.flatMap((Qk=>{if(!(0,uZ.k)(Qk.eventType)||null!==(0,UJ.h)(Qk. … [truncated]
+           `,...lV]:[fV,...kV.parts]}}function ow(VV,GV){var FV,kV;const iV=null!==(FV=null===(kV=VV.stats)||void 0===kV?void 0:kV.rankingWindow.uniquePlayers)&&void 0!==FV?FV:0;return VV.heatmaps.flatMap((FV=>FV.events.flatMap((kV=>{if(!(0,Jd.j)(kV.eventType)||null!==(0,wy.j)(kV. … [truncated]
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15534` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15550) · [Before (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15534)

```diff
-             Qk.eventType
+             kV.eventType
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15536` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15552) · [Before (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15536)

```diff
-             Qk.eventValue
+             kV.eventValue
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15538` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15554) · [Before (L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15538)

```diff
-           `,selection:Gp(Gk,Qk),score:(Hk.count/xk-tl)*hk}]}))))}function Cp(kk){var mk,Gk;if((null!==(mk=null===(Gk=kk.stats)||void 0===Gk?void 0:Gk.rankingWindow.uniquePlayers)&&void 0!==mk?mk:0)<ul)return[];const Qk=mp(kk,Cn(kk),ul),hk=Qp(kk,ul);return[...null===Qk?[]:[Qk],... … [truncated]
+           `,selection:Fw(FV,kV),score:(KV.count/fV-vY)*iV}]}))))}function Ow(VV){var GV,FV;if((null!==(GV=null===(FV=VV.stats)||void 0===FV?void 0:FV.rankingWindow.uniquePlayers)&&void 0!==GV?GV:0)<DY)return[];const kV=Gw(VV,qL(VV),DY),iV=kw(VV,DY);return[...null===kV?[]:[kV],... … [truncated]
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15540` → after: `L15556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15556) · [Before (L15540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15540)

```diff
-             mk[Gk - 1]
+             GV[FV - 1]
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15543` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15559) · [Before (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15543)

```diff
-             kk
+             VV
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15545` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15561) · [Before (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15545)

```diff
-           `])).some((kk=>Pp.test(kk)))&&!mk.some((kk=>Lp.test(kk)))}((0,gJ.n)(kk.to))&&kk.players>=Rp&&kk.players>=kk.fromPlayers*op));if(1!==hk.length)return null;const[ck]=hk;return{step:mk.from,fromPlayers:ck.fromPlayers,event:(0,gJ.n)(ck.to),players:ck.players}}function Tp(kk … [truncated]
+           `])).some((VV=>Aw.test(VV)))&&!GV.some((VV=>Tw.test(VV)))}((0,oy.k)(VV.to))&&VV.players>=qw&&VV.players>=VV.fromPlayers*tw));if(1!==iV.length)return null;const[lV]=iV;return{step:GV.from,fromPlayers:lV.fromPlayers,event:(0,oy.k)(lV.to),players:lV.players}}function Bw(VV … [truncated]
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15547-L15548` → after: `L15563-L15564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15563-L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15563-L15564) · [Before (L15547-L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15547-L15548)

```diff
-             xk.params[hk]
-           })`;return Bj(ck,xk.callback,xk.params[mk],Gk,Hk,Qk)}}function Np(kk){return mk=>{const Gk=zj(mk,[]);return null!==Gk&&kk.test(Gk.code)?Gk:null}}const Wp=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Vp=new Set(["e … [truncated]
+             fV.params[iV]
+           })`;return nX(lV,fV.callback,fV.params[GV],FV,KV,kV)}}function Pw(VV){return GV=>{const FV=zX(GV,[]);return null!==FV&&VV.test(FV.code)?FV:null}}const Hw=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),nw=new Set(["e … [truncated]
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15550` → after: `L15566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15566) · [Before (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15550)

```diff
-             mk("and")
+             GV("and")
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15552` → after: `L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15568) · [Before (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15552)

```diff
-           `:", "],{code:Gk}]))}const Gq=3;const Qq=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,hq=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,cq=3,xq=.15,Hq=5,Jq=.1,dq=3,Zq=3,jq=2;function Mq( … [truncated]
+           `:", "],{code:FV}]))}const Fo=3;const ko=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,io=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,fo=3,Ko=.15,yo=5,Io=.1,Xo=3,Mo=3,Lo=2;function jo( … [truncated]
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15554` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15570) · [Before (L15554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15554)

```diff
-             kk
+             VV
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15557` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15573) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15557)

```diff
-             mk
+             GV
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15559` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15575) · [Before (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15559)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Xq(kk,mk){return kk.filter((kk=>kk.fromPlayers>=Math.max(Hq,mk*Jq)&&1-kk.reached/kk.fromPlayers>xq)).sort(((kk,mk)=>kk.reached/kk.fromPlayers-mk.reached/mk.fromPlayers||mk.fromPlayers-mk.reached-(kk.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function go(VV,GV){return VV.filter((VV=>VV.fromPlayers>=Math.max(yo,GV*Io)&&1-VV.reached/VV.fromPlayers>Ko)).sort(((VV,GV)=>VV.reached/VV.fromPlayers-GV.reached/GV.fromPlayers||GV.fromPlayers-GV.reached-(VV.fro … [truncated]
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15561` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15577) · [Before (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15561)

```diff
-             Jk.from.split(" / ").slice(0, -1).join(" / ")
+             yV.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15563` → after: `L15579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15579) · [Before (L15563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15563)

```diff
-             kk.type
+             VV.type
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15565` → after: `L15581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15581) · [Before (L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15565)

```diff
-           `,Qk=null!==(xk=ck.get(Gk))&&void 0!==xk?xk:{steps:[],firstPlayers:0,lastFrom:Jk.from,lastNumber:-1/0};Qk.steps.push({from:nq(Jk.from),to:nq(Jk.to),fromPlayers:Jk.fromPlayers,reached:Jk.players,isEnd:!1}),Qk.firstPlayers=Math.max(Qk.firstPlayers,Jk.fromPlayers),mk.to>Qk … [truncated]
+           `,kV=null!==(fV=lV.get(FV))&&void 0!==fV?fV:{steps:[],firstPlayers:0,lastFrom:yV.from,lastNumber:-1/0};kV.steps.push({from:Ro(yV.from),to:Ro(yV.to),fromPlayers:yV.fromPlayers,reached:yV.players,isEnd:!1}),kV.firstPlayers=Math.max(kV.firstPlayers,yV.fromPlayers),GV.to>kV … [truncated]
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15567` → after: `L15583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15583) · [Before (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15567)

```diff
-             mk.type
+             GV.type
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15570` → after: `L15586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15586) · [Before (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15570)

```diff
-             mk.value
+             GV.value
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15572-L15573` → after: `L15588-L15589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15588-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15588-L15589) · [Before (L15572-L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15572-L15573)

```diff
-           `)})),Gk=void 0===kk?Jk.steps:[...Jk.steps,{from:nq(kk.from),to:nq(kk.to),fromPlayers:kk.fromPlayers,reached:kk.players,isEnd:!0}];Gk.length>=cq&&Jk.firstPlayers>=mk&&(null===Hk||Jk.firstPlayers>Hk.firstPlayers)&&(Hk={steps:Gk,firstPlayers:Jk.firstPlayers})}return Hk}(k … [truncated]
-             mk.toLocaleString("en-US")
+           `)})),FV=void 0===VV?yV.steps:[...yV.steps,{from:Ro(VV.from),to:Ro(VV.to),fromPlayers:VV.fromPlayers,reached:VV.players,isEnd:!0}];FV.length>=fo&&yV.firstPlayers>=GV&&(null===KV||yV.firstPlayers>KV.firstPlayers)&&(KV={steps:FV,firstPlayers:yV.firstPlayers})}return KV}(V … [truncated]
+             GV.toLocaleString("en-US")
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15575` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15591) · [Before (L15575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15575)

```diff
-             mk
+             GV
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15578` → after: `L15594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15594) · [Before (L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15578)

```diff
-             Gk(kk.fromPlayers)
+             FV(VV.fromPlayers)
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15581-L15582` → after: `L15597-L15598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15597-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15597-L15598) · [Before (L15581-L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15581-L15582)

```diff
-             Gk(kk.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,Nc.g)(mk,Qk,(0,Nc.m)("\\d,.")).length>0}(kk,Gk))).slice(0,"young"===Qk?0:me(Qk)?jq:Zq)}function Rq(kk,mk,Gk,Qk){const hk=me(Gk),ck=mk[0]===kk.steps[0],xk=Qk(ck?"Hardest steps":"Next hardest steps"),Hk="week"===kk.since?Qk("past week") … [truncated]
+             FV(VV.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,Hl.d)(GV,kV,(0,Hl.i)("\\d,.")).length>0}(VV,FV))).slice(0,"young"===kV?0:Gj(kV)?Lo:Mo)}function To(VV,GV,FV,kV){const iV=Gj(FV),lV=GV[0]===VV.steps[0],fV=kV(lV?"Hardest steps":"Next hardest steps"),KV="week"===VV.since?kV("past week") … [truncated]
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15584` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15600) · [Before (L15584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15584)

```diff
-             xk
+             fV
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15586` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15602) · [Before (L15586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15586)

```diff
-             Hk
+             KV
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15589` → after: `L15605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15605) · [Before (L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15589)

```diff
-             Qk("get to")
+             kV("get to")
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15592` → after: `L15608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15608) · [Before (L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15592)

```diff
-             mk.to
+             GV.to
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15596` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15612) · [Before (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15596)

```diff
-             kk.isFew ? `${(0,Bc.k)(ck)} ${Qk("of the")} ${(0,Bc.k)(mk.fromPlayers)}` : `${xk=ck,Hk=mk.fromPlayers,String(xk>0?Math.max(1,Math.round(xk/Hk*100)):0)} ${Qk("in 100")}`
+             VV.isFew ? `${(0,Pl.h)(lV)} ${kV("of the")} ${(0,Pl.h)(GV.fromPlayers)}` : `${fV=lV,KV=GV.fromPlayers,String(fV>0?Math.max(1,Math.round(fV/KV*100)):0)} ${kV("in 100")}`
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15599` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15615) · [Before (L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15599)

```diff
-             Qk("players who get to")
+             kV("players who get to")
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15602` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15618) · [Before (L15602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15602)

```diff
-             mk.from
+             GV.from
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15605` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15621) · [Before (L15605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15605)

```diff
-             Qk("don't")
+             kV("don't")
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15608` → after: `L15624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15624) · [Before (L15608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15608)

```diff
-             hk
+             iV
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15610` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15626) · [Before (L15610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15610)

```diff
-           `,Jk]}}var xk,Hk;const dk=kk.isFew?(0,Bc.k)(ck):`
+           `,yV]}}var fV,KV;const IV=VV.isFew?(0,Pl.h)(lV):`
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15612` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15628) · [Before (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15612)

```diff
-             Math.round(ck / mk.fromPlayers * 100)
+             Math.round(lV / GV.fromPlayers * 100)
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15615` → after: `L15631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15631) · [Before (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15615)

```diff
-             (0, Bc.k)(mk.fromPlayers)
+             (0, Pl.h)(GV.fromPlayers)
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15618` → after: `L15634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15634) · [Before (L15618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15618)

```diff
-             (0, Bc.k)(mk.reached)
+             (0, Pl.h)(GV.reached)
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15621` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15637) · [Before (L15621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15621)

```diff
-             Qk("players")
+             kV("players")
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15623` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15639) · [Before (L15623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15623)

```diff
-               dk
+               IV
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15626-L15627` → after: `L15642-L15643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15642-L15643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15642-L15643) · [Before (L15626-L15627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15626-L15627)

```diff
-               Qk("get no further")
-             }) `,Jk]}}))}}const Pq=10,Lq=.25,iq=.9,Iq=20,Tq=.15,vq=5,Sq=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,uq=3,Dq=3,aq=2,wq=5,Eq=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               kV("get no further")
+             }) `,yV]}}))}}const co=10,po=.25,ao=.9,Bo=20,mo=.15,Do=5,Co=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Uo=3,Jo=3,Eo=2,uo=5,ro=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15629` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15645) · [Before (L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15629)

```diff
-             kk.eventType
+             VV.eventType
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15632` → after: `L15648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15648) · [Before (L15632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15632)

```diff
-             Gk
+             FV
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15634` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15650) · [Before (L15634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15634)

```diff
-           `))})))return null;const mk=Object.fromEntries(kk.values.map((kk=>{let{value:mk,players:Gk}=kk;return[mk,Gk]}))),Gk=jM({[kk.gameCategory]:{[kk.eventType]:mk}},vq)[0];if(void 0===Gk)return null;const Qk=Gk.steps.filter((kk=>kk.from.players>=vq&&1-kk.share>Tq)).sort(((kk, … [truncated]
+           `))})))return null;const GV=Object.fromEntries(VV.values.map((VV=>{let{value:GV,players:FV}=VV;return[GV,FV]}))),FV=jM({[VV.gameCategory]:{[VV.eventType]:GV}},Do)[0];if(void 0===FV)return null;const kV=FV.steps.filter((VV=>VV.from.players>=Do&&1-VV.share>mo)).sort(((VV, … [truncated]
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15636` → after: `L15652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15652) · [Before (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15636)

```diff
-             Xk
+             RV
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15638` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15654) · [Before (L15638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15638)

```diff
-             Uk
+             eV
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15642` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15658) · [Before (L15642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15642)

```diff
-             (0, Bc.F)(mk)
+             (0, Pl.F)(GV)
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15646` → after: `L15662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15662) · [Before (L15646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15646)

```diff
-             mk
+             GV
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15650` → after: `L15666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15666) · [Before (L15650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15650)

```diff
-             mk
+             GV
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15654` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15670) · [Before (L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15654)

```diff
-             mk
+             GV
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L15656` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R15672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/116.js#L15672) · [Before (L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/116.js#L15656)

```diff
-           es `))}))}function Nq(kk,mk){const Gk=kk.valueKeys.length<=mk.valueKeys.length?kk:mk,Qk=new Set(Gk===kk?mk.valueKeys:kk.valueKeys),hk=Gk.valueKeys.filter((kk=>Qk.has(kk))).length;return hk>0&&2*hk>=Gk.valueKeys.length}function Wq(kk,mk,Gk){const Qk="young"===mk,hk={stat … [truncated]
+           es `))}))}function no(VV,GV){const FV=VV.valueKeys.length<=GV.valueKeys.length?VV:GV,kV=new Set(FV===VV?GV.valueKeys:VV.valueKeys),iV=FV.valueKeys.filter((VV=>kV.has(VV))).length;return iV>0&&2*iV>=FV.valueKeys.length}function xo(VV,GV,FV){const kV="young"===GV,iV={stat … [truncated]
```
