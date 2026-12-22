# Changed — Bundle Modifications Report (Part 029 / 139)

- **Updated at**: `2026-12-23T03:01 JST`
- **Part**: `29 / 139` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (169 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 89. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L732) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L732)

```diff
-               const Kk = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), bk = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, tk = /snapshot|balance|heartbeat|periodic|autosave/i;
+               const mF = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), hF = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, zF = /snapshot|balance|heartbeat|periodic|autosave/i;
```

#### 90. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L734-L737` → after: `L734-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L734-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L734-L737) · [Before (L734-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L734-L737)

```diff
-               function Bk(kk, mk, Gk) {
-                 var Qk;
-                 const hk = (null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.events) && void 0 !== Qk ? Qk : []).filter((mk => mk.isLiteralType && mk.eventType.toLowerCase() === kk.toLowerCase()));
-                 return hk.length > 0 && hk.every((kk => {
+               function BF(FF, LF, yF) {
+                 var EF;
+                 const VF = (null !== (EF = null === yF || void 0 === yF ? void 0 : yF.events) && void 0 !== EF ? EF : []).filter((LF => LF.isLiteralType && LF.eventType.toLowerCase() === FF.toLowerCase()));
+                 return VF.length > 0 && VF.every((FF => {
```

#### 91. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L739-L744` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L739-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L739-L744) · [Before (L739-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L739-L744)

```diff
-                     where: mk,
-                     guard: Gk
-                   } = kk;
-                   const Qk = mk.split(" > ")[0];
-                   return Kk.has(Qk) || "tick" === mk && (null === Gk || bk.test(Gk))
-                 })) ? "timed" : tk.test(kk) || tk.test(mk) ? "named" : null
+                     where: LF,
+                     guard: yF
+                   } = FF;
+                   const EF = LF.split(" > ")[0];
+                   return mF.has(EF) || "tick" === LF && (null === yF || hF.test(yF))
+                 })) ? "timed" : zF.test(FF) || zF.test(LF) ? "named" : null
```

#### 92. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L747-L748` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L747-L748) · [Before (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L747-L748)

```diff
-               function Nk(kk) {
-                 return `fires when: ${kk.where}${null===kk.guard?"":` if ${kk.guard}`}`
+               function oF(FF) {
+                 return `fires when: ${FF.where}${null===FF.guard?"":` if ${FF.guard}`}`
```

#### 93. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L751-L763` → after: `L751-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L751-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L751-L763) · [Before (L751-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L751-L763)

```diff
-               function Wk(kk, mk, Gk) {
-                 var hk;
-                 let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mk.length;
-                 const Hk = kk => Math.floor(Gk * pk[kk]),
-                   Jk = [],
-                   dk = kk.sources.map((kk => `${kk.name} (${Ik(kk.chars)} characters)`)),
-                   jk = `Code: ${Ik(kk.totalChars)} characters, ${kk.codeBlockCount} code block${1===kk.codeBlockCount?"":"s"}, ${kk.style}. Largest: ${dk.join(", ")}.`;
-                 Jk.push(Tk(jk, Hk("sources")));
-                 const Mk = new Map;
-                 for (const Qk of kk.events) {
-                   var nk;
-                   const kk = Qk.isLiteralType ? Qk.eventType : `(${Qk.eventType})`;
-                   Mk.set(kk, [...null !== (nk = Mk.get(kk)) && void 0 !== nk ? nk : [], Qk])
+               function sF(FF, LF, yF) {
+                 var VF;
+                 let ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF.length;
+                 const pF = FF => Math.floor(yF * QF[FF]),
+                   uF = [],
+                   HF = FF.sources.map((FF => `${FF.name} (${fF(FF.chars)} characters)`)),
+                   rF = `Code: ${fF(FF.totalChars)} characters, ${FF.codeBlockCount} code block${1===FF.codeBlockCount?"":"s"}, ${FF.style}. Largest: ${HF.join(", ")}.`;
+                 uF.push(tF(rF, pF("sources")));
+                 const AF = new Map;
+                 for (const EF of FF.events) {
+                   var CF;
+                   const FF = EF.isLiteralType ? EF.eventType : `(${EF.eventType})`;
+                   AF.set(FF, [...null !== (CF = AF.get(FF)) && void 0 !== CF ? CF : [], EF])
```

#### 94. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L765-L769` → after: `L765-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L765-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L765-L769) · [Before (L765-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L765-L769)

```diff
-                 const ek = new Map([...Mk].map((kk => {
-                     let [mk, Gk] = kk;
-                     return [mk.toLowerCase(), {
-                       eventType: mk,
-                       events: Gk
+                 const JF = new Map([...AF].map((FF => {
+                     let [LF, yF] = FF;
+                     return [LF.toLowerCase(), {
+                       eventType: LF,
+                       events: yF
```

#### 95. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L772-L779` → after: `L772-L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L772-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L772-L779) · [Before (L772-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L772-L779)

```diff
-                   Xk = new Set;
-                 let Uk = !1;
-                 const gk = kk => {
-                     const mk = Mk.has(kk) ? {
-                       eventType: kk,
-                       events: Mk.get(kk)
-                     } : ek.get(kk.toLowerCase());
-                     return void 0 === mk ? Uk = !0 : Xk.add(mk.eventType), mk
+                   GF = new Set;
+                 let eF = !1;
+                 const bF = FF => {
+                     const LF = AF.has(FF) ? {
+                       eventType: FF,
+                       events: AF.get(FF)
+                     } : JF.get(FF.toLowerCase());
+                     return void 0 === LF ? eF = !0 : GF.add(LF.eventType), LF
```

#### 96. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L781) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L781)

```diff
-                   lk = mk.slice(0, xk).map((kk => {
+                   vF = LF.slice(0, ZF).map((FF => {
```

#### 97. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L783-L786` → after: `L783-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L783-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L783-L786) · [Before (L783-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L783-L786)

