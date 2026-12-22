# Changed — Bundle Modifications Report (Part 009 / 139)

- **Updated at**: `2026-12-23T03:01 JST`
- **Part**: `9 / 139` (**360** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2895 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1075. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13529-L13541` → after: `L13529-L13541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13529-L13541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13529-L13541) · [Before (L13529-L13541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13529-L13541)

```diff
-           }(kk, Gk), Hk = ck.some((kk => {
-             let [Gk, Qk] = kk;
-             return EU(Gk, Qk, mk.places)
-           })), Jk = Qk.length + (xk ? 1 : 0) + (Hk ? 1 : 0);
-           if (function(kk, mk) {
-               const Gk = oU(kk).replace(/`[^`\n]+`/g, " "),
-                 Qk = [];
-               for (const [Hk, Jk] of YU(Gk)) EU(Hk, Jk, mk.places) || wU(Hk, Jk, mk.codeLines) || Qk.push(`${Hk}, ${Jk}`);
-               for (const Hk of Gk.matchAll(aU)) Number(Hk[1]) > mk.places.length && Qk.push(Hk[0]);
-               const hk = [...mk.codeLines, ...mk.names].join("\n").replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase(),
-                 ck = kk => {
-                   const Gk = new RegExp(`(?:^|[^a-z\\d])${(0,Bc.h)(kk.toLowerCase().replace(/(?:ies|es|s)$/,""))}`);
-                   return Gk.test(mk.gameText) || Gk.test(hk)
+           }(FF, yF), pF = UF.some((FF => {
+             let [yF, EF] = FF;
+             return ke(yF, EF, LF.places)
+           })), uF = EF.length + (ZF ? 1 : 0) + (pF ? 1 : 0);
+           if (function(FF, LF) {
+               const yF = ee(FF).replace(/`[^`\n]+`/g, " "),
+                 EF = [];
+               for (const [pF, uF] of Pe(yF)) ke(pF, uF, LF.places) || Xe(pF, uF, LF.codeLines) || EF.push(`${pF}, ${uF}`);
+               for (const pF of yF.matchAll(te)) Number(pF[1]) > LF.places.length && EF.push(pF[0]);
+               const VF = [...LF.codeLines, ...LF.names].join("\n").replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase(),
+                 UF = FF => {
+                   const yF = new RegExp(`(?:^|[^a-z\\d])${(0,zU.k)(FF.toLowerCase().replace(/(?:ies|es|s)$/,""))}`);
+                   return yF.test(LF.gameText) || yF.test(VF)
```

#### 1076. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13543-L13547` → after: `L13543-L13547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13543-L13547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13543-L13547) · [Before (L13543-L13547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13543-L13547)

```diff
-                 xk = new RegExp(`^(?:${iU})$`, "i");
-               for (const Hk of Gk.matchAll(IU)) TU.test(Hk[0]) || [Hk[2], ...void 0 !== Hk[1] && xk.test(Hk[1]) ? [Hk[1]] : []].every(ck) || Qk.push(Hk[0]);
-               for (const Hk of Gk.matchAll(vU)) ck(Hk[1]) || Qk.push(Hk[0]);
-               return Qk
-             }(kk, mk).length > 0) return {
+                 ZF = new RegExp(`^(?:${Me})$`, "i");
+               for (const pF of yF.matchAll(we)) ae.test(pF[0]) || [pF[2], ...void 0 !== pF[1] && ZF.test(pF[1]) ? [pF[1]] : []].every(UF) || EF.push(pF[0]);
+               for (const pF of yF.matchAll(Re)) UF(pF[1]) || EF.push(pF[0]);
+               return EF
+             }(FF, LF).length > 0) return {
```

#### 1077. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13549` → after: `L13549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13549) · [Before (L13549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13549)

```diff
-             names: Jk
+             names: uF
```

#### 1078. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13551-L13553` → after: `L13551-L13553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13551-L13553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13551-L13553) · [Before (L13551-L13553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13551-L13553)

```diff
-           if (PU.some((kk => kk.test(hk))) && ! function(kk, mk) {
-               return mk.some((mk => /^[\w$]+$/.test(mk) && /[a-z][A-Z]|_|\d/.test(mk) && new RegExp(`(?:^|[^\\w$])${(0,Bc.h)(mk)}(?![\\w$])`).test(kk)))
-             }(hk, mk.names)) return {
+           if (ve.some((FF => FF.test(VF))) && ! function(FF, LF) {
+               return LF.some((LF => /^[\w$]+$/.test(LF) && /[a-z][A-Z]|_|\d/.test(LF) && new RegExp(`(?:^|[^\\w$])${(0,zU.k)(LF)}(?![\\w$])`).test(FF)))
+             }(VF, LF.names)) return {
```

#### 1079. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13555` → after: `L13555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13555) · [Before (L13555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13555)

```diff
-             names: Jk
+             names: uF
```

#### 1080. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13558-L13559` → after: `L13558-L13559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13558-L13559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13558-L13559) · [Before (L13558-L13559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13558-L13559)

```diff
-             reason: LU.some((kk => kk.test(hk))) && 0 === Jk ? "filler" : null,
-             names: Jk
+             reason: Qe.some((FF => FF.test(VF))) && 0 === uF ? "filler" : null,
+             names: uF
```

#### 1081. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13563-L13569` → after: `L13563-L13569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13563-L13569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13563-L13569) · [Before (L13563-L13569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13563-L13569)

```diff
-         function KU(kk, mk, Gk) {
-           let Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           const hk = kk.split("\n"),
-             ck = [];
-           for (let Jk = 0; Jk < hk.length;) {
-             if (!kU.test(hk[Jk])) {
-               Jk++;
+         function Ie(FF, LF, yF) {
+           let EF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           const VF = FF.split("\n"),
+             UF = [];
+           for (let uF = 0; uF < VF.length;) {
+             if (!jG.test(VF[uF])) {
+               uF++;
```

#### 1082. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13572-L13587` → after: `L13572-L13587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13572-L13587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13572-L13587) · [Before (L13572-L13587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13572-L13587)

```diff
-             const kk = dU(hk, Jk).textEnd,
-               Qk = hk.slice(Jk, kk).join("\n").replace(kU, "");
-             ck.push({
-               start: Jk,
-               end: kk,
-               verdict: OU(Qk, mk, Gk)
-             }), Jk = kk
-           }
-           const xk = ck.filter((kk => null !== kk.verdict.reason));
-           if (Qk && xk.length > 0 && xk.length === ck.length) {
-             const kk = xk.reduce(((kk, mk) => mk.verdict.names > kk.verdict.names ? mk : kk));
-             xk.splice(xk.indexOf(kk), 1)
-           }
-           const Hk = xk.map((kk => ({
-             markdown: hk.slice(kk.start, kk.end).join("\n"),
-             reason: kk.verdict.reason
+             const FF = Ee(VF, uF).textEnd,
+               EF = VF.slice(uF, FF).join("\n").replace(jG, "");
+             UF.push({
+               start: uF,
+               end: FF,
+               verdict: ne(EF, LF, yF)
+             }), uF = FF
+           }
+           const ZF = UF.filter((FF => null !== FF.verdict.reason));
+           if (EF && ZF.length > 0 && ZF.length === UF.length) {
+             const FF = ZF.reduce(((FF, LF) => LF.verdict.names > FF.verdict.names ? LF : FF));
+             ZF.splice(ZF.indexOf(FF), 1)
+           }
+           const pF = ZF.map((FF => ({
+             markdown: VF.slice(FF.start, FF.end).join("\n"),
+             reason: FF.verdict.reason
```

#### 1083. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13590-L13607` → after: `L13590-L13607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13590-L13607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13590-L13607) · [Before (L13590-L13607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13590-L13607)

```diff
-             markdown: hk.filter(((kk, mk) => !xk.some((kk => mk >= kk.start && mk < kk.end)))).join("\n"),
-             hidden: Hk
-           }
-         }
- 
-         function bU(kk, mk, Gk) {
-           const Qk = yX(kk);
-           if (null === Qk.nextChange) return KU(kk, mk, Gk);
-           const hk = kk => kk.replace(/\s+/g, " ").trim(),
-             ck = new Set(Qk.rest.flatMap((kk => "list" !== kk.kind || kk.ordered ? [] : kk.items.map((kk => hk(kk.text)))))),
-             xk = kk.split("\n"),
-             Hk = [],
-             Jk = [];
-           for (let dk = 0; dk < xk.length;) {
-             const kk = /^[-*+]\s+(.*)$/.exec(xk[dk]),
-               Qk = null === kk ? dk + 1 : dU(xk, dk).textEnd;
- ... (2 more removed lines; see GitHub link above)
+             markdown: VF.filter(((FF, LF) => !ZF.some((FF => LF >= FF.start && LF < FF.end)))).join("\n"),
+             hidden: pF
+           }
+         }
+ 
+         function De(FF, LF, yF) {
+           const EF = oG(FF);
+           if (null === EF.nextChange) return Ie(FF, LF, yF);
+           const VF = FF => FF.replace(/\s+/g, " ").trim(),
+             UF = new Set(EF.rest.flatMap((FF => "list" !== FF.kind || FF.ordered ? [] : FF.items.map((FF => VF(FF.text)))))),
+             ZF = FF.split("\n"),
+             pF = [],
+             uF = [];
+           for (let HF = 0; HF < ZF.length;) {
+             const FF = /^[-*+]\s+(.*)$/.exec(ZF[HF]),
+               EF = null === FF ? HF + 1 : Ee(ZF, HF).textEnd;
+ ... (2 more added lines; see GitHub link above)
```

#### 1084. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13610-L13615` → after: `L13610-L13615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13610-L13615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13610-L13615) · [Before (L13610-L13615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13610-L13615)

```diff
-             const Zk = xk.slice(dk, Qk).join("\n"),
-               jk = OU(Zk.replace(kU, ""), mk, Gk);
-             null === jk.reason ? Jk.push(...xk.slice(dk, Qk)) : Hk.push({
-               markdown: Zk,
-               reason: jk.reason
-             }), dk = Qk
+             const NF = ZF.slice(HF, EF).join("\n"),
+               rF = ne(NF.replace(jG, ""), LF, yF);
+             null === rF.reason ? uF.push(...ZF.slice(HF, EF)) : pF.push({
+               markdown: NF,
+               reason: rF.reason
+             }), HF = EF
```

#### 1085. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13618-L13619` → after: `L13618-L13619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13618-L13619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13618-L13619) · [Before (L13618-L13619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13618-L13619)

```diff
-             markdown: Jk.join("\n"),
-             hidden: Hk
+             markdown: uF.join("\n"),
+             hidden: pF
```

#### 1086. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13623-L13624` → after: `L13623-L13624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13623-L13624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13623-L13624) · [Before (L13623-L13624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13623-L13624)

```diff
-         function tU(kk, mk, Gk) {
-           return EU(kk, mk, Gk.places) || wU(kk, mk, Gk.codeLines)
+         function We(FF, LF, yF) {
+           return ke(FF, LF, yF.places) || Xe(FF, LF, yF.codeLines)
```

#### 1087. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13626-L13628` → after: `L13626-L13628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13626-L13628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13626-L13628) · [Before (L13626-L13628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13626-L13628)

```diff
-         const BU = .02,
-           NU = 5,
-           WU = 20;
+         const Ke = .02,
+           ce = 5,
+           me = 20;
```

#### 1088. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13630-L13632` → after: `L13630-L13632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13630-L13632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13630-L13632) · [Before (L13630-L13632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13630-L13632)

```diff
-         function VU(kk) {
-           const mk = [],
-             Gk = kk => {
+         function he(FF) {
+           const LF = [],
+             yF = FF => {
```

#### 1089. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13634-L13636` → after: `L13634-L13636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13634-L13636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13634-L13636) · [Before (L13634-L13636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13634-L13636)

```diff
-                 areas: mk,
-                 total: Gk
-               } = wn(kk);
+                 areas: LF,
+                 total: yF
+               } = XC(FF);
```

#### 1090. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13638-L13644` → after: `L13638-L13644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13638-L13644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13638-L13644) · [Before (L13638-L13644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13638-L13644)

```diff
-                 spots: Gk <= 0 ? [] : mk.filter((kk => kk.count / Gk >= BU)).slice(0, NU).map((kk => ({
-                   x: kk.x,
-                   z: kk.z,
-                   share: Math.round(kk.count / Gk * 1e3) / 10,
-                   centreX: kk.centreX,
-                   centreZ: kk.centreZ,
-                   y: kk.busiestY
+                 spots: yF <= 0 ? [] : LF.filter((FF => FF.count / yF >= Ke)).slice(0, ce).map((FF => ({
+                   x: FF.x,
+                   z: FF.z,
+                   share: Math.round(FF.count / yF * 1e3) / 10,
+                   centreX: FF.centreX,
+                   centreZ: FF.centreZ,
+                   y: FF.busiestY
```

#### 1091. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13646` → after: `L13646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13646) · [Before (L13646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13646)

```diff
-                 total: Gk
+                 total: yF
```

#### 1092. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13649-L13652` → after: `L13649-L13652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13649-L13652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13649-L13652) · [Before (L13649-L13652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13649-L13652)

```diff
-           for (const hk of kk.heatmaps) {
-             const ck = Gk(hk.players);
-             ck.spots.length > 0 && mk.push({
-               category: hk.gameCategoryId,
+           for (const VF of FF.heatmaps) {
+             const UF = yF(VF.players);
+             UF.spots.length > 0 && LF.push({
+               category: VF.gameCategoryId,
```

#### 1093. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13657` → after: `L13657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13657) · [Before (L13657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13657)

```diff
-               ...ck
+               ...UF
```

#### 1094. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13660-L13662` → after: `L13660-L13662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13660-L13662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13660-L13662) · [Before (L13660-L13662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13660-L13662)

```diff
-                 eventType: xk,
-                 eventValue: Hk,
-                 heatmap: Jk
+                 eventType: ZF,
+                 eventValue: pF,
+                 heatmap: uF
```

#### 1095. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13664-L13665` → after: `L13664-L13665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13664-L13665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13664-L13665) · [Before (L13664-L13665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13664-L13665)

```diff
-               of hk.events) {
-               var Qk;
+               of VF.events) {
+               var EF;
```

#### 1096. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13667-L13677` → after: `L13667-L13677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13667-L13677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13667-L13677) · [Before (L13667-L13677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13667-L13677)

```diff
-                 spots: ck,
-                 total: dk
-               } = Gk(Jk);
-               0 === ck.length || dk < WU || mk.push({
-                 category: hk.gameCategoryId,
-                 event: "" === Hk ? xk : `${xk}: ${Hk}`,
-                 words: [...(0, Bc.y)(xk), ...(0, Bc.y)(Hk)].map(zU),
-                 isDeath: (0, uZ.k)(xk),
-                 isLoggingOnly: null !== (0, UJ.h)(xk, Hk, null !== (Qk = kk.worldCode) && void 0 !== Qk ? Qk : null),
-                 spots: ck,
-                 total: dk
+                 spots: UF,
+                 total: HF
+               } = yF(uF);
+               0 === UF.length || HF < me || LF.push({
+                 category: VF.gameCategoryId,
+                 event: "" === pF ? ZF : `${ZF}: ${pF}`,
+                 words: [...(0, zU.E)(ZF), ...(0, zU.E)(pF)].map(ze),
+                 isDeath: (0, XN.l)(ZF),
+                 isLoggingOnly: null !== (0, Gu.g)(ZF, pF, null !== (EF = FF.worldCode) && void 0 !== EF ? EF : null),
+                 spots: UF,
+                 total: HF
```

#### 1097. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13681-L13704` → after: `L13681-L13704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13681-L13704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13681-L13704) · [Before (L13681-L13704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13681-L13704)

```diff
-           return mk
-         }
- 
-         function zU(kk) {
-           const mk = kk.toLowerCase();
-           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(mk) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(mk) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(mk) ? "explosion" : mk.length > 3 && mk.endsWith("s") && !mk.end … [truncated]
-         }
-         const AU = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
-           yU = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
-           FU = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
-           fU = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
-           rU = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
-           sU = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${uU}`, "gi"),
-           kg = /^\s*\((?:Place\s+)?P\d+\)/,
-           mg = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
- 
- ... (8 more removed lines; see GitHub link above)
+           return LF
+         }
+ 
+         function ze(FF) {
+           const LF = FF.toLowerCase();
+           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(LF) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(LF) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(LF) ? "explosion" : LF.length > 3 && LF.endsWith("s") && !LF.end … [truncated]
+         }
+         const Be = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
+           oe = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
+           se = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
+           Se = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
+           le = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
+           Oe = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${ge}`, "gi"),
+           je = /^\s*\((?:Place\s+)?P\d+\)/,
+           Ye = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 1098. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13706-L13715` → after: `L13706-L13715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13706-L13715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13706-L13715) · [Before (L13706-L13715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13706-L13715)

```diff
-           for (const hk of kk.matchAll(sU)) {
-             var Gk, Qk;
-             const kk = null !== (Gk = hk[1]) && void 0 !== Gk ? Gk : hk[3],
-               ck = null !== (Qk = hk[2]) && void 0 !== Qk ? Qk : hk[4],
-               xk = hk.index + hk[0].search(/[(\-\d]/);
-             mk.some((kk => xk < kk.end && hk.index + hk[0].length > kk.start)) || mk.push({
-               x: Number(kk),
-               z: Number(ck),
-               start: xk,
-               end: hk.index + hk[0].length,
+           for (const VF of FF.matchAll(Oe)) {
+             var yF, EF;
+             const FF = null !== (yF = VF[1]) && void 0 !== yF ? yF : VF[3],
+               UF = null !== (EF = VF[2]) && void 0 !== EF ? EF : VF[4],
+               ZF = VF.index + VF[0].search(/[(\-\d]/);
+             LF.some((FF => ZF < FF.end && VF.index + VF[0].length > FF.start)) || LF.push({
+               x: Number(FF),
+               z: Number(UF),
+               start: ZF,
+               end: VF.index + VF[0].length,
```

#### 1099. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13719` → after: `L13719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13719) · [Before (L13719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13719)

```diff
-           return mk.sort(((kk, mk) => kk.start - mk.start))
+           return LF.sort(((FF, LF) => FF.start - LF.start))
```

#### 1100. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13722-L13723` → after: `L13722-L13723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13722-L13723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13722-L13723) · [Before (L13722-L13723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13722-L13723)

```diff
-         function Qg(kk, mk, Gk) {
-           return kk >= Gk.x && kk < Gk.x + Sn && mk >= Gk.z && mk < Gk.z + Sn
+         function Te(FF, LF, yF) {
+           return FF >= yF.x && FF < yF.x + qC && LF >= yF.z && LF < yF.z + qC
```

#### 1101. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13726-L13727` → after: `L13726-L13727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13726-L13727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13726-L13727) · [Before (L13726-L13727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13726-L13727)

```diff
-         function hg(kk) {
-           return new Set(kk.toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk)).map(zU))
+         function ie(FF) {
+           return new Set(FF.toLowerCase().split(/[^a-z\d]+/).filter((FF => "" !== FF)).map(ze))
```

#### 1102. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13730-L13731` → after: `L13730-L13731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13730-L13731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13730-L13731) · [Before (L13730-L13731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13730-L13731)

```diff
-         function cg(kk, mk) {
-           return mk.words.some((mk => mk.length >= 3 && !FU.has(mk) && kk.has(mk)))
+         function de(FF, LF) {
+           return LF.words.some((LF => LF.length >= 3 && !se.has(LF) && FF.has(LF)))
```

#### 1103. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13734-L13736` → after: `L13734-L13736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13734-L13736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13734-L13736) · [Before (L13734-L13736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13734-L13736)

```diff
-         function xg(kk, mk) {
-           const Gk = new Set(mk.flatMap((mk => "" !== mk.category && kk.has(zU(mk.category)) ? [mk.category] : [])));
-           return 1 === Gk.size ? [...Gk][0] : null
+         function Fb(FF, LF) {
+           const yF = new Set(LF.flatMap((LF => "" !== LF.category && FF.has(ze(LF.category)) ? [LF.category] : [])));
+           return 1 === yF.size ? [...yF][0] : null
```

#### 1104. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13739-L13741` → after: `L13739-L13741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13739-L13741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13739-L13741) · [Before (L13739-L13741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13739-L13741)

```diff
-         function Hg(kk) {
-           const mk = "" === kk.category ? "" : ` in ${kk.category}`;
-           return null === kk.event ? `players spend time${mk}` : `\`${kk.event}\` events${mk} happen`
+         function Lb(FF) {
+           const LF = "" === FF.category ? "" : ` in ${FF.category}`;
+           return null === FF.event ? `players spend time${LF}` : `\`${FF.event}\` events${LF} happen`
```

#### 1105. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13744-L13745` → after: `L13744-L13745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13744-L13745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13744-L13745) · [Before (L13744-L13745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13744-L13745)

```diff
-         function Jg(kk) {
-           return `x ${kk.x} to ${kk.x+Sn-1}, z ${kk.z} to ${kk.z+Sn-1}`
+         function yb(FF) {
+           return `x ${FF.x} to ${FF.x+qC-1}, z ${FF.z} to ${FF.z+qC-1}`
```

#### 1106. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13747` → after: `L13747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13747) · [Before (L13747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13747)

```diff
-         const dg = 4e3;
+         const Eb = 4e3;
```

#### 1107. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13749-L13757` → after: `L13749-L13757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13749-L13757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13749-L13757) · [Before (L13749-L13757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13749-L13757)

```diff
-         function Zg(kk) {
-           const mk = [];
-           let Gk = 0;
-           for (const Qk of kk.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
-             const hk = Qk.index + 1;
-             mk.push({
-               sentence: kk.slice(Gk, hk),
-               start: Gk
-             }), Gk = hk
+         function Vb(FF) {
+           const LF = [];
+           let yF = 0;
+           for (const EF of FF.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
+             const VF = EF.index + 1;
+             LF.push({
+               sentence: FF.slice(yF, VF),
+               start: yF
+             }), yF = VF
```

#### 1108. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13759-L13762` → after: `L13759-L13762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13759-L13762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13759-L13762) · [Before (L13759-L13762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13759-L13762)

```diff
-           return Gk < kk.length && mk.push({
-             sentence: kk.slice(Gk),
-             start: Gk
-           }), mk
+           return yF < FF.length && LF.push({
+             sentence: FF.slice(yF),
+             start: yF
+           }), LF
```

#### 1109. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13765-L13768` → after: `L13765-L13768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13765-L13768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13765-L13768) · [Before (L13765-L13768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13765-L13768)

```diff
-         function jg(kk, mk, Gk) {
-           if (kk.length > dg || 0 === mk.length) return [];
-           const Qk = [...kk.matchAll(/`[^`\n]*`/g)].map((kk => [kk.index, kk.index + kk[0].length])),
-             hk = [];
+         function Ub(FF, LF, yF) {
+           if (FF.length > Eb || 0 === LF.length) return [];
+           const EF = [...FF.matchAll(/`[^`\n]*`/g)].map((FF => [FF.index, FF.index + FF[0].length])),
+             VF = [];
```

#### 1110. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13770-L13771` → after: `L13770-L13771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13770-L13771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13770-L13771) · [Before (L13770-L13771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13770-L13771)

```diff
-               sentence: ck,
-               start: xk
+               sentence: UF,
+               start: ZF
```

#### 1111. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13773-L13784` → after: `L13773-L13784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13773-L13784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13773-L13784) · [Before (L13773-L13784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13773-L13784)

```diff
-             of Zg(kk)) {
-             const kk = Gg(ck);
-             if (0 === kk.length) continue;
-             const Hk = hg(ck.replace(/\[\[[^\]\n]*\]\]/g, " ")),
-               Jk = AU.test(ck),
-               dk = xg(Hk, mk),
-               Zk = xk + ck.replace(/[\s*_]+$/, "").length;
-             for (const jk of kk) {
-               const kk = xk + jk.start;
-               if (Qk.some((mk => {
-                   let [Gk, Qk] = mk;
-                   return kk >= Gk && kk < Qk
+             of Vb(FF)) {
+             const FF = xe(UF);
+             if (0 === FF.length) continue;
+             const pF = ie(UF.replace(/\[\[[^\]\n]*\]\]/g, " ")),
+               uF = Be.test(UF),
+               HF = Fb(pF, LF),
+               NF = ZF + UF.replace(/[\s*_]+$/, "").length;
+             for (const rF of FF) {
+               const FF = ZF + rF.start;
+               if (EF.some((LF => {
+                   let [yF, EF] = LF;
+                   return FF >= yF && FF < EF
```

#### 1112. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13786-L13791` → after: `L13786-L13791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13786-L13791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13786-L13791) · [Before (L13786-L13791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13786-L13791)

```diff
-               const Mk = ng(jk, Hk, Jk && !Mg(ck.slice(0, jk.start)), dk, mk, Gk);
-               null !== Mk && hk.push({
-                 claim: Mk,
-                 start: kk,
-                 end: xk + jk.end,
-                 at: Zk
+               const AF = pb(rF, pF, uF && !Zb(UF.slice(0, rF.start)), HF, LF, yF);
+               null !== AF && VF.push({
+                 claim: AF,
+                 start: FF,
+                 end: ZF + rF.end,
+                 at: NF
```

#### 1113. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13795` → after: `L13795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13795) · [Before (L13795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13795)

```diff
-           return hk
+           return VF
```

#### 1114. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13798-L13800` → after: `L13798-L13800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13798-L13800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13798-L13800) · [Before (L13798-L13800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13798-L13800)

```diff
-         function Mg(kk) {
-           const mk = yU.exec(kk);
-           return null !== mk && !AU.test(mk[0].replace(/^\S+/, ""))
+         function Zb(FF) {
+           const LF = oe.exec(FF);
+           return null !== LF && !Be.test(LF[0].replace(/^\S+/, ""))
```

#### 1115. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13803` → after: `L13803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13803) · [Before (L13803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13803)

```diff
-         function ng(kk, mk, Gk, Qk, hk, ck) {
+         function pb(FF, LF, yF, EF, VF, UF) {
```

#### 1116. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13805-L13812` → after: `L13805-L13812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13805-L13812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13805-L13812) · [Before (L13805-L13812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13805-L13812)

```diff
-             x: xk,
-             z: Hk
-           } = kk, Jk = function(kk, mk, Gk) {
-             return Gk.flatMap((Gk => {
-               const Qk = Gk.spots.find((Gk => Qg(kk, mk, Gk)));
-               return void 0 === Qk ? [] : [{
-                 layer: Gk,
-                 share: Qk.share
+             x: ZF,
+             z: pF
+           } = FF, uF = function(FF, LF, yF) {
+             return yF.flatMap((yF => {
+               const EF = yF.spots.find((yF => Te(FF, LF, yF)));
+               return void 0 === EF ? [] : [{
+                 layer: yF,
+                 share: EF.share
```

#### 1117. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13814-L13816` → after: `L13814-L13816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13814-L13816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13814-L13816) · [Before (L13814-L13816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13814-L13816)

```diff
-             })).sort(((kk, mk) => mk.share - kk.share))
-           }(xk, Hk, hk);
-           if (0 === Jk.length) return null === ck || tU(xk, Hk, ck) ? null : {
+             })).sort(((FF, LF) => LF.share - FF.share))
+           }(ZF, pF, VF);
+           if (0 === uF.length) return null === UF || We(ZF, pF, UF) ? null : {
```

#### 1118. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13819` → after: `L13819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13819) · [Before (L13819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13819)

```diff
-           const dk = Jk.filter((kk => {
+           const HF = uF.filter((FF => {
```

#### 1119. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13821-L13823` → after: `L13821-L13823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13821-L13823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13821-L13823) · [Before (L13821-L13823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13821-L13823)

```diff
-               layer: mk
-             } = kk;
-             return !mk.isLoggingOnly
+               layer: LF
+             } = FF;
+             return !LF.isLoggingOnly
```

#### 1120. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13825` → after: `L13825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13825) · [Before (L13825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13825)

```diff
-           if (0 === dk.length) return {
+           if (0 === HF.length) return {
```

#### 1121. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13827` → after: `L13827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13827) · [Before (L13827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13827)

```diff
-             event: Jk[0].layer.event
+             event: uF[0].layer.event
```

#### 1122. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13829-L13830` → after: `L13829-L13830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13829-L13830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13829-L13830) · [Before (L13829-L13830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13829-L13830)

```diff
-           if (!Gk) return null;
-           if (dk.some((kk => {
+           if (!yF) return null;
+           if (HF.some((FF => {
```

#### 1123. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13832-L13834` → after: `L13832-L13834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13832-L13834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13832-L13834) · [Before (L13832-L13834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13832-L13834)

```diff
-                 layer: Gk
-               } = kk;
-               return null !== Gk.event && cg(mk, Gk)
+                 layer: yF
+               } = FF;
+               return null !== yF.event && de(LF, yF)
```

#### 1124. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13836-L13839` → after: `L13836-L13839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13836-L13839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13836-L13839) · [Before (L13836-L13839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13836-L13839)

```diff
-           const Zk = hk.filter((kk => kk.isDeath && !kk.isLoggingOnly)),
-             jk = Zk.filter((kk => cg(mk, kk))),
-             Mk = jk.length > 0 ? jk : Zk;
-           if (dk.some((kk => {
+           const NF = VF.filter((FF => FF.isDeath && !FF.isLoggingOnly)),
+             rF = NF.filter((FF => de(LF, FF))),
+             AF = rF.length > 0 ? rF : NF;
+           if (HF.some((FF => {
```

#### 1125. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13841-L13843` → after: `L13841-L13843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13841-L13843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13841-L13843) · [Before (L13841-L13843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13841-L13843)

```diff
-                 layer: mk
-               } = kk;
-               return Mk.includes(mk)
+                 layer: LF
+               } = FF;
+               return AF.includes(LF)
```

#### 1126. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13845-L13848` → after: `L13845-L13848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13845-L13848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13845-L13848) · [Before (L13845-L13848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13845-L13848)

```diff
-           const nk = dk[0].layer,
-             ek = (kk, mk) => null === mk ? [] : kk.filter((kk => kk.category === mk)),
-             Xk = [ek(Mk, Qk), ek(Mk, nk.category), Mk].find((kk => kk.length > 0)),
-             Uk = void 0 === Xk ? null : Xk.reduce(((kk, mk) => mk.total > kk.total ? mk : kk));
+           const CF = HF[0].layer,
+             JF = (FF, LF) => null === LF ? [] : FF.filter((FF => FF.category === LF)),
+             GF = [JF(AF, EF), JF(AF, CF.category), AF].find((FF => FF.length > 0)),
+             eF = void 0 === GF ? null : GF.reduce(((FF, LF) => LF.total > FF.total ? LF : FF));
```

#### 1127. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13851-L13855` → after: `L13851-L13855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13851-L13855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13851-L13855) · [Before (L13851-L13855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13851-L13855)

```diff
-             other: Hg(nk),
-             subject: null === Uk ? null : {
-               event: Uk.event,
-               category: Uk.category,
-               text: (gk = Uk.spots[0], lk = kk.isRange, lk ? Jg(gk) : `x ${gk.x}, z ${gk.z}`),
+             other: Lb(CF),
+             subject: null === eF ? null : {
+               event: eF.event,
+               category: eF.category,
+               text: (bF = eF.spots[0], vF = FF.isRange, vF ? yb(bF) : `x ${bF.x}, z ${bF.z}`),
```

#### 1128. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13857-L13858` → after: `L13857-L13858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13857-L13858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13857-L13858) · [Before (L13857-L13858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13857-L13858)

```diff
-                 x: Uk.spots[0].x,
-                 z: Uk.spots[0].z
+                 x: eF.spots[0].x,
+                 z: eF.spots[0].z
```

#### 1129. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13862` → after: `L13862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13862) · [Before (L13862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13862)

```diff
-           var gk, lk
+           var bF, vF
```

#### 1130. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13865-L13868` → after: `L13865-L13868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13865-L13868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13865-L13868) · [Before (L13865-L13868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13865-L13868)

```diff
-         function eg(kk) {
-           var mk, Gk, Qk;
-           const hk = null === (mk = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(kk)) || void 0 === mk ? void 0 : mk[1];
-           return null !== (Gk = null !== hk && void 0 !== hk ? hk : null === (Qk = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(kk)) || void 0 === Qk ? void 0 : Qk[0]) && void 0 !== Gk ? Gk : nul … [truncated]
+         function ub(FF) {
+           var LF, yF, EF;
+           const VF = null === (LF = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(FF)) || void 0 === LF ? void 0 : LF[1];
+           return null !== (yF = null !== VF && void 0 !== VF ? VF : null === (EF = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(FF)) || void 0 === EF ? void 0 : EF[0]) && void 0 !== yF ? yF : nul … [truncated]
```

#### 1131. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13871-L13873` → after: `L13871-L13873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13871-L13873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13871-L13873) · [Before (L13871-L13873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13871-L13873)

```diff
-         function Xg(kk, mk, Gk, Qk) {
-           if (0 === mk.length) return {
-             markdown: kk,
+         function Hb(FF, LF, yF, EF) {
+           if (0 === LF.length) return {
+             markdown: FF,
```

#### 1132. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13876-L13886` → after: `L13876-L13886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13876-L13886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13876-L13886) · [Before (L13876-L13886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13876-L13886)

```diff
-           const hk = [],
-             ck = JU(kk, (kk => function(kk, mk, Gk, Qk, hk) {
-               const ck = jg(kk, mk, Gk);
-               if (0 === ck.length) return kk;
-               let xk = kk;
-               const Hk = [],
-                 Jk = (kk, mk, Gk) => {
-                   Hk.push({
-                     start: kk,
-                     shift: Gk.length - (mk - kk)
-                   }), xk = xk.slice(0, kk) + Gk + xk.slice(mk)
+           const VF = [],
+             UF = ye(FF, (FF => function(FF, LF, yF, EF, VF) {
+               const UF = Ub(FF, LF, yF);
+               if (0 === UF.length) return FF;
+               let ZF = FF;
+               const pF = [],
+                 uF = (FF, LF, yF) => {
+                   pF.push({
+                     start: FF,
+                     shift: yF.length - (LF - FF)
+                   }), ZF = ZF.slice(0, FF) + yF + ZF.slice(LF)
```

#### 1133. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13888-L13889` → after: `L13888-L13889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13888-L13889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13888-L13889) · [Before (L13888-L13889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13888-L13889)

```diff
-               for (const nk of [...ck].reverse()) {
-                 var dk, Zk, jk;
+               for (const CF of [...UF].reverse()) {
+                 var HF, NF, rF;
```

#### 1134. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13891-L13896` → after: `L13891-L13896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13891-L13896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13891-L13896) · [Before (L13891-L13896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13891-L13896)

```diff
-                   claim: kk
-                 } = nk, mk = xk.slice(nk.end), Gk = null !== (dk = null === (Zk = kg.exec(mk)) || void 0 === Zk ? void 0 : Zk[0]) && void 0 !== dk ? dk : "", ck = mg.exec(mk.slice(Gk.length)), ek = null !== (jk = null === ck || void 0 === ck ? void 0 : ck[0]) && void 0 !== jk ? j … [truncated]
-                 if ("otherLayer" === kk.kind) {
-                   var Mk;
-                   if (null === kk.subject) continue;
-                   const mk = Hk.reduce(((kk, mk) => {
+                   claim: FF
+                 } = CF, LF = ZF.slice(CF.end), yF = null !== (HF = null === (NF = je.exec(LF)) || void 0 === NF ? void 0 : NF[0]) && void 0 !== HF ? HF : "", UF = Ye.exec(LF.slice(yF.length)), JF = null !== (rF = null === UF || void 0 === UF ? void 0 : UF[0]) && void 0 !== rF ? r … [truncated]
+                 if ("otherLayer" === FF.kind) {
+                   var AF;
+                   if (null === FF.subject) continue;
+                   const LF = pF.reduce(((FF, LF) => {
```

#### 1135. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13898-L13922` → after: `L13898-L13922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13898-L13922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13898-L13922) · [Before (L13898-L13922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13898-L13922)

```diff
-                         start: Gk,
-                         shift: Qk
-                       } = mk;
-                       return Gk < nk.at ? kk + Qk : kk
-                     }), nk.at),
-                     Gk = xk.slice(0, mk),
-                     Qk = Gk.slice(0, nk.start) + Gk.slice(nk.end + Xk);
-                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(Qk) || fU.test(Qk)) continue;
-                   const dk = "" === kk.subject.category ? "" : ` in ${kk.subject.category}`,
-                     Zk = void 0 !== (null === ck || void 0 === ck ? void 0 : ck[3]),
-                     jk = null === ck ? "" : `${null!==(Mk=ck[1])&&void 0!==Mk?Mk:""}${Zk?" (":", "}where the most \`${kk.subject.event}\` events${dk} happen${Zk&&ck[0].endsWith(")")?")":""}`,
-                     ek = null !== ck && !Zk && /^\s+[a-z]/i.test(xk.slice(nk.end + Xk)),
-                     Uk = kk.subject.text + jk + (ek ? "," : "");
-                   hk.push({
-                     from: xk.slice(nk.start, nk.end + Xk),
-                     to: Uk,
- ... (9 more removed lines; see GitHub link above)
+                         start: yF,
+                         shift: EF
+                       } = LF;
+                       return yF < CF.at ? FF + EF : FF
+                     }), CF.at),
+                     yF = ZF.slice(0, LF),
+                     EF = yF.slice(0, CF.start) + yF.slice(CF.end + GF);
+                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(EF) || Se.test(EF)) continue;
+                   const HF = "" === FF.subject.category ? "" : ` in ${FF.subject.category}`,
+                     NF = void 0 !== (null === UF || void 0 === UF ? void 0 : UF[3]),
+                     rF = null === UF ? "" : `${null!==(AF=UF[1])&&void 0!==AF?AF:""}${NF?" (":", "}where the most \`${FF.subject.event}\` events${HF} happen${NF&&UF[0].endsWith(")")?")":""}`,
+                     JF = null !== UF && !NF && /^\s+[a-z]/i.test(ZF.slice(CF.end + GF)),
+                     eF = FF.subject.text + rF + (JF ? "," : "");
+                   VF.push({
+                     from: ZF.slice(CF.start, CF.end + GF),
+                     to: eF,
+ ... (9 more added lines; see GitHub link above)
```

#### 1136. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13925` → after: `L13925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13925) · [Before (L13925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13925)

```diff
-                   }), Jk(mk, nk.end + Xk + Gk, "")
+                   }), uF(LF, CF.end + GF + yF, "")
```

#### 1137. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13928-L13929` → after: `L13928-L13929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13928-L13929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13928-L13929) · [Before (L13928-L13929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13928-L13929)

```diff
-               return xk
-             }(kk, mk, Gk, Qk, hk)));
+               return ZF
+             }(FF, LF, yF, EF, VF)));
```

#### 1138. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13931-L13932` → after: `L13931-L13932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13931-L13932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13931-L13932) · [Before (L13931-L13932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13931-L13932)

```diff
-             markdown: 0 === hk.length ? kk : ck,
-             repairs: hk
+             markdown: 0 === VF.length ? FF : UF,
+             repairs: VF
```

#### 1139. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13935-L13940` → after: `L13935-L13940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13935-L13940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13935-L13940) · [Before (L13935-L13940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13935-L13940)

```diff
-         const Ug = "\\d{1,3}(?:,\\d{3})+|\\d+",
-           gg = new RegExp(`\\bof (${Ug}) players(?: \\([^)]*\\))? at (.+?), (${Ug}) reached (.+?)(?: or a later one)? \\(`, "g"),
-           lg = new RegExp(`^- (.+?) \u2192 (.+?): (${Ug}) of (${Ug}) players\\b`),
-           pg = /\bsince logging began\b|\ball[- ]time\b/i,
-           qg = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Ug})(?= players\\b| \\(|\\s*$)`, "g"),
-           Cg = /(\d+(?:\.\d+)?) times the median\b/g;
+         const Nb = "\\d{1,3}(?:,\\d{3})+|\\d+",
+           rb = new RegExp(`\\bof (${Nb}) players(?: \\([^)]*\\))? at (.+?), (${Nb}) reached (.+?)(?: or a later one)? \\(`, "g"),
+           Ab = new RegExp(`^- (.+?) \u2192 (.+?): (${Nb}) of (${Nb}) players\\b`),
+           Cb = /\bsince logging began\b|\ball[- ]time\b/i,
+           Jb = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Nb})(?= players\\b| \\(|\\s*$)`, "g"),
+           Gb = /(\d+(?:\.\d+)?) times the median\b/g;
```

#### 1140. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13942-L13943` → after: `L13942-L13943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13942-L13943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13942-L13943) · [Before (L13942-L13943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13942-L13943)

```diff
-         function og(kk) {
-           return Number(kk.replace(/,/g, ""))
+         function eb(FF) {
+           return Number(FF.replace(/,/g, ""))
```

#### 1141. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13946-L13947` → after: `L13946-L13947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13946-L13947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13946-L13947) · [Before (L13946-L13947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13946-L13947)

```diff
-         function Rg(kk) {
-           return (0, gJ.n)(kk).trim().toLowerCase()
+         function bb(FF) {
+           return (0, eu.k)(FF).trim().toLowerCase()
```

#### 1142. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13950-L13955` → after: `L13950-L13955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13950-L13955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13950-L13955) · [Before (L13950-L13955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13950-L13955)

```diff
-         function Pg(kk, mk) {
-           var Gk, Qk, hk, ck, xk;
-           const Hk = null === (Gk = kk[mk.event]) || void 0 === Gk ? void 0 : Gk.trim(),
-             Jk = -1 === mk.value ? "" : null !== (Qk = null === (hk = kk[mk.value]) || void 0 === hk ? void 0 : hk.trim()) && void 0 !== Qk ? Qk : "",
-             dk = new RegExp(`^(${Ug})\\b`).exec(null !== (ck = null === (xk = kk[mk.players]) || void 0 === xk ? void 0 : xk.trim()) && void 0 !== ck ? ck : "");
-           return void 0 === Hk || "" === Hk || null === dk ? null : [og(dk[1]), "" === Jk ? Hk : `${Hk}: ${Jk}`]
+         function vb(FF, LF) {
+           var yF, EF, VF, UF, ZF;
+           const pF = null === (yF = FF[LF.event]) || void 0 === yF ? void 0 : yF.trim(),
+             uF = -1 === LF.value ? "" : null !== (EF = null === (VF = FF[LF.value]) || void 0 === VF ? void 0 : VF.trim()) && void 0 !== EF ? EF : "",
+             HF = new RegExp(`^(${Nb})\\b`).exec(null !== (UF = null === (ZF = FF[LF.players]) || void 0 === ZF ? void 0 : ZF.trim()) && void 0 !== UF ? UF : "");
+           return void 0 === pF || "" === pF || null === HF ? null : [eb(HF[1]), "" === uF ? pF : `${pF}: ${uF}`]
```

#### 1143. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13958-L13965` → after: `L13958-L13965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13958-L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13958-L13965) · [Before (L13958-L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13958-L13965)

```diff
-         function Lg(kk) {
-           const mk = new Map,
-             Gk = new Map,
-             Qk = new Set,
-             hk = (kk, mk) => {
-               var Qk;
-               const hk = null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [];
-               hk.includes(mk) || Gk.set(kk, [...hk, mk])
+         function Qb(FF) {
+           const LF = new Map,
+             yF = new Map,
+             EF = new Set,
+             VF = (FF, LF) => {
+               var EF;
+               const VF = null !== (EF = yF.get(FF)) && void 0 !== EF ? EF : [];
+               VF.includes(LF) || yF.set(FF, [...VF, LF])
```

#### 1144. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13967-L13968` → after: `L13967-L13968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13967-L13968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13967-L13968) · [Before (L13967-L13968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13967-L13968)

```diff
-             ck = kk => {
-               mk.set(`${Rg(kk.from)} > ${Rg(kk.to)}`, kk)
+             UF = FF => {
+               LF.set(`${bb(FF.from)} > ${bb(FF.to)}`, FF)
```

#### 1145. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13970-L13981` → after: `L13970-L13981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13970-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13970-L13981) · [Before (L13970-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13970-L13981)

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
+           let ZF = null;
+           for (const pF of FF.split(/\r?\n/)) {
+             for (const LF of (0, BU.f)(pF, Gb, BU.u)) EF.add(Number(LF[1]));
+             if (pF.startsWith("|")) {
+               const FF = pF.split("|"),
+                 LF = FF.findIndex((FF => Cb.test(FF))),
+                 yF = FF.findIndex((FF => /^\s*event\s*$/i.test(FF)));
+               if (-1 !== LF && -1 !== yF) {
+                 ZF = {
+                   event: yF,
+                   value: FF.findIndex((FF => /^\s*value\s*$/i.test(FF))),
+                   players: LF
```

#### 1146. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13985-L13986` → after: `L13985-L13986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13985-L13986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13985-L13986) · [Before (L13985-L13986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13985-L13986)

```diff
-               const Qk = null === xk ? null : Pg(kk, xk);
-               null !== Qk && hk(...Qk);
+               const EF = null === ZF ? null : vb(FF, ZF);
+               null !== EF && VF(...EF);
```

#### 1147. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13989-L13995` → after: `L13989-L13995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13989-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13989-L13995) · [Before (L13989-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13989-L13995)

```diff
-             xk = null;
-             const kk = lg.exec(Hk);
-             null !== kk && ck({
-               from: kk[1],
-               to: kk[2],
-               fromPlayers: og(kk[4]),
-               toPlayers: og(kk[3])
+             ZF = null;
+             const FF = Ab.exec(pF);
+             null !== FF && UF({
+               from: FF[1],
+               to: FF[2],
+               fromPlayers: eb(FF[4]),
+               toPlayers: eb(FF[3])
```

#### 1148. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L13997-L14001` → after: `L13997-L14001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R13997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L13997-L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L13997-L14001) · [Before (L13997-L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L13997-L14001)

```diff
-             for (const mk of Hk.matchAll(gg)) ck({
-               from: mk[2],
-               to: mk[4],
-               fromPlayers: og(mk[1]),
-               toPlayers: og(mk[3])
+             for (const LF of pF.matchAll(rb)) UF({
+               from: LF[2],
+               to: LF[4],
+               fromPlayers: eb(LF[1]),
+               toPlayers: eb(LF[3])
```

#### 1149. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14003-L14005` → after: `L14003-L14005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14003-L14005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14003-L14005) · [Before (L14003-L14005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14003-L14005)

```diff
-             for (const mk of (0, Nc.t)(Hk, /\s+(?=[A-Z])/g, (0, Nc.r)(".;")))
-               if (pg.test(mk))
-                 for (const kk of mk.matchAll(qg)) hk(og(kk[2]), kk[1].trim())
+             for (const LF of (0, BU.B)(pF, /\s+(?=[A-Z])/g, (0, BU.y)(".;")))
+               if (Cb.test(LF))
+                 for (const FF of LF.matchAll(Jb)) VF(eb(FF[2]), FF[1].trim())
```

#### 1150. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14008-L14039` → after: `L14008-L14039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14008-L14039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14008-L14039) · [Before (L14008-L14039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14008-L14039)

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
+             steps: [...LF.values()],
+             allTimeEvents: yF,
+             ratios: EF
+           }
+         }
+ 
+         function Mb(FF) {
+           const LF = (0, eu.k)(FF).trim(),
+             yF = LF.lastIndexOf(": ");
+           if (yF <= 0) return [LF];
+           const EF = LF.slice(0, yF),
+             VF = LF.slice(yF + 2);
+           return /^-?\d+$/.test(VF) ? [LF, ...(0, zU.J)(EF, VF)] : /[a-z]{3}/i.test(VF) ? [LF, VF] : [LF]
+         }
+ 
+         function wb(FF, LF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1151. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14041-L14047` → after: `L14041-L14047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14041-L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14041-L14047) · [Before (L14041-L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14041-L14047)

```diff
-               dk = Gk.allTimeEvents.get(Hk);
-             if (!Jk || !mk.has(Hk) || void 0 === dk) return [];
-             const Zk = kk.slice(...(0, Bc.K)(kk, ck)),
-               jk = new Set((0, Nc.g)(Zk, Tg, vg).flatMap((kk => {
-                 var Qk;
-                 const hk = og(kk[1]);
-                 return mk.has(hk) ? (null !== (Qk = Gk.allTimeEvents.get(hk)) && void 0 !== Qk ? Qk : []).map(Rg) : []
+               HF = yF.allTimeEvents.get(pF);
+             if (!uF || !LF.has(pF) || void 0 === HF) return [];
+             const NF = FF.slice(...(0, zU.K)(FF, UF)),
+               rF = new Set((0, BU.f)(NF, ab, Rb).flatMap((FF => {
+                 var EF;
+                 const VF = eb(FF[1]);
+                 return LF.has(VF) ? (null !== (EF = yF.allTimeEvents.get(VF)) && void 0 !== EF ? EF : []).map(bb) : []
```

#### 1152. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14049-L14052` → after: `L14049-L14052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14049-L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14049-L14052) · [Before (L14049-L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14049-L14052)

```diff
-               Mk = new Set(dk.map(Rg)),
-               nk = Gk.steps.find((kk => {
-                 const mk = Ig(Zk, kk.to) && !jk.has(Rg(kk.to));
-                 return Mk.has(Rg(kk.from)) && (mk || (0, Nc.g)(Zk, new RegExp(`${kk.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Nc.m)("\\d,")).length > 0)
+               AF = new Set(HF.map(bb)),
+               CF = yF.steps.find((FF => {
+                 const LF = wb(NF, FF.to) && !rF.has(bb(FF.to));
+                 return AF.has(bb(FF.from)) && (LF || (0, BU.f)(NF, new RegExp(`${FF.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, BU.m)("\\d,")).length > 0)
```

#### 1153. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14054-L14057` → after: `L14054-L14057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14054-L14057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14054-L14057) · [Before (L14054-L14057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14054-L14057)

```diff
-             if (void 0 !== nk) return nk.fromPlayers === Hk ? [] : [{
-               start: ck,
-               end: xk,
-               text: nk.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== CF) return CF.fromPlayers === pF ? [] : [{
+               start: UF,
+               end: ZF,
+               text: CF.fromPlayers.toLocaleString("en-US")
```

#### 1154. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14059-L14071` → after: `L14059-L14071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14059-L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14059-L14071) · [Before (L14059-L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14059-L14071)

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
+             const JF = yF.steps.some((FF => [FF.from, FF.to].some((FF => function(FF, LF) {
+                 return Mb(LF).some((LF => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,zU.F)(LF)}(?![\\w]|\\.\\d)`, "i").test(FF)))
+               }(NF, FF))))),
+               GF = yF.steps.some((FF => [FF.from, FF.to].some((FF => rF.has(bb(FF)) && wb(NF, FF)))));
+             if (!JF || GF || /\bthan\b/i.test(NF)) return [];
+             const eF = function(FF, LF, yF) {
+               const EF = FF.lastIndexOf("(", LF),
+                 VF = FF.indexOf(")", yF);
+               if (-1 !== EF && -1 !== VF && !FF.slice(EF, VF).includes(")")) {
+                 const LF = qb.exec(FF.slice(0, VF + 1));
+                 if (null !== LF && LF.index <= EF && LF.index + LF[0].length === VF + 1) return {
+                   start: LF.index,
+                   end: VF + 1,
```

#### 1155. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14075-L14084` → after: `L14075-L14084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14075-L14084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14075-L14084) · [Before (L14075-L14084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14075-L14084)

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
+               if (!gb.test(FF.slice(yF))) return null;
+               const UF = fb.exec(FF.slice(0, LF)),
+                 ZF = null === UF ? LF : UF.index,
+                 pF = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(FF.slice(0, ZF)),
+                 uF = FF.slice(yF).replace(/^\s+(?:of\s+)?/i, ""),
+                 HF = FF.length - uF.length;
+               return pF ? {
+                 start: ZF,
+                 end: HF + 1,
+                 text: uF.charAt(0).toUpperCase()
```

#### 1156. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14086-L14087` → after: `L14086-L14087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14086-L14087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14086-L14087) · [Before (L14086-L14087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14086-L14087)

```diff
-                 start: xk,
-                 end: dk,
+                 start: ZF,
+                 end: HF,
```

#### 1157. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14090-L14091` → after: `L14090-L14091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14090-L14091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14090-L14091) · [Before (L14090-L14091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14090-L14091)

```diff
-             }(kk, ck, xk);
-             return null === Uk ? [] : [Uk]
+             }(FF, UF, ZF);
+             return null === eF ? [] : [eF]
```

#### 1158. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14094-L14104` → after: `L14094-L14104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14094-L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14094-L14104) · [Before (L14094-L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14094-L14104)

```diff
-         const wg = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           Eg = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function Yg(kk, mk, Gk) {
-           return 0 === mk.ratios.size ? [] : (0, Nc.g)(kk, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Nc.q).flatMap((Qk => {
-             var hk;
-             const ck = Qk.index + Qk[0].length,
-               xk = wg.exec(kk.slice(ck)),
-               Hk = Gk.every((kk => {
-                 let [mk, Gk] = kk;
-                 return Gk <= Qk.index || mk >= ck
+         const Xb = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           kb = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function Pb(FF, LF, yF) {
+           return 0 === LF.ratios.size ? [] : (0, BU.f)(FF, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, BU.u).flatMap((EF => {
+             var VF;
+             const UF = EF.index + EF[0].length,
+               ZF = Xb.exec(FF.slice(UF)),
+               pF = yF.every((FF => {
+                 let [LF, yF] = FF;
+                 return yF <= EF.index || LF >= UF
```

#### 1159. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14106-L14111` → after: `L14106-L14111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14106-L14111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14106-L14111) · [Before (L14106-L14111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14106-L14111)

```diff
-             if (null === xk || !Hk || !mk.ratios.has(Number(Qk[1]))) return [];
-             const Jk = null !== (hk = xk[2]) && void 0 !== hk ? hk : "";
-             return ("" === Jk || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Jk)) && ("" !== Jk || Eg.test(kk.slice(Math.max(0, Qk.index - 80), Qk.index))) ? [{
-               start: ck,
-               end: ck + xk[0].length,
-               text: `${xk[1]}as many${Jk} as`
+             if (null === ZF || !pF || !LF.ratios.has(Number(EF[1]))) return [];
+             const uF = null !== (VF = ZF[2]) && void 0 !== VF ? VF : "";
+             return ("" === uF || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(uF)) && ("" !== uF || kb.test(FF.slice(Math.max(0, EF.index - 80), EF.index))) ? [{
+               start: UF,
+               end: UF + ZF[0].length,
+               text: `${ZF[1]}as many${uF} as`
```

#### 1160. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14115-L14141` → after: `L14115-L14141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14115-L14141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14115-L14141) · [Before (L14115-L14141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14115-L14141)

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
+         const nb = 50,
+           Ib = bu,
+           Db = 3,
+           Wb = .1,
+           Kb = .05,
+           cb = 2,
+           mb = 7,
+           hb = 7,
+           zb = 14,
+           Bb = 7,
+           ob = 2;
+ 
+         function sb(FF) {
+           var LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF;
+           const CF = bC(FF),
+             JF = FF.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1161. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14143-L14144` → after: `L14143-L14144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14143-L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14143-L14144) · [Before (L14143-L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14143-L14144)

```diff
-               isBranch: !kk.isChain,
-               isOrLater: kk.isOrLater,
+               isBranch: !FF.isChain,
+               isOrLater: FF.isOrLater,
```

#### 1162. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14147-L14155` → after: `L14147-L14155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14147-L14155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14147-L14155) · [Before (L14147-L14155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14147-L14155)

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
+             wF = CF.progressions.flatMap((FF => {
+               const LF = LF => (0, eu.g)(FF.eventType, LF);
+               return FF.steps.flatMap((yF => yF.reached !== yF.to.players ? [] : [{
+                 from: LF(yF.from.value),
+                 to: LF(yF.to.value),
+                 fromPlayers: yF.from.players,
+                 toPlayers: yF.to.players,
+                 share: 100 * yF.share,
+                 group: `${FF.gameCategory}/${FF.eventType}`,
```

#### 1163. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14159-L14160` → after: `L14159-L14160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14159-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14159-L14160) · [Before (L14159-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14159-L14160)

```diff
-                   gameCategory: kk.gameCategory,
-                   eventType: kk.eventType,
+                   gameCategory: FF.gameCategory,
+                   eventType: FF.eventType,
```

#### 1164. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14165-L14166` → after: `L14165-L14166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14165-L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14165-L14166) · [Before (L14165-L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14165-L14166)

```diff
-           let Rk = null;
-           if ("dropoff" === (null === pk || void 0 === pk ? void 0 : pk.kind)) Rk = {
+           let aF = null;
+           if ("dropoff" === (null === QF || void 0 === QF ? void 0 : QF.kind)) aF = {
```

#### 1165. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14168` → after: `L14168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14168) · [Before (L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14168)

```diff
-             minute: pk.minute.minute
+             minute: QF.minute.minute
```

#### 1166. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14170` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14170) · [Before (L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14170)

```diff
-           else if ("flowStep" === (null === pk || void 0 === pk ? void 0 : pk.kind)) Rk = {
+           else if ("flowStep" === (null === QF || void 0 === QF ? void 0 : QF.kind)) aF = {
```

#### 1167. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14172-L14173` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14172-L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14172-L14173) · [Before (L14172-L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14172-L14173)

```diff
-             from: (0, gJ.n)(pk.step.from),
-             to: (0, gJ.n)(pk.step.to)
+             from: (0, eu.k)(QF.step.from),
+             to: (0, eu.k)(QF.step.to)
```

#### 1168. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14175` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14175) · [Before (L14175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14175)

```diff
-           else if ("progressStep" === (null === pk || void 0 === pk ? void 0 : pk.kind)) {
+           else if ("progressStep" === (null === QF || void 0 === QF ? void 0 : QF.kind)) {
```

#### 1169. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14177-L14179` → after: `L14177-L14179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14177-L14179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14177-L14179) · [Before (L14177-L14179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14177-L14179)

```diff
-               eventType: kk
-             } = pk.progression;
-             Rk = {
+               eventType: FF
+             } = QF.progression;
+             aF = {
```

#### 1170. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14181-L14182` → after: `L14181-L14182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14181-L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14181-L14182) · [Before (L14181-L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14181-L14182)

```diff
-               from: (0, gJ.j)(kk, pk.step.from.value),
-               to: (0, gJ.j)(kk, pk.step.to.value)
+               from: (0, eu.g)(FF, QF.step.from.value),
+               to: (0, eu.g)(FF, QF.step.to.value)
```

#### 1171. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14184` → after: `L14184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14184) · [Before (L14184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14184)

```diff
-           } else "playsFalling" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (Rk = {
+           } else "playsFalling" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (aF = {
```

#### 1172. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14187-L14190` → after: `L14187-L14190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14187-L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14187-L14190) · [Before (L14187-L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14187-L14190)

```diff
-           const Pk = null === ek ? [] : (0, xm.R)(ek).slice(-zg),
-             Lk = null !== (xk = null === Xk || void 0 === Xk ? void 0 : Xk.avgSessionMs) && void 0 !== xk ? xk : null,
-             ik = null !== (Hk = null === Xk || void 0 === Xk ? void 0 : Xk.sessionsPerPlayer) && void 0 !== Hk ? Hk : null,
-             Ik = null !== (Jk = null === Xk || void 0 === Xk ? void 0 : Xk.avgDailyPlays) && void 0 !== Jk ? Jk : null;
+           const RF = null === JF ? [] : (0, UL.X)(JF).slice(-zb),
+             qF = null !== (ZF = null === GF || void 0 === GF ? void 0 : GF.avgSessionMs) && void 0 !== ZF ? ZF : null,
+             gF = null !== (pF = null === GF || void 0 === GF ? void 0 : GF.sessionsPerPlayer) && void 0 !== pF ? pF : null,
+             fF = null !== (uF = null === GF || void 0 === GF ? void 0 : GF.avgDailyPlays) && void 0 !== uF ? uF : null;
```

#### 1173. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14192-L14197` → after: `L14192-L14197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14192-L14197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14192-L14197) · [Before (L14192-L14197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14192-L14197)

```diff
-             dailyPlays: Ik,
-             weeklyPlayers: null === ek || ek.rankingWindow.days !== Vg ? null : ek.rankingWindow.uniquePlayers,
-             sessions: null === gk || null === lk ? null : {
-               days: gk.days,
-               percents: lk.points.map((kk => kk.percent)),
-               typicalPercents: null !== (dk = null === (Zk = kk.baseline) || void 0 === Zk ? void 0 : Zk.dropoffCurve.survivalPercents.map((kk => kk.p50))) && void 0 !== dk ? dk : []
+             dailyPlays: fF,
+             weeklyPlayers: null === JF || JF.rankingWindow.days !== hb ? null : JF.rankingWindow.uniquePlayers,
+             sessions: null === bF || null === vF ? null : {
+               days: bF.days,
+               percents: vF.points.map((FF => FF.percent)),
+               typicalPercents: null !== (HF = null === (NF = FF.baseline) || void 0 === NF ? void 0 : NF.dropoffCurve.survivalPercents.map((FF => FF.p50))) && void 0 !== HF ? HF : []
```

#### 1174. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14199-L14201` → after: `L14199-L14201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14199-L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14199-L14201) · [Before (L14199-L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14199-L14201)

```diff
-             averageSessionMinutes: null === Lk ? null : {
-               now: Lk / 6e4,
-               typical: null === Uk ? null : Uk.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === qF ? null : {
+               now: qF / 6e4,
+               typical: null === eF ? null : eF.sessionMs.p50 / 6e4
```

#### 1175. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14203-L14206` → after: `L14203-L14206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14203-L14206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14203-L14206) · [Before (L14203-L14206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14203-L14206)

```diff
-             sessionsPerPlayer: null === ik || null === ek ? null : {
-               now: ik,
-               typical: null !== (jk = null === Uk || void 0 === Uk ? void 0 : Uk.sessionsPerPlayer.p50) && void 0 !== jk ? jk : null,
-               days: ek.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === gF || null === JF ? null : {
+               now: gF,
+               typical: null !== (rF = null === eF || void 0 === eF ? void 0 : eF.sessionsPerPlayer.p50) && void 0 !== rF ? rF : null,
+               days: JF.sessionsPerPlayerWindowDays
```

#### 1176. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14208-L14210` → after: `L14208-L14210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14208-L14210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14208-L14210) · [Before (L14208-L14210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14208-L14210)

```diff
-             playsPerDay: null === Ik ? null : {
-               now: Ik,
-               typical: "playsFalling" === (null === pk || void 0 === pk ? void 0 : pk.kind) ? pk.previous : null !== (Mk = null === Uk || void 0 === Uk ? void 0 : Uk.dailyPlays.p50) && void 0 !== Mk ? Mk : null
+             playsPerDay: null === fF ? null : {
+               now: fF,
+               typical: "playsFalling" === (null === QF || void 0 === QF ? void 0 : QF.kind) ? QF.previous : null !== (AF = null === eF || void 0 === eF ? void 0 : eF.dailyPlays.p50) && void 0 !== AF ? AF : null
```

#### 1177. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14213-L14214` → after: `L14213-L14214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14213-L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14213-L14214) · [Before (L14213-L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14213-L14214)

```diff
-               plays: Pk.flatMap((kk => null === kk.plays ? [] : [kk.plays])),
-               sessionMinutes: Pk.flatMap((kk => null === kk.avgSessionMs ? [] : [kk.avgSessionMs / 6e4]))
+               plays: RF.flatMap((FF => null === FF.plays ? [] : [FF.plays])),
+               sessionMinutes: RF.flatMap((FF => null === FF.avgSessionMs ? [] : [FF.avgSessionMs / 6e4]))
```

#### 1178. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14216-L14222` → after: `L14216-L14222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14216-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14216-L14222) · [Before (L14216-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14216-L14222)

```diff
-             flowSteps: qk,
-             progressSteps: Ck,
-             problem: Rk,
-             deaths: TM(kk),
-             heatmapEvents: kk.heatmaps.map((kk => ({
-               gameCategory: kk.gameCategoryId,
-               eventTypes: [...new Set(kk.events.map((kk => kk.eventType)))]
+             flowSteps: MF,
+             progressSteps: wF,
+             problem: aF,
+             deaths: gA(FF),
+             heatmapEvents: FF.heatmaps.map((FF => ({
+               gameCategory: FF.gameCategoryId,
+               eventTypes: [...new Set(FF.events.map((FF => FF.eventType)))]
```

#### 1179. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14224-L14225` → after: `L14224-L14225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14224-L14225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14224-L14225) · [Before (L14224-L14225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14224-L14225)

```diff
-             places: VU(kk),
-             loggedValues: Vc(kk)
+             places: he(FF),
+             loggedValues: sU(FF)
```

#### 1180. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14229-L14232` → after: `L14229-L14232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14229-L14232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14229-L14232) · [Before (L14229-L14232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14229-L14232)

```diff
-         function fg(kk) {
-           return [...kk.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((kk => {
-             const mk = SG(kk[1]);
-             return null === mk ? [] : [mk.key]
+         function Sb(FF) {
+           return [...FF.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((FF => {
+             const LF = Xy(FF[1]);
+             return null === LF ? [] : [LF.key]
```

#### 1181. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14236-L14238` → after: `L14236-L14238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14236-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14236-L14238) · [Before (L14236-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14236-L14238)

```diff
-         function rg(kk) {
-           const mk = kk => kk.flatMap((kk => [kk.text, ...mk(kk.children)]));
-           return kk.blocks.flatMap((kk => "paragraph" === kk.kind ? [kk.text] : "list" === kk.kind ? mk(kk.items) : []))
+         function lb(FF) {
+           const LF = FF => FF.flatMap((FF => [FF.text, ...LF(FF.children)]));
+           return FF.blocks.flatMap((FF => "paragraph" === FF.kind ? [FF.text] : "list" === FF.kind ? LF(FF.items) : []))
```

#### 1182. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14241-L14243` → after: `L14241-L14243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14241-L14243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14241-L14243) · [Before (L14241-L14243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14241-L14243)

```diff
-         function sg(kk, mk) {
-           const Gk = (0, Bc.h)(mk.toLowerCase());
-           return (0, Nc.g)(kk.toLowerCase(), new RegExp(`${Gk}(?![\\w])`), (0, Nc.m)("\\w")).length > 0
+         function Ob(FF, LF) {
+           const yF = (0, zU.k)(LF.toLowerCase());
+           return (0, BU.f)(FF.toLowerCase(), new RegExp(`${yF}(?![\\w])`), (0, BU.m)("\\w")).length > 0
```

#### 1183. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14246-L14250` → after: `L14246-L14250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14246-L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14246-L14250) · [Before (L14246-L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14246-L14250)

```diff
-         function kl(kk, mk, Gk) {
-           var Qk;
-           const hk = kk.filter((kk => sg(mk, kk.from) && sg(mk, kk.to))).sort(((kk, mk) => mk.fromPlayers - kk.fromPlayers)),
-             ck = null === Gk || "flowStep" !== Gk.kind && "progressStep" !== Gk.kind ? void 0 : kk.find((kk => kk.from === Gk.from && kk.to === Gk.to));
-           return void 0 === ck || 0 !== hk.length && !hk.includes(ck) ? null !== (Qk = hk[0]) && void 0 !== Qk ? Qk : null : ck
+         function jb(FF, LF, yF) {
+           var EF;
+           const VF = FF.filter((FF => Ob(LF, FF.from) && Ob(LF, FF.to))).sort(((FF, LF) => LF.fromPlayers - FF.fromPlayers)),
+             UF = null === yF || "flowStep" !== yF.kind && "progressStep" !== yF.kind ? void 0 : FF.find((FF => FF.from === yF.from && FF.to === yF.to));
+           return void 0 === UF || 0 !== VF.length && !VF.includes(UF) ? null !== (EF = VF[0]) && void 0 !== EF ? EF : null : UF
```

#### 1184. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14253-L14254` → after: `L14253-L14254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14253-L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14253-L14254) · [Before (L14253-L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14253-L14254)

```diff
-         function ml(kk) {
-           return kk < 100 ? Math.max(10, 10 * Math.round(kk / 10)) : Number(kk.toPrecision(2))
+         function Yb(FF) {
+           return FF < 100 ? Math.max(10, 10 * Math.round(FF / 10)) : Number(FF.toPrecision(2))
```

#### 1185. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14257-L14258` → after: `L14257-L14258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14257-L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14257-L14258) · [Before (L14257-L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14257-L14258)

```diff
-         function Gl(kk) {
-           return kk < 1e3 ? Math.round(kk) : Number(kk.toPrecision(2))
+         function xb(FF) {
+           return FF < 1e3 ? Math.round(FF) : Number(FF.toPrecision(2))
```

#### 1186. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14261-L14263` → after: `L14261-L14263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14261-L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14261-L14263) · [Before (L14261-L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14261-L14263)

```diff
-         function Ql(kk, mk) {
-           const Gk = Math.max(bg, null === mk ? 0 : (mk - kk) * tg);
-           return Math.min(99, Math.round(kk + Gk))
+         function Tb(FF, LF) {
+           const yF = Math.max(Db, null === LF ? 0 : (LF - FF) * Wb);
+           return Math.min(99, Math.round(FF + yF))
```

#### 1187. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14266-L14267` → after: `L14266-L14267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14266-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14266-L14267) · [Before (L14266-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14266-L14267)

```diff
-         function hl(kk, mk, Gk) {
-           return kk + Math.max(kk * Bg, null === mk ? 0 : (mk - kk) * tg, Gk)
+         function ib(FF, LF, yF) {
+           return FF + Math.max(FF * Kb, null === LF ? 0 : (LF - FF) * Wb, yF)
```

#### 1188. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14269) · [Before (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14269)

```diff
-         const cl = {
+         const db = {
```

#### 1189. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14280-L14284` → after: `L14280-L14284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14280-L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14280-L14284) · [Before (L14280-L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14280-L14284)

```diff
-           xl = `(\\d{1,2}|${Object.keys(cl).join("|")})`,
-           Hl = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xl}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           Jl = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b|\\b${xl}[\\s-]*minute mark\\b`, "i"),
-           dl = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           Zl = [2, 5, 10, 20, 30];
+           Fv = `(\\d{1,2}|${Object.keys(db).join("|")})`,
+           Lv = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Fv}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           yv = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b|\\b${Fv}[\\s-]*minute mark\\b`, "i"),
+           Ev = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           Vv = [2, 5, 10, 20, 30];
```

#### 1190. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14286-L14288` → after: `L14286-L14288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14286-L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14286-L14288) · [Before (L14286-L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14286-L14288)

```diff
-         function jl(kk) {
-           var mk;
-           return null !== (mk = cl[kk.toLowerCase()]) && void 0 !== mk ? mk : Number(kk)
+         function Uv(FF) {
+           var LF;
+           return null !== (LF = db[FF.toLowerCase()]) && void 0 !== LF ? LF : Number(FF)
```

#### 1191. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14291-L14292` → after: `L14291-L14292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14291-L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14291-L14292) · [Before (L14291-L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14291-L14292)

```diff
-         function Ml(kk, mk) {
-           return null === mk || mk * kk < Og ? null : {
+         function Zv(FF, LF) {
+           return null === LF || LF * FF < nb ? null : {
```

#### 1192. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14294-L14295` → after: `L14294-L14295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14294-L14295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14294-L14295) · [Before (L14294-L14295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14294-L14295)

```diff
-             days: kk,
-             count: ml(mk * kk),
+             days: FF,
+             count: Yb(LF * FF),
```

#### 1193. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14300-L14303` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14300-L14303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14300-L14303) · [Before (L14300-L14303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14300-L14303)

```diff
-         function nl(kk) {
-           if (kk.length < Ag) return null;
-           const mk = kk.slice(1).reduce(((mk, Gk, Qk) => mk + (Gk - kk[Qk]) ** 2), 0) / (2 * (kk.length - 1)),
-             Gk = kk.slice(-Wg);
+         function pv(FF) {
+           if (FF.length < Bb) return null;
+           const LF = FF.slice(1).reduce(((LF, yF, EF) => LF + (yF - FF[EF]) ** 2), 0) / (2 * (FF.length - 1)),
+             yF = FF.slice(-mb);
```

#### 1194. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14305-L14307` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14305-L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14305-L14307) · [Before (L14305-L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14305-L14307)

```diff
-             low: Math.min(...Gk),
-             high: Math.max(...Gk),
-             averageMargin: yg * Math.sqrt(mk / Wg)
+             low: Math.min(...yF),
+             high: Math.max(...yF),
+             averageMargin: ob * Math.sqrt(LF / mb)
```

#### 1195. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14311-L14312` → after: `L14311-L14312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14311-L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14311-L14312) · [Before (L14311-L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14311-L14312)

```diff
-         function el(kk, mk) {
-           return null === kk || kk <= 0 || kk * Wg < Og ? null : null !== mk ? {
+         function uv(FF, LF) {
+           return null === FF || FF <= 0 || FF * mb < nb ? null : null !== LF ? {
```

#### 1196. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14314` → after: `L14314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14314) · [Before (L14314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14314)

```diff
-             days: Wg,
+             days: mb,
```

#### 1197. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14316-L14317` → after: `L14316-L14317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14316-L14317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14316-L14317) · [Before (L14316-L14317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14316-L14317)

```diff
-               low: mk.low,
-               high: mk.high
+               low: LF.low,
+               high: LF.high
```

#### 1198. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14321) · [Before (L14321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14321)

```diff
-             days: Math.min(Wg, Math.max(Ng, Math.ceil(Og / kk))),
+             days: Math.min(mb, Math.max(cb, Math.ceil(nb / FF))),
```

#### 1199. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14326-L14336` → after: `L14326-L14336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14326-L14336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14326-L14336) · [Before (L14326-L14336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14326-L14336)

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
+         function Hv(FF, LF) {
+           var yF, EF;
+           const VF = (null !== FF && void 0 !== FF ? FF : "").split("\n").filter((FF => "" !== FF.trim())),
+             UF = 1 === VF.length ? (0, QH.e)(VF[0]) : null;
+           if (null === UF || null === LF) return null;
+           let ZF = UF.path,
+             pF = null !== (yF = LF.get(ZF)) && void 0 !== yF ? yF : null;
+           if (null === pF && !ZF.includes(".")) {
+             const FF = [...LF].filter((FF => {
+               let [LF] = FF;
+               return LF.endsWith(`.${UF.path}`)
```

#### 1200. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14338` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14338) · [Before (L14338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14338)

```diff
-             xk = 1 === kk.length ? kk[0][0] : xk, Hk = 1 === kk.length ? kk[0][1] : null
+             ZF = 1 === FF.length ? FF[0][0] : ZF, pF = 1 === FF.length ? FF[0][1] : null
```

#### 1201. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14340-L14343` → after: `L14340-L14343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14340-L14343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14340-L14343) · [Before (L14340-L14343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14340-L14343)

```diff
-           const Jk = null === Hk ? null : null === (Qk = (0, qd.f)(Hk)) || void 0 === Qk ? void 0 : Qk.value,
-             dk = kk => kk.replace(/\s+/g, "");
-           if (null === Hk || void 0 === Jk || null === Jk || dk(Jk) === dk(ck.value)) return null;
-           const Zk = xk.lastIndexOf(".");
+           const uF = null === pF ? null : null === (EF = (0, QH.e)(pF)) || void 0 === EF ? void 0 : EF.value,
+             HF = FF => FF.replace(/\s+/g, "");
+           if (null === pF || void 0 === uF || null === uF || HF(uF) === HF(UF.value)) return null;
+           const NF = ZF.lastIndexOf(".");
```

#### 1202. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14345-L14346` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14345-L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14345-L14346) · [Before (L14345-L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14345-L14346)

```diff
-             line: Hk,
-             inside: -1 === Zk ? null : xk.slice(0, Zk)
+             line: pF,
+             inside: -1 === NF ? null : ZF.slice(0, NF)
```

#### 1203. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14350-L14355` → after: `L14350-L14355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14350-L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14350-L14355) · [Before (L14350-L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14350-L14355)

```diff
-         function Ul(kk) {
-           var mk, Gk;
-           const Qk = null === kk ? null : null !== (mk = null !== (Gk = (0, Nc.g)(kk, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Nc.m)("\\w.,"))[0]) && void 0 !== Gk ? Gk : (0, Nc.g)(kk, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === Qk ? null : {
-             now: Number(Qk[1].replace(/,/g, "")),
-             target: Number(Qk[2].replace(/,/g, ""))
+         function Nv(FF) {
+           var LF, yF;
+           const EF = null === FF ? null : null !== (LF = null !== (yF = (0, BU.f)(FF, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, BU.m)("\\w.,"))[0]) && void 0 !== yF ? yF : (0, BU.f)(FF, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === EF ? null : {
+             now: Number(EF[1].replace(/,/g, "")),
+             target: Number(EF[2].replace(/,/g, ""))
```

#### 1204. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14359-L14360` → after: `L14359-L14360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14359-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14359-L14360) · [Before (L14359-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14359-L14360)

```diff
-         function gl(kk) {
-           return "playersStillPlaying" === kk ? "sessionDropoff" : kk
+         function rv(FF) {
+           return "playersStillPlaying" === FF ? "sessionDropoff" : FF
```

#### 1205. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14363-L14365` → after: `L14363-L14365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14363-L14365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14363-L14365) · [Before (L14363-L14365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14363-L14365)

```diff
-         function ll(kk, mk, Gk, Qk) {
-           let hk = null;
-           if (null !== mk) hk = gl(mk.statKey) === gl(Gk) ? Ul(mk.change) : null;
+         function Av(FF, LF, yF, EF) {
+           let VF = null;
+           if (null !== LF) VF = rv(LF.statKey) === rv(yF) ? Nv(LF.change) : null;
```

#### 1206. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14367-L14387` → after: `L14367-L14387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14367-L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14367-L14387) · [Before (L14367-L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14367-L14387)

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
+             var UF;
+             const LF = lb(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && null !== Nv(FF)));
+             VF = null !== (UF = Nv(FF.target)) && void 0 !== UF ? UF : Nv(null !== LF && void 0 !== LF ? LF : null)
+           }
+           return null === VF || ! function(FF, LF) {
+             return Math.abs(FF - LF) <= (LF >= 10 ? Math.max(.5, .01 * LF) : .05) + 1e-9
+           }(VF.now, EF) || VF.target <= EF ? null : VF.target
+         }
+ 
+         function Cv(FF, LF, yF, EF) {
+           var VF, UF, ZF;
+           const pF = function(FF, LF) {
+             const yF = null === FF.target ? void 0 : Sb(FF.target)[0];
+             if (void 0 !== yF) return yF;
+             if (null !== LF) return LF.statKey;
+             const EF = lb(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && Sb(FF).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1207. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14390-L14409` → after: `L14390-L14409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14390-L14409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14390-L14409) · [Before (L14390-L14409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14390-L14409)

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
+                 var VF, UF, ZF;
+                 const FF = EF.sessions;
+                 if (null === FF) return null;
+                 const yF = function(FF) {
+                     var LF;
+                     if (null === FF) return null;
+                     if (/\bfirst minute\b/i.test(FF)) return 1;
+                     const yF = FF.replace(/\[\[[^\]]*\]\]/g, ""),
+                       EF = null !== (LF = (0, BU.f)(yF, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, BU.m)("\\w."))[0]) && void 0 !== LF ? LF : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(yF);
+                     return null === EF ? null : Number(EF[1])
+                   }(LF.target),
+                   pF = null === yF ? function(FF, LF) {
+                     var yF;
+                     if (null === FF) return null;
+                     const EF = FF => FF >= 1 && void 0 !== LF[FF],
+                       VF = Ev.exec(FF);
+ ... (4 more added lines; see GitHub link above)
```

#### 1208. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14413-L14420` → after: `L14413-L14420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14413-L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14413-L14420) · [Before (L14413-L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14413-L14420)

```diff
-                     for (const Hk of Hl) {
-                       const mk = Hk.exec(kk);
-                       if (null !== mk) {
-                         const kk = jl(mk[1]),
-                           Gk = Zl.find((mk => mk > kk && Qk(mk)));
-                         return void 0 === Gk ? null : {
-                           minutes: Gk,
-                           after: kk
+                     for (const pF of Lv) {
+                       const LF = pF.exec(FF);
+                       if (null !== LF) {
+                         const FF = Uv(LF[1]),
+                           yF = Vv.find((LF => LF > FF && EF(LF)));
+                         return void 0 === yF ? null : {
+                           minutes: yF,
+                           after: FF
```

#### 1209. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14424-L14427` → after: `L14424-L14427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14424-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14424-L14427) · [Before (L14424-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14424-L14427)

```diff
-                     const ck = Jl.exec(kk),
-                       xk = null === ck ? null : jl(null !== (Gk = ck[1]) && void 0 !== Gk ? Gk : ck[2]);
-                     return null !== xk && Qk(xk) ? {
-                       minutes: xk,
+                     const UF = yv.exec(FF),
+                       ZF = null === UF ? null : Uv(null !== (yF = UF[1]) && void 0 !== yF ? yF : UF[2]);
+                     return null !== ZF && EF(ZF) ? {
+                       minutes: ZF,
```

#### 1210. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14430-L14435` → after: `L14430-L14435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14430-L14435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14430-L14435) · [Before (L14430-L14435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14430-L14435)

```diff
-                   }(mk.title, kk.percents) : null,
-                   Jk = null !== (hk = null !== Gk && void 0 !== Gk ? Gk : null === Hk || void 0 === Hk ? void 0 : Hk.minutes) && void 0 !== hk ? hk : "dropoff" === (null === (ck = Qk.problem) || void 0 === ck ? void 0 : ck.kind) ? Qk.problem.minute : xm.h,
-                   dk = kk.percents[Jk],
-                   Zk = Ml(kk.days, Qk.dailyPlays);
-                 return void 0 === dk || Jk < 1 || null === Zk ? null : {
-                   measure: null === Hk || null === Hk.after ? {
+                   }(LF.title, FF.percents) : null,
+                   uF = null !== (VF = null !== yF && void 0 !== yF ? yF : null === pF || void 0 === pF ? void 0 : pF.minutes) && void 0 !== VF ? VF : "dropoff" === (null === (UF = EF.problem) || void 0 === UF ? void 0 : UF.kind) ? EF.problem.minute : UL.i,
+                   HF = FF.percents[uF],
+                   NF = Zv(FF.days, EF.dailyPlays);
+                 return void 0 === HF || uF < 1 || null === NF ? null : {
+                   measure: null === pF || null === pF.after ? {
```

#### 1211. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14437` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14437) · [Before (L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14437)

```diff
-                     minutes: Jk
+                     minutes: uF
```

#### 1212. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14440-L14441` → after: `L14440-L14441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14440-L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14440-L14441) · [Before (L14440-L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14440-L14441)

```diff
-                     minutes: Jk,
-                     after: Hk.after
+                     minutes: uF,
+                     after: pF.after
```

#### 1213. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14443-L14445` → after: `L14443-L14445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14443-L14445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14443-L14445) · [Before (L14443-L14445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14443-L14445)

```diff
-                   now: Math.round(dk),
-                   helped: Ql(dk, null !== (xk = kk.typicalPercents[Jk]) && void 0 !== xk ? xk : null),
-                   wait: Zk
+                   now: Math.round(HF),
+                   helped: Tb(HF, null !== (ZF = FF.typicalPercents[uF]) && void 0 !== ZF ? ZF : null),
+                   wait: NF
```

#### 1214. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14449-L14454` → after: `L14449-L14454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14449-L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14449-L14454) · [Before (L14449-L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14449-L14454)

```diff
-                 const kk = kl(Qk.flowSteps, Gk, Qk.problem);
-                 if (null === kk || kk.fromPlayers < Kg) return null;
-                 const mk = function(kk, mk, Gk) {
-                     const Qk = Math.max(mk.fromPlayers, ...kk.filter((kk => kk.group === mk.group)).map((kk => kk.fromPlayers)));
-                     return null === Gk || Gk <= 0 || Qk <= Gk ? {
-                       players: mk.fromPlayers,
+                 const FF = jb(EF.flowSteps, yF, EF.problem);
+                 if (null === FF || FF.fromPlayers < Ib) return null;
+                 const LF = function(FF, LF, yF) {
+                     const EF = Math.max(LF.fromPlayers, ...FF.filter((FF => FF.group === LF.group)).map((FF => FF.fromPlayers)));
+                     return null === yF || yF <= 0 || EF <= yF ? {
+                       players: LF.fromPlayers,
```

#### 1215. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14457` → after: `L14457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14457) · [Before (L14457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14457)

```diff
-                       players: mk.fromPlayers * Gk / Qk,
+                       players: LF.fromPlayers * yF / EF,
```

#### 1216. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14460-L14462` → after: `L14460-L14462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14460-L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14460-L14462) · [Before (L14460-L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14460-L14462)

```diff
-                   }(Qk.flowSteps, kk, Qk.weeklyPlayers),
-                   hk = mk.isScaled && mk.players < 100 ? Math.round(mk.players) : ml(mk.players),
-                   ck = {
+                   }(EF.flowSteps, FF, EF.weeklyPlayers),
+                   VF = LF.isScaled && LF.players < 100 ? Math.round(LF.players) : Yb(LF.players),
+                   UF = {
```

#### 1217. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14464-L14465` → after: `L14464-L14465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14464-L14465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14464-L14465) · [Before (L14464-L14465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14464-L14465)

```diff
-                     days: Vg,
-                     count: hk,
+                     days: hb,
+                     count: VF,
```

#### 1218. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14471-L14473` → after: `L14471-L14473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14471-L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14471-L14473) · [Before (L14471-L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14471-L14473)

```diff
-                     from: kk.from,
-                     to: kk.to,
-                     isOrLater: kk.isOrLater
+                     from: FF.from,
+                     to: FF.to,
+                     isOrLater: FF.isOrLater
```

#### 1219. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14475-L14477` → after: `L14475-L14477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14475-L14477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14475-L14477) · [Before (L14475-L14477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14475-L14477)

```diff
-                   now: Math.round(kk.share),
-                   helped: Ql(kk.share, Cl(Qk.flowSteps, kk)),
-                   wait: ck
+                   now: Math.round(FF.share),
+                   helped: Tb(FF.share, Gv(EF.flowSteps, FF)),
+                   wait: UF
```

#### 1220. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14481-L14485` → after: `L14481-L14485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14481-L14485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14481-L14485) · [Before (L14481-L14485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14481-L14485)

```diff
-                 const kk = kl(Qk.progressSteps, Gk, Qk.problem);
-                 if (null === kk || kk.fromPlayers < Kg) return null;
-                 const mk = Ql(kk.share, Cl(Qk.progressSteps, kk)),
-                   hk = null !== Qk.weeklyPlayers ? 2 * Qk.weeklyPlayers / Vg : null === Qk.dailyPlays ? 1 / 0 : 2 * Qk.dailyPlays,
-                   ck = ml(Math.max(Og, Math.min(.1 * kk.fromPlayers, hk)));
+                 const FF = jb(EF.progressSteps, yF, EF.problem);
+                 if (null === FF || FF.fromPlayers < Ib) return null;
+                 const LF = Tb(FF.share, Gv(EF.progressSteps, FF)),
+                   VF = null !== EF.weeklyPlayers ? 2 * EF.weeklyPlayers / hb : null === EF.dailyPlays ? 1 / 0 : 2 * EF.dailyPlays,
+                   UF = Yb(Math.max(nb, Math.min(.1 * FF.fromPlayers, VF)));
```

#### 1221. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14489-L14492` → after: `L14489-L14492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14489-L14492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14489-L14492) · [Before (L14489-L14492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14489-L14492)

```diff
-                     from: kk.from,
-                     to: kk.to,
-                     fromPlayers: kk.fromPlayers,
-                     toPlayers: kk.toPlayers
+                     from: FF.from,
+                     to: FF.to,
+                     fromPlayers: FF.fromPlayers,
+                     toPlayers: FF.toPlayers
```

#### 1222. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14494-L14496` → after: `L14494-L14496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14494-L14496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14494-L14496) · [Before (L14494-L14496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14494-L14496)

```diff
-                   selection: kk.selection,
-                   now: Math.round(kk.share),
-                   helped: mk,
+                   selection: FF.selection,
+                   now: Math.round(FF.share),
+                   helped: LF,
```

#### 1223. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14499-L14503` → after: `L14499-L14503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14499-L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14499-L14503) · [Before (L14499-L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14499-L14503)

```diff
-                     at: kk.from,
-                     players: kk.fromPlayers + ck,
-                     more: ck,
-                     helpedAt: kk.to,
-                     helpedPlayers: ql(kk.toPlayers, mk, ck)
+                     at: FF.from,
+                     players: FF.fromPlayers + UF,
+                     more: UF,
+                     helpedAt: FF.to,
+                     helpedPlayers: Jv(FF.toPlayers, LF, UF)
```

#### 1224. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14508-L14513` → after: `L14508-L14513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14508-L14513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14508-L14513) · [Before (L14508-L14513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14508-L14513)

```diff
-                 var Hk;
-                 const kk = Qk.playsPerDay,
-                   mk = nl(Qk.dailySeries.plays),
-                   Gk = el(Qk.dailyPlays, mk);
-                 if (null === kk || null === Gk) return null;
-                 const hk = Math.max(hl(kk.now, kk.typical, 1), kk.now + (null !== (Hk = null === mk || void 0 === mk ? void 0 : mk.averageMargin) && void 0 !== Hk ? Hk : 0));
+                 var pF;
+                 const FF = EF.playsPerDay,
+                   LF = pv(EF.dailySeries.plays),
+                   yF = uv(EF.dailyPlays, LF);
+                 if (null === FF || null === yF) return null;
+                 const VF = Math.max(ib(FF.now, FF.typical, 1), FF.now + (null !== (pF = null === LF || void 0 === LF ? void 0 : LF.averageMargin) && void 0 !== pF ? pF : 0));
```

#### 1225. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14518-L14521` → after: `L14518-L14521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14518-L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14518-L14521) · [Before (L14518-L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14518-L14521)

```diff
-                   now: Math.round(kk.now),
-                   helped: hk < 1e3 ? Math.round(hk) : Number(hk.toPrecision(3)),
-                   wait: "days" === Gk.kind && null !== Gk.swing ? {
-                     ...Gk,
+                   now: Math.round(FF.now),
+                   helped: VF < 1e3 ? Math.round(VF) : Number(VF.toPrecision(3)),
+                   wait: "days" === yF.kind && null !== yF.swing ? {
+                     ...yF,
```

#### 1226. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14523-L14524` → after: `L14523-L14524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14523-L14524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14523-L14524) · [Before (L14523-L14524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14523-L14524)

```diff
-                       low: Gl(Gk.swing.low),
-                       high: Gl(Gk.swing.high)
+                       low: xb(yF.swing.low),
+                       high: xb(yF.swing.high)
```

#### 1227. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14526` → after: `L14526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14526) · [Before (L14526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14526)

```diff
-                   } : Gk
+                   } : yF
```

#### 1228. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14530-L14535` → after: `L14530-L14535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14530-L14535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14530-L14535) · [Before (L14530-L14535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14530-L14535)

```diff
-                 var Jk;
-                 const kk = Qk.averageSessionMinutes,
-                   mk = nl(Qk.dailySeries.sessionMinutes),
-                   Gk = el(Qk.dailyPlays, mk);
-                 if (null === kk || null === Gk) return null;
-                 const hk = kk => Math.round(10 * kk) / 10;
+                 var uF;
+                 const FF = EF.averageSessionMinutes,
+                   LF = pv(EF.dailySeries.sessionMinutes),
+                   yF = uv(EF.dailyPlays, LF);
+                 if (null === FF || null === yF) return null;
+                 const VF = FF => Math.round(10 * FF) / 10;
```

#### 1229. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14540-L14543` → after: `L14540-L14543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14540-L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14540-L14543) · [Before (L14540-L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14540-L14543)

```diff
-                   now: hk(kk.now),
-                   helped: hk(Math.max(hl(kk.now, kk.typical, .1), kk.now + (null !== (Jk = null === mk || void 0 === mk ? void 0 : mk.averageMargin) && void 0 !== Jk ? Jk : 0))),
-                   wait: "days" === Gk.kind && null !== Gk.swing ? {
-                     ...Gk,
+                   now: VF(FF.now),
+                   helped: VF(Math.max(ib(FF.now, FF.typical, .1), FF.now + (null !== (uF = null === LF || void 0 === LF ? void 0 : LF.averageMargin) && void 0 !== uF ? uF : 0))),
+                   wait: "days" === yF.kind && null !== yF.swing ? {
+                     ...yF,
```

#### 1230. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14545-L14546` → after: `L14545-L14546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14545-L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14545-L14546) · [Before (L14545-L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14545-L14546)

```diff
-                       low: hk(Gk.swing.low),
-                       high: hk(Gk.swing.high)
+                       low: VF(yF.swing.low),
+                       high: VF(yF.swing.high)
```

#### 1231. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14548` → after: `L14548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14548) · [Before (L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14548)

```diff
-                   } : Gk
+                   } : yF
```

#### 1232. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14552-L14555` → after: `L14552-L14555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14552-L14555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14552-L14555) · [Before (L14552-L14555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14552-L14555)

```diff
-                 const kk = Qk.sessionsPerPlayer,
-                   mk = null === kk ? null : Ml(kk.days, Qk.dailyPlays);
-                 if (null === kk || null === mk) return null;
-                 const Gk = kk => Math.round(100 * kk) / 100;
+                 const FF = EF.sessionsPerPlayer,
+                   LF = null === FF ? null : Zv(FF.days, EF.dailyPlays);
+                 if (null === FF || null === LF) return null;
+                 const yF = FF => Math.round(100 * FF) / 100;
```

#### 1233. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14559) · [Before (L14559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14559)

```diff
-                     days: kk.days
+                     days: FF.days
```

#### 1234. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14561-L14563` → after: `L14561-L14563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14561-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14561-L14563) · [Before (L14561-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14561-L14563)

```diff
-                   now: Gk(kk.now),
-                   helped: Gk(kk.now + Math.max(.05, null === kk.typical ? 0 : (kk.typical - kk.now) * tg)),
-                   wait: mk
+                   now: yF(FF.now),
+                   helped: yF(FF.now + Math.max(.05, null === FF.typical ? 0 : (FF.typical - FF.now) * Wb)),
+                   wait: LF
```

#### 1235. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14569-L14573` → after: `L14569-L14573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14569-L14573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14569-L14573) · [Before (L14569-L14573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14569-L14573)

```diff
-           }(Hk, kk, [null !== (hk = kk.title) && void 0 !== hk ? hk : "", ...rg(kk), null !== (ck = kk.target) && void 0 !== ck ? ck : ""].join("\n"), mk);
-           if (null === Jk) return null;
-           const dk = ll(kk, Gk, Hk, Jk.now);
-           let Zk = null === dk ? Jk.helped : Math.min(Jk.helped, dk);
-           if (null !== dk && dk - Zk < (Zk - Jk.now) / 2 && (Zk = dk), Zk <= Jk.now) return null;
+           }(pF, FF, [null !== (VF = FF.title) && void 0 !== VF ? VF : "", ...lb(FF), null !== (UF = FF.target) && void 0 !== UF ? UF : ""].join("\n"), LF);
+           if (null === uF) return null;
+           const HF = Av(FF, yF, pF, uF.now);
+           let NF = null === HF ? uF.helped : Math.min(uF.helped, HF);
+           if (null !== HF && HF - NF < (NF - uF.now) / 2 && (NF = HF), NF <= uF.now) return null;
```

#### 1236. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14575-L14579` → after: `L14575-L14579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14575-L14579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14575-L14579) · [Before (L14575-L14579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14575-L14579)

```diff
-             measure: jk
-           } = Jk, Mk = "players" === Jk.wait.kind && "progressStep" === jk.kind ? {
-             ...Jk.wait,
-             helpedPlayers: ql(jk.toPlayers, Zk, Jk.wait.more)
-           } : Jk.wait;
+             measure: rF
+           } = uF, AF = "players" === uF.wait.kind && "progressStep" === rF.kind ? {
+             ...uF.wait,
+             helpedPlayers: Jv(rF.toPlayers, NF, uF.wait.more)
+           } : uF.wait;
```

#### 1237. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14581-L14587` → after: `L14581-L14587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14581-L14587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14581-L14587) · [Before (L14581-L14587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14581-L14587)

```diff
-             statKey: Hk,
-             ...Jk,
-             selection: null !== (xk = Jk.selection) && void 0 !== xk ? xk : null,
-             helped: Zk,
-             goal: dk,
-             wait: Mk,
-             undo: Xl(kk.code, Qk)
+             statKey: pF,
+             ...uF,
+             selection: null !== (ZF = uF.selection) && void 0 !== ZF ? ZF : null,
+             helped: NF,
+             goal: HF,
+             wait: AF,
+             undo: Hv(FF.code, EF)
```

#### 1238. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14591-L14592` → after: `L14591-L14592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14591-L14592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14591-L14592) · [Before (L14591-L14592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14591-L14592)

```diff
-         function ql(kk, mk, Gk) {
-           return Math.round(kk + mk / 100 * Gk)
+         function Jv(FF, LF, yF) {
+           return Math.round(FF + LF / 100 * yF)
```

#### 1239. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14595-L14601` → after: `L14595-L14601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14595-L14601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14595-L14601) · [Before (L14595-L14601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14595-L14601)

```diff
-         function Cl(kk, mk) {
-           return function(kk) {
-             if (0 === kk.length) return null;
-             const mk = [...kk].sort(((kk, mk) => kk - mk)),
-               Gk = Math.floor(mk.length / 2);
-             return mk.length % 2 === 1 ? mk[Gk] : (mk[Gk - 1] + mk[Gk]) / 2
-           }(kk.filter((kk => kk !== mk && kk.group === mk.group && !kk.isBranch && kk.fromPlayers >= Kg)).map((kk => kk.share)))
+         function Gv(FF, LF) {
+           return function(FF) {
+             if (0 === FF.length) return null;
+             const LF = [...FF].sort(((FF, LF) => FF - LF)),
+               yF = Math.floor(LF.length / 2);
+             return LF.length % 2 === 1 ? LF[yF] : (LF[yF - 1] + LF[yF]) / 2
+           }(FF.filter((FF => FF !== LF && FF.group === LF.group && !FF.isBranch && FF.fromPlayers >= Ib)).map((FF => FF.share)))
```

#### 1240. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14604-L14605` → after: `L14604-L14605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14604-L14605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14604-L14605) · [Before (L14604-L14605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14604-L14605)

```diff
-         function ol(kk) {
-           return kk.toLocaleString("en-US", {
+         function ev(FF) {
+           return FF.toLocaleString("en-US", {
```

#### 1241. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14610-L14611` → after: `L14610-L14611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14610-L14611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14610-L14611) · [Before (L14610-L14611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14610-L14611)

```diff
-         function Rl(kk, mk) {
-           return 1 === kk ? mk("last 1 minute or more") : `${mk("last")} ${kk} ${mk("minutes or more")}`
+         function bv(FF, LF) {
+           return 1 === FF ? LF("last 1 minute or more") : `${LF("last")} ${FF} ${LF("minutes or more")}`
```

#### 1242. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14614` → after: `L14614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14614) · [Before (L14614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14614)

```diff
-         function Pl(kk) {
+         function vv(FF) {
```

#### 1243. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14616-L14617` → after: `L14616-L14617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14616-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14616-L14617) · [Before (L14616-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14616-L14617)

```diff
-             stat: kk.statKey,
-             selection: kk.selection
+             stat: FF.statKey,
+             selection: FF.selection
```

#### 1244. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14621` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14621) · [Before (L14621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14621)

```diff
-         function Ll(kk, mk) {
+         function Qv(FF, LF) {
```

#### 1245. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14623-L14628` → after: `L14623-L14628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14623-L14628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14623-L14628) · [Before (L14623-L14628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14623-L14628)

```diff
-             measure: Gk,
-             now: Qk,
-             wait: hk
-           } = kk, ck = "players" === hk.kind || 7 === hk.days ? mk("in a week") : `${mk("in")} ${hk.days} ${mk("days")}`;
-           let xk;
-           switch (Gk.kind) {
+             measure: yF,
+             now: EF,
+             wait: VF
+           } = FF, UF = "players" === VF.kind || 7 === VF.days ? LF("in a week") : `${LF("in")} ${VF.days} ${LF("days")}`;
+           let ZF;
+           switch (yF.kind) {
```

#### 1246. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14630` → after: `L14630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14630) · [Before (L14630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14630)

```diff
-               xk = [`${mk("if more than")} ${Qk} ${mk("in 100")} ${mk("sessions")} ${Rl(Gk.minutes,mk)}`];
+               ZF = [`${LF("if more than")} ${EF} ${LF("in 100")} ${LF("sessions")} ${bv(yF.minutes,LF)}`];
```

#### 1247. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14633-L14637` → after: `L14633-L14637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14633-L14637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14633-L14637) · [Before (L14633-L14637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14633-L14637)

```diff
-               xk = [`${mk("if more players at")} `, {
-                 code: Gk.from
-               }, ` ${mk("reach")} `, {
-                 code: Gk.to
-               }, Gk.isOrLater ? ` ${mk("or a later one")}` : "", ` ${mk("than now")} (${Qk} ${mk("in 100")})`];
+               ZF = [`${LF("if more players at")} `, {
+                 code: yF.from
+               }, ` ${LF("reach")} `, {
+                 code: yF.to
+               }, yF.isOrLater ? ` ${LF("or a later one")}` : "", ` ${LF("than now")} (${EF} ${LF("in 100")})`];
```

#### 1248. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14640` → after: `L14640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14640) · [Before (L14640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14640)

```diff
-               xk = [`${mk("if more players at")} ${Gk.from} ${mk("reach")} ${Gk.to} ${mk("than now")} (${Qk} ${mk("in 100")})`];
+               ZF = [`${LF("if more players at")} ${yF.from} ${LF("reach")} ${yF.to} ${LF("than now")} (${EF} ${LF("in 100")})`];
```

#### 1249. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14643` → after: `L14643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14643) · [Before (L14643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14643)

```diff
-               xk = [mk("if most days have more plays than now")];
+               ZF = [LF("if most days have more plays than now")];
```

#### 1250. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14646` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14646) · [Before (L14646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14646)

```diff
-               xk = [`${mk("if sessions last longer than now")} (${ol(Qk)} ${mk("minutes")})`];
+               ZF = [`${LF("if sessions last longer than now")} (${ev(EF)} ${LF("minutes")})`];
```

#### 1251. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14649-L14672` → after: `L14649-L14672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14649-L14672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14649-L14672) · [Before (L14649-L14672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14649-L14672)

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
+               ZF = [LF("if players come back more often than now")]
+           }
+           return [`${LF("Check")} `, vv(FF), ` ${UF}: `, ...ZF, `, ${LF("it helped")}.`]
+         }
+         const Mv = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           wv = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           av = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function Rv(FF) {
+           return Mv.test(FF) || wv.test(FF) && !av.test(FF)
+         }
+ 
+         function qv(FF) {
+           let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const yF = FF.steps.filter((FF => Rv(FF.text))),
+             EF = new Set(LF ? yF.slice(1) : yF);
+ ... (8 more added lines; see GitHub link above)
```

#### 1252. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14676-L14716` → after: `L14676-L14716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14676-L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14676-L14716) · [Before (L14676-L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14676-L14716)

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
+             ...FF,
+             blocks: UF,
+             steps: FF.steps.filter(VF)
+           }
+         }
+         const gv = Ou,
+           fv = 10,
+           tv = 3,
+           Xv = 8,
+           kv = /tutorial|onboarding/i,
+           Pv = /event|flow|heatmap|order players/i,
+           nv = .15,
+           Iv = .1,
+           Dv = 3,
+           Wv = .25,
+           Kv = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1253. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14718` → after: `L14718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14718) · [Before (L14718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14718)

```diff
-               hk = (kk, mk) => {
+               VF = (FF, LF) => {
```

#### 1254. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14720-L14724` → after: `L14720-L14724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14720-L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14720-L14724) · [Before (L14720-L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14720-L14724)

```diff
-                   from: yl(kk.from),
-                   to: yl(kk.to),
-                   isOrLater: kk.isOrLater,
-                   fromPlayers: kk.fromPlayers,
-                   lost: kk.lost,
+                   from: ov(FF.from),
+                   to: ov(FF.to),
+                   isOrLater: FF.isOrLater,
+                   fromPlayers: FF.fromPlayers,
+                   lost: FF.lost,
```

#### 1255. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14728-L14730` → after: `L14728-L14730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14728-L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14728-L14730) · [Before (L14728-L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14728-L14730)

```diff
-                   share: kk.share,
-                   players: (Gk = kk.fromPlayers, xk > 0 ? Math.min(Gk, xk) : Gk),
-                   later: mk
+                   share: FF.share,
+                   players: (yF = FF.fromPlayers, ZF > 0 ? Math.min(yF, ZF) : yF),
+                   later: LF
```

#### 1256. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14732` → after: `L14732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14732) · [Before (L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14732)

```diff
-                 var Gk
+                 var yF
```

#### 1257. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14734-L14741` → after: `L14734-L14741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14734-L14741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14734-L14741) · [Before (L14734-L14741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14734-L14741)

```diff
-               Hk = [ck.step, ck.mostLost, kk.lowestShare].filter((kk => null !== kk && Qk.includes(kk)));
-             return [...new Set(Hk)].map((mk => {
-               const Gk = function(kk, mk) {
-                   const Gk = new Set([mk]),
-                     Qk = [mk];
-                   for (; Qk.length > 0;) {
-                     const mk = Qk.shift();
-                     for (const hk of kk) hk.from !== mk || Gk.has(hk.to) || (Gk.add(hk.to), Qk.push(hk.to))
+               pF = [UF.step, UF.mostLost, FF.lowestShare].filter((FF => null !== FF && EF.includes(FF)));
+             return [...new Set(pF)].map((LF => {
+               const yF = function(FF, LF) {
+                   const yF = new Set([LF]),
+                     EF = [LF];
+                   for (; EF.length > 0;) {
+                     const LF = EF.shift();
+                     for (const VF of FF) VF.from !== LF || yF.has(VF.to) || (yF.add(VF.to), EF.push(VF.to))
```

#### 1258. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14743-L14746` → after: `L14743-L14746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14743-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14743-L14746) · [Before (L14743-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14743-L14746)

```diff
-                   return Gk
-                 }(kk.steps, mk.to),
-                 ck = Qk.filter((kk => kk !== mk && Gk.has(kk.from)));
-               return hk(mk, ck.map((kk => hk(kk, []))))
+                   return yF
+                 }(FF.steps, LF.to),
+                 UF = EF.filter((FF => FF !== LF && yF.has(FF.from)));
+               return VF(LF, UF.map((FF => VF(FF, []))))
```

#### 1259. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14749` → after: `L14749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14749) · [Before (L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14749)

```diff
-           if ("progressStep" === (null === ck || void 0 === ck ? void 0 : ck.kind)) {
+           if ("progressStep" === (null === UF || void 0 === UF ? void 0 : UF.kind)) {
```

#### 1260. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14751-L14757` → after: `L14751-L14757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14751-L14757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14751-L14757) · [Before (L14751-L14757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14751-L14757)

```diff
-               progression: kk
-             } = ck, mk = kk.values[0].players, Gk = kk.steps.filter((kk => kk.from.players >= mk * Kl)), Qk = (Gk, Qk) => ({
-               from: Al(kk.eventType, Gk.from.value),
-               to: Al(kk.eventType, Gk.to.value),
-               isOrLater: Gk.reached > Gk.to.players,
-               fromPlayers: Gk.from.players,
-               lost: Gk.lost,
+               progression: FF
+             } = UF, LF = FF.values[0].players, yF = FF.steps.filter((FF => FF.from.players >= LF * Iv)), EF = (yF, EF) => ({
+               from: Bv(FF.eventType, yF.from.value),
+               to: Bv(FF.eventType, yF.to.value),
+               isOrLater: yF.reached > yF.to.players,
+               fromPlayers: yF.from.players,
+               lost: yF.lost,
```

#### 1261. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14761-L14762` → after: `L14761-L14762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14761-L14762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14761-L14762) · [Before (L14761-L14762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14761-L14762)

```diff
-                 gameCategory: kk.gameCategory,
-                 eventType: kk.eventType,
+                 gameCategory: FF.gameCategory,
+                 eventType: FF.eventType,
```

#### 1262. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14765-L14769` → after: `L14765-L14769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14765-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14765-L14769) · [Before (L14765-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14765-L14769)

```diff
-               share: Gk.share,
-               players: Gk.from.players * Math.min(1, mk > 0 && xk > 0 ? xk / mk : 1),
-               later: Qk
-             }), hk = [ck.step, ck.mostLost, kk.lowestShare].filter((kk => null !== kk && Gk.includes(kk)));
-             return [...new Set(hk)].map((kk => Qk(kk, Gk.slice(Gk.indexOf(kk) + 1).map((kk => Qk(kk, []))))))
+               share: yF.share,
+               players: yF.from.players * Math.min(1, LF > 0 && ZF > 0 ? ZF / LF : 1),
+               later: EF
+             }), VF = [UF.step, UF.mostLost, FF.lowestShare].filter((FF => null !== FF && yF.includes(FF)));
+             return [...new Set(VF)].map((FF => EF(FF, yF.slice(yF.indexOf(FF) + 1).map((FF => EF(FF, []))))))
```

#### 1263. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14774-L14791` → after: `L14774-L14791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14774-L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14774-L14791) · [Before (L14774-L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14774-L14791)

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
+         function Sv(FF, LF) {
+           const yF = (0, eu.k)(FF);
+           return yF.startsWith(`${LF}: `) ? yF.slice(LF.length + 2) : null
+         }
+ 
+         function lv(FF, LF) {
+           var yF, EF;
+           const VF = function(FF) {
+             var LF, yF, EF, VF;
+             const UF = null !== (LF = null === (yF = FF.playerTotals) || void 0 === yF ? void 0 : yF.playerTotals) && void 0 !== LF ? LF : {},
+               ZF = null !== (EF = null === (VF = FF.flow) || void 0 === VF ? void 0 : VF.edges) && void 0 !== EF ? EF : [];
+             let pF = null;
+             return (0, eu.b)(UF, ((LF, yF, EF) => {
+               var VF;
+               const UF = null === (VF = FF.worldCode) || void 0 === VF ? void 0 : VF.events.find((FF => FF.isLiteralType && FF.eventType === yF));
+               if (!kv.test(yF) || void 0 === UF || null !== UF.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1264. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14793-L14794` → after: `L14793-L14794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14793-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14793-L14794) · [Before (L14793-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14793-L14794)

```diff
-                     value: mk,
-                     players: Gk
+                     value: LF,
+                     players: yF
```

#### 1265. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14796-L14797` → after: `L14796-L14797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14796-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14796-L14797) · [Before (L14796-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14796-L14797)

```diff
-                 })).sort(((kk, mk) => mk.players - kk.players)),
-                 dk = new Map(Jk.map(((kk, mk) => {
+                 })).sort(((FF, LF) => LF.players - FF.players)),
+                 HF = new Map(uF.map(((FF, LF) => {
```

#### 1266. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14799-L14801` → after: `L14799-L14801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14799-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14799-L14801) · [Before (L14799-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14799-L14801)

```diff
-                     value: Gk
-                   } = kk;
-                   return [Gk, mk]
+                     value: yF
+                   } = FF;
+                   return [yF, LF]
```

#### 1267. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14803` → after: `L14803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14803) · [Before (L14803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14803)

```diff
-                 Zk = Jk.every((kk => {
+                 NF = uF.every((FF => {
```

#### 1268. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14805-L14807` → after: `L14805-L14807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14805-L14807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14805-L14807) · [Before (L14805-L14807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14805-L14807)

```diff
-                     value: mk
-                   } = kk;
-                   return ck.values.includes(mk)
+                     value: LF
+                   } = FF;
+                   return UF.values.includes(LF)
```

#### 1269. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14809` → after: `L14809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14809) · [Before (L14809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14809)

```diff
-                 jk = Jk.slice(1).every(((kk, mk) => {
+                 rF = uF.slice(1).every(((FF, LF) => {
```

#### 1270. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14811-L14813` → after: `L14811-L14813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14811-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14811-L14813) · [Before (L14811-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14811-L14813)

```diff
-                     players: Gk
-                   } = kk;
-                   return Gk < Jk[mk].players
+                     players: yF
+                   } = FF;
+                   return yF < uF[LF].players
```

#### 1271. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14815-L14819` → after: `L14815-L14819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14815-L14819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14815-L14819) · [Before (L14815-L14819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14815-L14819)

```diff
-                 Mk = xk.some((kk => {
-                   var mk, Qk;
-                   const hk = dk.get(null !== (mk = fl(kk.from, Gk)) && void 0 !== mk ? mk : ""),
-                     ck = dk.get(null !== (Qk = fl(kk.to, Gk)) && void 0 !== Qk ? Qk : "");
-                   return void 0 !== hk && void 0 !== ck && hk > ck
+                 AF = ZF.some((FF => {
+                   var LF, EF;
+                   const VF = HF.get(null !== (LF = Sv(FF.from, yF)) && void 0 !== LF ? LF : ""),
+                     UF = HF.get(null !== (EF = Sv(FF.to, yF)) && void 0 !== EF ? EF : "");
+                   return void 0 !== VF && void 0 !== UF && VF > UF
```

#### 1272. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14821-L14825` → after: `L14821-L14825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14821-L14825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14821-L14825) · [Before (L14821-L14825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14821-L14825)

```diff
-                 nk = null === Hk || Jk[0].players > Hk.values[0].players;
-               Jk.length >= al && Zk && jk && !Mk && nk && (Hk = {
-                 gameCategory: mk,
-                 eventType: Gk,
-                 values: Jk
+                 CF = null === pF || uF[0].players > pF.values[0].players;
+               uF.length >= tv && NF && rF && !AF && CF && (pF = {
+                 gameCategory: LF,
+                 eventType: yF,
+                 values: uF
```

#### 1273. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14827-L14830` → after: `L14827-L14830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14827-L14830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14827-L14830) · [Before (L14827-L14830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14827-L14830)

```diff
-             })), Hk
-           }(kk);
-           if (null === hk) return [];
-           const ck = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0,
+             })), pF
+           }(FF);
+           if (null === VF) return [];
+           const UF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0,
```

#### 1274. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14832-L14838` → after: `L14832-L14838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14832-L14838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14832-L14838) · [Before (L14832-L14838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14832-L14838)

```diff
-               values: xk,
-               eventType: Hk
-             } = hk,
-             Jk = xk[0].players,
-             dk = {
-               gameCategory: hk.gameCategory,
-               eventType: Hk,
+               values: ZF,
+               eventType: pF
+             } = VF,
+             uF = ZF[0].players,
+             HF = {
+               gameCategory: VF.gameCategory,
+               eventType: pF,
```

#### 1275. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14841-L14846` → after: `L14841-L14846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14841-L14846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14841-L14846) · [Before (L14841-L14846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14841-L14846)

```diff
-             Zk = xk.slice(1).flatMap(((kk, Gk) => {
-               const Qk = xk[Gk];
-               return Qk.players >= mk && Qk.players >= Jk * Kl ? [{
-                 from: Qk,
-                 to: kk,
-                 lost: Qk.players - kk.players
+             NF = ZF.slice(1).flatMap(((FF, yF) => {
+               const EF = ZF[yF];
+               return EF.players >= LF && EF.players >= uF * Iv ? [{
+                 from: EF,
+                 to: FF,
+                 lost: EF.players - FF.players
```

#### 1276. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14849-L14851` → after: `L14849-L14851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14849-L14851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14849-L14851) · [Before (L14849-L14851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14849-L14851)

```diff
-             jk = (kk, mk) => ({
-               from: kk.from.value,
-               to: kk.to.value,
+             rF = (FF, LF) => ({
+               from: FF.from.value,
+               to: FF.to.value,
```

#### 1277. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14853-L14854` → after: `L14853-L14854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14853-L14854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14853-L14854) · [Before (L14853-L14854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14853-L14854)

```diff
-               fromPlayers: kk.from.players,
-               lost: kk.lost,
+               fromPlayers: FF.from.players,
+               lost: FF.lost,
```

#### 1278. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14857-L14861` → after: `L14857-L14861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14857-L14861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14857-L14861) · [Before (L14857-L14861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14857-L14861)

```diff
-               selection: dk,
-               group: Hk,
-               share: kk.to.players / kk.from.players,
-               players: kk.from.players * Math.min(1, Jk > 0 && ck > 0 ? ck / Jk : 1),
-               later: mk
+               selection: HF,
+               group: pF,
+               share: FF.to.players / FF.from.players,
+               players: FF.from.players * Math.min(1, uF > 0 && UF > 0 ? UF / uF : 1),
+               later: LF
```

#### 1279. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14863-L14868` → after: `L14863-L14868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14863-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14863-L14868) · [Before (L14863-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14863-L14868)

```diff
-             Mk = [...Zk].sort(((kk, mk) => mk.lost - kk.lost))[0],
-             nk = [...Zk].sort(((kk, mk) => kk.to.players / kk.from.players - mk.to.players / mk.from.players))[0];
-           return [...new Set([Mk, nk])].flatMap((kk => {
-             if (void 0 === kk) return [];
-             const mk = Zk.slice(Zk.indexOf(kk) + 1).map((kk => jk(kk, [])));
-             return [jk(kk, mk)]
+             AF = [...NF].sort(((FF, LF) => LF.lost - FF.lost))[0],
+             CF = [...NF].sort(((FF, LF) => FF.to.players / FF.from.players - LF.to.players / LF.from.players))[0];
+           return [...new Set([AF, CF])].flatMap((FF => {
+             if (void 0 === FF) return [];
+             const LF = NF.slice(NF.indexOf(FF) + 1).map((FF => rF(FF, [])));
+             return [rF(FF, LF)]
```

#### 1280. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14872` → after: `L14872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14872) · [Before (L14872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14872)

```diff
-         function sl(kk, mk) {
+         function Ov(FF, LF) {
```

#### 1281. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14874-L14880` → after: `L14874-L14880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14874-L14880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14874-L14880) · [Before (L14874-L14880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14874-L14880)

```diff
-             share: Gk,
-             players: Qk,
-             later: hk,
-             ...ck
-           } = kk, xk = 1 - Gk - Ol;
-           return xk > 0 && Qk >= mk && ck.fromPlayers >= mk ? {
-             ...ck,
+             share: yF,
+             players: EF,
+             later: VF,
+             ...UF
+           } = FF, ZF = 1 - yF - nv;
+           return ZF > 0 && EF >= LF && UF.fromPlayers >= LF ? {
+             ...UF,
```

#### 1282. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14882` → after: `L14882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14882) · [Before (L14882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14882)

```diff
-             score: xk * Qk
+             score: ZF * EF
```

#### 1283. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14886-L14891` → after: `L14886-L14891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14886-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14886-L14891) · [Before (L14886-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14886-L14891)

```diff
-         function kp(kk, mk, Gk, Qk, hk, ck) {
-           if (Gk.length < al || Gk[0].players < Qk) return null;
-           const xk = Gk.slice(1).flatMap(((kk, mk) => {
-             const ck = Gk[mk],
-               xk = hk > 0 ? Math.min(ck.players, hk) : ck.players;
-             return ck.players >= Qk ? [(1 - Math.min(1, kk.players / ck.players) - Ol) * xk] : []
+         function jv(FF, LF, yF, EF, VF, UF) {
+           if (yF.length < tv || yF[0].players < EF) return null;
+           const ZF = yF.slice(1).flatMap(((FF, LF) => {
+             const UF = yF[LF],
+               ZF = VF > 0 ? Math.min(UF.players, VF) : UF.players;
+             return UF.players >= EF ? [(1 - Math.min(1, FF.players / UF.players) - nv) * ZF] : []
```

#### 1284. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14895-L14912` → after: `L14895-L14912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14895-L14912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14895-L14912) · [Before (L14895-L14912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14895-L14912)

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
+             eventType: FF,
+             order: LF,
+             values: yF.slice(0, Xv),
+             hasMore: yF.length > Xv,
+             selection: UF,
+             score: (0, uF.H)(ZF, 0)
+           }
+         }
+ 
+         function Yv(FF, LF, yF) {
+           var EF, VF, UF, ZF;
+           const pF = null !== (EF = null === (VF = FF.stats) || void 0 === VF ? void 0 : VF.rankingWindow.uniquePlayers) && void 0 !== EF ? EF : 0,
+             uF = null !== (UF = null === (ZF = LF.dropoff) || void 0 === ZF ? void 0 : ZF.mostAboveMedian) && void 0 !== UF ? UF : null;
+           if (null === uF || pF < yF) return null;
+           const HF = HA(uF);
+           if (null === HF.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1285. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14914-L14917` → after: `L14914-L14917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14914-L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14914-L14917) · [Before (L14914-L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14914-L14917)

```diff
-             minute: dk.minute,
-             ended: dk.endedPercent,
-             typicalEnded: dk.medianEndedPercent,
-             score: Zk / 100 * Hk
+             minute: HF.minute,
+             ended: HF.endedPercent,
+             typicalEnded: HF.medianEndedPercent,
+             score: NF / 100 * pF
```

#### 1286. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14921-L14922` → after: `L14921-L14922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14921-L14922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14921-L14922) · [Before (L14921-L14922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14921-L14922)

```diff
-         function Gp(kk, mk) {
-           const Gk = 1 === kk.events.filter((kk => kk.eventType === mk.eventType)).length;
+         function xv(FF, LF) {
+           const yF = 1 === FF.events.filter((FF => FF.eventType === LF.eventType)).length;
```

#### 1287. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14924-L14926` → after: `L14924-L14926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14924-L14926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14924-L14926) · [Before (L14924-L14926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14924-L14926)

```diff
-             gameCategory: kk.gameCategoryId,
-             eventType: mk.eventType,
-             eventValue: Gk ? null : mk.eventValue
+             gameCategory: FF.gameCategoryId,
+             eventType: LF.eventType,
+             eventValue: yF ? null : LF.eventValue
```

#### 1288. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14930-L14934` → after: `L14930-L14934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14930-L14934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14930-L14934) · [Before (L14930-L14934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14930-L14934)

```diff
-         function Qp(kk, mk) {
-           var Gk, Qk;
-           const hk = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0,
-             ck = [...kk.heatmaps].sort(((kk, mk) => mk.players.totalCount - kk.players.totalCount))[0];
-           if (void 0 === ck || hk < mk) return null;
+         function Tv(FF, LF) {
+           var yF, EF;
+           const VF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0,
+             UF = [...FF.heatmaps].sort(((FF, LF) => LF.players.totalCount - FF.players.totalCount))[0];
+           if (void 0 === UF || VF < LF) return null;
```

#### 1289. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14936-L14943` → after: `L14936-L14943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14936-L14943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14936-L14943) · [Before (L14936-L14943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14936-L14943)

```diff
-             areas: xk,
-             total: Hk
-           } = wn(ck.players), Jk = xk[0];
-           if (void 0 === Jk || Hk <= 0 || Jk.count / Hk < tl) return null;
-           const dk = kk => ({
-               x: kk.x,
-               z: kk.z,
-               y: kk.busiestY
+             areas: ZF,
+             total: pF
+           } = XC(UF.players), uF = ZF[0];
+           if (void 0 === uF || pF <= 0 || uF.count / pF < Wv) return null;
+           const HF = FF => ({
+               x: FF.x,
+               z: FF.z,
+               y: FF.busiestY
```

#### 1290. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14945` → after: `L14945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14945) · [Before (L14945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14945)

```diff
-             Zk = Jk.count / Hk;
+             NF = uF.count / pF;
```

#### 1291. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14948-L14953` → after: `L14948-L14953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14948-L14953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14948-L14953) · [Before (L14948-L14953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14948-L14953)

```diff
-             category: ck.gameCategoryId,
-             square: dk(Jk),
-             share: Zk,
-             next: xk.slice(1, 1 + Nl).filter((kk => kk.count / Hk >= Bl)).map((kk => ({
-               square: dk(kk),
-               share: kk.count / Hk
+             category: UF.gameCategoryId,
+             square: HF(uF),
+             share: NF,
+             next: ZF.slice(1, 1 + cv).filter((FF => FF.count / pF >= Kv)).map((FF => ({
+               square: HF(FF),
+               share: FF.count / pF
```

#### 1292. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14956` → after: `L14956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14956) · [Before (L14956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14956)

```diff
-               gameCategory: ck.gameCategoryId,
+               gameCategory: UF.gameCategoryId,
```

#### 1293. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14960-L14976` → after: `L14960-L14976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14960-L14976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14960-L14976) · [Before (L14960-L14976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14960-L14976)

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
+             score: (NF - Wv) * VF
+           }
+         }
+         const iv = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           dv = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function FQ(FF, LF) {
+           var yF, EF, VF, UF;
+           if (! function(FF) {
+               var LF, yF, EF, VF;
+               const UF = FF.worldCode;
+               return [...(null !== (LF = null === UF || void 0 === UF ? void 0 : UF.functions) && void 0 !== LF ? LF : []).map((FF => FF.name)), ...(null !== (yF = null === UF || void 0 === UF ? void 0 : UF.constants) && void 0 !== yF ? yF : []).map((FF => FF.name)), ...(null !== … [truncated]
+             }(FF)) return null;
+           const ZF = FF.heatmaps.some((FF => FF.players.totalCount > 0 || FF.events.some((FF => FF.heatmap.totalCount > 0)))),
+             pF = FF.missing.some((FF => Pv.test(FF)));
+           if ((null !== (yF = null === (EF = FF.flow) || void 0 === EF ? void 0 : EF.edges.length) && void 0 !== yF ? yF : 0) > 0 || LF.progressions.length > 0 || ZF || pF) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1294. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14979` → after: `L14979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14979) · [Before (L14979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14979)

```diff
-             line: zj(kk.worldCode, Jk),
+             line: sr(FF.worldCode, uF),
```

#### 1295. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14984-L14997` → after: `L14984-L14997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14984-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14984-L14997) · [Before (L14984-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14984-L14997)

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
+         function LQ(FF) {
+           var LF, yF, EF, VF;
+           const UF = bC(FF),
+             ZF = null !== (LF = null === (yF = FF.stats) || void 0 === yF ? void 0 : yF.rankingWindow.uniquePlayers) && void 0 !== LF ? LF : 0,
+             pF = ZF >= fv && ZF < gv,
+             uF = pF ? fv : gv,
+             HF = function(FF, LF) {
+               return FF.flatMap((FF => {
+                 const yF = Ov(FF, LF);
+                 if (null === yF) return [];
+                 const EF = FF.later.map((FF => Ov(FF, LF))).filter((FF => null !== FF && FF.lost >= yF.lost * hv)).sort(((FF, LF) => LF.lost - FF.lost))[0];
+                 return [void 0 === EF ? yF : {
+                   ...yF,
+                   next: EF
```

#### 1296. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14999-L15004` → after: `L14999-L15004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14999-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14999-L15004) · [Before (L14999-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L14999-L15004)

```diff
-               })).sort(((kk, mk) => mk.score - kk.score)).slice(0, Wl)
-             }([...Fl(kk, ck, Jk), ...rl(kk, Jk)], Jk),
-             Zk = null !== (Qk = Hk ? function(kk, mk, Gk) {
-               var Qk, hk;
-               const ck = jM(null !== (Qk = null === (hk = kk.playerTotals) || void 0 === hk ? void 0 : hk.playerTotals) && void 0 !== Qk ? Qk : {}, mk)[0];
-               if (void 0 === ck) return null;
+               })).sort(((FF, LF) => LF.score - FF.score)).slice(0, mv)
+             }([...sv(FF, UF, uF), ...lv(FF, uF)], uF),
+             NF = null !== (EF = pF ? function(FF, LF, yF) {
+               var EF, VF;
+               const UF = uA(null !== (EF = null === (VF = FF.playerTotals) || void 0 === VF ? void 0 : VF.playerTotals) && void 0 !== EF ? EF : {}, LF)[0];
+               if (void 0 === UF) return null;
```

#### 1297. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15006-L15007` → after: `L15006-L15007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15006-L15007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15006-L15007) · [Before (L15006-L15007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15006-L15007)

```diff
-                 eventType: xk
-               } = ck, Hk = ck.values.map((kk => {
+                 eventType: ZF
+               } = UF, pF = UF.values.map((FF => {
```

#### 1298. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15009-L15011` → after: `L15009-L15011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15009-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15009-L15011) · [Before (L15009-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15009-L15011)

```diff
-                   value: mk,
-                   players: Gk
-                 } = kk;
+                   value: LF,
+                   players: yF
+                 } = FF;
```

#### 1299. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15013-L15014)

```diff
-                   name: Al(xk, mk),
-                   players: Gk
+                   name: Bv(ZF, LF),
+                   players: yF
```

#### 1300. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15016-L15018)

```diff
-               })), Jk = {
-                 gameCategory: ck.gameCategory,
-                 eventType: xk,
+               })), uF = {
+                 gameCategory: UF.gameCategory,
+                 eventType: ZF,
```

#### 1301. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15020-L15022` → after: `L15020-L15022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15020-L15022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15020-L15022) · [Before (L15020-L15022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15020-L15022)

```diff
-               }, dk = kp(xk, "number", Hk, mk, Gk, Jk), Zk = ck.steps.filter((kk => kk.from.players >= zl && 1 - kk.share > Ol)).sort(((kk, mk) => kk.share - mk.share || mk.lost - kk.lost))[0];
-               return "ladder" !== (null === dk || void 0 === dk ? void 0 : dk.kind) || void 0 === Zk ? dk : {
-                 ...dk,
+               }, HF = jv(ZF, "number", pF, LF, yF, uF), NF = UF.steps.filter((FF => FF.from.players >= zv && 1 - FF.share > nv)).sort(((FF, LF) => FF.share - LF.share || LF.lost - FF.lost))[0];
+               return "ladder" !== (null === HF || void 0 === HF ? void 0 : HF.kind) || void 0 === NF ? HF : {
+                 ...HF,
```

#### 1302. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15024-L15028` → after: `L15024-L15028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15024-L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15024-L15028) · [Before (L15024-L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15024-L15028)

```diff
-                   from: Al(xk, Zk.from.value),
-                   to: Al(xk, Zk.to.value),
-                   fromPlayers: Zk.from.players,
-                   reached: Zk.reached,
-                   isOrLater: Zk.reached > Zk.to.players
+                   from: Bv(ZF, NF.from.value),
+                   to: Bv(ZF, NF.to.value),
+                   fromPlayers: NF.from.players,
+                   reached: NF.reached,
+                   isOrLater: NF.reached > NF.to.players
```

#### 1303. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15031-L15038` → after: `L15031-L15038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15031-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15031-L15038) · [Before (L15031-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15031-L15038)

```diff
-             }(kk, Jk, xk) : null) && void 0 !== Qk ? Qk : 0 === dk.length ? function(kk, mk, Gk) {
-               var Qk, hk;
-               let ck = null;
-               const xk = null !== (Qk = null === (hk = kk.playerTotals) || void 0 === hk ? void 0 : hk.playerTotals) && void 0 !== Qk ? Qk : {};
-               return (0, gJ.c)(xk, ((kk, Qk, hk) => {
-                 if (!El.test(Qk)) return;
-                 const xk = kp(Qk, "players", Object.entries(hk).map((kk => {
-                   let [mk, Gk] = kk;
+             }(FF, uF, ZF) : null) && void 0 !== EF ? EF : 0 === HF.length ? function(FF, LF, yF) {
+               var EF, VF;
+               let UF = null;
+               const ZF = null !== (EF = null === (VF = FF.playerTotals) || void 0 === VF ? void 0 : VF.playerTotals) && void 0 !== EF ? EF : {};
+               return (0, eu.b)(ZF, ((FF, EF, VF) => {
+                 if (!kv.test(EF)) return;
+                 const ZF = jv(EF, "players", Object.entries(VF).map((FF => {
+                   let [LF, yF] = FF;
```

#### 1304. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15040-L15041` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15040-L15041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15040-L15041) · [Before (L15040-L15041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15040-L15041)

```diff
-                     name: mk,
-                     players: Gk
+                     name: LF,
+                     players: yF
```

#### 1305. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15043-L15045` → after: `L15043-L15045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15043-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15043-L15045) · [Before (L15043-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15043-L15045)

```diff
-                 })).sort(((kk, mk) => mk.players - kk.players)), mk, Gk, {
-                   gameCategory: kk,
-                   eventType: Qk,
+                 })).sort(((FF, LF) => LF.players - FF.players)), LF, yF, {
+                   gameCategory: FF,
+                   eventType: EF,
```

#### 1306. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15048-L15060` → after: `L15048-L15060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15048-L15060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15048-L15060) · [Before (L15048-L15060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15048-L15060)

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
+                 "ladder" === (null === ZF || void 0 === ZF ? void 0 : ZF.kind) && (null === UF || ZF.values[0].players > UF.values[0].players) && (UF = ZF)
+               })), UF
+             }(FF, uF, ZF) : null,
+             rF = null === NF ? HF : [NF],
+             AF = Yv(FF, UF, uF),
+             CF = null !== (VF = function(FF, LF) {
+               var yF, EF;
+               const VF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0;
+               if (VF < LF) return null;
+               let UF = null;
+               for (const ZF of FF.heatmaps)
+                 for (const yF of ZF.events) {
+                   if (!(0, XN.l)(yF.eventType) || null !== (0, Gu.g)(yF.eventType, yF.eventValue, FF.worldCode)) continue;
```

#### 1307. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15062-L15065` → after: `L15062-L15065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15062-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15062-L15065) · [Before (L15062-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15062-L15065)

```diff
-                     areas: Qk,
-                     total: hk
-                   } = wn(Gk.heatmap), Hk = Qk[0];
-                   void 0 === Hk || hk < mk || Hk.count / hk < tl || null !== ck && Hk.count <= ck.count || (ck = {
+                     areas: EF,
+                     total: VF
+                   } = XC(yF.heatmap), pF = EF[0];
+                   void 0 === pF || VF < LF || pF.count / VF < Wv || null !== UF && pF.count <= UF.count || (UF = {
```

#### 1308. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15067` → after: `L15067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15067) · [Before (L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15067)

```diff
-                     category: xk.gameCategoryId,
+                     category: ZF.gameCategoryId,
```

#### 1309. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15069-L15071` → after: `L15069-L15071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15069-L15071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15069-L15071) · [Before (L15069-L15071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15069-L15071)

```diff
-                       x: Hk.x,
-                       z: Hk.z,
-                       y: Hk.busiestY
+                       x: pF.x,
+                       z: pF.z,
+                       y: pF.busiestY
```

#### 1310. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15073-L15076` → after: `L15073-L15076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15073-L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15073-L15076) · [Before (L15073-L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15073-L15076)

```diff
-                     count: Hk.count,
-                     total: hk,
-                     death: "" === Gk.eventValue ? null : `${Gk.eventType}: ${Gk.eventValue}`,
-                     selection: Gp(xk, Gk)
+                     count: pF.count,
+                     total: VF,
+                     death: "" === yF.eventValue ? null : `${yF.eventType}: ${yF.eventValue}`,
+                     selection: xv(ZF, yF)
```

#### 1311. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15079-L15081` → after: `L15079-L15081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15079-L15081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15079-L15081) · [Before (L15079-L15081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15079-L15081)

```diff
-               return null === ck ? null : {
-                 ...ck,
-                 score: (ck.count / ck.total - tl) * hk
+               return null === UF ? null : {
+                 ...UF,
+                 score: (UF.count / UF.total - Wv) * VF
```

#### 1312. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15083-L15094` → after: `L15083-L15094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15083-L15094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15083-L15094) · [Before (L15083-L15094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15083-L15094)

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
+             }(FF, uF)) && void 0 !== VF ? VF : Tv(FF, uF),
+             JF = null !== AF && (0 === rF.length || AF.score > rF[0].score) ? [AF, ...rF] : rF,
+             GF = (null === CF ? JF : [...JF, CF]).map((FF => pF ? {
+               ...FF,
+               fewPlayers: ZF
+             } : FF)),
+             eF = FQ(FF, UF);
+           return null === eF ? GF : [...GF, eF]
+         }
+ 
+         function yQ(FF) {
+           return ` ${FF.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const EQ=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function VQ(FF,LF){const yF=yQ(LF);switch(FF.kind){case"step":{const LF=function(FF){var LF,yF;return null!==(LF … [truncated]
```

#### 1313. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15096` → after: `L15096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15096) · [Before (L15096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15096)

```diff
-             mk[1]
+             LF[1]
```

#### 1314. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15099` → after: `L15099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15099) · [Before (L15099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15099)

```diff
-             mk[2]
+             LF[2]
```

#### 1315. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15101` → after: `L15101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15101) · [Before (L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15101)

```diff
-           `]}(kk).some((kk=>function(kk,mk){const Gk=Jp(mk).trim();return""!==Gk&&kk.includes(`
+           `]}(FF).some((FF=>function(FF,LF){const yF=yQ(LF).trim();return""!==yF&&FF.includes(`
```

#### 1316. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15103) · [Before (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15103)

```diff
-             Gk
+             yF
```

#### 1317. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15105` → after: `L15105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15105) · [Before (L15105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15105)

```diff
-           `)}(Gk,kk)));return Qk(kk.to)||Qk(kk.from)&&null!==mk&&Gk.includes(`
+           `)}(yF,FF)));return EF(FF.to)||EF(FF.from)&&null!==LF&&yF.includes(`
```

#### 1318. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15107` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15107) · [Before (L15107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15107)

```diff
-             mk
+             LF
```

#### 1319. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15109` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15109) · [Before (L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15109)

```diff
-           `)}case"deaths":case"place":{const{square:Gk}=kk;return function(kk){return[...kk.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((kk=>({x:Number(kk[1]),z:Number(kk[2])})))}(mk).some((kk=>function(kk,mk){return kk.x>=mk.x&&kk.x<mk.x+Sn&&kk.z>=m … [truncated]
+           `)}case"deaths":case"place":{const{square:yF}=FF;return function(FF){return[...FF.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((FF=>({x:Number(FF[1]),z:Number(FF[2])})))}(LF).some((FF=>function(FF,LF){return FF.x>=LF.x&&FF.x<LF.x+qC&&FF.z>=L … [truncated]
```

#### 1320. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15111` → after: `L15111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15111) · [Before (L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15111)

```diff
-             Qk
+             EF
```

#### 1321. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15115` → after: `L15115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15115) · [Before (L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15115)

```diff
-             Qk
+             EF
```

#### 1322. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15119` → after: `L15119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15119) · [Before (L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15119)

```diff
-             Qk
+             EF
```

#### 1323. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15123` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15123) · [Before (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15123)

```diff
-             Qk
+             EF
```

#### 1324. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15127` → after: `L15127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15127) · [Before (L15127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15127)

```diff
-             kk
+             FF
```

#### 1325. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15129` → after: `L15129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15129) · [Before (L15129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15129)

```diff
-           `)))}}}function jp(kk,mk,Gk){if("young"===Gk){var Qk;const Gk=[kk.reduce(((kk,mk)=>"unseen"!==mk.kind&&(null===kk||mk.score>kk.score)?mk:kk),null),null!==(Qk=kk.find((kk=>"unseen"===kk.kind)))&&void 0!==Qk?Qk:null].find((kk=>null!==kk&&!Zp(kk,mk)));return void 0===Gk||n … [truncated]
+           `)))}}}function UQ(FF,LF,yF){if("young"===yF){var EF;const yF=[FF.reduce(((FF,LF)=>"unseen"!==LF.kind&&(null===FF||LF.score>FF.score)?LF:FF),null),null!==(EF=FF.find((FF=>"unseen"===FF.kind)))&&void 0!==EF?EF:null].find((FF=>null!==FF&&!VQ(FF,LF)));return void 0===yF||n … [truncated]
```

#### 1326. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15131` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15131) · [Before (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15131)

```diff
-             kk
+             FF
```

#### 1327. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15134) · [Before (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15134)

```diff
-             Qk[2]
+             EF[2]
```

#### 1328. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15138) · [Before (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15138)

```diff
-             kk
+             FF
```

#### 1329. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15141) · [Before (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15141)

```diff
-             mk
+             LF
```

#### 1330. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15145) · [Before (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15145)

```diff
-             kk.x
+             FF.x
```

#### 1331. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15148) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15148)

```diff
-             kk.x + Gk
+             FF.x + yF
```

#### 1332. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15150` → after: `L15150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15150) · [Before (L15150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15150)

```diff
-             kk.z
+             FF.z
```

#### 1333. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15153` → after: `L15153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15153) · [Before (L15153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15153)

```diff
-             kk.z + Gk
+             FF.z + yF
```

#### 1334. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15156` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15156) · [Before (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15156)

```diff
-             mk ? ` (height y ${kk.y})` : ""
+             LF ? ` (height y ${FF.y})` : ""
```

#### 1335. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15160) · [Before (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15160)

```diff
-             kk.x + mk
+             FF.x + LF
```

#### 1336. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15162` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15162) · [Before (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15162)

```diff
-             kk.z + mk
+             FF.z + LF
```

#### 1337. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15166) · [Before (L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15166)

```diff
-             mk("deaths")
+             LF("deaths")
```

#### 1338. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15168` → after: `L15168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15168) · [Before (L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15168)

```diff
-           `];const Gk=kk.indexOf(": "),Qk=-1===Gk?null:function(kk){const mk=kk.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((kk=>""!==kk));return mk.length>0&&mk.length<=3&&mk.every((kk=>/^[A-Za-z]+$/.test(kk)&&!/^[a-z]{3,}ed$/i.test(kk)&&!Up.test(kk.toLowerCase()) … [truncated]
+           `];const yF=FF.indexOf(": "),EF=-1===yF?null:function(FF){const LF=FF.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((FF=>""!==FF));return LF.length>0&&LF.length<=3&&LF.every((FF=>/^[A-Za-z]+$/.test(FF)&&!/^[a-z]{3,}ed$/i.test(FF)&&!NQ.test(FF.toLowerCase()) … [truncated]
```

#### 1339. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15170` → after: `L15170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15170) · [Before (L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15170)

```diff
-             mk("deaths logged as")
+             LF("deaths logged as")
```

#### 1340. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15174` → after: `L15174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15174) · [Before (L15174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15174)

```diff
-             Qk
+             EF
```

#### 1341. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15177) · [Before (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15177)

```diff
-             mk("deaths")
+             LF("deaths")
```

#### 1342. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15181) · [Before (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15181)

```diff
-             kk.to
+             FF.to
```

#### 1343. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15184) · [Before (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15184)

```diff
-             Gk("or later")
+             yF("or later")
```

#### 1344. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15188) · [Before (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15188)

```diff
-             (0, Bc.e)(kk.group)
+             (0, zU.d)(FF.group)
```

#### 1345. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15190` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15190) · [Before (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15190)

```diff
-             kk.from
+             FF.from
```

#### 1346. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15193` → after: `L15193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15193) · [Before (L15193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15193)

```diff
-             kk.to
+             FF.to
```

#### 1347. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15197) · [Before (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15197)

```diff
-             (0, Bc.k)(kk.lost)
+             (0, zU.m)(FF.lost)
```

#### 1348. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15200) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15200)

```diff
-             Gk("of the")
+             yF("of the")
```

#### 1349. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15203` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15203) · [Before (L15203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15203)

```diff
-             (0, Bc.k)(kk.fromPlayers)
+             (0, zU.m)(FF.fromPlayers)
```

#### 1350. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15206` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15206) · [Before (L15206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15206)

```diff
-             Gk("players who reached")
+             yF("players who reached")
```

#### 1351. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15209` → after: `L15209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15209) · [Before (L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15209)

```diff
-             kk.from
+             FF.from
```

#### 1352. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15212` → after: `L15212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15212) · [Before (L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15212)

```diff
-             Gk("didn't reach")
+             yF("didn't reach")
```

#### 1353. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15215` → after: `L15215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15215) · [Before (L15215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15215)

```diff
-             hk
+             VF
```

#### 1354. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15217` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15217) · [Before (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15217)

```diff
-             Jk
+             uF
```

#### 1355. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15220` → after: `L15220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15220) · [Before (L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15220)

```diff
-             ck
+             UF
```

#### 1356. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15223` → after: `L15223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15223) · [Before (L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15223)

```diff
-             Gk("in 100 players who get to")
+             yF("in 100 players who get to")
```

#### 1357. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15226` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15226) · [Before (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15226)

```diff
-             kk.from
+             FF.from
```

#### 1358. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15229` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15229) · [Before (L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15229)

```diff
-             Gk("don't get to")
+             yF("don't get to")
```

#### 1359. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15232` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15232) · [Before (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15232)

```diff
-             hk
+             VF
```

#### 1360. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15236) · [Before (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15236)

```diff
-             ck
+             UF
```

#### 1361. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15239) · [Before (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15239)

```diff
-             Gk("of every 100 players who reach")
+             yF("of every 100 players who reach")
```

#### 1362. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15242` → after: `L15242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15242) · [Before (L15242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15242)

```diff
-             kk.from
+             FF.from
```

#### 1363. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15244` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15244) · [Before (L15244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15244)

```diff
-             (0, Bc.k)(kk.fromPlayers)
+             (0, zU.m)(FF.fromPlayers)
```

#### 1364. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15246) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15246)

```diff
-             Gk("don't reach")
+             yF("don't reach")
```

#### 1365. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15249) · [Before (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15249)

```diff
-             hk
+             VF
```

#### 1366. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15251) · [Before (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15251)

```diff
-             (0, Bc.k)(kk.fromPlayers - kk.lost)
+             (0, zU.m)(FF.fromPlayers - FF.lost)
```

#### 1367. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15253) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15253)

```diff
-             Jk
+             uF
```

#### 1368. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15257` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15257) · [Before (L15257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15257)

```diff
-             ck
+             UF
```

#### 1369. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15260) · [Before (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15260)

```diff
-             Gk("of every 100 players who reach")
+             yF("of every 100 players who reach")
```

#### 1370. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15263` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15263) · [Before (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15263)

```diff
-             kk.from
+             FF.from
```

#### 1371. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15266` → after: `L15266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15266) · [Before (L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15266)

```diff
-             Gk("don't reach")
+             yF("don't reach")
```

#### 1372. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15269` → after: `L15269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15269) · [Before (L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15269)

```diff
-             hk
+             VF
```

#### 1373. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15271` → after: `L15271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15271) · [Before (L15271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15271)

```diff
-               (0, Bc.k)(kk.lost)
+               (0, zU.m)(FF.lost)
```

#### 1374. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15274` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15274) · [Before (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15274)

```diff
-               Gk("of")
+               yF("of")
```

#### 1375. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15277` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15277) · [Before (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15277)

```diff
-               (0, Bc.k)(kk.fromPlayers)
+               (0, zU.m)(FF.fromPlayers)
```

#### 1376. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15279` → after: `L15279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15279) · [Before (L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15279)

```diff
-               Jk
+               uF
```

#### 1377. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15282` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15282) · [Before (L15282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15282)

```diff
-             Gk("in")
+             yF("in")
```

#### 1378. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15285` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15285) · [Before (L15285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15285)

```diff
-             kk.category
+             FF.category
```

#### 1379. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15289) · [Before (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15289)

```diff
-             (0, Bc.k)(kk.count)
+             (0, zU.m)(FF.count)
```

#### 1380. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15292) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15292)

```diff
-             Gk("of")
+             yF("of")
```

#### 1381. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15295` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15295) · [Before (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15295)

```diff
-             (0, Bc.k)(kk.total)
+             (0, zU.m)(FF.total)
```

#### 1382. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15297` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15297) · [Before (L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15297)

```diff
-           `:null,xk=Mp(kk.count,kk.total),Hk=gp(kk.death,Gk);return mk?{label:2*kk.count>kk.total?Gk("Most deaths"):Gk("Many deaths"),parts:[null!==ck&&void 0!==ck?ck:`
+           `:null,ZF=ZQ(FF.count,FF.total),pF=rQ(FF.death,yF);return LF?{label:2*FF.count>FF.total?yF("Most deaths"):yF("Many deaths"),parts:[null!==UF&&void 0!==UF?UF:`
```

#### 1383. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15299) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15299)

```diff
-             xk
+             ZF
```

#### 1384. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15302) · [Before (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15302)

```diff
-             Gk("in 100")
+             yF("in 100")
```

#### 1385. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15306) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15306)

```diff
-             Gk("happen near")
+             yF("happen near")
```

#### 1386. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15309) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15309)

```diff
-             Xp(kk.square)
+             HQ(FF.square)
```

#### 1387. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15312` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15312) · [Before (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15312)

```diff
-             hk
+             VF
```

#### 1388. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15316) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15316)

```diff
-             Gk("Death hotspot")
+             yF("Death hotspot")
```

#### 1389. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15319) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15319)

```diff
-             hk
+             VF
```

#### 1390. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15321` → after: `L15321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15321) · [Before (L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15321)

```diff
-           `,parts:[null!==ck&&void 0!==ck?ck:`
+           `,parts:[null!==UF&&void 0!==UF?UF:`
```

#### 1391. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15323) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15323)

```diff
-             xk
+             ZF
```

#### 1392. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15326) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15326)

```diff
-             Gk("of every 100")
+             yF("of every 100")
```

#### 1393. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15330) · [Before (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15330)

```diff
-             hk
+             VF
```

#### 1394. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15333) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15333)

```diff
-             Gk("in the past week happened at")
+             yF("in the past week happened at")
```

#### 1395. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15336` → after: `L15336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15336) · [Before (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15336)

```diff
-             ep(kk.square)
+             uQ(FF.square)
```

#### 1396. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15340) · [Before (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15340)

```diff
-             Gk("in")
+             yF("in")
```

#### 1397. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15343) · [Before (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15343)

```diff
-             kk.category
+             FF.category
```

#### 1398. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15347) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15347)

```diff
-             Gk("near")
+             yF("near")
```

#### 1399. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15350) · [Before (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15350)

```diff
-             Xp(kk.square)
+             HQ(FF.square)
```

#### 1400. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15353` → after: `L15353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15353) · [Before (L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15353)

```diff
-             Qk
+             EF
```

#### 1401. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15355` → after: `L15355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15355) · [Before (L15355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15355)

```diff
-             hk
+             VF
```

#### 1402. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15358` → after: `L15358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15358) · [Before (L15358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15358)

```diff
-             Gk("in 100 minutes of play")
+             yF("in 100 minutes of play")
```

#### 1403. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15362) · [Before (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15362)

```diff
-             ep(mk, !1)
+             uQ(LF, !1)
```

#### 1404. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15364` → after: `L15364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15364) · [Before (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15364)

```diff
-               Mp(Qk, 1)
+               ZQ(EF, 1)
```

#### 1405. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15367` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15367) · [Before (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15367)

```diff
-               Gk("of 100")
+               yF("of 100")
```

#### 1406. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15370` → after: `L15370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15370) · [Before (L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15370)

```diff
-             Gk("Busiest place")
+             yF("Busiest place")
```

#### 1407. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15373` → after: `L15373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15373) · [Before (L15373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15373)

```diff
-             Qk
+             EF
```

#### 1408. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15377) · [Before (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15377)

```diff
-             ep(kk.square)
+             uQ(FF.square)
```

#### 1409. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15379` → after: `L15379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15379) · [Before (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15379)

```diff
-             Gk("with")
+             yF("with")
```

#### 1410. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15382` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15382) · [Before (L15382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15382)

```diff
-             hk
+             VF
```

#### 1411. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15385` → after: `L15385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15385) · [Before (L15385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15385)

```diff
-             Gk("of every 100 minutes played")
+             yF("of every 100 minutes played")
```

#### 1412. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15388` → after: `L15388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15388) · [Before (L15388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15388)

```diff
-             0 === ck.length ? "" : `; ${Gk("next busiest")}: ${ck.join(", ")}`
+             0 === UF.length ? "" : `; ${yF("next busiest")}: ${UF.join(", ")}`
```

#### 1413. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15392) · [Before (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15392)

```diff
-             Qk
+             EF
```

#### 1414. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15394` → after: `L15394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15394) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15394)

```diff
-             (0, Bc.k)(hk)
+             (0, zU.m)(VF)
```

#### 1415. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15397` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15397) · [Before (L15397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15397)

```diff
-             0 === mk ? ` ${Gk("players")}` : ""
+             0 === LF ? ` ${yF("players")}` : ""
```

#### 1416. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15401) · [Before (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15401)

```diff
-             Gk("Players per")
+             yF("Players per")
```

#### 1417. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15404) · [Before (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15404)

```diff
-             kk.eventType
+             FF.eventType
```

#### 1418. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15407` → after: `L15407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15407) · [Before (L15407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15407)

```diff
-             Gk("event")
+             yF("event")
```

#### 1419. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15411) · [Before (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15411)

```diff
-             Gk("Players at each")
+             yF("Players at each")
```

#### 1420. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15414) · [Before (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15414)

```diff
-             kk.eventType
+             FF.eventType
```

#### 1421. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15417` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15417) · [Before (L15417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15417)

```diff
-             np(ck.from, ck.to)
+             pQ(UF.from, UF.to)
```

#### 1422. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15420` → after: `L15420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15420) · [Before (L15420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15420)

```diff
-             ck.isOrLater ? ` ${Gk("or later")}` : ""
+             UF.isOrLater ? ` ${yF("or later")}` : ""
```

#### 1423. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15423` → after: `L15423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15423) · [Before (L15423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15423)

```diff
-             Gk("loses the most")
+             yF("loses the most")
```

#### 1424. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15425` → after: `L15425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15425) · [Before (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15425)

```diff
-             (0, Bc.k)(ck.fromPlayers)
+             (0, zU.m)(UF.fromPlayers)
```

#### 1425. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15428) · [Before (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15428)

```diff
-             (0, Bc.k)(ck.reached)
+             (0, zU.m)(UF.reached)
```

#### 1426. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15431) · [Before (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15431)

```diff
-             Gk("players")
+             yF("players")
```

#### 1427. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15435) · [Before (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15435)

```diff
-             hk
+             VF
```

#### 1428. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15437` → after: `L15437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15437) · [Before (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15437)

```diff
-             mk.join(", ")
+             LF.join(", ")
```

#### 1429. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15440) · [Before (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15440)

```diff
-             kk.hasMore ? ", \u2026" : ""
+             FF.hasMore ? ", \u2026" : ""
```

#### 1430. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15443` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15443) · [Before (L15443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15443)

```diff
-             xk
+             ZF
```

#### 1431. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15447) · [Before (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15447)

```diff
-             hk
+             VF
```

#### 1432. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15450) · [Before (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15450)

```diff
-             Gk("This line, first inside")
+             yF("This line, first inside")
```

#### 1433. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15453` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15453) · [Before (L15453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15453)

```diff
-             Gk("would log it")
+             yF("would log it")
```

#### 1434. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15456) · [Before (L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/116.js#L15456)

```diff
-             Gk("between minute")
+             yF("between minute")
```