```diff
-                       eventType: mk
-                     } = kk;
-                     const Gk = gk(mk);
-                     return void 0 === Gk ? `- ${mk}: not in the current code` : `- ${mk}: ${function(kk){const mk=kk.map(Nk),Gk=[...new Set(kk.flatMap((kk=>null===kk.numberExpression?[]:[kk.numberExpression])))],Qk=[...new Set(kk.flatMap((kk=>null===kk.valueExpression?[]:[kk.valu … [truncated]
+                       eventType: LF
+                     } = FF;
+                     const yF = bF(LF);
+                     return void 0 === yF ? `- ${LF}: not in the current code` : `- ${LF}: ${function(FF){const LF=FF.map(oF),yF=[...new Set(FF.flatMap((FF=>null===FF.numberExpression?[]:[FF.numberExpression])))],EF=[...new Set(FF.flatMap((FF=>null===FF.valueExpression?[]:[FF.valu … [truncated]
```

#### 98. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L789) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L789)

```diff
-                     eventType: Qk
+                     eventType: EF
```

#### 99. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L791-L796` → after: `L791-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L791-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L791-L796) · [Before (L791-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L791-L796)

```diff
-                   of mk.slice(xk)) gk(Qk);
-                 lk.length > 0 && Jk.push("Events in my data, and where my code sends them:", ...vk(lk, Hk("events"), (kk => `- and ${kk} more`)));
-                 const uk = [...Mk.keys()].filter((kk => !Xk.has(kk) && (!Uk || Mk.get(kk).some((kk => kk.isLiteralType)))));
-                 if (uk.length > 0) {
-                   const kk = `Events my code already sends that my data doesn't show yet, so they are built already: ${uk.join(", ")}.`;
-                   Jk.push(Tk(kk, Hk("codeOnlyEvents")))
+                   of LF.slice(ZF)) bF(EF);
+                 vF.length > 0 && uF.push("Events in my data, and where my code sends them:", ...XF(vF, pF("events"), (FF => `- and ${FF} more`)));
+                 const PF = [...AF.keys()].filter((FF => !GF.has(FF) && (!eF || AF.get(FF).some((FF => FF.isLiteralType)))));
+                 if (PF.length > 0) {
+                   const FF = `Events my code already sends that my data doesn't show yet, so they are built already: ${PF.join(", ")}.`;
+                   uF.push(tF(FF, pF("codeOnlyEvents")))
```

#### 100. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L798-L806` → after: `L798-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L798-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L798-L806) · [Before (L798-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L798-L806)

```diff
-                 if (kk.analyticsHelpers.length > 0 && Jk.push(`My code sends events through its own function${1===kk.analyticsHelpers.length?"":"s"} ${kk.analyticsHelpers.join(", ")}.`), Jk.push(kk.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : " … [truncated]
-                   const mk = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${kk.callbacks.map((kk=>{const mk=[Sk.get(kk.name),kk.chars>0?`${Ik(kk.chars)} characters`:void 0].filter((kk=>void 0!==kk)),Gk=wk(kk.name,kk.params);return  … [truncated]
-                   Jk.push(Tk(mk, Hk("callbacks")))
-                 } else Jk.push("My code defines no game callbacks.");
-                 const Dk = null !== (hk = kk.messages) && void 0 !== hk ? hk : [];
-                 let ak = Hk("playerText");
-                 if (Dk.length > 0) {
-                   const kk = [`${Rk} players, with where and its current line if known:`, ...vk(Pk(Dk), Math.floor(Gk * qk), (kk => `- and ${kk} more`))];
-                   Jk.push(...kk), ak -= kk.join("\n").length + 1
+                 if (FF.analyticsHelpers.length > 0 && uF.push(`My code sends events through its own function${1===FF.analyticsHelpers.length?"":"s"} ${FF.analyticsHelpers.join(", ")}.`), uF.push(FF.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : " … [truncated]
+                   const LF = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${FF.callbacks.map((FF=>{const LF=[kF.get(FF.name),FF.chars>0?`${fF(FF.chars)} characters`:void 0].filter((FF=>void 0!==FF)),yF=DF(FF.name,FF.params);return  … [truncated]
+                   uF.push(tF(LF, pF("callbacks")))
+                 } else uF.push("My code defines no game callbacks.");
+                 const nF = null !== (VF = FF.messages) && void 0 !== VF ? VF : [];
+                 let IF = pF("playerText");
+                 if (nF.length > 0) {
+                   const FF = [`${aF} players, with where and its current line if known:`, ...XF(RF(nF), Math.floor(yF * MF), (FF => `- and ${FF} more`))];
+                   uF.push(...FF), IF -= FF.join("\n").length + 1
```

#### 101. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L808) · [Before (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L808)

```diff
-                 const Ek = Dk.map((kk => {
+                 const WF = nF.map((FF => {
```

#### 102. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L810-L812` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L810-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L810-L812) · [Before (L810-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L810-L812)

```diff
-                       text: mk
-                     } = kk;
-                     return mk.toLowerCase()
+                       text: LF
+                     } = FF;
+                     return LF.toLowerCase()
```

#### 103. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L814-L824` → after: `L814-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L814-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L814-L824) · [Before (L814-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L814-L824)

```diff
-                   Yk = kk.playerText.filter((kk => {
-                     const mk = kk.toLowerCase().trim();
-                     return !Ek.some((kk => kk.includes(mk)))
-                   })).map((kk => `- ${JSON.stringify(Zk(kk,Ck))}`)),
-                   Ok = Dk.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
-                 Yk.length > 0 && ak > Ok.length && Jk.push(Ok, ...vk(Yk, ak, (kk => `- and ${kk} more`)));
-                 const Kk = 0 === kk.omitted.length ? null : Tk(`Left out of this summary of my code: ${kk.omitted.join("; ")}.`, Hk("notes")),
-                   bk = Gk - Jk.join("\n").length - 1 - (null === Kk ? 0 : Kk.length + 1);
-                 return Jk.push(... function(kk, mk) {
-                   let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
-                   const hk = kk.map((kk => {
+                   KF = FF.playerText.filter((FF => {
+                     const LF = FF.toLowerCase().trim();
+                     return !WF.some((FF => FF.includes(LF)))
+                   })).map((FF => `- ${JSON.stringify(NF(FF,wF))}`)),
+                   cF = nF.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
+                 KF.length > 0 && IF > cF.length && uF.push(cF, ...XF(KF, IF, (FF => `- and ${FF} more`)));
+                 const mF = 0 === FF.omitted.length ? null : tF(`Left out of this summary of my code: ${FF.omitted.join("; ")}.`, pF("notes")),
+                   hF = yF - uF.join("\n").length - 1 - (null === mF ? 0 : mF.length + 1);
+                 return uF.push(... function(FF, LF) {
+                   let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
+                   const VF = FF.map((FF => {
```

#### 104. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L826-L831` → after: `L826-L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L826-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L826-L831) · [Before (L826-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L826-L831)

```diff
-                         name: mk,
-                         value: Gk,
-                         declaredWith: Qk
-                       } = kk;
-                       const hk = (0, ck.i)(mk);
-                       return null !== hk ? `${hk.object} { ${hk.key}: ${Gk} }` : `${void 0===Qk?"":`${Qk} `}${mk} = ${Gk}`
+                         name: LF,
+                         value: yF,
+                         declaredWith: EF
+                       } = FF;
+                       const VF = (0, UF.f)(LF);
+                       return null !== VF ? `${VF.object} { ${VF.key}: ${yF} }` : `${void 0===EF?"":`${EF} `}${LF} = ${yF}`
```

#### 105. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L833-L838` → after: `L833-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L833-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L833-L838) · [Before (L833-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L833-L838)

```diff
-                     xk = kk.map((kk => void 0 === kk.usedIn ? null : (0, Qk.f)(kk.name, kk.usedIn, kk.value))),
-                     Hk = mk => null !== xk[mk] ? 2 : Number(Lk.test(kk[mk].usedIn)),
-                     Jk = kk.map(((kk, mk) => ({
-                       index: mk,
-                       usedIn: kk.usedIn
-                     }))).filter((kk => {
+                     ZF = FF.map((FF => void 0 === FF.usedIn ? null : (0, EF.d)(FF.name, FF.usedIn, FF.value))),
+                     pF = LF => null !== ZF[LF] ? 2 : Number(qF.test(FF[LF].usedIn)),
+                     uF = FF.map(((FF, LF) => ({
+                       index: LF,
+                       usedIn: FF.usedIn
+                     }))).filter((FF => {
```

#### 106. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L840-L846` → after: `L840-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L840-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L840-L846) · [Before (L840-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L840-L846)

```diff
-                         usedIn: mk
-                       } = kk;
-                       return void 0 !== mk
-                     })).sort(((kk, mk) => Hk(kk.index) - Hk(mk.index) || mk.index - kk.index)),
-                     dk = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
-                   for (let Qk = 0; Qk < Jk.length; Qk++) {
-                     const Gk = new Set(Jk.slice(0, Qk).map((kk => {
+                         usedIn: LF
+                       } = FF;
+                       return void 0 !== LF
+                     })).sort(((FF, LF) => pF(FF.index) - pF(LF.index) || LF.index - FF.index)),
+                     HF = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
+                   for (let EF = 0; EF < uF.length; EF++) {
+                     const yF = new Set(uF.slice(0, EF).map((FF => {
```

#### 107. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L848-L850` → after: `L848-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L848-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L848-L850) · [Before (L848-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L848-L850)

```diff
-                           index: mk
-                         } = kk;
-                         return mk
+                           index: LF
+                         } = FF;
+                         return LF
```

#### 108. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L852-L855` → after: `L852-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L852-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L852-L855) · [Before (L852-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L852-L855)

```diff
-                       ck = kk.map(((kk, mk) => {
-                         if (void 0 === kk.usedIn || Gk.has(mk)) return `- ${hk[mk]}`;
-                         const Qk = xk[mk];
-                         return null === Qk ? `- ${hk[mk]}, used in: ${kk.usedIn}` : `- ${hk[mk]}, used in: ${kk.usedIn.replace(/;$/,"")}. So ${Qk}`
+                       UF = FF.map(((FF, LF) => {
+                         if (void 0 === FF.usedIn || yF.has(LF)) return `- ${VF[LF]}`;
+                         const EF = ZF[LF];
+                         return null === EF ? `- ${VF[LF]}, used in: ${FF.usedIn}` : `- ${VF[LF]}, used in: ${FF.usedIn.replace(/;$/,"")}. So ${EF}`
```

#### 109. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L857) · [Before (L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L857)

```diff
-                     if ([dk, ...ck].join("\n").length <= mk) return [dk, ...ck]
+                     if ([HF, ...UF].join("\n").length <= LF) return [HF, ...UF]
```

#### 110. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L859-L861` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L859-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L859-L861) · [Before (L859-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L859-L861)

```diff
-                   const Zk = vk(hk, Math.min(mk, Gk) - 40, (kk => `and ${kk} more`));
-                   return 0 === Zk.length ? [] : [`Constants my code is tuned by: ${zk(Zk).join("; ")}.`]
-                 }(kk.constants, Math.max(Hk("constants"), Math.min(bk, Math.floor(Gk * ik))), Hk("constants"))), null !== Kk && Jk.push(Kk), Jk
+                   const NF = XF(VF, Math.min(LF, yF) - 40, (FF => `and ${FF} more`));
+                   return 0 === NF.length ? [] : [`Constants my code is tuned by: ${lF(NF).join("; ")}.`]
+                 }(FF.constants, Math.max(pF("constants"), Math.min(hF, Math.floor(yF * gF))), pF("constants"))), null !== mF && uF.push(mF), uF
```

#### 111. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L863-L874` → after: `L863-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L863-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L863-L874) · [Before (L863-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L863-L874)

```diff
-               const Vk = /^(.+?) \{ (.*) \}$/;
- 
-               function zk(kk) {
-                 const mk = [];
-                 let Gk = null;
-                 for (const hk of kk) {
-                   var Qk;
-                   const kk = Vk.exec(hk);
-                   null === kk || (null === (Qk = Gk) || void 0 === Qk ? void 0 : Qk.object) !== kk[1] ? (Gk = null === kk ? null : {
-                     object: kk[1],
-                     properties: [kk[2]]
-                   }, mk.push(hk)) : (Gk.properties.push(kk[2]), mk[mk.length - 1] = `${Gk.object} { ${Gk.properties.join(", ")} }`)
+               const SF = /^(.+?) \{ (.*) \}$/;
+ 
+               function lF(FF) {
+                 const LF = [];
+                 let yF = null;
+                 for (const VF of FF) {
+                   var EF;
+                   const FF = SF.exec(VF);
+                   null === FF || (null === (EF = yF) || void 0 === EF ? void 0 : EF.object) !== FF[1] ? (yF = null === FF ? null : {
+                     object: FF[1],
+                     properties: [FF[2]]
+                   }, LF.push(VF)) : (yF.properties.push(FF[2]), LF[LF.length - 1] = `${yF.object} { ${yF.properties.join(", ")} }`)
```

#### 112. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L876) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L876)

```diff
-                 return mk
+                 return LF
```

#### 113. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L878)

```diff
-               const Ak = 8, yk = 4, Fk = 4, fk = 60;
+               const OF = 8, jF = 4, YF = 4, xF = 60;
```

#### 114. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L880-L883` → after: `L880-L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L880-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L880-L883) · [Before (L880-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L880-L883)

```diff
-               function rk(kk, mk) {
-                 var Gk, Qk, ck;
-                 const xk = [],
-                   Hk = mk.slice(0, Ak).map((kk => {
+               function TF(FF, LF) {
+                 var yF, EF, UF;
+                 const ZF = [],
+                   pF = LF.slice(0, OF).map((FF => {
```

#### 115. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L885-L890` → after: `L885-L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L885-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L885-L890) · [Before (L885-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L885-L890)

```diff
-                       eventType: mk,
-                       values: Gk
-                     } = kk;
-                     const Qk = (null !== Gk && void 0 !== Gk ? Gk : []).filter((kk => "" !== kk)),
-                       hk = Qk.slice(0, yk).join(", ");
-                     return 0 === Qk.length ? mk : `${mk} (${hk}${Qk.length>yk?", \u2026":""})`
+                       eventType: LF,
+                       values: yF
+                     } = FF;
+                     const EF = (null !== yF && void 0 !== yF ? yF : []).filter((FF => "" !== FF)),
+                       VF = EF.slice(0, jF).join(", ");
+                     return 0 === EF.length ? LF : `${LF} (${VF}${EF.length>jF?", \u2026":""})`
```

#### 116. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L892)

```diff
-                   Jk = new Set(mk.map((kk => {
+                   uF = new Set(LF.map((FF => {
```

#### 117. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L894-L896` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L894-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L894-L896) · [Before (L894-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L894-L896)

```diff
-                       eventType: mk
-                     } = kk;
-                     return mk.toLowerCase()
+                       eventType: LF
+                     } = FF;
+                     return LF.toLowerCase()
```

#### 118. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L898-L904` → after: `L898-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L898-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L898-L904) · [Before (L898-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L898-L904)

```diff
-                   dk = (null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.events) && void 0 !== Gk ? Gk : []).filter((kk => kk.isLiteralType && !Jk.has(kk.eventType.toLowerCase()))).map((kk => kk.eventType)),
-                   jk = [...Hk, ...new Set(dk)].slice(0, Ak + 2);
-                 jk.length > 0 && xk.push(`- Logs these custom events: ${jk.join(", ")}.`);
-                 const Mk = (0, hk.B)(kk);
-                 if (null !== Mk && xk.push(`- When a player joins (onPlayerJoin), my code already ${Mk}.`), null !== kk && 0 === (null !== (Qk = null === (ck = kk.messages) || void 0 === ck ? void 0 : ck.length) && void 0 !== Qk ? Qk : 0)) {
-                   const mk = kk.playerText.slice(0, Fk).map((kk => JSON.stringify(Zk(kk, fk))));
-                   mk.length > 0 && xk.push(`- Already shows players messages like ${mk.join(", ")}: an idea can change one, rather than add it again.`)
+                   HF = (null !== (yF = null === FF || void 0 === FF ? void 0 : FF.events) && void 0 !== yF ? yF : []).filter((FF => FF.isLiteralType && !uF.has(FF.eventType.toLowerCase()))).map((FF => FF.eventType)),
+                   rF = [...pF, ...new Set(HF)].slice(0, OF + 2);
+                 rF.length > 0 && ZF.push(`- Logs these custom events: ${rF.join(", ")}.`);
+                 const AF = (0, VF.y)(FF);
+                 if (null !== AF && ZF.push(`- When a player joins (onPlayerJoin), my code already ${AF}.`), null !== FF && 0 === (null !== (EF = null === (UF = FF.messages) || void 0 === UF ? void 0 : UF.length) && void 0 !== EF ? EF : 0)) {
+                   const LF = FF.playerText.slice(0, YF).map((FF => JSON.stringify(NF(FF, xF))));
+                   LF.length > 0 && ZF.push(`- Already shows players messages like ${LF.join(", ")}: an idea can change one, rather than add it again.`)
```

#### 119. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L906) · [Before (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L906)

```diff
-                 return xk
+                 return ZF
```

#### 120. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L908-L919` → after: `L908-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L908-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L908-L919) · [Before (L908-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L908-L919)

```diff
-             }, 9569: (kk, mk, Gk) => {
-               Gk.d(mk, {
-                 b: () => Jk,
-                 e: () => Rk,
-                 f: () => Uk,
-                 i: () => Hk,
-                 m: () => hk,
-                 n: () => xk,
-                 p: () => nk,
-                 t: () => Zk,
-                 w: () => Mk,
-                 y: () => dk
+             }, 9507: (FF, LF, yF) => {
+               yF.d(LF, {
+                 b: () => uF,
+                 c: () => aF,
+                 e: () => eF,
+                 f: () => pF,
+                 j: () => VF,
+                 m: () => ZF,
+                 q: () => CF,
+                 s: () => NF,
+                 w: () => AF,
+                 y: () => HF
```

#### 121. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L921) · [Before (L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L921)

```diff
-               const Qk = [{
+               const EF = [{
```

#### 122. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L949) · [Before (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L949)

```diff
-                 hk = new Set(Qk.map((kk => {
+                 VF = new Set(EF.map((FF => {
```

#### 123. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L951-L953` → after: `L951-L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L951-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L951-L953) · [Before (L951-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L951-L953)

```diff
-                     call: mk
-                   } = kk;
-                   return /^api\.(\w+)/.exec(mk)[1]
+                     call: LF
+                   } = FF;
+                   return /^api\.(\w+)/.exec(LF)[1]
```

#### 124. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L955) · [Before (L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L955)

```diff
-                 ck = "Game API calls";
+                 UF = "Game API calls";
```

#### 125. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L957-L958) · [Before (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L957-L958)

```diff
-               function xk() {
-                 return [`${ck}, the only ones your code may use (playerId: the player, as my callback names it):`, ...Qk.map((kk => {
+               function ZF() {
+                 return [`${UF}, the only ones your code may use (playerId: the player, as my callback names it):`, ...EF.map((FF => {
```

#### 126. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L960-L963` → after: `L960-L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L960-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L960-L963) · [Before (L960-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L960-L963)

```diff
-                     call: mk,
-                     does: Gk
-                   } = kk;
-                   return `- \`${mk}\`: ${Gk}`
+                     call: LF,
+                     does: yF
+                   } = FF;
+                   return `- \`${LF}\`: ${yF}`
```

#### 127. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L967-L971` → after: `L967-L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L967-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L967-L971) · [Before (L967-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L967-L971)

```diff
-               function Hk(kk) {
-                 const mk = kk.lastIndexOf(".");
-                 return -1 === mk ? null : {
-                   object: kk.slice(0, mk),
-                   key: kk.slice(mk + 1)
+               function pF(FF) {
+                 const LF = FF.lastIndexOf(".");
+                 return -1 === LF ? null : {
+                   object: FF.slice(0, LF),
+                   key: FF.slice(LF + 1)
```

#### 128. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L975-L976` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L975-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L975-L976) · [Before (L975-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L975-L976)

```diff
-               function Jk(kk) {
-                 const mk = new Map;
+               function uF(FF) {
+                 const LF = new Map;
```

#### 129. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L978) · [Before (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L978)

```diff
-                     name: ck
+                     name: UF
```

#### 130. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L980-L983` → after: `L980-L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L980-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L980-L983) · [Before (L980-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L980-L983)

```diff
-                   of kk) {
-                   var Gk, Qk, hk;
-                   const kk = null !== (Gk = null === (Qk = Hk(ck)) || void 0 === Qk ? void 0 : Qk.key) && void 0 !== Gk ? Gk : ck;
-                   mk.set(kk, (null !== (hk = mk.get(kk)) && void 0 !== hk ? hk : 0) + 1)
+                   of FF) {
+                   var yF, EF, VF;
+                   const FF = null !== (yF = null === (EF = pF(UF)) || void 0 === EF ? void 0 : EF.key) && void 0 !== yF ? yF : UF;
+                   LF.set(FF, (null !== (VF = LF.get(FF)) && void 0 !== VF ? VF : 0) + 1)
```

#### 131. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L985) · [Before (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L985)

```diff
-                 return mk
+                 return LF
```

#### 132. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L988-L991` → after: `L988-L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L988-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L988-L991) · [Before (L988-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L988-L991)

```diff
-               function dk(kk, mk) {
-                 var Gk;
-                 const Qk = null === (Gk = Hk(kk)) || void 0 === Gk ? void 0 : Gk.key;
-                 return void 0 !== Qk && 1 === mk.get(Qk) ? Qk : null
+               function HF(FF, LF) {
+                 var yF;
+                 const EF = null === (yF = pF(FF)) || void 0 === yF ? void 0 : yF.key;
+                 return void 0 !== EF && 1 === LF.get(EF) ? EF : null
```

#### 133. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L994-L996` → after: `L994-L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L994-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L994-L996) · [Before (L994-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L994-L996)

```diff
-               function Zk(kk) {
-                 const mk = kk.trim();
-                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(mk) ? Number(mk.replace(/_/g, "")) : null
+               function NF(FF) {
+                 const LF = FF.trim();
+                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(LF) ? Number(LF.replace(/_/g, "")) : null
```

#### 134. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L999) · [Before (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L999)

```diff
-               function jk(kk) {
+               function rF(FF) {
```

#### 135. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1001-L1008` → after: `L1001-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1001-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1001-L1008) · [Before (L1001-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1001-L1008)

```diff
-                   name: mk,
-                   value: Gk,
-                   declaredWith: Qk,
-                   isOwnLine: hk
-                 } = kk;
-                 if (void 0 === Qk || !0 !== hk || Gk.includes("\u2026") || /^["'`]/.test(Gk)) return null;
-                 const ck = Hk(mk);
-                 return null === ck ? `${Qk} ${mk} = ${Gk}` : `${ck.key}: ${Gk},`
+                   name: LF,
+                   value: yF,
+                   declaredWith: EF,
+                   isOwnLine: VF
+                 } = FF;
+                 if (void 0 === EF || !0 !== VF || yF.includes("\u2026") || /^["'`]/.test(yF)) return null;
+                 const UF = pF(LF);
+                 return null === UF ? `${EF} ${LF} = ${yF}` : `${UF.key}: ${yF},`
```

#### 136. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1011-L1015` → after: `L1011-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1011-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1011-L1015) · [Before (L1011-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1011-L1015)

```diff
-               function Mk(kk) {
-                 return null === kk || void 0 === kk ? null : new Map(kk.constants.flatMap((kk => {
-                   const mk = jk(kk);
-                   return null === mk ? [] : [
-                     [kk.name, mk]
+               function AF(FF) {
+                 return null === FF || void 0 === FF ? null : new Map(FF.constants.flatMap((FF => {
+                   const LF = rF(FF);
+                   return null === LF ? [] : [
+                     [FF.name, LF]
```

#### 137. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1020-L1024` → after: `L1020-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1020-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1020-L1024) · [Before (L1020-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1020-L1024)

```diff
-               function nk(kk) {
-                 const mk = jk(kk);
-                 if (null === mk) return null;
-                 const Gk = Hk(kk.name);
-                 return `current line \`${mk}\`${null===Gk?"":` inside \`${Gk.object}\``}`
+               function CF(FF) {
+                 const LF = rF(FF);
+                 if (null === LF) return null;
+                 const yF = pF(FF.name);
+                 return `current line \`${LF}\`${null===yF?"":` inside \`${yF.object}\``}`
```

#### 138. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1026-L1033` → after: `L1026-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1026-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1026-L1033) · [Before (L1026-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1026-L1033)

```diff
-               const ek = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
-                 Xk = 200;
- 
-               function Uk(kk) {
-                 const mk = kk.length > Xk ? null : ek.exec(kk.trim());
-                 return null === mk ? null : {
-                   path: mk[2],
-                   value: mk[3].trim()
+               const JF = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
+                 GF = 200;
+ 
+               function eF(FF) {
+                 const LF = FF.length > GF ? null : JF.exec(FF.trim());
+                 return null === LF ? null : {
+                   path: LF[2],
+                   value: LF[3].trim()
```

#### 139. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1036-L1050` → after: `L1036-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1036-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1036-L1050) · [Before (L1036-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1036-L1050)

```diff
-               const gk = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
-                 lk = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
-                 pk = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
-                 qk = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
-                 Ck = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
- 
-               function Rk(kk, mk, Gk, Qk) {
-                 var hk, ck, xk;
-                 let Jk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-                 const dk = kk.split("\n").filter((kk => "" !== kk.trim())),
-                   Zk = 1 === dk.length ? dk[0].trim() : "",
-                   jk = Zk.length > Xk ? null : ek.exec(Zk);
-                 if (null === jk) return {
-                   code: kk,
-                   where: mk
+               const bF = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+                 vF = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+                 QF = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+                 MF = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+                 wF = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+               function aF(FF, LF, yF, EF) {
+                 var VF, UF, ZF;
+                 let uF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+                 const HF = FF.split("\n").filter((FF => "" !== FF.trim())),
+                   NF = 1 === HF.length ? HF[0].trim() : "",
+                   rF = NF.length > GF ? null : JF.exec(NF);
+                 if (null === rF) return {
+                   code: FF,
+                   where: LF
```

#### 140. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1052-L1055` → after: `L1052-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1052-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1052-L1055) · [Before (L1052-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1052-L1055)

```diff
-                 const [, Mk, nk, Uk] = jk, Rk = Hk(nk), Lk = null !== (hk = null === Rk || void 0 === Rk ? void 0 : Rk.key) && void 0 !== hk ? hk : nk, ik = `${Lk}: ${Uk.trim()},`, Ik = null === mk || null === (ck = pk.exec(mk)) || void 0 === ck ? void 0 : ck[1];
-                 if (null !== Rk && void 0 !== Ik && !Pk(Ik, Rk.object)) return {
-                   code: kk,
-                   where: mk
+                 const [, AF, CF, eF] = rF, aF = pF(CF), qF = null !== (VF = null === aF || void 0 === aF ? void 0 : aF.key) && void 0 !== VF ? VF : CF, gF = `${qF}: ${eF.trim()},`, fF = null === LF || null === (UF = QF.exec(LF)) || void 0 === UF ? void 0 : UF[1];
+                 if (null !== aF && void 0 !== fF && !RF(fF, aF.object)) return {
+                   code: FF,
+                   where: LF
```

#### 141. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1057-L1059` → after: `L1057-L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1057-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1057-L1059) · [Before (L1057-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1057-L1059)

```diff
-                 if (null !== mk && (null === (xk = gk.exec(mk)) || void 0 === xk ? void 0 : xk[1]) === Lk) return {
-                   code: ik,
-                   where: mk
+                 if (null !== LF && (null === (ZF = bF.exec(LF)) || void 0 === ZF ? void 0 : ZF[1]) === qF) return {
+                   code: gF,
+                   where: LF
```

#### 142. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1061-L1064` → after: `L1061-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1061-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1061-L1064) · [Before (L1061-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1061-L1064)

```diff
-                 const Tk = null === mk ? null : lk.exec(mk);
-                 if (null === Rk && void 0 === Mk && (null === Tk || void 0 === Tk ? void 0 : Tk[2]) === nk) return {
-                   code: `${Tk[1]} ${nk} = ${Uk.trim()}`,
-                   where: mk
+                 const tF = null === LF ? null : vF.exec(LF);
+                 if (null === aF && void 0 === AF && (null === tF || void 0 === tF ? void 0 : tF[2]) === CF) return {
+                   code: `${tF[1]} ${CF} = ${eF.trim()}`,
+                   where: LF
```

#### 143. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1066-L1068` → after: `L1066-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1066-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1066-L1068) · [Before (L1066-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1066-L1068)

```diff
-                 if (null === Rk || !0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.has(nk))) return {
-                   code: kk,
-                   where: mk
+                 if (null === aF || !0 !== (null === yF || void 0 === yF ? void 0 : yF.has(CF))) return {
+                   code: FF,
+                   where: LF
```

#### 144. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1070-L1072` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1070-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1070-L1072) · [Before (L1070-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1070-L1072)

```diff
-                 if (!(null === mk || /\breplace the line\b/i.test(mk) || [...mk.matchAll(Ck)].some((kk => {
-                     let [mk] = kk;
-                     return Pk(mk, Rk.object)
+                 if (!(null === LF || /\breplace the line\b/i.test(LF) || [...LF.matchAll(wF)].some((FF => {
+                     let [LF] = FF;
+                     return RF(LF, aF.object)
```

#### 145. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1074-L1075` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1074-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1074-L1075) · [Before (L1074-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1074-L1075)

```diff
-                   code: kk,
-                   where: mk
+                   code: FF,
+                   where: LF
```

#### 146. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1077-L1082` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1077-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1077-L1082) · [Before (L1077-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1077-L1082)

```diff
-                 const vk = null === Jk || void 0 === Jk ? void 0 : Jk.get(nk),
-                   Sk = null === mk ? null : qk.exec(mk),
-                   uk = void 0 !== vk && vk.startsWith(`${Lk}:`) ? vk : null !== Sk && Sk[1] === nk ? `${Lk}: ${Sk[2].trim()},` : null;
-                 return null !== uk ? {
-                   code: ik,
-                   where: `${Qk("Replace the line")} \`${uk}\` ${Qk("inside")} \`${Rk.object}\``
+                 const XF = null === uF || void 0 === uF ? void 0 : uF.get(CF),
+                   kF = null === LF ? null : MF.exec(LF),
+                   PF = void 0 !== XF && XF.startsWith(`${qF}:`) ? XF : null !== kF && kF[1] === CF ? `${qF}: ${kF[2].trim()},` : null;
+                 return null !== PF ? {
+                   code: gF,
+                   where: `${EF("Replace the line")} \`${PF}\` ${EF("inside")} \`${aF.object}\``
```

#### 147. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1084-L1085` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1084-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1084-L1085) · [Before (L1084-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1084-L1085)

```diff
-                   code: ik,
-                   where: void 0 === Ik ? `${Qk("Replace the line starting")} \`${Lk}:\` ${Qk("inside")} \`${Rk.object}\`` : mk
+                   code: gF,
+                   where: void 0 === fF ? `${EF("Replace the line starting")} \`${qF}:\` ${EF("inside")} \`${aF.object}\`` : LF
```

#### 148. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1089-L1090` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1089-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1089-L1090) · [Before (L1089-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1089-L1090)

```diff
-               function Pk(kk, mk) {
-                 return kk === mk || mk.startsWith(`${kk}.`)
+               function RF(FF, LF) {
+                 return FF === LF || LF.startsWith(`${FF}.`)
```

#### 149. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1092-L1110` → after: `L1092-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1092-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1092-L1110) · [Before (L1092-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1092-L1110)

```diff
-             }, 9522: (kk, mk, Gk) => {
-               Gk.d(mk, {
-                 B: () => pk,
-                 F: () => Ck,
-                 H: () => lk,
-                 K: () => jk,
-                 M: () => dk,
-                 Q: () => nk,
-                 e: () => ek,
-                 g: () => Hk,
-                 h: () => xk,
-                 k: () => Xk,
-                 l: () => Mk,
-                 p: () => Zk,
-                 r: () => ck,
-                 s: () => hk,
- ... (3 more removed lines; see GitHub link above)
+             }, 9469: (FF, LF, yF) => {
+               yF.d(LF, {
+                 A: () => aF,
+                 E: () => eF,
+                 F: () => QF,
+                 I: () => wF,
+                 J: () => vF,
+                 K: () => rF,
+                 N: () => HF,
+                 P: () => CF,
+                 d: () => JF,
+                 h: () => pF,
+                 k: () => ZF,
+                 m: () => GF,
+                 n: () => AF,
+                 q: () => NF,
+ ... (3 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1112-L1114` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1112-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1112-L1114) · [Before (L1112-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1112-L1114)

```diff
-               var Qk = Gk(7858);
-               const hk = 2e3,
-                 ck = 2e4;
+               var EF = yF(7844);
+               const VF = 2e3,
+                 UF = 2e4;
```

#### 151. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1116-L1117` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1116-L1117) · [Before (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1116-L1117)

```diff
-               function xk(kk) {
-                 return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+               function ZF(FF) {
+                 return FF.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 152. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1120-L1121` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1120-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1120-L1121) · [Before (L1120-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1120-L1121)

```diff
-               function Hk(kk) {
-                 return kk.replace(/\$/g, "\\$")
+               function pF(FF) {
+                 return FF.replace(/\$/g, "\\$")
```

#### 153. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1123)

```diff
-               const Jk = /[.!?](?=\s|\*|_|$)|\n|$/g;
+               const uF = /[.!?](?=\s|\*|_|$)|\n|$/g;
```

#### 154. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1125-L1128` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1125-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1125-L1128) · [Before (L1125-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1125-L1128)

```diff
-               function dk(kk, mk) {
-                 Jk.lastIndex = mk;
-                 const Gk = Jk.exec(kk);
-                 return Gk.index + Gk[0].length
+               function HF(FF, LF) {
+                 uF.lastIndex = LF;
+                 const yF = uF.exec(FF);
+                 return yF.index + yF[0].length
```

#### 155. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1131-L1132` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1131-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1131-L1132) · [Before (L1131-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1131-L1132)

```diff
-               function Zk(kk) {
-                 return (0, Qk.t)(kk, /\s+/g, (0, Qk.r)(".!?")).flatMap((kk => kk.split("\n")))
+               function NF(FF) {
+                 return (0, EF.B)(FF, /\s+/g, (0, EF.y)(".!?")).flatMap((FF => FF.split("\n")))
```

#### 156. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1135-L1140` → after: `L1135-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1135-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1135-L1140) · [Before (L1135-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1135-L1140)

```diff
-               function jk(kk, mk) {
-                 let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
-                 const Qk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
-                   hk = Qk.filter((kk => kk < mk)),
-                   ck = Qk.find((kk => kk >= Gk));
-                 return [0 === hk.length ? 0 : hk.at(-1) + 1, void 0 === ck ? kk.length : ck + 1]
+               function rF(FF, LF) {
+                 let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
+                 const EF = [...FF.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((FF => FF.index)),
+                   VF = EF.filter((FF => FF < LF)),
+                   UF = EF.find((FF => FF >= yF));
+                 return [0 === VF.length ? 0 : VF.at(-1) + 1, void 0 === UF ? FF.length : UF + 1]
```

#### 157. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1143-L1145` → after: `L1143-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1143-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1143-L1145) · [Before (L1143-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1143-L1145)

```diff
-               function Mk(kk, mk) {
-                 const Gk = kk.charCodeAt(mk - 1);
-                 return kk.slice(0, mk > 0 && mk < kk.length && Gk >= 55296 && Gk <= 56319 ? mk - 1 : mk)
+               function AF(FF, LF) {
+                 const yF = FF.charCodeAt(LF - 1);
+                 return FF.slice(0, LF > 0 && LF < FF.length && yF >= 55296 && yF <= 56319 ? LF - 1 : LF)
```

#### 158. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1148-L1149` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1148-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1148-L1149) · [Before (L1148-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1148-L1149)

```diff
-               function nk(kk, mk) {
-                 return `${mk}${kk.replace(/\\/g,"\\\\").split(mk).join(`\\${mk}`)}${mk}`
+               function CF(FF, LF) {
+                 return `${LF}${FF.replace(/\\/g,"\\\\").split(LF).join(`\\${LF}`)}${LF}`
```

#### 159. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1152-L1153` → after: `L1152-L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1152-L1153) · [Before (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1152-L1153)

```diff
-               function ek(kk) {
-                 return kk.charAt(0).toUpperCase() + kk.slice(1)
+               function JF(FF) {
+                 return FF.charAt(0).toUpperCase() + FF.slice(1)
```

#### 160. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1156-L1157` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1156-L1157) · [Before (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1156-L1157)

```diff
-               function Xk(kk) {
-                 return Math.round(kk).toLocaleString("en-US")
+               function GF(FF) {
+                 return Math.round(FF).toLocaleString("en-US")
```

#### 161. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1160-L1161` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1160-L1161) · [Before (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1160-L1161)

```diff
-               function Uk(kk) {
-                 return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
+               function eF(FF) {
+                 return FF.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((FF => "" !== FF))
```

#### 162. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1163) · [Before (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1163)

```diff
-               const gk = 3;
+               const bF = 3;
```

#### 163. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1165-L1166` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1165-L1166) · [Before (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1165-L1166)

```diff
-               function lk(kk, mk) {
-                 return Uk(kk).filter((kk => kk.length >= gk && !/\d/.test(kk))).map((kk => `${kk} ${mk}`))
+               function vF(FF, LF) {
+                 return eF(FF).filter((FF => FF.length >= bF && !/\d/.test(FF))).map((FF => `${FF} ${LF}`))
```

#### 164. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1169-L1170` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1169-L1170) · [Before (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1169-L1170)

```diff
-               function pk(kk) {
-                 return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(xk).join("[`:_\\s]+")
+               function QF(FF) {
+                 return FF.split(/[\s:_]+/).filter((FF => "" !== FF)).map(ZF).join("[`:_\\s]+")
```

#### 165. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1173-L1174` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1173-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1173-L1174) · [Before (L1173-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1173-L1174)

```diff
-               function qk(kk) {
-                 return Uk(kk.split(".").pop())
+               function MF(FF) {
+                 return eF(FF.split(".").pop())
```

#### 166. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1177-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1177-L1178)

```diff
-               function Ck(kk) {
-                 return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+               function wF(FF) {
+                 return FF.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
```

#### 167. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1181-L1182` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1181-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1181-L1182) · [Before (L1181-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1181-L1182)

```diff
-               function Rk(kk) {
-                 let mk = null;
+               function aF(FF) {
+                 let LF = null;
```

#### 168. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1184-L1187` → after: `L1184-L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1184-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1184-L1187) · [Before (L1184-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1184-L1187)

```diff
-                   const Gk = mk ??= kk();
-                   return Gk.catch((() => {
-                     mk === Gk && (mk = null)
-                   })), Gk
+                   const yF = LF ??= FF();
+                   return yF.catch((() => {
+                     LF === yF && (LF = null)
+                   })), yF
```

#### 169. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L1193` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/165.js#L1193) · [Before (L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/165.js#L1193)

```diff
-           for (const kk in modules) Object.freeze(modules[kk]);
+           for (const FF in modules) Object.freeze(modules[FF]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   9539: (kk, mk, Gk) => {
+   9487: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/166.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/166.js#L6)

```diff
-       c: () => Qk
+       b: () => EF
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/166.js#L173) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/166.js#L173)

```diff
-       _shopVersion: Gk(2609).e,
+       _shopVersion: yF(2674).c,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (154 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   10487: (kk, mk, Gk) => {
+   10441: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L7)

```diff
-       f: () => Hk
+       e: () => pF
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L9)

```diff
-     var Qk = Gk(110);
+     var EF = yF(104);
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L19)

```diff
-         send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
+         send_to: `${VF}/ipUBCJKWoJUZEJvcqa09`
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L23)

```diff
-   42099: (kk, mk, Gk) => {
+   42225: (FF, LF, yF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L25-L27` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L25-L27) · [Before (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L25-L27)

```diff
-       d: () => ck,
-       g: () => xk,
-       i: () => Hk
+       b: () => UF,
+       c: () => ZF,
+       f: () => pF
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L47)

```diff
-   42086: (kk, mk, Gk) => {
+   42213: (FF, LF, yF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L49-L51` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L49-L51) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L49-L51)

```diff
-       e: () => Hk,
-       h: () => xk,
-       i: () => Jk
+       d: () => pF,
+       f: () => ZF,
+       h: () => uF
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L53)

```diff
-     var Qk = Gk(42091);
+     var EF = yF(42215);
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L59)

```diff
-       const mk = (0, Qk.h)(),
+       const LF = (0, EF.d)(),
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L82)

```diff
-   42070: (kk, mk, Gk) => {
+   42197: (FF, LF, yF) => {
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L84-L85` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L84-L85) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L84-L85)

```diff
-       b: () => xk,
-       e: () => ck
+       c: () => ZF,
+       g: () => UF
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L91)

```diff
-       return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== mk ? mk : "")
+       return !0 !== (null === FF || void 0 === FF ? void 0 : FF.saveData) && !/2g$/.test(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.effectiveType) && void 0 !== LF ? LF : "")
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L104)

```diff
-   42067: (kk, mk, Gk) => {
+   42192: (FF, LF, yF) => {
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L113-L127` → after: `L113-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L113-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L113-L127) · [Before (L113-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L113-L127)

```diff
-     var Qk = Gk(1473),
-       hk = Gk(730),
-       ck = Gk(19),
-       xk = Gk(7225),
-       Hk = Gk(42070),
-       Jk = Gk(980),
-       dk = Gk(2098),
-       Zk = Gk(5865),
-       jk = Gk(5853),
-       Mk = Gk(42072),
-       nk = Gk(5844),
-       ek = Gk(5869);
-     var Xk = Gk(110),
-       Uk = Gk(39),
-       gk = Gk(10389);
+     var EF = yF(1512),
+       VF = yF(683),
+       UF = yF(15),
+       ZF = yF(7217),
+       pF = yF(42197),
+       uF = yF(952),
+       HF = yF(2162),
+       NF = yF(5835),
+       rF = yF(5824),
+       AF = yF(42202),
+       CF = yF(5813),
+       JF = yF(5848);
+     var GF = yF(104),
+       eF = yF(36),
+       bF = yF(10338);
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L130-L157` → after: `L130-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L130-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L130-L157) · [Before (L130-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L130-L157)

```diff
-     var qk = Gk(745),
-       Ck = Gk(436),
-       Rk = Gk(9613),
-       Pk = Gk(434),
-       Lk = Gk(42095),
-       ik = Gk(27),
-       Ik = Gk(1450),
-       Tk = Gk(2389),
-       vk = Gk(2182),
-       Sk = Gk(2439),
-       uk = Gk(6059),
-       Dk = Gk(1707),
-       ak = Gk(1724),
-       wk = Gk(1958),
-       Ek = Gk(1439),
-       Yk = Gk(42074),
- ... (12 more removed lines; see GitHub link above)
+     var MF = yF(698),
+       wF = yF(427),
+       aF = yF(9547),
+       RF = yF(419),
+       qF = yF(42223),
+       gF = yF(22),
+       fF = yF(1494),
+       tF = yF(2455),
+       XF = yF(2248),
+       kF = yF(2498),
+       PF = yF(6048),
+       nF = yF(1750),
+       IF = yF(1765),
+       DF = yF(1984),
+       WF = yF(1484),
+       KF = yF(42206),
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L180)

```diff
-       rk = new Set([...Ok.b, "seat_timeout"]);
+       TF = new Set([...cF.d, "seat_timeout"]);
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L188)

```diff
-         Nm: ck,
+         hL: UF,
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L195)

```diff
-       return !0 === ck || !0 === xk || !0 === Hk ? null : Gk === hk.i.REQUEST_TO_MATCHMAKING ? (0, Fk.c)(Zk) && !mk.updateRejoin && !0 !== Qk.serverWaitEnded ? "matchmake" : null : Gk !== hk.i.CONNECT_TO_GAME_SERVER || void 0 === dk ? null : "refused" === dk.at ? dk.code === Vk.c … [truncated]
+       return !0 === UF || !0 === ZF || !0 === pF ? null : yF === VF.q.REQUEST_TO_MATCHMAKING ? (0, YF.e)(NF) && !LF.updateRejoin && !0 !== EF.serverWaitEnded ? "matchmake" : null : yF !== VF.q.CONNECT_TO_GAME_SERVER || void 0 === HF ? null : "refused" === HF.at ? HF.code === SF.e … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L198)

```diff
-       readFlag: () => (0, yk.o)(zk.e, {
+       readFlag: () => (0, jF.n)(lF.g, {
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L203-L205` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L203-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L203-L205) · [Before (L203-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L203-L205)

```diff
-       route: Ok.d,
-       reportFailure: Ak.d,
-       reportOutcome: Tk.x,
+       route: cF.g,
+       reportFailure: OF.f,
+       reportOutcome: tF.s,
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L230)

```diff
-       console.log(`Joining again after a ${xk} failure`);
+       console.log(`Joining again after a ${ZF} failure`);
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L232)

```diff
-       return Gk.aborted ? Jk.isError() ? ck : Jk : Jk.isError() && !(0, Ak.c)(Jk.asError().debugResult) ? Jk : (hk.reportOutcome(Jk.isError() ? fk[xk].failed : fk[xk].ok, hk.now() - Hk), Jk.isError() && function(kk, mk) {
+       return yF.aborted ? uF.isError() ? UF : uF : uF.isError() && !(0, OF.c)(uF.asError().debugResult) ? uF : (VF.reportOutcome(uF.isError() ? xF[ZF].failed : xF[ZF].ok, VF.now() - pF), uF.isError() && function(FF, LF) {
```

#### 24. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L237) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L237)

```diff
-       }(Jk, mk) ? ck : Jk)
+       }(uF, LF) ? UF : uF)
```

#### 25. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L241)

```diff
-       null !== kk && Ok.d.afterAliasJoinLeft(performance.now() - kk)
+       null !== FF && cF.g.afterAliasJoinLeft(performance.now() - FF)
```

#### 26. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L245)

```diff
-       return Qk.d.errorWithCode("Left the game while it loaded", hk.i.REQUEST_TO_MATCHMAKING, {
+       return EF.d.errorWithCode("Left the game while it loaded", VF.q.REQUEST_TO_MATCHMAKING, {
```

#### 27. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L247) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L247)

```diff
-         Nm: !0
+         hL: !0
```

#### 28. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L253-L254) · [Before (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L253-L254)

```diff
-       !(0, qk.F)(ck) && (0, tk.g)() && wk.b.getLobbyKnownPlayers(Gk, mk, ck).then((kk => {
-         !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, tk.h)(kk.knownPlayers, hk)
+       !(0, MF.J)(UF) && (0, zF.k)() && DF.b.getLobbyKnownPlayers(yF, LF, UF).then((FF => {
+         !0 !== (null === EF || void 0 === EF ? void 0 : EF.aborted) && (0, zF.o)(FF.knownPlayers, VF)
```

#### 29. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L256)

```diff
-         console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, tk.h)([], hk)
+         console.warn("Couldn't read the lobby's friends and network players", FF), !0 !== (null === EF || void 0 === EF ? void 0 : EF.aborted) && (0, zF.o)([], VF)
```

#### 30. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L261) · [Before (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L261)

```diff
-       return kk instanceof Ck.e ? kk.getLobbyName() : kk
+       return FF instanceof wF.d ? FF.getLobbyName() : FF
```

#### 31. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L275)

```diff
-       return (0, Nk.h)(async function(kk, mk, Gk, ck) {
+       return (0, oF.f)(async function(FF, LF, yF, UF) {
```

#### 32. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L280) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L280)

```diff
-         if (!(0, qk.F)(kk) && !(kk instanceof Ck.e) && kk.length > Pk.w) return console.error("Invalid lobby ID:", kk), Qk.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", hk.i.REQUEST_TO_MATCHMAKING, {
+         if (!(0, MF.J)(FF) && !(FF instanceof wF.d) && FF.length > RF.A) return console.error("Invalid lobby ID:", FF), EF.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", VF.q.REQUEST_TO_MATCHMAKING, {
```

#### 33. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L283)

```diff
-         let Zk = (0, tk.b)(xk);
+         let NF = (0, zF.e)(ZF);
```

#### 34. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L285)

```diff
-           (0, tk.e)(Zk) && (0, tk.b)(Hk)
+           (0, zF.g)(NF) && (0, zF.e)(pF)
```

#### 35. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L288-L289` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L288-L289) · [Before (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L288-L289)

```diff
-         return await wk.b.matchmakePlayer(Gk, kk, mk, (0, Yk.b)(), dk, (0, ak.l)()).then((hk => {
-           if (!1 === hk.succeeded) return jk(), (0, Wk.h)(hk.failReason, hk.retryAfterMs);
+         return await DF.b.matchmakePlayer(yF, FF, LF, (0, KF.c)(), HF, (0, IF.m)()).then((VF => {
+           if (!1 === VF.succeeded) return rF(), (0, sF.g)(VF.failReason, VF.retryAfterMs);
```

#### 36. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L295) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L295)

```diff
-           if (void 0 !== hk.knownPlayers || (0, qk.F)(Mk)) {
+           if (void 0 !== VF.knownPlayers || (0, MF.J)(AF)) {
```

#### 37. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L297)

```diff
-             (0, tk.h)(null !== (nk = hk.knownPlayers) && void 0 !== nk ? nk : [], Zk)
+             (0, zF.o)(null !== (CF = VF.knownPlayers) && void 0 !== CF ? CF : [], NF)
```

#### 38. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L299) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L299)

```diff
-             ((0, Pk.W)(Mk) !== (0, Pk.W)(Hk) || !(0, Pk.r)(Hk) && (0, Lk.c)(dk) !== (0, Lk.c)(mk)) && !0 !== (null === ck || void 0 === ck ? void 0 : ck.aborted) && (0, tk.e)(Zk) ? (Zk = (0, tk.b)(), hm(Hk, dk, Gk, ck, Zk)) : !Jk && !0 !== (null === ck || void 0 === ck ? void 0 : … [truncated]
+             ((0, RF.X)(AF) !== (0, RF.X)(pF) || !(0, RF.q)(pF) && (0, qF.e)(HF) !== (0, qF.e)(LF)) && !0 !== (null === UF || void 0 === UF ? void 0 : UF.aborted) && (0, zF.g)(NF) ? (NF = (0, zF.e)(), EL(pF, HF, yF, UF, NF)) : !uF && !0 !== (null === UF || void 0 === UF ? void 0 : … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L301) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L301)

```diff
-           const ek = Jm(Ok.d.hostFor(xk));
+           const JF = pL(cF.g.hostFor(ZF));
```

#### 40. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L307)

```diff
-         })).catch((kk => (console.error("Bad response from the matchmaking server:", kk), jk(), (0, Wk.i)(kk))))
+         })).catch((FF => (console.error("Bad response from the matchmaking server:", FF), rF(), (0, sF.j)(FF))))
```

#### 41. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L317)

```diff
-       return mk.isError() ? Qk.d.errorWithCode(mk.asError().message, hk.i.CONNECT_TO_GAME_SERVER, {
+       return LF.isError() ? EF.d.errorWithCode(LF.asError().message, VF.q.CONNECT_TO_GAME_SERVER, {
```

#### 42. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L322)

```diff
-       (0, ak.m)("/")
+       (0, IF.p)("/")
```

#### 43. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L324-L329` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L324-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L324-L329) · [Before (L324-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L324-L329)

```diff
-     var dm = Gk(2600),
-       Zm = Gk(439),
-       jm = Gk(42099),
-       Mm = Gk(2308),
-       nm = Gk(2113),
-       em = Gk(2560);
+     var uL = yF(2669),
+       HL = yF(430),
+       NL = yF(42225),
+       rL = yF(2384),
+       AL = yF(2172),
+       CL = yF(2611);
```

#### 44. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L335-L341` → after: `L335-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L335-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L335-L341) · [Before (L335-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L335-L341)

```diff
-     var gm = Gk(7229),
-       lm = Gk(1480),
-       pm = Gk(932),
-       qm = Gk(42107),
-       Cm = Gk(1610),
-       om = Gk(6511),
-       Rm = Gk(13108);
+     var eL = yF(7219),
+       bL = yF(1516),
+       vL = yF(894),
+       QL = yF(42228),
+       ML = yF(1667),
+       wL = yF(6508),
+       aL = yF(13093);
```

#### 45. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L347) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L347)

```diff
-         language: lm.e.get().getCurrentLanguageCode()
+         language: bL.f.get().getCurrentLanguageCode()
```

#### 46. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L353)

```diff
-         (0, gm.n)(kk)
+         (0, eL.r)(FF)
```

#### 47. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L364) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L364)

```diff
-       (0, om.b)(), Pm || (0, qm.e)({
+       (0, wL.c)(), RL || (0, QL.c)({
```

#### 48. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L373) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L373)

```diff
-         Pm = !0, (0, Cm.p)("prefetch");
+         RL = !0, (0, ML.r)("prefetch");
```

#### 49. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L375) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L375)

```diff
-         (0, pm.h)((() => {
+         (0, vL.i)((() => {
```

#### 50. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L377) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L377)

```diff
-         })), await mk, (0, om.b)(), (0, pm.h)(Im)
+         })), await LF, (0, wL.c)(), (0, vL.i)(fL)
```

#### 51. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L382-L384) · [Before (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L382-L384)

```diff
-     var um = Gk(1114),
-       Dm = Gk(1199),
-       am = Gk(1362);
+     var kL = yF(1084),
+       PL = yF(1212),
+       nL = yF(1379);
```

#### 52. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L394) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L394)

```diff
-       (Em ??= (0, yk.o)(zk.D).then((kk => !0 === kk), (() => !1)), Em).then((async Gk => {
+       (DL ??= (0, jF.n)(lF.L).then((FF => !0 === FF), (() => !1)), DL).then((async yF => {
```

#### 53. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L402)

```diff
-       return Promise.all([Gk.e(269), Gk.e(272)]).then((() => Gk(54518)))
+       return Promise.all([yF.e(269), yF.e(272)]).then((() => yF(54527)))
```

#### 54. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L406) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L406)

```diff
-       return Gk.e(269).then((() => Gk(54524)))
+       return yF.e(269).then((() => yF(54529)))
```

#### 55. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L410-L412` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L410-L412) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L410-L412)

```diff
-         if ((0, gm.c)()) {
-           if ((0, Hk.e)()) try {
-             await (0, gm.l)("wasm loads ahead");
+         if ((0, eL.e)()) {
+           if ((0, pF.g)()) try {
+             await (0, eL.o)("wasm loads ahead");
```

#### 56. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L414) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L414)

```diff
-             Pm = !0, (0, Cm.p)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(Lm()), im()]), await (0, gm.l)("wasm previews");
+             RL = !0, (0, ML.r)("prefetch"), await Promise.race([FF.startLoadAheadOfJoin(qL()), gL()]), await (0, eL.o)("wasm previews");
```

#### 57. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L417-L418) · [Before (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L417-L418)

```diff
-             } = await Promise.all([Gk.e(221), Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(288), Gk.e(203), Gk.e(286), Gk.e(110), Gk.e(285), Gk.e(58), Gk.e(200), Gk.e(345), Gk.e(306), Gk.e(83)]).then((() => Gk(54546)));
-             mk().prefetch((0, gm.c)() ? gm.l : void 0)
+             } = await Promise.all([yF.e(221), yF.e(104), yF.e(119), yF.e(303), yF.e(288), yF.e(203), yF.e(286), yF.e(110), yF.e(285), yF.e(58), yF.e(200), yF.e(345), yF.e(306), yF.e(83)]).then((() => yF(54557)));
+             LF().prefetch((0, eL.e)() ? eL.o : void 0)
```

#### 58. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L428-L429` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L428-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L428-L429) · [Before (L428-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L428-L429)

```diff
-         if (!ck.b.get("isKeydownEnabled") || kk.repeat || (0, Mm.d)(kk)) return;
-         if ("Escape" !== kk.key && (0, Mm.f)(kk.target)) return;
+         if (!UF.b.get("isKeydownEnabled") || FF.repeat || (0, rL.e)(FF)) return;
+         if ("Escape" !== FF.key && (0, rL.g)(FF.target)) return;
```

#### 59. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L431) · [Before (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L431)

```diff
-         "Escape" === kk.key ? (0, nm.l)(kk) : em.A.OpenSettingsPage.includes(Gk) ? (0, nm.M)(kk, Zm.p.SETTINGS) : em.A.OpenSettings.includes(Gk) ? (0, nm.L)(kk) : em.A.OpenCharacterCustomization.includes(Gk) ? (0, jm.d)() || (0, nm.M)(kk, Zm.p.CUSTOMISATION, mk()) : em.A.ShowDebu … [truncated]
+         "Escape" === FF.key ? (0, AL.g)(FF) : CL.x.OpenSettingsPage.includes(yF) ? (0, AL.N)(FF, HL.m.SETTINGS) : CL.x.OpenSettings.includes(yF) ? (0, AL.K)(FF) : CL.x.OpenCharacterCustomization.includes(yF) ? (0, NL.b)() || (0, AL.N)(FF, HL.m.CUSTOMISATION, LF()) : CL.x.ShowDebu … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L435) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L435)

```diff
-     }))), (0, Hk.e)() ? (0, Cm.f)((() => {
+     }))), (0, pF.g)() ? (0, ML.c)((() => {
```

#### 61. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L442) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L442)

```diff
-           (0, Dm.f)(Qk.location.pathname) && (Gk(), wm(), (0, um.d)().then((() => {
+           (0, PL.f)(EF.location.pathname) && (yF(), IL(), (0, kL.f)().then((() => {
```

#### 62. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L452)

```diff
-         (0, jk.m)(kk) && !(0, jk.i)(kk) && (mk = Uk.j.getItem(lk), Qk = Date.now(), "number" !== typeof mk || Qk < mk || Qk - mk >= pk) && (0, dk.e)((() => {
+         (0, rF.k)(FF) && !(0, rF.h)(FF) && (LF = eF.g.getItem(vF), EF = Date.now(), "number" !== typeof LF || EF < LF || EF - LF >= QF) && (0, HF.e)((() => {
```

#### 63. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L455) · [Before (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L455)

```diff
-             const kk = await (0, gk.g)();
+             const FF = await (0, bF.h)();
```

#### 64. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L457)

```diff
-             Uk.j.setItem(lk, Date.now());
+             eF.g.setItem(vF, Date.now());
```

#### 65. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L460-L461` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L460-L461) · [Before (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L460-L461)

```diff
-             } = await Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(138)]).then((() => Gk(54542)));
-             await mk(kk, kk.listing) || Uk.j.removeItem(lk)
+             } = await Promise.all([yF.e(104), yF.e(197), yF.e(198), yF.e(138)]).then((() => yF(54552)));
+             await LF(FF, FF.listing) || eF.g.removeItem(vF)
```

#### 66. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L466-L468` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L466-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L466-L468) · [Before (L466-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L466-L468)

```diff
-       }(), Mk.shaderPackPage.prefetchHint() && (0, Hk.e)() && (0, dk.e)((() => {
-         (0, xk.c)() || (0, Zk.b)() || (0, nk.shaderPackPresetTestUndecided)() || (0, ek.shaderPackPresetV2Undecided)() || (0, nk.shaderPackPresetTestLeftHere)() || (0, Jk.b)() || ((0, jk.c)(!0), Mk.shaderPackPage.loadAhead().finally((() => {
-           (0, jk.c)(!1)
+       }(), AF.shaderPackPage.prefetchHint() && (0, pF.g)() && (0, HF.e)((() => {
+         (0, ZF.c)() || (0, NF.d)() || (0, CF.shaderPackPresetTestUndecided)() || (0, JF.shaderPackPresetV2Undecided)() || (0, CF.shaderPackPresetTestLeftHere)() || (0, uF.c)() || ((0, rF.b)(!0), AF.shaderPackPage.loadAhead().finally((() => {
+           (0, rF.b)(!1)
```

#### 67. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L481) · [Before (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L481)

```diff
-             (0, tk.b)()
+             (0, zF.e)()
```

#### 68. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L491)

```diff
-           if ((0, qk.F)(xk)) {
+           if ((0, MF.J)(ZF)) {
```

#### 69. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L493-L495` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L493-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L493-L495) · [Before (L493-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L493-L495)

```diff
-             const kk = Gk instanceof Ck.e || Zk ? null : (0, Bk.q)((0, Bk.g)(Gk, ck));
-             let mk = await (null !== kk && void 0 !== kk ? kk : Uk(!1, Zk)),
-               Qk = null === kk ? mk : null;
+             const FF = yF instanceof wF.d || NF ? null : (0, BF.k)((0, BF.d)(yF, UF));
+             let LF = await (null !== FF && void 0 !== FF ? FF : eF(!1, NF)),
+               EF = null === FF ? LF : null;
```

#### 70. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L500) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L500)

```diff
-             const hk = await (0, Wk.o)(mk, (kk => Uk(!1, !1, !0, kk)), Xk);
+             const VF = await (0, sF.q)(LF, (FF => eF(!1, !1, !0, FF)), GF);
```

#### 71. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L504) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L504)

```diff
-             if (ek = mk.at, Jk.aborted || uk.c.matchmakingEnded(xk.isError() ? null : mk.at), xk.isError()) {
+             if (JF = LF.at, uF.aborted || PF.d.matchmakingEnded(ZF.isError() ? null : LF.at), ZF.isError()) {
```

#### 72. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L508) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L508)

```diff
-             nk = xk.getValue(), Ok.d.afterMatchmade(nk.endpoint)
+             CF = ZF.getValue(), cF.g.afterMatchmade(CF.endpoint)
```

#### 73. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L510) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L510)

```diff
-             uk.c.skipPlayWait(), hm(Gk, ck, Hk, Jk, (0, tk.b)());
+             PF.d.skipPlayWait(), EL(yF, UF, pF, uF, (0, zF.e)());
```

#### 74. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L516) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L516)

```diff
-               lobbyName: Gk instanceof Ck.e ? Gk.getLobbyName() : Gk
+               lobbyName: yF instanceof wF.d ? yF.getLobbyName() : yF
```

#### 75. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L520-L521` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L520-L521) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L520-L521)

```diff
-           console.log(`Connecting to ${nk.gameNameWithVariation} in lobby ${nk.lobbyName} on game server ${nk.endpoint}`), ik.l.Ij("matchmakeAndPlayStepCompleted", {
-             step: hk.i.REQUEST_TO_MATCHMAKING,
+           console.log(`Connecting to ${CF.gameNameWithVariation} in lobby ${CF.lobbyName} on game server ${CF.endpoint}`), gF.j.Hr("matchmakeAndPlayStepCompleted", {
+             step: VF.q.REQUEST_TO_MATCHMAKING,
```

#### 76. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L523) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L523)

```diff
-           }), (0, Tk.k)((0, qk.F)(xk) ? Mk : null), jk.loadStartMarked || (Sk.e.markGameLoadStart((0, Kk.i)()), jk.loadStartMarked = !0), (0, ak.q)({
+           }), (0, tF.i)((0, MF.J)(ZF) ? AF : null), rF.loadStartMarked || (kF.e.markGameLoadStart((0, mF.g)()), rF.loadStartMarked = !0), (0, IF.x)({
```

#### 77. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L527) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L527)

```diff
-           }), ik.l.Ij("loadingScreenState", "loadingPage:loadingGame");
+           }), gF.j.Hr("loadingScreenState", "loadingPage:loadingGame");
```

#### 78. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L530)

```diff
-               const Qk = await (0, Wk.o)(await kk(!1, !1), (mk => kk(!0, mk)), Gk);
+               const EF = await (0, sF.q)(await FF(!1, !1), (LF => FF(!0, LF)), yF);
```

#### 79. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L539) · [Before (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L539)

```diff
-                 (0, ak.q)({
+                 (0, IF.x)({
```

#### 80. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L548) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L548)

```diff
-           }, lk = !(0, qk.F)(xk), pk = mk => kk({
+           }, vF = !(0, MF.J)(ZF), QF = LF => FF({
```

#### 81. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L554) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L554)

```diff
-           }, mk), Pk = () => (0, Rk.m)(new URL(nk.endpoint).hostname), Lk = Pk() ? performance.now() : null, vk = lk ? {
+           }, LF), RF = () => (0, aF.l)(new URL(CF.endpoint).hostname), qF = RF() ? performance.now() : null, XF = vF ? {
```

#### 82. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L564)

```diff
-             const Jk = Ok.d.checkStalledJoin(kk, hk.signal, (() => xk)).then((kk => {
+             const uF = cF.g.checkStalledJoin(FF, VF.signal, (() => ZF)).then((FF => {
```

#### 83. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L578) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L578)

```diff
-           let wk = null !== Lk && void 0 !== Lk ? Lk : vk.blockedAt,
+           let DF = null !== qF && void 0 !== qF ? qF : XF.blockedAt,
```

#### 84. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L584-L585` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L584-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L584-L585) · [Before (L584-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L584-L585)

```diff
-           if (!Ek.isError() || lk || Jk.aborted || Nk || null !== vk.blockedAt || vk.failureChecked || (zk = await Ok.d.afterJoinFailed(nk.endpoint, Ek.asError().debugResult, Yk())), Ek.isError() && !lk && ("reroute" === zk || !Jk.aborted && (Vk || null !== vk.blockedAt))) {
-             if (Nk || (wk ??= performance.now(), ik.l.Ij("gameServerRouteSwitched")), Jk.aborted) return Gm(wk), Qm();
+           if (!WF.isError() || vF || uF.aborted || oF || null !== XF.blockedAt || XF.failureChecked || (lF = await cF.g.afterJoinFailed(CF.endpoint, WF.asError().debugResult, KF())), WF.isError() && !vF && ("reroute" === lF || !uF.aborted && (SF || null !== XF.blockedAt))) {
+             if (oF || (DF ??= performance.now(), gF.j.Hr("gameServerRouteSwitched")), uF.aborted) return LL(DF), yL();
```

#### 85. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L590) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L590)

```diff
-             Ek = await pk(Jk), zk = null, !Ek.isError() || Jk.aborted || Nk && !Pk() || (zk = await Ok.d.afterJoinFailed(nk.endpoint, Ek.asError().debugResult, Yk()))
+             WF = await QF(uF), lF = null, !WF.isError() || uF.aborted || oF && !RF() || (lF = await cF.g.afterJoinFailed(CF.endpoint, WF.asError().debugResult, KF()))
```

#### 86. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L592-L593` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L592-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L592-L593) · [Before (L592-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L592-L593)

```diff
-           if (Ek.isError() && "retry" === zk && !Jk.aborted && Ok.d.takeAutoRetry()) {
-             if (!await Ok.d.waitToRetry(Jk)) return Qm();
+           if (WF.isError() && "retry" === lF && !uF.aborted && cF.g.takeAutoRetry()) {
+             if (!await cF.g.waitToRetry(uF)) return yL();
```

#### 87. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L597) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L597)

```diff
-             if (kk.isError()) return Ok.d.afterAutoRetryFailed(null), Ek.asError().forward();
+             if (FF.isError()) return cF.g.afterAutoRetryFailed(null), WF.asError().forward();
```

#### 88. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L600) · [Before (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L600)

```diff
-               await Ok.d.afterJoinFailed(nk.endpoint, kk, null), Ok.d.afterAutoRetryFailed(kk)
+               await cF.g.afterJoinFailed(CF.endpoint, FF, null), cF.g.afterAutoRetryFailed(FF)
```

#### 89. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L603)

```diff
-               Ok.d.afterAutoRetryJoined(null !== (Ak = Yk()) && void 0 !== Ak ? Ak : 0)
+               cF.g.afterAutoRetryJoined(null !== (OF = KF()) && void 0 !== OF ? OF : 0)
```

#### 90. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L606)

```diff
-           return Ek.isError() ? (!0 === Ek.asError().debugResult.Nm && Jk.aborted && Gm(wk), Ek.asError().forward()) : (Ok.d.afterJoined(nk.endpoint), ik.l.Ij("joinedGame", {
+           return WF.isError() ? (!0 === WF.asError().debugResult.hL && uF.aborted && LL(DF), WF.asError().forward()) : (cF.g.afterJoined(CF.endpoint), gF.j.Hr("joinedGame", {
```

#### 91. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L609) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L609)

```diff
-           }), (0, Dk.eb)(), (0, bk.f)(), Qk.d.value({
+           }), (0, nF._)(), (0, hF.e)(), EF.d.value({
```

#### 92. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L620-L621` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L620-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L620-L621) · [Before (L620-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L620-L621)

```diff
-           serverWait: new Wk.e(xk, (kk => {
-             ik.l.Ij("waitingForServer", kk)
+           serverWait: new sF.d(ZF, (FF => {
+             gF.j.Hr("waitingForServer", FF)
```

#### 93. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L628-L629` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L628-L629) · [Before (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L628-L629)

```diff
-           direct: !(0, qk.F)(ck),
-           quickPlay: (0, qk.F)(hk),
+           direct: !(0, MF.J)(UF),
+           quickPlay: (0, MF.J)(VF),
```

#### 94. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L631) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L631)

```diff
-           review: (0, ak.l)(),
+           review: (0, IF.m)(),
```

#### 95. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L648) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L648)

```diff
-         return console.error("The wasm client did not load:", jk), (0, ak.q)({
+         return console.error("The wasm client did not load:", rF), (0, IF.x)({
```

#### 96. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L650) · [Before (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L650)

```diff
-         }), Qk.d.errorWithCode(String(jk), hk.i.CONNECT_TO_GAME_SERVER, {
+         }), EF.d.errorWithCode(String(rF), VF.q.CONNECT_TO_GAME_SERVER, {
```

#### 97. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L653) · [Before (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L653)

```diff
-           Nm: mk.aborted
+           hL: LF.aborted
```

#### 98. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L668)

```diff
-   9598: (kk, mk, Gk) => {
+   9533: (FF, LF, yF) => {
```

#### 99. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L670-L671` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L670-L671) · [Before (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L670-L671)

```diff
-       b: () => Zk,
-       d: () => nk
+       d: () => NF,
+       g: () => CF
```

#### 100. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L673-L679` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L673-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L673-L679) · [Before (L673-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L673-L679)

```diff
-     var Qk = Gk(9613),
-       hk = Gk(39),
-       ck = Gk(822),
-       xk = Gk(1450),
-       Hk = Gk(2449),
-       Jk = Gk(9605),
-       dk = Gk(2389);
+     var EF = yF(9547),
+       VF = yF(36),
+       UF = yF(784),
+       ZF = yF(1494),
+       pF = yF(2509),
+       uF = yF(9539),
+       HF = yF(2455);
```

#### 101. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L685) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L685)

```diff
-         return 403 === kk.status && mk === Qk.c ? "ipv6Refused" : "other"
+         return 403 === FF.status && LF === EF.d ? "ipv6Refused" : "other"
```

#### 102. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L695) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L695)

```diff
-         return (0, Qk.n)(kk) && this.holdsAlias() ? (0, Qk.g)(kk) : kk
+         return (0, EF.m)(FF) && this.holdsAlias() ? (0, EF.g)(FF) : FF
```

#### 103. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L701)

```diff
-         return (0, Qk.m)(hk) ? await this.afterAliasJoinFailed(hk, mk, Gk) : void 0 !== mk.gameServerUnreachable && this.checksJoinsTo(hk) && this.settle(await this.check(hk)) ? "reroute" : null
+         return (0, EF.l)(VF) ? await this.afterAliasJoinFailed(VF, LF, yF) : void 0 !== LF.gameServerUnreachable && this.checksJoinsTo(VF) && this.settle(await this.check(VF)) ? "reroute" : null
```

#### 104. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L720) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L720)

```diff
-         this.deps.enabled && this.deps.Ej("game_server_route", "cf_retry_joined", kk)
+         this.deps.enabled && this.deps.br("game_server_route", "cf_retry_joined", FF)
```

#### 105. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L724) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L724)

```diff
-         if (null === kk) return void this.deps.Ej("game_server_route", "cf_retry_failed:matchmake", 0);
+         if (null === FF) return void this.deps.br("game_server_route", "cf_retry_failed:matchmake", 0);
```

#### 106. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L728) · [Before (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L728)

```diff
-         void 0 === mk ? this.deps.Ej("game_server_route", "cf_retry_failed:other", 0) : "refused" === mk.at ? this.deps.Ej("game_server_route", "cf_retry_failed:refused", mk.code) : this.deps.Ej("game_server_route", `cf_retry_failed:${mk.at}`, mk.code)
+         void 0 === LF ? this.deps.br("game_server_route", "cf_retry_failed:other", 0) : "refused" === LF.at ? this.deps.br("game_server_route", "cf_retry_failed:refused", LF.code) : this.deps.br("game_server_route", `cf_retry_failed:${LF.at}`, LF.code)
```

#### 107. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L732-L733` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L732-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L732-L733) · [Before (L732-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L732-L733)

```diff
-         const mk = (0, Qk.m)(new URL(kk).hostname);
-         this.deps.Ej("game_server_route", mk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+         const LF = (0, EF.l)(new URL(FF).hostname);
+         this.deps.br("game_server_route", LF ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 108. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L743) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L743)

```diff
-         this.deps.enabled && this.deps.Ej("game_server_route", "cf_join_left", kk)
+         this.deps.enabled && this.deps.br("game_server_route", "cf_join_left", FF)
```

#### 109. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L749-L752` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L749-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L749-L752) · [Before (L749-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L749-L752)

```diff
-           Gk = (0, Qk.m)(mk);
-         if (Gk) this.deps.Ej("game_server_route", "cf_join", 0);
-         else if (!(0, Qk.n)(mk) || this.deps.random() >= .01) return;
-         const hk = Gk ? (0, Qk.k)(mk) : mk;
+           yF = (0, EF.l)(LF);
+         if (yF) this.deps.br("game_server_route", "cf_join", 0);
+         else if (!(0, EF.m)(LF) || this.deps.random() >= .01) return;
+         const VF = yF ? (0, EF.i)(LF) : LF;
```

#### 110. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L763) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L763)

```diff
-         return void 0 === ck ? null : "refused" === ck.at ? (this.deps.Ej("game_server_route", "cf_join_refused", ck.code), null) : (this.deps.Ej("game_server_route", `cf_join_failed:${ck.at}`, ck.code), null !== Gk && this.deps.Ej("game_server_route", "cf_failed_since_route", Gk … [truncated]
+         return void 0 === UF ? null : "refused" === UF.at ? (this.deps.br("game_server_route", "cf_join_refused", UF.code), null) : (this.deps.br("game_server_route", `cf_join_failed:${UF.at}`, UF.code), null !== yF && this.deps.br("game_server_route", "cf_failed_since_route", yF … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L769) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L769)

```diff
-         return (0, Qk.n)(kk) && "direct" !== this.heldRoute()
+         return (0, EF.m)(FF) && "direct" !== this.heldRoute()
```

#### 112. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L776) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L776)

```diff
-         return this.deps.Ej("game_server_route", mk, Gk), "blocked" === mk && (this.store({
+         return this.deps.br("game_server_route", LF, yF), "blocked" === LF && (this.store({
```

#### 113. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L804) · [Before (L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L804)

```diff
-         "ours" === (null === Qk || void 0 === Qk ? void 0 : Qk.answer) ? this.deps.Ej("game_server_rtt", mk, Qk.ms): this.deps.Ej("game_server_rtt", Gk, 0)
+         "ours" === (null === EF || void 0 === EF ? void 0 : EF.answer) ? this.deps.br("game_server_rtt", LF, EF.ms): this.deps.br("game_server_rtt", yF, 0)
```

#### 114. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L807)

```diff
-         return this.deps.probe(`https://${kk}/version`, 8e3)
+         return this.deps.probe(`https://${FF}/version`, 8e3)
```

#### 115. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L830)

```diff
-       storage: hk.j,
+       storage: VF.g,
```

#### 116. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L833) · [Before (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L833)

```diff
-           Qk = await (0, xk.s)(kk, {
+           EF = await (0, ZF.r)(FF, {
```

#### 117. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L842) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L842)

```diff
-         return null !== Qk && void 0 !== Qk ? Qk : {
+         return null !== EF && void 0 !== EF ? EF : {
```

#### 118. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L847) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L847)

```diff
-       Ej: dk.M,
+       br: HF.H,
```

#### 119. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L854-L855` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L854-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L854-L855) · [Before (L854-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L854-L855)

```diff
-       sleep: Hk.e,
-       seatLegs: Jk.i
+       sleep: pF.b,
+       seatLegs: uF.k
```

#### 120. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L858) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L858)

```diff
-   42077: (kk, mk, Gk) => {
+   42209: (FF, LF, yF) => {
```

#### 121. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L860-L863` → after: `L860-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L860-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L860-L863) · [Before (L860-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L860-L863)

```diff
-       d: () => Mk,
-       h: () => Zk,
-       k: () => nk,
-       n: () => jk
+       c: () => AF,
+       e: () => NF,
+       g: () => CF,
+       k: () => rF
```

#### 122. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L865-L868` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L865-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L865-L868) · [Before (L865-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L865-L868)

```diff
-     var Qk = Gk(450),
-       hk = Gk(1098),
-       ck = Gk(1173),
-       xk = Gk(39);
+     var EF = yF(439),
+       VF = yF(1056),
+       UF = yF(1162),
+       ZF = yF(36);
```

#### 123. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L878-L879` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L878-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L878-L879) · [Before (L878-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L878-L879)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
-       (0, ck.h)(kk, Hk)
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
+       (0, UF.f)(FF, pF)
```

#### 124. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L883) · [Before (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L883)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).setItem(dk, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).setItem(HF, !0)
```

#### 125. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L887-L888` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L887-L888) · [Before (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L887-L888)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
-       return (0, ck.c)(kk, Hk)
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
+       return (0, UF.d)(FF, pF)
```

#### 126. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L892-L893` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L892-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L892-L893) · [Before (L892-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L892-L893)

```diff
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk.l;
-       const Gk = (0, ck.c)(mk, Hk),
+       let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF.j;
+       const yF = (0, UF.d)(LF, pF),
```

#### 127. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L899) · [Before (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L899)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).getItem(dk)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).getItem(HF)
```

#### 128. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L902) · [Before (L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L902)

```diff
-       return Mk = null !== Gk && null !== Zk && (0, ck.d)(mk, Hk) && function(kk, mk, Gk) {
+       return AF = null !== yF && null !== NF && (0, UF.e)(LF, pF) && function(FF, LF, yF) {
```

#### 129. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L908)

```diff
-         }(Zk, kk, jk) ? Gk : (0, hk.h)(), (0, ck.j)(mk, Hk, Mk), mk.setItem(Jk, kk),
+         }(NF, FF, rF) ? yF : (0, VF.f)(), (0, UF.g)(LF, pF, AF), LF.setItem(uF, FF),
```

#### 130. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L910) · [Before (L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L910)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).removeItem(dk)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).removeItem(HF)
```

#### 131. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L914) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L914)

```diff
-   42074: (kk, mk, Gk) => {
+   42206: (FF, LF, yF) => {
```

#### 132. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L916-L917` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L916-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L916-L917) · [Before (L916-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L916-L917)

```diff
-       b: () => Tk,
-       f: () => vk
+       c: () => tF,
+       e: () => XF
```

#### 133. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L919-L942` → after: `L919-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L919-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L919-L942) · [Before (L919-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L919-L942)

```diff
-     var Qk = Gk(757),
-       hk = Gk(151),
-       ck = Gk(1001),
-       xk = Gk(5656),
-       Hk = Gk(749),
-       Jk = Gk(3889),
-       dk = Gk(450),
-       Zk = Gk(760),
-       jk = Gk(2418),
-       Mk = Gk(1567),
-       nk = Gk(6937),
-       ek = Gk(110),
-       Xk = Gk(822),
-       Uk = Gk(2300),
-       gk = Gk(780),
-       lk = Gk(42077),
- ... (8 more removed lines; see GitHub link above)
+     var EF = yF(713),
+       VF = yF(144),
+       UF = yF(970),
+       ZF = yF(5628),
+       pF = yF(705),
+       uF = yF(3869),
+       HF = yF(439),
+       NF = yF(716),
+       rF = yF(2484),
+       AF = yF(1620),
+       CF = yF(6966),
+       JF = yF(104),
+       GF = yF(784),
+       eF = yF(2378),
+       bF = yF(736),
+       vF = yF(42209),
+ ... (8 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L946) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L946)

```diff
-       return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (mk = navigator.language) && void 0 !== mk ? mk : "none"], "En-Gb"]
+       return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (LF = navigator.language) && void 0 !== LF ? LF : "none"], "En-Gb"]
```

#### 135. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L950-L951` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L950-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L950-L951) · [Before (L950-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L950-L951)

```diff
-       const uk = (0, Qk.j)(mk) ? (0, Qk.t)(mk) : null,
-         Dk = kk.isLoggedIn() && void 0 !== (0, hk.e)(ck.l, Xk.siteUsed) ? (0, Rk.i)() : null,
+       const PF = (0, EF.e)(LF) ? (0, EF.k)(LF) : null,
+         nF = FF.isLoggedIn() && void 0 !== (0, VF.b)(UF.o, GF.siteUsed) ? (0, aF.h)() : null,
```

#### 136. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L954)

```diff
-         } = (0, Lk.c)(),
+         } = (0, qF.b)(),
```

#### 137. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L960-L962` → after: `L960-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L960-L962) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L960-L962)

```diff
-             joinDiscord: !!pk.j.getItem("DiscordPressed"),
-             newGo: nk.d,
-             ...(0, Ck.h)(kk.getMetricsCookies()),
+             joinDiscord: !!QF.g.getItem("DiscordPressed"),
+             newGo: CF.c,
+             ...(0, wF.f)(FF.getMetricsCookies()),
```

#### 138. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L965) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L965)

```diff
-             [xk.c]: String(!(0, ik.e)())
+             [ZF.d]: String(!(0, gF.d)())
```

#### 139. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L973)

```diff
-             deviceType: (0, gk.b)()
+             deviceType: (0, bF.c)()
```

#### 140. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L978) · [Before (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L978)

```diff
-           version: Hk.c,
+           version: pF.d,
```

#### 141. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L981` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L981) · [Before (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L981)

```diff
-           playSessionId: (0, lk.k)(mk),
+           playSessionId: (0, vF.g)(LF),
```

#### 142. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L984-L986` → after: `L984-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L984-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L984-L986) · [Before (L984-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L984-L986)

```diff
-           budgetBasis: (0, Pk.h)(),
-           utcOffsetMinutes: (0, Jk.g)(),
-           inputClass: (0, Ik.d)(),
+           budgetBasis: (0, RF.f)(),
+           utcOffsetMinutes: (0, uF.k)(),
+           inputClass: (0, fF.b)(),
```

#### 143. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L997-L998` → after: `L997-L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L997-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L997-L998) · [Before (L997-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L997-L998)

```diff
-       return null !== uk && (0, dk.rc)(uk) ? (wk.lobbyName = (0, Qk.i)(uk, (0, Qk.r)(mk), Gk), {
-         roomName: `classic_${Zk.f}`,
+       return null !== PF && (0, HF.rc)(PF) ? (DF.lobbyName = (0, EF.d)(PF, (0, EF.h)(LF), yF), {
+         roomName: `classic_${NF.g}`,
```

#### 144. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1006)

```diff
-   42107: (kk, mk, Gk) => {
+   42228: (FF, LF, yF) => {
```

#### 145. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1008) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1008)

```diff
-       e: () => hk
+       c: () => VF
```

#### 146. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1010) · [Before (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1010)

```diff
-     var Qk = Gk(1561);
+     var EF = yF(1616);
```

#### 147. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1028` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1028) · [Before (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1028)

```diff
-   9613: (kk, mk, Gk) => {
+   9547: (FF, LF, yF) => {
```

#### 148. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1030` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1030) · [Before (L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1030)

```diff
-       c: () => Jk,
+       d: () => uF,
```

#### 149. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1032-L1034` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1032-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1032-L1034) · [Before (L1032-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1032-L1034)

```diff
-       k: () => ck,
-       m: () => xk,
-       n: () => Hk
+       i: () => UF,
+       l: () => ZF,
+       m: () => pF
```

#### 150. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1039` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1039) · [Before (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1039)

```diff
-       return `${Qk}${kk}`
+       return `${EF}${FF}`
```

#### 151. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1055) · [Before (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1055)

```diff
-   42095: (kk, mk, Gk) => {
+   42223: (FF, LF, yF) => {
```

#### 152. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1057) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1057)

```diff
-       c: () => hk
+       e: () => VF
```

#### 153. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1059) · [Before (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1059)

```diff
-     var Qk = Gk(131);
+     var EF = yF(126);
```

#### 154. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1063` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/167.js#L1063) · [Before (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/167.js#L1063)

```diff
-       return null !== (mk = null === (Gk = (0, Qk.q)(kk)) || void 0 === Gk ? void 0 : Gk.defaultListedVariation) && void 0 !== mk ? mk : kk
+       return null !== (LF = null === (yF = (0, EF.s)(FF)) || void 0 === yF ? void 0 : yF.defaultListedVariation) && void 0 !== LF ? LF : FF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   9605: (kk, mk, Gk) => {
+   9539: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L6-L8)

```diff
-       d: () => xk,
-       e: () => hk,
-       i: () => ck
+       c: () => ZF,
+       g: () => VF,
+       k: () => UF
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L10)

```diff
-     var Qk = Gk(1104);
+     var EF = yF(1059);
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L46)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Qk.e(45e3, kk), this.slow = new Qk.e(8e3, (() => {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new EF.b(45e3, FF), this.slow = new EF.b(8e3, (() => {
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L67)

```diff
-   41412: (kk, mk, Gk) => {
+   41556: (FF, LF, yF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L69-L71` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L69-L71) · [Before (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L69-L71)

```diff
-       d: () => Qk,
-       f: () => hk,
-       h: () => ck
+       b: () => EF,
+       c: () => VF,
+       e: () => UF
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L80)

```diff
-   41686: (kk, mk, Gk) => {
+   41814: (FF, LF, yF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L85-L87` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L85-L87) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L85-L87)

```diff
-       m: () => xk,
-       q: () => dk,
-       r: () => Zk
+       n: () => ZF,
+       r: () => HF,
+       u: () => NF
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L89-L90) · [Before (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L89-L90)

```diff
-     var Qk = Gk(906);
-     const hk = 32 * Gk(41412).f,
+     var EF = yF(870);
+     const VF = 32 * yF(41556).c,
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L95)

```diff
-         const kk = Mk(Qk.f.maxChunkHorizAddDistance + 1, Qk.f.maxChunkVertAddDistance + 1);
+         const FF = AF(EF.g.maxChunkHorizAddDistance + 1, EF.g.maxChunkVertAddDistance + 1);
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L107-L108` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L107-L108) · [Before (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L107-L108)

```diff
-       let Gk = Qk.f.maxChunkHorizAddDistance,
-         hk = Qk.f.maxChunkVertAddDistance;
+       let yF = EF.g.maxChunkHorizAddDistance,
+         VF = EF.g.maxChunkVertAddDistance;
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L133)

```diff
-       return kk === mk ? ck + Qk * Qk <= kk * kk : kk > mk ? Math.abs(Qk) <= mk && ck + Qk * Qk <= kk * kk : ck <= kk * kk && ck + Qk * Qk <= mk * mk
+       return FF === LF ? UF + EF * EF <= FF * FF : FF > LF ? Math.abs(EF) <= LF && UF + EF * EF <= FF * FF : UF <= FF * FF && UF + EF * EF <= LF * LF
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L136)

```diff
-   41696: (kk, mk, Gk) => {
+   41823: (FF, LF, yF) => {
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L138-L140` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L138-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L138-L140) · [Before (L138-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L138-L140)

```diff
-       c: () => Ik,
-       j: () => Rk,
-       m: () => pk,
+       b: () => fF,
+       h: () => aF,
+       l: () => QF,
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L142)

```diff
-       u: () => nk
+       v: () => CF
```

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L144-L152` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L144-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L144-L152) · [Before (L144-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L144-L152)

```diff
-     var Qk = Gk(41412),
-       hk = Gk(41686);
-     const ck = 64 * Qk.d,
-       xk = 40 * Qk.f,
-       Hk = 36 * Qk.f,
-       Jk = 20 * Qk.f,
-       dk = 2 * Qk.f,
-       Zk = 5 * Qk.f,
-       jk = 3 * Qk.f;
+     var EF = yF(41556),
+       VF = yF(41814);
+     const UF = 64 * EF.b,
+       ZF = 40 * EF.c,
+       pF = 36 * EF.c,
+       uF = 20 * EF.c,
+       HF = 2 * EF.c,
+       NF = 5 * EF.c,
+       rF = 3 * EF.c;
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L161-L168` → after: `L161-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L161-L168) · [Before (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L161-L168)

```diff
-     const ek = 2 * Qk.f,
-       Xk = 4 * Qk.f,
-       Uk = 35 * Qk.f + ek + Xk,
-       gk = 6.5 * Qk.f,
-       lk = 132.5 * Qk.d;
- 
-     function pk(kk) {
-       const mk = gk + (0, hk.q)(kk) + kk * lk;
+     const JF = 2 * EF.c,
+       GF = 4 * EF.c,
+       eF = 35 * EF.c + JF + GF,
+       bF = 6.5 * EF.c,
+       vF = 132.5 * EF.b;
+ 
+     function QF(FF) {
+       const LF = bF + (0, VF.r)(FF) + FF * vF;
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L171)

```diff
-     pk(hk.d), Qk.f, Qk.f, Qk.f;
+     QF(VF.d), EF.c, EF.c, EF.c;
```

#### 19. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L182)

```diff
-       return kk >= hk.d ? qk : Ck
+       return FF >= VF.d ? MF : wF
```

#### 20. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L206)

```diff
-           Ej: mk,
+           br: LF,
```

#### 21. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L236) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L236)

```diff
-         return Lk(this.memory.memoryBytes(), kk, null !== (Gk = this.ceilingBytes) && void 0 !== Gk ? Gk : mk)
+         return qF(this.memory.memoryBytes(), FF, null !== (yF = this.ceilingBytes) && void 0 !== yF ? yF : LF)
```

#### 22. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L245)

```diff
-           ck = Math.max(mk + (this.ballastOn() ? Zk : 0), hk),
+           UF = Math.max(LF + (this.ballastOn() ? NF : 0), VF),
```

#### 23. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L249-L250` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L249-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L249-L250) · [Before (L249-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L249-L250)

```diff
-           const kk = "least" === xk ? `took ${hk} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${ck} bytes was refused at ${Qk} bytes; ${kk}`)
+           const FF = "least" === ZF ? `took ${VF} bytes instead` : "frames grow it in steps";
+           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${UF} bytes was refused at ${EF} bytes; ${FF}`)
```

#### 24. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L276)

```diff
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (mk = this.shedding.readDistanceInUse()) && void 0 !== mk ? mk : this.distanceInUse);
+           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (LF = this.shedding.readDistanceInUse()) && void 0 !== LF ? LF : this.distanceInUse);
```

#### 25. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L284) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L284)

```diff
-         this.noteWorker(`Mesh${kk}`, mk)
+         this.noteWorker(`Mesh${FF}`, LF)
```

#### 26. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L287)

```diff
-         this.workerGone(`Mesh${kk}`)
+         this.workerGone(`Mesh${FF}`)
```

#### 27. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L310-L311` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L310-L311) · [Before (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L310-L311)

```diff
-             wasmMemoryNow: `${(0,Qk.h)(Gk)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Gk / Qk.f))
+             wasmMemoryNow: `${(0,EF.e)(yF)} MiB`,
+             wasmMemoryMiB: String(Math.floor(yF / EF.c))
```

#### 28. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L318-L319` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L318-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L318-L319) · [Before (L318-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L318-L319)

```diff
-             mk = 0 === this.peakStoredChunks ? "-" : (kk / this.peakStoredChunks / Qk.d).toFixed(1);
-           hk.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${mk} KiB`
+             LF = 0 === this.peakStoredChunks ? "-" : (FF / this.peakStoredChunks / EF.b).toFixed(1);
+           VF.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${LF} KiB`
```

#### 29. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L324-L325) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L324-L325)

```diff
-           }] of this.workers) hk[`wasmMemory${Qk}`] = Tk(Hk) + (Jk ? " (gone)" : "");
-         const xk = null !== (kk = null === (mk = this.footprint) || void 0 === mk ? void 0 : mk.describe()) && void 0 !== kk ? kk : null;
+           }] of this.workers) VF[`wasmMemory${EF}`] = tF(pF) + (uF ? " (gone)" : "");
+         const ZF = null !== (FF = null === (LF = this.footprint) || void 0 === LF ? void 0 : LF.describe()) && void 0 !== FF ? FF : null;
```

#### 30. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L330-L331` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L330-L331) · [Before (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L330-L331)

```diff
-         let xk = (null !== (kk = null === (mk = this.main) || void 0 === mk ? void 0 : mk.reservesRefused) && void 0 !== kk ? kk : 0) + this.replacedRefusals.reserves,
-           Hk = (null !== (Gk = null === (hk = this.main) || void 0 === hk ? void 0 : hk.allocationsRefused) && void 0 !== Gk ? Gk : 0) + this.replacedRefusals.allocations;
+         let ZF = (null !== (FF = null === (LF = this.main) || void 0 === LF ? void 0 : LF.reservesRefused) && void 0 !== FF ? FF : 0) + this.replacedRefusals.reserves,
+           pF = (null !== (yF = null === (VF = this.main) || void 0 === VF ? void 0 : VF.allocationsRefused) && void 0 !== yF ? yF : 0) + this.replacedRefusals.allocations;
```

#### 31. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L337-L338` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L337-L338) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L337-L338)

```diff
-           wasmMainMiB: Number((0, Qk.h)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, Qk.h)(this.workersMemoryBytes())),
+           wasmMainMiB: Number((0, EF.e)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, EF.e)(this.workersMemoryBytes())),
```

#### 32. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L389) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L389)

```diff
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${kk}: frames grow on demand from here`)
+         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${FF}: frames grow on demand from here`)
```

#### 33. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L402)

```diff
-         mk.Ej(kk, Qk, this.details())
+         LF.br(FF, EF, this.details())
```

#### 34. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L415-L416` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/168.js#L415-L416) · [Before (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/168.js#L415-L416)

```diff
-       const mk = (kk, mk) => `${kk}/${(0,Qk.h)(mk)}`;
-       return `memory ${(0,Qk.h)(kk.memoryBytes)} live ${(0,Qk.h)(kk.liveBytes)} peak ${(0,Qk.h)(kk.peakLiveBytes)} unused ${(0,Qk.h)(kk.unusedBytes)} ceiling ${(0,Qk.h)(kk.ceilingBytes)} MiB; grows upFront ${mk(kk.grows.upFront,kk.grownBytes.upFront)} ahead ${mk(kk.grows.ahead,kk … [truncated]
+       const LF = (FF, LF) => `${FF}/${(0,EF.e)(LF)}`;
+       return `memory ${(0,EF.e)(FF.memoryBytes)} live ${(0,EF.e)(FF.liveBytes)} peak ${(0,EF.e)(FF.peakLiveBytes)} unused ${(0,EF.e)(FF.unusedBytes)} ceiling ${(0,EF.e)(FF.ceilingBytes)} MiB; grows upFront ${LF(FF.grows.upFront,FF.grownBytes.upFront)} ahead ${LF(FF.grows.ahead,FF … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   43027: (kk, mk, Gk) => {
+   43131: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L8)

```diff
-     var Qk = Gk(9621);
+     var EF = yF(9551);
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L13)

```diff
-       const hk = null !== (Gk = null === (Qk = /^\/\/ ?(.*)$/m.exec(mk)) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : "";
+       const VF = null !== (yF = null === (EF = /^\/\/ ?(.*)$/m.exec(LF)) || void 0 === EF ? void 0 : EF[1]) && void 0 !== yF ? yF : "";
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L44)

```diff
-           Jk = null !== (hk = mk.get(Hk)) && void 0 !== hk ? hk : new Map;
+           uF = null !== (VF = LF.get(pF)) && void 0 !== VF ? VF : new Map;
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L53-L54) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L53-L54)

```diff
-               name: hk && null !== (Gk = JSON.parse(hk).name) && void 0 !== Gk ? Gk : kk,
-               fileName: `${kk}.zip`,
+               name: VF && null !== (yF = JSON.parse(VF).name) && void 0 !== yF ? yF : FF,
+               fileName: `${FF}.zip`,
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L57) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L57)

```diff
-                 const Gk = (0, Qk.b)([...mk].map((mk => {
+                 const yF = (0, EF.d)([...LF].map((LF => {
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L60)

```diff
-                     name: `${kk}/${Gk}`,
+                     name: `${FF}/${yF}`,
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L79)

```diff
-     const dk = Gk(43031);
+     const HF = yF(43136);
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L85)

```diff
-   9621: (kk, mk, Gk) => {
+   9551: (FF, LF, yF) => {
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L87)

```diff
-       b: () => ck
+       d: () => UF
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L132)

```diff
-   43031: (kk, mk, Gk) => {
+   43136: (FF, LF, yF) => {
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L134-L180` → after: `L134-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L134-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L134-L180) · [Before (L134-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L134-L180)

```diff
-       "./bloxd-api.wgsl": 7728,
-       "./clouds/clouds.wgsl": 43040,
-       "./clouds/pack.json": 43043,
-       "./clouds/pack.wgsl": 43045,
-       "./crack/pack.json": 43054,
-       "./crack/pack.wgsl": 43063,
-       "./default/pack.json": 43072,
-       "./default/pack.wgsl": 7743,
-       "./dissolve/pack.json": 43080,
-       "./dissolve/pack.wgsl": 43084,
-       "./invert/pack.json": 43086,
-       "./invert/pack.wgsl": 43093,
-       "./preset_high/clouds.wgsl": 43099,
-       "./preset_high/common.wgsl": 43104,
-       "./preset_high/foam.wgsl": 43112,
-       "./preset_high/ice.wgsl": 43114,
- ... (31 more removed lines; see GitHub link above)
+       "./bloxd-api.wgsl": 7701,
+       "./clouds/clouds.wgsl": 43138,
+       "./clouds/pack.json": 43144,
+       "./clouds/pack.wgsl": 43150,
+       "./crack/pack.json": 43157,
+       "./crack/pack.wgsl": 43159,
+       "./default/pack.json": 43165,
+       "./default/pack.wgsl": 7709,
+       "./dissolve/pack.json": 43168,
+       "./dissolve/pack.wgsl": 43170,
+       "./invert/pack.json": 43173,
+       "./invert/pack.wgsl": 43179,
+       "./preset_high/clouds.wgsl": 43184,
+       "./preset_high/common.wgsl": 43188,
+       "./preset_high/foam.wgsl": 43195,
+       "./preset_high/ice.wgsl": 43197,
+ ... (31 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L197)

```diff
-     }, hk.resolve = ck, kk.exports = hk, hk.id = 43031
+     }, VF.resolve = UF, FF.exports = VF, VF.id = 43136
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L199)

```diff
-   43040: kk => {
+   43138: FF => {
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L202)

```diff
-   43043: kk => {
+   43144: FF => {
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L205)

```diff
-   43045: kk => {
+   43150: FF => {
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L208)

```diff
-   43054: kk => {
+   43157: FF => {
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L211) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L211)

```diff
-   43063: kk => {
+   43159: FF => {
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L214) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L214)

```diff
-   43072: kk => {
+   43165: FF => {
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L217) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L217)

```diff
-   43080: kk => {
+   43168: FF => {
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L220) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L220)

```diff
-   43084: kk => {
+   43170: FF => {
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L223)

```diff
-   43086: kk => {
+   43173: FF => {
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L226) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L226)

```diff
-   43093: kk => {
+   43179: FF => {
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L229)

```diff
-   43099: kk => {
+   43184: FF => {
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L232)

```diff
-   43104: kk => {
+   43188: FF => {
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L235)

```diff
-   43112: kk => {
+   43195: FF => {
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L238) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L238)

```diff
-   43114: kk => {
+   43197: FF => {
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L241)

```diff
-   43119: kk => {
+   43200: FF => {
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L244)

```diff
-   43126: kk => {
+   43207: FF => {
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L247) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L247)

```diff
-   43128: kk => {
+   43209: FF => {
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L250) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L250)

```diff
-   43134: kk => {
+   43217: FF => {
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L253)

```diff
-   43140: kk => {
+   43223: FF => {
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L256)

```diff
-   43144: kk => {
+   43225: FF => {
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L259) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L259)

```diff
-   43151: kk => {
+   43232: FF => {
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L262)

```diff
-   43153: kk => {
+   43240: FF => {
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L265)

```diff
-   43156: kk => {
+   43247: FF => {
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L268)

```diff
-   43158: kk => {
+   43249: FF => {
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L271) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L271)

```diff
-   43166: kk => {
+   43257: FF => {
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L274) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L274)

```diff
-   43173: kk => {
+   43260: FF => {
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L277)

```diff
-   43176: kk => {
+   43266: FF => {
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L280) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L280)

```diff
-   43185: kk => {
+   43273: FF => {
```

#### 42. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L283)

```diff
-   43187: kk => {
+   43279: FF => {
```

#### 43. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L286) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L286)

```diff
-   43193: kk => {
+   43281: FF => {
```

#### 44. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L289)

```diff
-   43198: kk => {
+   43290: FF => {
```

#### 45. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L292)

```diff
-   43207: kk => {
+   43294: FF => {
```

#### 46. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L295) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L295)

```diff
-   43216: kk => {
+   43296: FF => {
```

#### 47. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L298)

```diff
-   43222: kk => {
+   43299: FF => {
```

#### 48. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L301) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L301)

```diff
-   43228: kk => {
+   43305: FF => {
```

#### 49. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L304) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L304)

```diff
-   43235: kk => {
+   43314: FF => {
```

#### 50. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L307)

```diff
-   43237: kk => {
+   43323: FF => {
```

#### 51. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L310)

```diff
-   43244: kk => {
+   43330: FF => {
```

#### 52. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L313) · [Before (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L313)

```diff
-   43248: kk => {
+   43335: FF => {
```

#### 53. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L316) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L316)

```diff
-   43256: kk => {
+   43339: FF => {
```

#### 54. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L319)

```diff
-   43263: kk => {
+   43341: FF => {
```

#### 55. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L322)

```diff
-   43269: kk => {
+   43343: FF => {
```

#### 56. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L325) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L325)

```diff
-   43278: kk => {
+   43348: FF => {
```

#### 57. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/169.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/169.js#L328)

```diff
-   43285: kk => {
+   43353: FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (195 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   13320: (kk, mk, Gk) => {
+   13281: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L6)

```diff
-       d: () => qk
+       c: () => MF
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L8-L10)

```diff
-     var Qk = Gk(1500),
-       hk = Gk(1288),
-       ck = Gk(1291),
+     var EF = yF(1546),
+       VF = yF(1295),
+       UF = yF(1302),
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L12-L22) · [Before (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L12-L22)

```diff
-       Hk = Gk(68),
-       Jk = Gk(1958),
-       dk = Gk(4999),
-       Zk = Gk(1424),
-       jk = Gk(4002),
-       Mk = Gk(1922),
-       nk = Gk(4925),
-       ek = Gk(4639),
-       Xk = Gk(5066),
-       Uk = Gk(1355),
-       gk = Gk(1322);
+       pF = yF(70),
+       uF = yF(1984),
+       HF = yF(4963),
+       NF = yF(1469),
+       rF = yF(3966),
+       AF = yF(1945),
+       CF = yF(4887),
+       JF = yF(4633),
+       GF = yF(5022),
+       eF = yF(1374),
+       bF = yF(1343);
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L35)

```diff
-       } = (0, Zk.F)(), Pk = hk.h[Gk], [Lk, ik] = (0, Hk.useState)((() => Date.now() >= Pk.endsAt.getTime())), [Ik, Tk] = (0, Hk.useState)("overall"), vk = function(kk, mk) {
+       } = (0, NF.H)(), RF = VF.f[yF], [qF, gF] = (0, pF.useState)((() => Date.now() >= RF.endsAt.getTime())), [fF, tF] = (0, pF.useState)("overall"), XF = function(FF, LF) {
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L39)

```diff
-         } = (0, Uk.b)(), hk = `${kk}:${mk}`, [ck, xk] = (0, Hk.useState)({
+         } = (0, eF.e)(), VF = `${FF}:${LF}`, [UF, ZF] = (0, pF.useState)({
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L62)

```diff
-               Hk || xk((kk => kk.requestKey === hk && "loaded" === kk.leaderboard.status ? kk : {
+               pF || ZF((FF => FF.requestKey === VF && "loaded" === FF.leaderboard.status ? FF : {
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L107) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L107)

```diff
-       }(vk), Dk = jk.g[`profileEffect_${Pk.prizePack}`], ak = Dk ? null : (0, dk.b)(Pk.prizePack);
+       }(XF), nF = rF.g[`profileEffect_${RF.prizePack}`], IF = nF ? null : (0, HF.c)(RF.prizePack);
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L110)

```diff
-         Ek = null !== (mk = null === wk || void 0 === wk ? void 0 : wk.entries) && void 0 !== mk ? mk : null,
+         WF = null !== (LF = null === DF || void 0 === DF ? void 0 : DF.entries) && void 0 !== LF ? LF : null,
```

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L116)

```diff
-         children: (0, gk.jsxs)(Qk.c, {
+         children: (0, bF.jsxs)(EF.d, {
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L131)

```diff
-                 children: [Rk("gameEvents:endsIn"), (0, gk.jsx)(ek.c, {
+                 children: [aF("gameEvents:endsIn"), (0, bF.jsx)(JF.d, {
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L177)

```diff
-               }), (0, gk.jsx)(Xk.d, {
+               }), (0, bF.jsx)(GF.b, {
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L179)

```diff
-                 options: hk.e.map((kk => ({
+                 options: VF.d.map((FF => ({
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L181)

```diff
-                   label: Rk(`gameEvents:${kk}Scope`)
+                   label: aF(`gameEvents:${FF}Scope`)
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L188)

```diff
-               children: (0, gk.jsx)(Mk.b, {})
+               children: (0, bF.jsx)(AF.c, {})
```

#### 16. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L209) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L209)

```diff
-                     children: (0, gk.jsx)(nk.f, {
+                     children: (0, bF.jsx)(CF.i, {
```

#### 17. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L252) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L252)

```diff
-       } = (0, Zk.F)(), hk = null !== Gk && mk.prizeGoals.some(((kk, mk) => Gk[mk] >= kk.target));
+       } = (0, NF.H)(), VF = null !== yF && LF.prizeGoals.some(((FF, LF) => yF[LF] >= FF.target));
```

#### 18. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L279) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L279)

```diff
-                       width: (null !== hk && void 0 !== hk ? hk : 0) / kk.target * 100 + "%"
+                       width: (null !== VF && void 0 !== VF ? VF : 0) / FF.target * 100 + "%"
```

#### 19. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L293)

```diff
-   13314: (kk, mk, Gk) => {
+   13275: (FF, LF, yF) => {
```

#### 20. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L297-L308` → after: `L297-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L297-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L297-L308) · [Before (L297-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L297-L308)

```diff
-     var Qk = Gk(1500),
-       hk = Gk(439),
-       ck = Gk(5240),
-       xk = Gk(5189),
-       Hk = Gk(5259),
-       Jk = Gk(6507),
-       dk = Gk(1424),
-       Zk = Gk(39),
-       jk = Gk(2300),
-       Mk = Gk(1770),
-       nk = Gk(1913),
-       ek = Gk(1291),
+     var EF = yF(1546),
+       VF = yF(430),
+       UF = yF(5181),
+       ZF = yF(5126),
+       pF = yF(5199),
+       uF = yF(6500),
+       HF = yF(1469),
+       NF = yF(36),
+       rF = yF(2378),
+       AF = yF(1803),
+       CF = yF(1936),
+       JF = yF(1302),
```

#### 21. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L310-L311` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L310-L311) · [Before (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L310-L311)

```diff
-       Uk = Gk(2214),
-       gk = Gk(68),
+       eF = yF(2289),
+       bF = yF(70),
```

#### 22. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L313-L329` → after: `L313-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L313-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L313-L329) · [Before (L313-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L313-L329)

```diff
-       pk = Gk(3087),
-       qk = Gk(128),
-       Ck = Gk(2077),
-       Rk = Gk(1355),
-       Pk = Gk(6113),
-       Lk = Gk(6983),
-       ik = Gk(4639),
-       Ik = Gk(2548),
-       Tk = Gk(6487),
-       vk = Gk(13320),
-       Sk = Gk(2010),
-       uk = Gk(2054),
-       Dk = Gk(1274),
-       ak = Gk(1114),
-       wk = Gk(1186),
-       Ek = Gk(6471),
- ... (1 more removed lines; see GitHub link above)
+       QF = yF(3104),
+       MF = yF(120),
+       wF = yF(2134),
+       aF = yF(1374),
+       RF = yF(6114),
+       qF = yF(7023),
+       gF = yF(4633),
+       fF = yF(2597),
+       tF = yF(6477),
+       XF = yF(13281),
+       kF = yF(2045),
+       PF = yF(2105),
+       nF = yF(1290),
+       IF = yF(1084),
+       DF = yF(1182),
+       WF = yF(6469),
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L335) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L335)

```diff
-       const Gk = (0, Sk.C)(mk),
+       const yF = (0, kF.E)(LF),
```

#### 24. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L340) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L340)

```diff
-           return Promise.all([(0, uk.h)(Gk), (0, ak.d)()]).then((mk => {
+           return Promise.all([(0, PF.h)(yF), (0, IF.f)()]).then((LF => {
```

#### 25. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L344) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L344)

```diff
-             console.error(`Failed to load the page copy for ${Gk.name}`, kk)
+             console.error(`Failed to load the page copy for ${yF.name}`, FF)
```

#### 26. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L349-L351` → after: `L349-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L349-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L349-L351) · [Before (L349-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L349-L351)

```diff
-       const ck = (0, uk.d)(Qk),
-         xk = new Set((0, Dk.d)((0, wk.s)()).map((kk => (0, Sk.s)(kk)))),
-         Hk = Qk.similarGames.filter((kk => xk.has((0, Sk.s)(kk))));
+       const UF = (0, PF.f)(EF),
+         ZF = new Set((0, nF.d)((0, DF.o)()).map((FF => (0, kF.u)(FF)))),
+         pF = EF.similarGames.filter((FF => ZF.has((0, kF.u)(FF))));
```

#### 27. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L413) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L413)

```diff
-                 children: (0, Yk.jsx)(Ek.c, {
+                 children: (0, KF.jsx)(WF.g, {
```

#### 28. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L428-L457` → after: `L428-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L428-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L428-L457) · [Before (L428-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L428-L457)

```diff
-     var Kk = Gk(1922),
-       bk = Gk(1807),
-       tk = Gk(110),
-       Bk = Gk(1958),
-       Nk = Gk(1362),
-       Wk = Gk(7187),
-       Vk = Gk(2163),
-       zk = Gk(1991),
-       Ak = Gk(1976),
-       yk = Gk(2068),
-       Fk = Gk(1301),
-       fk = Gk(1757),
-       rk = Gk(3061),
-       sk = Gk(4925),
-       km = Gk(763),
-       mm = Gk(757),
- ... (14 more removed lines; see GitHub link above)
+     var mF = yF(1945),
+       hF = yF(1824),
+       zF = yF(104),
+       BF = yF(1984),
+       oF = yF(1379),
+       sF = yF(7178),
+       SF = yF(2224),
+       lF = yF(2014),
+       OF = yF(2001),
+       jF = yF(2129),
+       YF = yF(1317),
+       xF = yF(1789),
+       TF = yF(3070),
+       iF = yF(4887),
+       dF = yF(725),
+       FL = yF(713),
+ ... (14 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L464-L465)

```diff
-       const Qk = null === mk ? null : (0, xk.c)(mk, "small"),
-         hk = (0, ck.e)(null !== Qk && void 0 !== Qk ? Qk : xk.n);
+       const EF = null === LF ? null : (0, ZF.e)(LF, "small"),
+         VF = (0, UF.e)(null !== EF && void 0 !== EF ? EF : ZF.q);
```

#### 30. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L470) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L470)

```diff
-         children: (0, Yk.jsx)(bk.c, {
+         children: (0, KF.jsx)(hF.b, {
```

#### 31. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L474-L475` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L474-L475) · [Before (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L474-L475)

```diff
-         className: Xk()("FeaturedGamesPopupSlotThumbnail", Jk.f),
-         style: (0, Jk.d)(hk),
+         className: GF()("FeaturedGamesPopupSlotThumbnail", uF.g),
+         style: (0, uF.e)(VF),
```

#### 32. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L478) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L478)

```diff
-         children: (0, Yk.jsx)(Jk.b, {
+         children: (0, KF.jsx)(uF.d, {
```

#### 33. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L491)

```diff
-       } = (0, Rk.b)(), ck = (0, em.b)(), [xk, Hk] = (0, gk.useState)(null), [Jk, dk] = (0, gk.useState)(null), [Zk, jk] = (0, gk.useState)(!1), Mk = (0, gk.useCallback)((() => {
+       } = (0, aF.e)(), UF = (0, CL.c)(), [ZF, pF] = (0, bF.useState)(null), [uF, HF] = (0, bF.useState)(null), [NF, rF] = (0, bF.useState)(!1), AF = (0, bF.useCallback)((() => {
```

#### 34. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L512) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L512)

```diff
-         children: [(0, Yk.jsx)(Xm.d, {
+         children: [(0, KF.jsx)(JL.e, {
```

#### 35. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L518` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L518) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L518)

```diff
-           children: (0, Yk.jsx)(Kk.b, {})
+           children: (0, KF.jsx)(mF.c, {})
```

#### 36. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L530)

```diff
-                 } = hk.W[kk.slotId];
+                 } = VF.T[FF.slotId];
```

#### 37. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L540)

```diff
-                     children: [(0, hk.Bb)(ck), " \xb7 position", " ", (0, hk.Y)(kk.slotId, hk.jc) + 1, " of", " ", (0, hk.ic)(ck, hk.jc)]
+                     children: [(0, VF.Ab)(UF), " \xb7 position", " ", (0, VF.V)(FF.slotId, VF.ec) + 1, " of", " ", (0, VF.ac)(UF, VF.ec)]
```

#### 38. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L549) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L549)

```diff
-                     children: [(0, Yk.jsx)(bk.c, {
+                     children: [(0, KF.jsx)(hF.b, {
```

#### 39. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L555) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L555)

```diff
-                   children: [Qk && (0, Yk.jsxs)(nk.p, {
+                   children: [EF && (0, KF.jsxs)(CF.l, {
```

#### 40. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L561)

```diff
-                     children: [(0, Yk.jsx)(bk.c, {
+                     children: [(0, KF.jsx)(hF.b, {
```

#### 41. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L564)

```diff
-                   }), !Qk && !Gk && (0, Yk.jsxs)(nk.ab, {
+                   }), !EF && !yF && (0, KF.jsxs)(CF.R, {
```

#### 42. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L570) · [Before (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L570)

```diff
-                     children: [(0, Yk.jsx)(bk.c, {
+                     children: [(0, KF.jsx)(hF.b, {
```

#### 43. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L573) · [Before (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L573)

```diff
-                   }), !Qk && (0, Yk.jsxs)(nk.S, {
+                   }), !EF && (0, KF.jsxs)(CF.I, {
```

#### 44. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L579) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L579)

```diff
-                     children: [(0, Yk.jsx)(bk.c, {
+                     children: [(0, KF.jsx)(hF.b, {
```

#### 45. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L593-L594` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L593-L594) · [Before (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L593-L594)

```diff
-     var lm = Gk(7296),
-       pm = Gk(7030);
+     var bL = yF(7284),
+       vL = yF(7058);
```

#### 46. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L609) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L609)

```diff
-         return (0, ak.d)().then((() => {
+         return (0, IF.f)().then((() => {
```

#### 47. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L623-L632` → after: `L623-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L623-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L623-L632) · [Before (L623-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L623-L632)

```diff
-     var Rm = Gk(7039),
-       Pm = Gk(7055),
-       Lm = Gk(7008),
-       im = Gk(2095),
-       Im = Gk(7225),
-       Tm = Gk(3083),
-       Sm = Gk(1247),
-       um = Gk(2122);
-     var Dm = Gk(13102);
-     var am = Gk(133);
+     var aL = yF(7063),
+       RL = yF(7071),
+       qL = yF(7038),
+       gL = yF(2160),
+       fL = yF(7217),
+       tL = yF(3096),
+       XL = yF(1255),
+       kL = yF(2184);
+     var PL = yF(13084);
+     var nL = yF(130);
```

#### 48. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L634)

```diff
-       skyblock: [Gk(13324).d]
+       skyblock: [yF(13290).e]
```

#### 49. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L636) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L636)

```diff
-     var Em = Gk(745);
+     var DL = yF(698);
```

#### 50. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L639) · [Before (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L639)

```diff
-       backgroundImage: xk.n,
+       backgroundImage: ZF.q,
```

#### 51. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L656) · [Before (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L656)

```diff
-       const Gk = Zm.i[kk.schematicId];
+       const yF = HL.j[FF.schematicId];
```

#### 52. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L659) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L659)

```diff
-         backgroundImage: (0, xk.c)(kk, "large"),
+         backgroundImage: (0, ZF.e)(FF, "large"),
```

#### 53. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L678)

```diff
-       return null !== (mk = null !== (Gk = (0, am.k)() ? function(kk) {
+       return null !== (LF = null !== (yF = (0, nL.j)() ? function(FF) {
```

#### 54. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L680)

```diff
-           const Qk = [mk, ...Gk.map((kk => (0, Gm.Ab)(mk, kk)))];
+           const EF = [LF, ...yF.map((FF => (0, LL.zb)(LF, FF)))];
```

#### 55. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L684)

```diff
-       }(kk) : null) && void 0 !== Gk ? Gk : null === (Qk = Zm.e[kk]) || void 0 === Qk ? void 0 : Qk.listedVariations) && void 0 !== mk ? mk : null
+       }(FF) : null) && void 0 !== yF ? yF : null === (EF = HL.b[FF]) || void 0 === EF ? void 0 : EF.listedVariations) && void 0 !== LF ? LF : null
```

#### 56. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L686) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L686)

```diff
-     const bm = (0, jm.e)() ? (0, gk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(295)]).then((() => Gk(44382))))) : null;
+     const mL = (0, NL.b)() ? (0, bF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(316), yF.e(295)]).then((() => yF(44481))))) : null;
```

#### 57. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L691-L692` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L691-L692) · [Before (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L691-L692)

```diff
-       } = (0, zk.v)();
-       if ((0, gk.useEffect)(im.m, []), kk && (0, km.o)(kk)) return (0, Yk.jsx)(Bm, {
+       } = (0, lF.s)();
+       if ((0, bF.useEffect)(gL.t, []), FF && (0, dF.n)(FF)) return (0, KF.jsx)(zL, {
```

#### 58. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L695) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L695)

```diff
-       const mk = kk && (0, mm.j)(kk) ? kk : "firstParty";
+       const LF = FF && (0, FL.e)(FF) ? FF : "firstParty";
```

#### 59. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L705)

```diff
-       } = (0, dk.F)(), {
+       } = (0, HF.H)(), {
```

#### 60. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L708)

```diff
-       } = (0, Rk.b)(), ck = (0, gk.useMemo)((() => (0, Vk.g)(mk)), [mk]);
+       } = (0, aF.e)(), UF = (0, bF.useMemo)((() => (0, SF.h)(LF)), [LF]);
```

#### 61. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L713) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L713)

```diff
-           null === (0, Bk.g)(kk) && console.error(`Failed to get the custom game ${ck.schematicId}`, kk), (0, Vk.c)(mk)
+           null === (0, BF.e)(FF) && console.error(`Failed to get the custom game ${UF.schematicId}`, FF), (0, SF.g)(LF)
```

#### 62. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L726-L727` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L726-L727) · [Before (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L726-L727)

```diff
-           const hk = null !== (0, Bk.g)(Qk);
-           hk || console.error(`Failed to find the custom game with urlId ${mk}`, Qk), kk && (hk ? Nm(Gk, null) : (0, Ak.navigateToHomePage)())
+           const VF = null !== (0, BF.e)(EF);
+           VF || console.error(`Failed to find the custom game with urlId ${LF}`, EF), FF && (VF ? BL(yF, null) : (0, OF.navigateToHomePage)())
```

#### 63. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L732-L734` → after: `L732-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L732-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L732-L734) · [Before (L732-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L732-L734)

```diff
-       const Zk = null !== ck && void 0 !== ck ? ck : (null === xk || void 0 === xk ? void 0 : xk.urlId) === mk ? xk.game : null;
-       return null === Zk ? (0, Yk.jsx)(Kk.b, {}) : Jk ? (0, Yk.jsx)(Wm, {
-         gameNameWithVariation: (0, mm.A)(Zk.schematicId),
+       const NF = null !== UF && void 0 !== UF ? UF : (null === ZF || void 0 === ZF ? void 0 : ZF.urlId) === LF ? ZF.game : null;
+       return null === NF ? (0, KF.jsx)(mF.c, {}) : uF ? (0, KF.jsx)(oL, {
+         gameNameWithVariation: (0, FL.s)(NF.schematicId),
```

#### 64. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L740) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L740)

```diff
-       (0, Ak.navigateToHomePage)(), (0, Dm.h)(kk, mk)
+       (0, OF.navigateToHomePage)(), (0, PL.g)(FF, LF)
```

#### 65. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L751) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L751)

```diff
-       } = (0, dk.F)();
+       } = (0, HF.H)();
```

#### 66. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L753) · [Before (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L753)

```diff
-       const Wk = (0, Jm.q)(),
+       const sF = (0, pL.n)(),
```

#### 67. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L757-L758` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L757-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L757-L758) · [Before (L757-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L757-L758)

```diff
-         } = (0, Rk.b)(),
-         km = (0, Lm.h)(),
+         } = (0, aF.e)(),
+         dF = (0, qL.f)(),
```

#### 68. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L760) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L760)

```diff
-         em = (0, zk.v)(),
+         CL = (0, lF.s)(),
```

#### 69. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L770-L771` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L770-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L770-L771) · [Before (L770-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L770-L771)

```diff
-             const hk = Zk.j.getItem((0, pk.o)(kk));
-             return hk && Qk.includes(hk) ? hk : null !== (mk = null === (Gk = Zm.e[kk]) || void 0 === Gk ? void 0 : Gk.defaultListedVariation) && void 0 !== mk ? mk : Qk[0]
+             const VF = NF.g.getItem((0, QF.k)(FF));
+             return VF && EF.includes(VF) ? VF : null !== (LF = null === (yF = HL.b[FF]) || void 0 === yF ? void 0 : yF.defaultListedVariation) && void 0 !== LF ? LF : EF[0]
```

#### 70. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L773) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L773)

```diff
-           return kk === Um.gameNameWithVariation ? Um : {
+           return FF === GL.gameNameWithVariation ? GL : {
```

#### 71. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L780) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L780)

```diff
-         qm.gameNameWithVariation !== kk && kk !== (0, Gm.Cb)(kk) && jm((0, Sk.w)(qm.gameNameWithVariation), {
+         QL.gameNameWithVariation !== FF && FF !== (0, LL.Cb)(FF) && NL((0, kF.y)(QL.gameNameWithVariation), {
```

#### 72. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/170.js#L784) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/170.js#L784)

```diff
-       const Cm = (0, Tm.p)({
+       const ML = (0, tL.q)({
```
