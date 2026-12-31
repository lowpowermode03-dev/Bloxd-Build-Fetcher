# Changed — Bundle Modifications Report (Part 115 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `115 / 210` (**230** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 114](part-114.md) · [Part 116 →](part-116.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (1994 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1629. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25764-L25774` → after: `L27101-L27111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27101-L27111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27101-L27111) · [Before (L25764-L25774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25764-L25774)

```diff
-                     function Op(mm) {
-                       let {
-                         note: xm,
-                         t: Qm
-                       } = mm;
-                       return (0, Gm.jsxs)("span", {
-                         className: "StudioAiBumpNote",
-                         title: `${Qm("Worked out by Studio from your code")}:\n${xm.hint}`,
-                         children: ["(", xm.text, ")"]
-                       })
-                     }
+                       function Vo(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiBumpNote",
+                           title: `${aU("Worked out by Studio from your code")}:\n${pU.hint}`,
+                           children: ["(", pU.text, ")"]
+                         })
+                       }
```

#### 1630. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25776-L25818` → after: `L27113-L27165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27113-L27165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27113-L27165) · [Before (L25776-L25818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25776-L25818)

```diff
-                     function np(mm, xm, Qm) {
-                       const am = [],
-                         Xm = function(mm, xm) {
-                           const {
-                             t: Qm,
-                             itemNames: am
-                           } = xm, Xm = OJ(mm, xm.goodStages).map((mm => ({
-                             ...mm,
-                             className: "StudioAiOverstatement",
-                             title: Qm("Studio's numbers say otherwise")
-                           }))), Om = null === am ? [] : FJ(mm, am.bloxd, am.game).map((mm => ({
-                             start: mm.start,
-                             end: mm.end,
-                             className: "StudioAiUnknownItem",
-                             title: xp(mm, Qm)
-                           }))), nm = [];
- ... (27 more removed lines; see GitHub link above)
+                       function bo(UU, pU, aU) {
+                         const EU = [],
+                           cU = vo(UU, aU),
+                           XU = null === aU.constantDirections ? [] : Sv(UU, aU.constantDirections);
+                         let dU = 0;
+                         const HU = UU => {
+                             for (; dU < XU.length && XU[dU].end <= UU; dU++) EU.push(" ", (0, xU.jsx)(Ko, {
+                               note: XU[dU],
+                               t: aU.t
+                             }, `${pU}-note-${dU}`))
+                           },
+                           sU = (sU, hU) => {
+                             let DU = sU;
+                             for (; DU < hU;) {
+                               var vU, AU;
+                               const sU = Math.min(hU, Math.max(DU, null !== (vU = null === (AU = XU[dU]) || void 0 === AU ? void 0 : AU.end) && void 0 !== vU ? vU : hU));
+ ... (37 more added lines; see GitHub link above)
```

#### 1631. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25820-L25854` → after: `L27167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27167) · [Before (L25820-L25854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25820-L25854)

```diff
-                         };
-                       let cm = 0;
-                       for (const Fm of mm.matchAll(Td.d)) {
-                         Fm.index > cm && Ym(cm, Fm.index);
-                         const [, Om, nm, bm, Vm, Dm, um] = Fm, Pm = `${xm}-${Fm.index}`, tm = mm.slice(0, Fm.index);
-                         if (void 0 !== Om) am.push((0, Td.e)(Om, nm));
-                         else if (void 0 !== bm || void 0 !== Vm) {
-                           var Km;
-                           am.push((0, Gm.jsx)("strong", {
-                             children: ap(null !== (Km = null !== bm && void 0 !== bm ? bm : Vm) && void 0 !== Km ? Km : "", tm, Fm.index + 2, Pm, Qm, Xm)
-                           }, Pm))
-                         } else if (void 0 !== Dm) am.push((0, Gm.jsx)("em", {
-                           children: ap(Dm, tm, Fm.index + 1, Pm, Qm, Xm)
-                         }, Pm));
-                         else {
-                           const mm = Xm.find((mm => {
- ... (19 more removed lines; see GitHub link above)
+                           hU = nU.index + nU[0].length, HU(hU)
```

#### 1632. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25856` → after: `L27169-L27170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27169-L27170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27169-L27170) · [Before (L25856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25856)

```diff
-                         cm = Fm.index + Fm[0].length, gm(cm)
+                         var vU, AU;
+                         return sU(hU, UU.length), EU
```

#### 1633. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25862-L25881` → after: `L27173-L27193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27173-L27193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27173-L27193) · [Before (L25862-L25881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25862-L25881)

```diff
-                     function gp(mm) {
-                       let {
-                         link: xm,
-                         context: Qm,
-                         selection: am = null
-                       } = mm;
-                       const {
-                         onOpenStat: Xm,
-                         days: Om,
-                         t: nm
-                       } = Qm, gm = nm(xm.labelKey, {
-                         days: Om
-                       }), Ym = Qm.isKid ? qT[xm.key] : void 0, cm = (0, Gm.jsxs)(Gm.Fragment, {
-                         children: [(0, Gm.jsx)(Am.d, {
-                           name: xm.icon,
-                           "aria-hidden": !0
- ... (4 more removed lines; see GitHub link above)
+                       function Co(UU) {
+                         let {
+                           link: pU,
+                           context: aU,
+                           selection: EU = null
+                         } = UU;
+                         const {
+                           onOpenStat: cU,
+                           days: XU,
+                           t: dU
+                         } = aU, HU = dU(pU.labelKey, {
+                           days: XU
+                         }), sU = aU.isKid ? su[pU.key] : void 0, hU = (0, xU.jsxs)(xU.Fragment, {
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: pU.icon,
+                             "aria-hidden": !0
+ ... (5 more added lines; see GitHub link above)
```

#### 1634. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25883-L25901` → after: `L27195-L27212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27195-L27212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27195-L27212) · [Before (L25883-L25901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25883-L25901)

```diff
-                         })]
-                       });
-                       return void 0 === Xm ? (0, Gm.jsx)("span", {
-                         className: "StudioAiStatChip",
-                         children: cm
-                       }) : (0, Gm.jsx)("button", {
-                         type: "button",
-                         className: "StudioAiStatChip",
-                         onClick: () => {
-                           Xm(xm.key, am)
-                         },
-                         children: cm
-                       })
-                     }
-                     const Yp = /`([^`]+)`/g,
-                       vp = /^-?\d[\d,]*(?:\.\d+)?$/,
- ... (3 more removed lines; see GitHub link above)
+                         });
+                         return void 0 === cU ? (0, xU.jsx)("span", {
+                           className: "StudioAiStatChip",
+                           children: hU
+                         }) : (0, xU.jsx)("button", {
+                           type: "button",
+                           className: "StudioAiStatChip",
+                           onClick: () => {
+                             cU(pU.key, EU)
+                           },
+                           children: hU
+                         })
+                       }
+                       const ro = /`([^`]+)`/g,
+                         To = /^-?\d[\d,]*(?:\.\d+)?$/,
+                         fo = "\ue000",
+ ... (2 more added lines; see GitHub link above)
```

#### 1635. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25903-L25968` → after: `L27214-L27235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27214-L27235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27214-L27235) · [Before (L25903-L25968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25903-L25968)

```diff
-                     function ep(mm, xm) {
-                       const Qm = [],
-                         am = mm.replace(Yp, ((mm, xm) => vp.test(xm) ? mm : xm.startsWith("[[") && xm.endsWith("]]") && null !== dQ(xm.slice(2, -2)) ? xm : (Qm.push(mm), cp + String.fromCharCode(Kp + Qm.length - 1)))),
-                         Xm = function(mm) {
-                           const xm = [],
-                             Qm = [];
-                           let am = 0;
-                           const Xm = mm => {
-                             const Qm = xm[xm.length - 1];
-                             "" !== mm && ("text" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? Qm.text += mm : xm.push({
-                               kind: "text",
-                               text: mm
-                             }))
-                           };
-                           for (const gm of mm.matchAll(oQ)) {
-                             var Om, nm;
- ... (50 more removed lines; see GitHub link above)
+                       function Ro(UU, pU) {
+                         const aU = [],
+                           EU = UU.replace(ro, ((UU, pU) => To.test(pU) ? UU : pU.startsWith("[[") && pU.endsWith("]]") && null !== ka(pU.slice(2, -2)) ? pU : (aU.push(UU), fo + String.fromCharCode(Wo + aU.length - 1)))),
+                           cU = wa(pU ? EU.replace(hv, ((UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) => {
+                             var AU;
+                             if (/\b(?:the|a|an|its|their|your|my)\s+$/i.test(vU.slice(0, DU)) || Dv.test(aU) || void 0 !== dU && vv.test(aU) || Av.test(vU.slice(DU + UU.length).replace(/^`/, ""))) return UU;
+                             const nU = Kv(Number((null !== (AU = null !== cU && void 0 !== cU ? cU : dU) && void 0 !== AU ? AU : "").replace(/,/g, "")), null !== XU && void 0 !== XU ? XU : HU, Number(sU.replace(/,/g, "")), hU);
+                             if (null === nU) return UU;
+                             const [MU, KU] = nU, VU = pU.toLowerCase();
+                             if (!Number.isFinite(MU) || !Number.isFinite(KU) || MU === KU) return UU;
+                             const bU = VU in Ev ? KU > MU ? Ev[VU] : void 0 : KU < MU ? cv[VU] : void 0;
+                             return void 0 === bU ? UU : `${Cv(bU,pU)}${UU.slice(pU.length)}`
+                           })) : EU);
+                         if (0 === aU.length) return cU;
+                         const XU = UU => UU.replace(qo, ((UU, pU) => aU[pU.charCodeAt(0) - Wo]));
+                         return {
+ ... (6 more added lines; see GitHub link above)
```

#### 1636. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25972-L25975` → after: `L27238-L27241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27238-L27241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27238-L27241) · [Before (L25972-L25975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25972-L25975)

```diff
-                     function Fp(mm) {
-                       return ep(mm, !1).parts.map((mm => "text" === mm.kind ? mm.text : "")).join("")
-                     }
-                     const bp = /(\*\*|__)(?=\S)((?:(?!\1)[^\n])*?\[\[[^\]\n]+\]\](?:(?!\1)[^\n])*?)\1|\*(?=[^\s*])([^*\n]*?\[\[[^\]\n]+\]\][^*\n]*?)\*(?![*\w])/g;
+                       function Fo(UU) {
+                         return Ro(UU, !1).parts.map((UU => "text" === UU.kind ? UU.text : "")).join("")
+                       }
+                       const Po = /(\*\*|__)(?=\S)((?:(?!\1)[^\n])*?\[\[[^\]\n]+\]\](?:(?!\1)[^\n])*?)\1|\*(?=[^\s*])([^*\n]*?\[\[[^\]\n]+\]\][^*\n]*?)\*(?![*\w])/g;
```

#### 1637. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25977-L25979` → after: `L27243-L27245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27243-L27245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27243-L27245) · [Before (L25977-L25979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25977-L25979)

```diff
-                     function Vp(mm) {
-                       return void 0 === mm[3] || !(0, MO.b)(mm, "*\\w")
-                     }
+                       function Io(UU) {
+                         return void 0 === UU[3] || !(0, od.c)(UU, "*\\w")
+                       }
```

#### 1638. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25981-L25986` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27247) · [Before (L25981-L25986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25981-L25986)

```diff
-                     function Dp(mm, xm, Qm) {
-                       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
-                         Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
-                       const {
-                         parts: Om
-                       } = ep(function(mm) {
+                       function Zo(UU) {
```

#### 1639. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25988` → after: `L27249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27249) · [Before (L25988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25988)

```diff
-                         return (0, MO.v)(mm, bp, Vp, (mm => {
+                         return (0, od.x)(UU, Po, Io, (UU => {
```

#### 1640. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25994-L25995` → after: `L27255-L27256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27255-L27256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27255-L27256) · [Before (L25994-L25995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25994-L25995)

```diff
-                           const nm = null !== am && void 0 !== am ? am : "*";
-                           return (null !== Xm && void 0 !== Xm ? Xm : Om).split(/(\[\[[^\]\n]+\]\])/).map(((mm, xm) => {
+                           const dU = null !== EU && void 0 !== EU ? EU : "*";
+                           return (null !== cU && void 0 !== cU ? cU : XU).split(/(\[\[[^\]\n]+\]\])/).map(((UU, pU) => {
```

#### 1641. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25999` → after: `L27260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27260) · [Before (L25999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25999)

```diff
-                             return `${Qm}${nm}${mm.trim()}${nm}${am}`
+                             return `${aU}${dU}${UU.trim()}${dU}${EU}`
```

#### 1642. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26094-L26158` → after: `L27265-L27289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27265-L27289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27265-L27289) · [Before (L26094-L26158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26094-L26158)

```diff
-                     function Ap(mm) {
-                       return mm.split("`").map(((mm, xm) => xm % 2 === 1 ? (0, Gm.jsx)("code", {
-                         children: mm
-                       }, xm) : mm))
-                     }
- 
-                     function Zp(mm) {
-                       let {
-                         note: xm,
-                         isKid: Qm,
-                         t: am
-                       } = mm;
-                       return (0, Gm.jsxs)("span", {
-                         className: "StudioAiBranchNote",
-                         title: am("Event Flow counts each way on from an event on its own, so it can't tell who took another way from who stopped"),
-                         children: [(0, Gm.jsx)(Am.d, {
- ... (49 more removed lines; see GitHub link above)
+                       function xo(UU, pU, aU) {
+                         let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
+                           cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
+                         const {
+                           parts: XU
+                         } = Ro(Zo(UU), !0), dU = (UU, pU) => XU.slice(UU, pU).map((UU => "text" === UU.kind ? UU.text : "")).join(""), HU = UU => {
+                           for (let pU = UU - 1; pU >= 0; pU--)
+                             if ("stat" === XU[pU].kind && /\w/.test(dU(pU + 1, UU))) return dU(pU + 1, UU);
+                           return EU + dU(0, UU)
+                         };
+                         return XU.flatMap(((UU, EU) => {
+                           if ("stat" === UU.kind) {
+                             var sU, hU, DU;
+                             const vU = null === (sU = aU.checkData) || void 0 === sU ? void 0 : sU.loggedValues,
+                               AU = hH.has(UU.link.key) ? lH(HU(EU), dU(EU + 1, XU.length) + cU, aU.worldCode, vU) : null,
+                               nU = null === AU || "heatmap" !== UU.link.key ? AU : sH(MH(AU, null === (hU = aU.checkData) || void 0 === hU ? void 0 : hU.heatmapEvents), vU),
+ ... (9 more added lines; see GitHub link above)
```

#### 1643. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26160-L26203` → after: `L27291-L27295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27291-L27295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27291-L27295) · [Before (L26160-L26203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26160-L26203)

```diff
-                         })), ...(xm.isOlder ? Yk(mm) : []).map(((mm, Qm) => ({
-                           at: mm,
-                           node: (0, Gm.jsx)(Pp, {
-                             fewPlayers: xm.fewPlayers,
-                             t: xm.t
-                           }, `guess-${Qm}`)
-                         }))), ...KD(mm, xm.places, xm.placeGrounds).filter(((mm, xm, Qm) => 0 === xm || Qm[xm - 1].at !== mm.at)).map(((mm, Qm) => ({
-                           at: mm.at,
-                           node: (0, Gm.jsx)(Jp, {
-                             note: mm,
-                             t: xm.t
-                           }, `place-${Qm}`)
-                         }))), ...pE(mm, xm.checkData).map(((mm, Qm) => ({
-                           at: mm.at,
-                           node: (0, Gm.jsx)(Zp, {
-                             note: mm,
- ... (28 more removed lines; see GitHub link above)
+                           return bo(UU.text, `${pU}${EU}`, aU)
+                         }))
+                       }
+ 
+                       function zo(UU) {
```

#### 1644. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26205-L26206` → after: `L27297-L27298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27297-L27298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27297-L27298) · [Before (L26205-L26206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26205-L26206)

```diff
-                           at: am,
-                           node: Xm
+                           fewPlayers: pU,
+                           t: aU
```

#### 1645. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26208-L26252` → after: `L27300-L27302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27300-L27302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27300-L27302) · [Before (L26208-L26252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26208-L26252)

```diff
-                         const Om = Dp(Ym(cm, am), `g${Qm}-`, xm, Fp(Ym(0, cm)), Fp(Ym(am)));
-                         return cm = am, [...Om, " ", Xm]
-                       })), ...Dp(Ym(cm), `g${gm.length}-`, xm, Fp(Ym(0, cm)))]
-                     }
- 
-                     function op(mm) {
-                       let {
-                         text: xm,
-                         context: Qm
-                       } = mm;
-                       const {
-                         t: Xm,
-                         worldCode: Om
-                       } = Qm, nm = (0, bJ.g)(xm, Om), gm = fK(function(mm) {
-                         const xm = [...mm.matchAll(/`([^`\n]+)`/g)].map((mm => {
-                           let [, xm] = mm;
- ... (29 more removed lines; see GitHub link above)
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiGuessMark",
+                           title: aU("Nothing in your Studio data says why players do this: test it before building on it"),
```

#### 1646. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26254` → after: `L27304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27304) · [Before (L26254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26254)

```diff
-                             name: "plus",
+                             name: "circle-question",
```

#### 1647. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26256-L26435` → after: `L27306-L27307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27306-L27307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27306-L27307) · [Before (L26256-L26435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26256-L26435)

```diff
-                           }), " ", Xm("Add at the top of your World Code first"), ":", " ", gm.map(((mm, xm) => (0, Gm.jsxs)(am.Fragment, {
-                             children: [xm > 0 && " ", (0, Gm.jsx)("code", {
-                               children: mm.line
-                             })]
-                           }, mm.name)))]
-                         })]
-                       })
-                     }
-                     const Sp = "No code in your game reads chat, so typing it does nothing";
- 
-                     function Tp(mm) {
-                       let {
-                         command: xm,
-                         t: Qm
-                       } = mm;
-                       return (0, Gm.jsxs)(Gm.Fragment, {
- ... (164 more removed lines; see GitHub link above)
+                           }), null === pU ? aU("Studio has no data on this: a guess") : `${aU("Only")} ${pU} ${aU("players so far: a guess")}`]
+                         })
```

#### 1648. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26467-L26499` → after: `L27310-L27319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27310-L27319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27310-L27319) · [Before (L26467-L26499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26467-L26499)

```diff
-                     function Ip(mm, xm) {
-                       return `${xm("Target")}: ${mm.change} ${mm.counts}`
-                     }
- 
-                     function Ep(mm) {
-                       let {
-                         parts: xm,
-                         context: Qm
-                       } = mm;
-                       return (0, Gm.jsx)(Gm.Fragment, {
-                         children: xm.map(((mm, xm) => {
-                           if ("string" === typeof mm) return mm;
-                           if ("code" in mm) return (0, Gm.jsx)("code", {
-                             children: mm.code
-                           }, xm);
-                           const am = rQ(mm.stat);
- ... (17 more removed lines; see GitHub link above)
+                       function Bo(UU) {
+                         let {
+                           check: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: dU()("StudioAiConstantCheck", {
+                             StudioAiConstantCheckDirection: "direction" === pU.kind
+                           }),
+                           title: `${aU("What your code says")}: ${pU.hint}`,
```

#### 1649. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26501` → after: `L27321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27321) · [Before (L26501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26501)

```diff
-                             name: "circle-check",
+                             name: "direction" === pU.kind ? "triangle-exclamation" : "circle-info",
```

#### 1650. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26503-L26505` → after: `L27323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27323) · [Before (L26503-L26505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26503-L26505)

```diff
-                           }), (0, Gm.jsx)("span", {
-                             children: xm
-                           })]
+                           }), Yo(pU.text)]
```

#### 1651. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26507-L26508` → after: `L27325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27325) · [Before (L26507-L26508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26507-L26508)

```diff
-                       })
-                     }
+                       }
```

#### 1652. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26510-L26570` → after: `L27327-L27334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27327-L27334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27327-L27334) · [Before (L26510-L26570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26510-L26570)

```diff
-                     function pp(mm) {
-                       let {
-                         plan: xm,
-                         context: Qm
-                       } = mm;
-                       const {
-                         t: am
-                       } = Qm, Xm = function(mm, xm, Qm) {
-                         if ("young" === xm) return {
-                           isOneSentence: !0,
-                           check: ou(mm, Qm),
-                           undo: null
-                         };
-                         const am = "medium" === xm,
-                           {
-                             measure: Xm,
- ... (45 more removed lines; see GitHub link above)
+                       function uo(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         const {
+                           claim: EU
+                         } = pU;
```

#### 1653. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26572-L26591` → after: `L27336-L27350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27336-L27350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27336-L27350) · [Before (L26572-L26591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26572-L26591)

```diff
-                         if (am) switch (Ym.kind) {
-                           case "window":
-                           case "days":
-                             tm = [`${Qm("In")} ${Ym.days} ${Qm("days")}, ${Qm("check")} `, ku(mm), "days" !== Ym.kind || bm ? "" : ` ${Qm("over those days")}`, `: ${Qm("now")} `, ...em, `, ${Qm("and")} ${Dm}`];
-                             break;
-                           case "players":
-                             tm = [`${Qm("When")} ${Ym.at} ${Qm("has about")} ${Au(Ym.players)} ${Qm("players")}, ${Qm("check")} `, ku(mm), `: ${Dm}`]
-                         } else {
-                           let xm;
-                           switch (Ym.kind) {
-                             case "window":
-                               xm = [`${Qm("After your change, wait")} ${Ym.days} ${Qm("days")} (${Qm("about")} ${Au(Ym.count)} `, "plays" === Ym.counts ? Qm("new plays") : Qm("new players at that step"), `), ${Qm("for the chart to count only those, then check")} `, ku(mm), ": "];
-                               break;
-                             case "days":
-                               xm = [`${Qm("After your change, wait")} ${Ym.days} ${Qm("days, then check")} `, ku(mm), bm ? ": " : ` ${Qm("over those days")}: `];
-                               break;
- ... (4 more removed lines; see GitHub link above)
+                         if ("noData" === EU.kind) cU = aU("Studio has no data for this spot");
+                         else if ("loggingOnly" === EU.kind) cU = (0, xU.jsxs)(xU.Fragment, {
+                           children: [aU("Studio only sees"), " ", (0, xU.jsx)("code", {
+                             children: EU.event
+                           }), " ", aU("logged at this spot, not what players do there")]
+                         });
+                         else {
+                           const UU = EU.subject;
+                           cU = (0, xU.jsxs)(xU.Fragment, {
+                             children: [aU("That spot is where"), " ", Yo(EU.other), ", ", aU("not where players die"), null !== UU && (0, xU.jsxs)(xU.Fragment, {
+                               children: [": ", aU("most"), " ", (0, xU.jsx)("code", {
+                                 children: UU.event
+                               }), " ", aU("events"), "" === UU.category ? "" : ` ${aU("in")} ${UU.category}`, " ", aU("are at"), " ", UU.text]
+                             })]
+                           })
```

#### 1654. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26593-L26606` → after: `L27352-L27358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27352-L27358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27352-L27358) · [Before (L26593-L26606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26593-L26606)

```diff
-                         return {
-                           isOneSentence: !1,
-                           check: tm,
-                           undo: null === mm.undo ? null : [`${Qm("If it got worse, put back")} `, {
-                             code: mm.undo.line
-                           }, ...null === mm.undo.inside ? [] : [` ${Qm("inside")} `, {
-                             code: mm.undo.inside
-                           }], "."]
-                         }
-                       }(xm, Qm.ageBand, am);
-                       return Xm.isOneSentence ? (0, Gm.jsx)(Bp, {
-                         children: (0, Gm.jsx)(Ep, {
-                           parts: Xm.check,
-                           context: Qm
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiGuessMark",
+                           title: aU("Checked against your Studio heatmaps"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "location-xmark",
+                             "aria-hidden": !0
+                           }), cU]
```

#### 1655. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26608-L26611` → after: `L27360-L27376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27360-L27376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27360-L27376) · [Before (L26608-L26611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26608-L26611)

```diff
-                       }) : (0, Gm.jsxs)("div", {
-                         className: "StudioAiCheckPlan",
-                         children: [(0, Gm.jsxs)("p", {
-                           className: "StudioAiCheckPlanTitle",
+                       }
+ 
+                       function Yo(UU) {
+                         return UU.split("`").map(((UU, pU) => pU % 2 === 1 ? (0, xU.jsx)("code", {
+                           children: UU
+                         }, pU) : UU))
+                       }
+ 
+                       function No(UU) {
+                         let {
+                           note: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiBranchNote",
+ ... (1 more added lines; see GitHub link above)
```

#### 1656. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26613` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27378) · [Before (L26613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26613)

```diff
-                             name: "circle-check",
+                             name: "circle-info",
```

#### 1657. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26615-L26631` → after: `L27380-L27382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27380-L27382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27380-L27382) · [Before (L26615-L26631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26615-L26631)

```diff
-                           }), am("How to check it worked")]
-                         }), (0, Gm.jsx)("p", {
-                           children: (0, Gm.jsx)(Ep, {
-                             parts: Xm.check,
-                             context: Qm
-                           })
-                         }), null !== Xm.undo && (0, Gm.jsx)("p", {
-                           className: "StudioAiCheckPlanUndo",
-                           children: (0, Gm.jsx)(Ep, {
-                             parts: Xm.undo,
-                             context: Qm
-                           })
-                         })]
-                       })
-                     }
-                     const lp = new Map,
- ... (1 more removed lines; see GitHub link above)
+                           }), aU ? `${pU.from} ${EU("also leads to")} ${pU.other}, ${EU("so players who didn't get to")} ${pU.to} ${EU("may have gone there instead")}.` : `${pU.from} ${EU("also leads on to")} ${pU.other} (${pU.otherShare}% ${EU("of its players")}), ${EU("so the") … [truncated]
+                         })
+                       }
```

#### 1658. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26633-L26672` → after: `L27384-L27439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27384-L27439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27384-L27439) · [Before (L26633-L26672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26633-L26672)

```diff
-                     function ip(mm) {
-                       var xm;
-                       let {
-                         nextChange: Qm,
-                         storageKey: Xm,
-                         target: Om,
-                         checkData: gm,
-                         weeklyPlayers: Ym,
-                         answerText: cm,
-                         then: Km = null,
-                         context: ym
-                       } = mm;
-                       const {
-                         t: em
-                       } = (0, Vm.A)(), Fm = null === gm ? null : Pu(Qm, gm, Om, ym.constantLines), bm = function(mm, xm) {
-                         const Qm = [],
- ... (24 more removed lines; see GitHub link above)
+                       function Lo(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.bumpNotes;
+                         const cU = XA(UU, pU.constantDirections, pU.constantRoles, pU.isKid),
+                           XU = lB(UU, pU.constantGoals, pU.turnedGoals, pU.isKid).filter((UU => "direction" !== UU.kind || !cU.some((pU => "direction" === pU.kind && pU.name === UU.name && pU.at === UU.at)))),
+                           dU = new Set,
+                           HU = [...Zx(UU, aU).map(((aU, cU) => {
+                             let {
+                               at: XU,
+                               note: HU
+                             } = aU;
+                             const sU = /^\s*\[\[[^\]\n]{1,80}\]\]([.!?;])/.exec(UU.slice(XU));
+                             return null !== sU && dU.add(XU + sU[0].length - 1), {
+                               at: XU,
+                               node: (0, xU.jsxs)(EU.Fragment, {
+                                 children: [(0, xU.jsx)(Vo, {
+                                   note: HU,
+ ... (40 more added lines; see GitHub link above)
```

#### 1659. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26674-L26682` → after: `L27441-L27444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27441-L27444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27441-L27444) · [Before (L26674-L26682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26674-L26682)

```diff
-                       }(Jm, du) : null, {
-                         nextChange: km,
-                         origins: om
-                       } = Pm ? function(mm) {
-                         const xm = mm.code,
-                           Qm = new Map;
-                         if (null === xm || "" === xm.trim()) return {
-                           nextChange: mm,
-                           origins: Qm
+                         HU.sort(((UU, pU) => UU.at - pU.at));
+                         const sU = function(pU) {
+                           let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.length;
+                           return 0 === dU.size ? UU.slice(pU, aU) : UU.slice(pU, aU).split("").filter(((UU, aU) => !dU.has(pU + aU))).join("")
```

#### 1660. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26684-L26703` → after: `L27446-L27460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27446-L27460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27446-L27460) · [Before (L26684-L26703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26684-L26703)

```diff
-                         let am = !1;
-                         const Xm = mm.blocks.map((mm => {
-                           if ("list" !== mm.kind) return mm;
-                           const Xm = [];
-                           let Om = null;
-                           for (const nm of mm.items)
-                             if (null !== Om && Zr(nm, xm)) {
-                               const mm = {
-                                 ...Xm[Om.index],
-                                 text: or(Xm[Om.index].text, nm.text)
-                               };
-                               Qm.delete(Xm[Om.index]), Qm.set(mm, Om.origin), Xm[Om.index] = mm, am = !0
-                             } else Xm.push(nm), Om = 0 === nm.children.length && kr(nm, xm) ? {
-                               index: Xm.length - 1,
-                               origin: nm
-                             } : null;
- ... (4 more removed lines; see GitHub link above)
+                         let hU = 0;
+                         return [...HU.flatMap(((UU, aU) => {
+                           let {
+                             at: EU,
+                             node: cU
+                           } = UU;
+                           const XU = xo(sU(hU, EU), `g${aU}-`, pU, Fo(sU(0, hU)), Fo(sU(EU)));
+                           return hU = EU, [...XU, " ", cU]
+                         })), ...xo(sU(hU), `g${HU.length}-`, pU, Fo(sU(0, hU)))]
+                       }
+ 
+                       function Go(UU) {
+                         const pU = [...UU.matchAll(/`([^`\n]+)`/g)].map((UU => {
+                           let [, pU] = UU;
+                           return pU
```

#### 1661. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26705-L26775` → after: `L27462-L27479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27462-L27479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27462-L27479) · [Before (L26705-L26775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26705-L26775)

```diff
-                         if (!am) return {
-                           nextChange: mm,
-                           origins: Qm
-                         };
-                         const Om = Xm.flatMap((mm => "list" === mm.kind ? mm.items : []));
-                         return {
-                           nextChange: {
-                             ...mm,
-                             blocks: Xm,
-                             steps: Om
-                           },
-                           origins: Qm
-                         }
-                       }(null !== (xm = null === Zm || void 0 === Zm ? void 0 : Zm.nextChange) && void 0 !== xm ? xm : Jm) : {
-                         nextChange: Jm,
-                         origins: lp
- ... (55 more removed lines; see GitHub link above)
+                         return 0 === pU.length ? null : pU.join("\n")
+                       }
+ 
+                       function So(UU) {
+                         let {
+                           text: pU,
+                           context: aU
+                         } = UU;
+                         const {
+                           t: cU,
+                           worldCode: XU
+                         } = aU, dU = (0, CR.n)(pU, XU), HU = Sn(Go(pU), null, XU), sU = IR(pU, XU), hU = HF(pU, aU.knownGameText), DU = MF(pU, aU.placeGrounds, XU);
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [hU.length > 0 && (0, xU.jsxs)(xU.Fragment, {
+                             children: [" ", (0, xU.jsx)(to, {
+                               names: hU,
+ ... (2 more added lines; see GitHub link above)
```

#### 1662. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26777-L26781` → after: `L27481-L27506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27481-L27506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27481-L27506) · [Before (L26777-L26781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26777-L26781)

```diff
-                           }), dm > 0 && (0, Gm.jsx)("span", {
-                             className: nm()("StudioAiNextChangeProgress", {
-                               StudioAiNextChangeProgressDone: sm === dm
-                             }),
-                             children: `${sm}/${dm}`
+                           }), null !== DU && (0, xU.jsxs)(xU.Fragment, {
+                             children: [" ", (0, xU.jsx)(Jo, {
+                               awarded: DU,
+                               isOlder: aU.isOlder,
+                               t: cU
+                             })]
+                           }), sU.map((UU => (0, xU.jsxs)(EU.Fragment, {
+                             children: [" ", (0, xU.jsx)(eo, {
+                               command: UU,
+                               t: cU
+                             })]
+                           }, UU))), null !== dU && (0, xU.jsxs)(xU.Fragment, {
+                             children: [" ", (0, xU.jsx)(Qo, {
+                               given: dU,
+                               t: cU
+                             })]
+ ... (10 more added lines; see GitHub link above)
```

#### 1663. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26783-L26785` → after: `L27508-L27514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27508-L27514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27508-L27514) · [Before (L26783-L26785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26783-L26785)

```diff
-                         }), Im, null !== tm && (0, Gm.jsx)(Wp, {
-                           check: tm,
-                           isKid: Pm,
+                         })
+                       }
+                       const io = "No code in your game reads chat, so typing it does nothing";
+ 
+                       function jo(UU) {
+                         let {
+                           command: pU,
```

#### 1664. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26787-L26795` → after: `L27516-L27531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27516-L27531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27516-L27531) · [Before (L26787-L26795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26787-L26795)

```diff
-                         }), (0, Gm.jsx)(Cp, {
-                           code: km.code,
-                           where: km.where,
-                           title: km.title,
-                           cardText: Bb(km),
-                           steps: Dm,
-                           context: ym
-                         }), null !== Nm && (0, Gm.jsxs)("p", {
-                           className: "StudioAiNextChangeTarget",
+                         } = UU;
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [aU("Your game has no"), " ", (0, xU.jsx)("code", {
+                             children: pU
+                           }), " ", aU("command yet"), "."]
+                         })
+                       }
+ 
+                       function eo(UU) {
+                         let {
+                           command: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiMissingCommand",
+                           title: aU(io),
```

#### 1665. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26797` → after: `L27533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27533) · [Before (L26797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26797)

```diff
-                             name: "crosshairs",
+                             name: "triangle-exclamation",
```

#### 1666. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26799-L26811` → after: `L27535-L27537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27535-L27537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27535-L27537) · [Before (L26799-L26811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26799-L26811)

```diff
-                           }), (0, Gm.jsxs)("span", {
-                             children: [kp(Lb(Nm), ym), null !== wm && (0, Gm.jsxs)(Gm.Fragment, {
-                               children: [" ", (0, Gm.jsx)(gp, {
-                                 link: wm,
-                                 context: ym
-                               })]
-                             }), !Pm && null !== Om && (fm || Nm !== km.target) && (0, Gm.jsxs)(Gm.Fragment, {
-                               children: [" ", (0, Gm.jsx)(wp, {
-                                 target: Om,
-                                 text: Nm,
-                                 t: em
-                               })]
-                             })]
+                           }), " ", (0, xU.jsx)(jo, {
+                             command: pU,
+                             t: aU
```

#### 1667. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26813-L26814` → after: `L27539-L27550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27539-L27550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27539-L27550) · [Before (L26813-L26814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26813-L26814)

```diff
-                         }), null !== um && (0, Gm.jsxs)("p", {
-                           className: "StudioAiEffectSize",
+                         })
+                       }
+ 
+                       function Qo(UU) {
+                         var pU;
+                         let {
+                           given: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiAlreadyGiven",
+                           title: null !== (pU = aU.line) && void 0 !== pU ? pU : `"${aU.text}"`,
```

#### 1668. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26816` → after: `L27552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27552) · [Before (L26816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26816)

```diff
-                             name: "user-plus",
+                             name: "layer-group",
```

#### 1669. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26818-L26822` → after: `L27554-L27555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27554-L27555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27554-L27555) · [Before (L26818-L26822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26818-L26822)

```diff
-                           }), (0, Gm.jsx)("span", {
-                             children: (0, Gm.jsx)(Ep, {
-                               parts: KI(kT(um, em, cm), cI(ym.worldCode, em)),
-                               context: ym
-                             })
+                           }), " ", EU("Your code already gives this in"), " ", (0, xU.jsx)("code", {
+                             children: aU.where
```

#### 1670. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26824-L26830` → after: `L27557-L27596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27557-L27596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27557-L27596) · [Before (L26824-L26830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26824-L26830)

```diff
-                         }), null !== Fm && (0, Gm.jsx)(pp, {
-                           plan: Fm,
-                           context: ym
-                         }), null !== Zm && (0, Gm.jsx)(Bp, {
-                           children: kp(Lb(Zm.check.text), ym)
-                         }), null !== Km && (0, Gm.jsxs)("p", {
-                           className: "StudioAiNextChangeThen",
+                         })
+                       }
+ 
+                       function to(UU) {
+                         let {
+                           names: pU,
+                           isOlder: aU,
+                           t: EU
+                         } = UU;
+                         const cU = Mg(pU.map((UU => {
+                             let {
+                               name: pU
+                             } = UU;
+                             return `"${pU}"`
+                           })), EU),
+                           XU = pU.every((UU => {
+ ... (24 more added lines; see GitHub link above)
```

#### 1671. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26832` → after: `L27598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27598) · [Before (L26832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26832)

```diff
-                             name: "lightbulb",
+                             name: "layer-group",
```

#### 1672. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26834-L26857` → after: `L27600-L27602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27600-L27602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27600-L27602) · [Before (L26834-L26857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26834-L26857)

```diff
-                           }), (0, Gm.jsxs)("span", {
-                             children: [(0, Gm.jsxs)("strong", {
-                               children: [em("Then"), ":"]
-                             }), " ", kp(Km, ym)]
-                           })]
-                         })]
-                       })
-                     }
- 
-                     function Wp(mm) {
-                       let {
-                         check: xm,
-                         isKid: Qm,
-                         t: am
-                       } = mm;
-                       const Xm = Math.round(10 * xm.minutes) / 10,
- ... (8 more removed lines; see GitHub link above)
+                           }), " ", cU]
+                         })
+                       }
```

#### 1673. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26859-L26885` → after: `L27604-L27618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27604-L27618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27604-L27618) · [Before (L26859-L26885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26859-L26885)

```diff
-                     function jp(mm) {
-                       var xm, Qm, am, Xm;
-                       let {
-                         nextChange: Om,
-                         target: nm,
-                         context: gm
-                       } = mm;
-                       const {
-                         t: Ym
-                       } = (0, Vm.A)(), cm = Om.blocks.flatMap((mm => {
-                         var xm, Qm;
-                         return "list" === mm.kind ? [null !== (xm = null === (Qm = mm.items[0]) || void 0 === Qm ? void 0 : Qm.text) && void 0 !== xm ? xm : ""] : "paragraph" === mm.kind ? [mm.text] : []
-                       }))[0], Km = null !== (xm = null !== (Qm = null !== (am = null !== (Xm = Om.title) && void 0 !== Xm ? Xm : null === nm ? null : Ip(nm, Ym)) && void 0 !== am ? am : Om.target) && void 0 !== Qm ? Qm : cm) && void 0 !== xm ? xm : null;
-                       return (0, Gm.jsxs)("p", {
-                         className: "StudioAiNextChangePeek",
-                         children: [(0, Gm.jsx)(Am.d, {
- ... (11 more removed lines; see GitHub link above)
+                       function yo(UU, pU, aU) {
+                         let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+                         const cU = UU.map(((UU, pU) => (0, xU.jsxs)("li", {
+                           children: [Lo(UU.text, aU), (0, xU.jsx)(So, {
+                             text: UU.text,
+                             context: aU
+                           }), UU.children.length > 0 && yo(UU.children, !1, aU)]
+                         }, pU)));
+                         return pU ? (0, xU.jsx)("ol", {
+                           start: EU,
+                           children: cU
+                         }) : (0, xU.jsx)("ul", {
+                           children: cU
+                         })
+                       }
```

#### 1674. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26887-L26899` → after: `L27620-L27681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27620-L27681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27620-L27681) · [Before (L26887-L26899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26887-L26899)

```diff
-                     function zp(mm) {
-                       let {
-                         code: xm,
-                         t: Qm
-                       } = mm;
-                       const [Xm, Om] = (0, am.useState)(!1);
-                       return (0, am.useEffect)((() => {
-                         if (!Xm) return;
-                         const mm = setTimeout((() => {
-                           Om(!1)
-                         }), qp);
-                         return () => {
-                           clearTimeout(mm)
+                       function ko(UU, pU, aU) {
+                         switch (UU.kind) {
+                           case "heading":
+                             return UU.level <= 2 ? (0, xU.jsx)("h3", {
+                               children: Lo(UU.text, aU)
+                             }, pU) : (0, xU.jsx)("h4", {
+                               children: Lo(UU.text, aU)
+                             }, pU);
+                           case "paragraph":
+                             return (0, xU.jsx)("p", {
+                               children: Lo(UU.text, aU)
+                             }, pU);
+                           case "list":
+                             return (0, xU.jsx)(EU.Fragment, {
+                               children: yo(UU.items, UU.ordered, aU)
+                             }, pU);
+ ... (46 more added lines; see GitHub link above)
```

#### 1675. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26901-L26908` → after: `L27683-L27733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27683-L27733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27683-L27733) · [Before (L26901-L26908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26901-L26908)

```diff
-                       }), [Xm]), (0, Gm.jsxs)("button", {
-                         type: "button",
-                         className: "StudioAiTrackLineCopy",
-                         onClick: () => {
-                           (0, XY.i)(xm).then((() => {
-                             Om(!0)
-                           }), (mm => {
-                             console.error("Studio AI couldn't copy the code", mm)
+                       }
+ 
+                       function oo(UU, pU, aU) {
+                         let cU = 0;
+                         return UU.map(((UU, XU) => {
+                           if ("list" !== UU.kind || !UU.ordered) return cU = 0, ko(UU, XU, pU);
+                           XU === (null === aU || void 0 === aU ? void 0 : aU.index) && (cU = aU.count);
+                           const dU = cU + 1;
+                           return cU += UU.items.length, (0, xU.jsx)(EU.Fragment, {
+                             children: yo(UU.items, !0, pU, dU)
+                           }, XU)
+                         }))
+                       }
+ 
+                       function go(UU, pU) {
+                         return oo((0, bC.D)(UU), pU)
+ ... (35 more added lines; see GitHub link above)
```

#### 1676. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26910-L26916` → after: `L27735-L27736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27735-L27736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27735-L27736) · [Before (L26910-L26916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26910-L26916)

```diff
-                         },
-                         children: [(0, Gm.jsx)(Am.d, {
-                           name: Xm ? "check" : "copy",
-                           "aria-hidden": !0
-                         }), Qm(Xm ? "Copied" : "Copy")]
-                       })
-                     }
+                         })
+                       }
```

#### 1677. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26918-L26931` → after: `L27738-L27750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27738-L27750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27738-L27750) · [Before (L26918-L26931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26918-L26931)

```diff
-                     function Lp(mm) {
-                       let {
-                         line: xm,
-                         isGentle: Qm,
-                         t: am
-                       } = mm;
-                       const Xm = Qm ? JY.n.get(xm.callback) : void 0;
-                       return (0, Gm.jsxs)("div", {
-                         className: "StudioAiTrackLine",
-                         children: [(0, Gm.jsxs)("div", {
-                           className: "StudioAiTrackLineHeader",
-                           children: [void 0 === Xm ? (0, Gm.jsxs)("span", {
-                             children: [am("Paste as the first line inside"), " ", (0, Gm.jsx)("code", {
-                               children: xm.callback
+                       function Ug(UU) {
+                         let {
+                           children: pU
+                         } = UU;
+                         return (0, xU.jsx)("div", {
+                           className: "StudioAiCheckPlan",
+                           children: (0, xU.jsxs)("p", {
+                             className: "StudioAiCheckPlanTitle StudioAiCheckPlanOneLine",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "circle-check",
+                               "aria-hidden": !0
+                             }), (0, xU.jsx)("span", {
+                               children: pU
```

#### 1678. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26945-L26947` → after: `L27753-L27754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27753-L27754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27753-L27754) · [Before (L26945-L26947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26945-L26947)

```diff
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1679. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26949-L26967` → after: `L27756-L27794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27756-L27794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27756-L27794) · [Before (L26949-L26967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26949-L26967)

```diff
-                     function Cp(mm) {
-                       var xm, Qm, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm;
-                       let {
-                         code: Vm,
-                         where: Dm,
-                         title: um,
-                         cardText: Pm,
-                         steps: tm = Mp,
-                         context: Jm
-                       } = mm;
-                       const {
-                         t: Zm,
-                         codeNames: km,
-                         constantLines: om,
-                         constantDirections: Sm,
-                         worldCode: Tm,
- ... (3 more removed lines; see GitHub link above)
+                       function pg(UU) {
+                         let {
+                           plan: pU,
+                           context: aU
+                         } = UU;
+                         const {
+                           t: EU
+                         } = aU, cU = Sf(pU, aU.ageBand, EU);
+                         return cU.isOneSentence ? (0, xU.jsx)(Ug, {
+                           children: (0, xU.jsx)(Oo, {
+                             parts: cU.check,
+                             context: aU
+                           })
+                         }) : (0, xU.jsxs)("div", {
+                           className: "StudioAiCheckPlan",
+                           children: [(0, xU.jsxs)("p", {
+ ... (23 more added lines; see GitHub link above)
```

#### 1680. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L26969-L27006` → after: `L27796-L27837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27796-L27837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27796-L27837) · [Before (L26969-L27006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L26969-L27006)

```diff
-                         return null !== (mm = FZ(Vm, Dm, Tm)) && void 0 !== mm ? mm : function(mm, xm, Qm, am) {
-                           var Xm, Om;
-                           const nm = null === Qm ? null : IB.exec(Qm);
-                           if (null === nm || null === mm || null === xm || null === am || void 0 === am || void 0 === am.declaredNames) return null;
-                           const gm = null !== (Xm = EB[nm[1].toLowerCase()]) && void 0 !== Xm ? Xm : Number(nm[1]),
-                             Ym = cK(mm);
-                           if (gm < 1 || mm.length > lO.w || rB.test(xm) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(Ym)) return null;
-                           const cm = mm.split(/\n|;(?=\s*api\b)/).map((mm => mm.trim())).filter((mm => "" !== mm)),
-                             Km = new Set(cm.map((mm => {
-                               var xm, Qm;
-                               return null !== (xm = null === (Qm = BB.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
-                             }))),
-                             ym = 1 === Km.size ? [...Km][0] : null,
-                             em = qB(xm, am),
-                             Fm = null !== (Om = xm.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== Om ? Om : [],
-                             bm = [...em, ...Fm].every((mm => lB.has(mm))) && new Set([...em, ...Fm]).size <= 1,
- ... (22 more removed lines; see GitHub link above)
+                         let {
+                           nextChange: aU,
+                           storageKey: cU,
+                           target: XU,
+                           checkData: HU,
+                           weeklyPlayers: sU,
+                           answerText: hU,
+                           then: DU = null,
+                           context: vU
+                         } = UU;
+                         const {
+                           t: AU
+                         } = (0, KU.J)(), nU = null === HU ? null : xf(aU, HU, XU, vU.constantLines), MU = Fk(nU, HU).join("\n"), VU = (0, EU.useMemo)((() => "" === MU ? Eg : MU.split("\n")), [MU]), bU = null !== nU && null !== HU && vU.isOlder ? FB(nU, HU, sU) : null, {
+                           isKid: CU
+                         } = vU, rU = PF(aU.title, BC(aU), aU.code, null === HU || void 0 === HU ? void 0 : HU.deaths), TU = null !== nU ? Jf(aU) : CU ? Jf(aU, !0) : aU, WU = CU && null === nU ? tu(TU, tf) : null, {
+                           nextChange: qU,
+ ... (26 more added lines; see GitHub link above)
```

#### 1681. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27008-L27199` → after: `L27839-L27935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27839-L27935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27839-L27935) · [Before (L27008-L27199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27008-L27199)

```diff
-                         }
-                         const Fm = null === (Xm = fB.exec(cm)) || void 0 === Xm ? void 0 : Xm[1],
-                           bm = void 0 === Fm ? void 0 : Qm.callbacks.find((mm => {
-                             let {
-                               name: xm
-                             } = mm;
-                             return xm === Fm
-                           }));
-                         if (void 0 === bm || null === xm || xm.length > lO.w) return null;
-                         const Vm = cK(xm),
-                           Dm = new Set([...null !== (Om = bm.params) && void 0 !== Om ? Om : [], ...null !== (nm = bm.idNames) && void 0 !== nm ? nm : [], ...null !== (gm = null === (Ym = bm.body) || void 0 === Ym ? void 0 : Ym.locals) && void 0 !== gm ? gm : []]),
-                           um = Qm.events.flatMap((mm => {
-                             var xm, am, Xm;
-                             const Om = iB(mm),
-                               nm = null !== (xm = null === (am = mm.numberExpression) || void 0 === am ? void 0 : am.trim()) && void 0 !== xm ? xm : "",
-                               gm = null === Om ? void 0 : (null !== (Xm = Qm.functions) && void 0 !== Xm ? Xm : []).find((mm => mm.name === Om[Om.length - 1])),
- ... (176 more removed lines; see GitHub link above)
+                           return "list" !== UU.kind ? ko(UU, pU, vU) : (0, xU.jsx)("ol", {
+                             className: "StudioAiNextChangeSteps",
+                             children: UU.items.map((UU => {
+                               const pU = PU(UU),
+                                 aU = RU.includes(pU);
+                               return (0, xU.jsxs)("li", {
+                                 className: dU()("StudioAiNextChangeStep", {
+                                   StudioAiNextChangeStepDone: aU
+                                 }),
+                                 children: [(0, xU.jsxs)("label", {
+                                   children: [(0, xU.jsx)(iE.b, {
+                                     checked: aU,
+                                     onChange: () => {
+                                       zU(pU)
+                                     }
+                                   }), (0, xU.jsxs)("span", {
+ ... (81 more added lines; see GitHub link above)
```

#### 1682. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27203-L27207` → after: `L27939-L27964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27939-L27964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27939-L27964) · [Before (L27203-L27207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27203-L27207)

```diff
-                       }, tx = null === Im && nx.length > 0 || qm.length > 0 || null !== Wm || null !== jm && null === jm.alias, Jx = Rm.length > 0 && Vx("inventedNames") ? (0, Gm.jsx)("p", {
-                         className: "StudioAiNextChangeCodeCheck",
-                         children: (0, Gm.jsx)(sp, {
-                           names: Rm,
-                           isOlder: Jm.isOlder,
+                       }
+ 
+                       function Xg(UU) {
+                         let {
+                           check: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+                         const cU = Math.round(10 * pU.minutes) / 10,
+                           XU = 1 === cU ? EU("in the first minute") : cU < 1 ? EU("this early") : `${EU("in the first")} ${cU} ${EU("minutes")}`,
+                           dU = (Math.round(pU.earliest.timeMs / 6e4 * 10) / 10).toFixed(1);
+                         return (0, xU.jsx)(vg, {
+                           icon: "skull",
+                           className: "StudioAiDeathFixCheck",
+                           children: aU ? `${EU("Nobody dies")} ${XU} ${EU("in your game, so this may not help")}.` : `${EU("Studio sees no deaths")} ${XU} (${EU("the earliest")}, ${pU.earliest.name}, ${EU("comes at")} ${dU} ${EU("min on average")}), ${EU("so this may not be why p … [truncated]
+                         })
+ ... (10 more added lines; see GitHub link above)
```

#### 1683. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27210-L27217` → after: `L27982-L28019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27982-L28019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27982-L28019) · [Before (L27210-L27217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27210-L27217)

```diff
-                       }) : null;
-                       return null === Hm || rm && tx ? (0, Gm.jsxs)(Gm.Fragment, {
-                         children: [Jx, Px(mx)]
-                       }) : (0, Gm.jsxs)(Gm.Fragment, {
-                         children: [Xx.top.length > 0 && (0, Gm.jsx)(cl, {
-                           top: Xx.top,
-                           join: Xx.join,
-                           isKid: rm,
+                       }
+                       const Hg = 2e3;
+ 
+                       function sg(UU) {
+                         let {
+                           code: pU,
+                           t: aU
+                         } = UU;
+                         const [cU, XU] = (0, EU.useState)(!1);
+                         return (0, EU.useEffect)((() => {
+                           if (!cU) return;
+                           const UU = setTimeout((() => {
+                             XU(!1)
+                           }), Hg);
+                           return () => {
+                             clearTimeout(UU)
+ ... (22 more added lines; see GitHub link above)
```

#### 1684. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27219-L27220` → after: `L28021-L28024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28021-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28021-L28024) · [Before (L27219-L27220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27219-L27220)

```diff
-                         }), (0, Gm.jsxs)("div", {
-                           className: "StudioAiTrackLine StudioAiNextChangeCode",
+                         } = UU;
+                         const cU = aU ? AD.s.get(pU.callback) : void 0;
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiTrackLine",
```

#### 1685. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27223-L27227` → after: `L28027-L28034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28027-L28034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28027-L28034) · [Before (L27223-L27227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27223-L27227)

```diff
-                             children: [(0, Gm.jsxs)("span", {
-                               children: [(0, Gm.jsx)(Am.d, {
-                                 name: "terminal",
-                                 "aria-hidden": !0
-                               }), " ", Zm("Code")]
+                             children: [void 0 === cU ? (0, xU.jsxs)("span", {
+                               children: [EU("Paste as the first line inside"), " ", (0, xU.jsx)("code", {
+                                 children: pU.callback
+                               })]
+                             }) : (0, xU.jsxs)("span", {
+                               children: [EU("Paste as the first line inside"), " ", EU("the code that runs"), " ", cU, " (", (0, xU.jsx)("code", {
+                                 children: pU.callback
+                               }), ")"]
```

#### 1686. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27229` → after: `L28036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28036) · [Before (L27229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27229)

```diff
-                               code: null !== (ym = null !== (em = null === Qx || void 0 === Qx ? void 0 : Qx.code) && void 0 !== em ? em : cx) && void 0 !== ym ? ym : Hm,
+                               code: pU.code,
```

#### 1687. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27234` → after: `L28041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28041) · [Before (L27234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27234)

```diff
-                               children: Qp(null !== (Fm = null !== (bm = null === Qx || void 0 === Qx ? void 0 : Qx.code) && void 0 !== bm ? bm : cx) && void 0 !== Fm ? Fm : Hm, "next-change-code", Jm, "pasteCode")
+                               children: pU.code
```

#### 1688. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27236-L27266` → after: `L28043-L28170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28043-L28170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28043-L28170) · [Before (L27236-L27266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27236-L27266)

```diff
-                           }), null !== wm && (0, Gm.jsx)(Ol, {
-                             runnable: wm,
-                             young: Im,
-                             t: Zm
-                           }), null === ex && null !== yx && (0, Gm.jsx)(yl, {
-                             place: yx,
-                             isOpen: Jm.isCodeInPlaceOpen,
-                             t: Zm
-                           }), null !== Fx && (0, Gm.jsx)(gl, {
-                             places: Fx,
-                             isOpen: Jm.isCodeInPlaceOpen,
-                             t: Zm
-                           }), ax.map(((mm, xm) => (0, Gm.jsxs)("p", {
-                             className: "StudioAiNextChangeCodeNote",
-                             children: [(0, Gm.jsx)("code", {
-                               children: mm.name
- ... (15 more removed lines; see GitHub link above)
+                           })]
+                         })
+                       }
+ 
+                       function Dg(UU) {
+                         var pU, aU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU;
+                         let {
+                           code: KU,
+                           where: VU,
+                           title: bU,
+                           cardText: CU,
+                           steps: rU = Eg,
+                           context: TU
+                         } = UU;
+                         const {
+                           t: WU,
+ ... (112 more added lines; see GitHub link above)
```

#### 1689. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27276-L27310` → after: `L28173-L28176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28173-L28176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28173-L28176) · [Before (L27276-L27310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27276-L27310)

```diff
-                           }), null !== lm && Vx("alreadySaid") && (0, Gm.jsx)(Ql, {
-                             said: lm,
-                             isKid: rm,
-                             t: Zm
-                           }), Mm && Vx("joinTiming") && im && (0, Gm.jsx)(Rp, {
-                             icon: "triangle-exclamation",
-                             title: Zm("onPlayerJoin runs once, as a player joins, so it never runs this later: timed code goes in tick"),
-                             children: Zm(rm ? "This runs only when a player joins, so it never happens. Put the check in tick instead." : "This runs when the player joins, so play time is still 0 here: it never fires. Check it in tick instead.")
-                           }), Mm && Vx("joinTiming") && !im && (0, Gm.jsx)(Rp, {
-                             icon: "hourglass-clock",
-                             title: Zm("onPlayerJoin runs once, as a player joins, so it never runs this later: timed code goes in tick"),
-                             children: Zm("This runs once, when a player joins")
-                           }), null !== Wm && Vx("missingGlobal") && (0, Gm.jsxs)(Rp, {
-                             icon: "hourglass-clock",
-                             title: Zm("Pasted, it stops your code: keep the time it starts and check it in tick"),
-                             children: [Zm("World Code has no"), " ", (0, Gm.jsx)("code", {
- ... (19 more removed lines; see GitHub link above)
+                           })
+                         }, rp = null === LU && Xp.length > 0 || yU.length > 0 || null !== tU || null !== JU && null === JU.alias, Tp = mU.length > 0 && Kp("inventedNames") ? (0, xU.jsx)("p", {
+                           className: "StudioAiNextChangeCodeCheck",
+                           children: (0, xU.jsx)(to, {
```

#### 1690. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27313-L27315` → after: `L28180-L28187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28180-L28187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28180-L28187) · [Before (L27313-L27315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27313-L27315)

```diff
-                           }), nx.length > 0 && null !== Im && Vx("unmadeNames") && (0, Gm.jsx)(Yl, {
-                             names: nx,
-                             isOneLine: !Hm.includes("\n"),
+                           })
+                         }) : null;
+                         return null === wU || PU && rp ? (0, xU.jsxs)(xU.Fragment, {
+                           children: [Tp, Cp(OU)]
+                         }) : (0, xU.jsxs)(xU.Fragment, {
+                           children: [Ep.top.length > 0 && (0, xU.jsx)(qg, {
+                             top: Ep.top,
+                             join: Ep.join,
```

#### 1691. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27318-L27335` → after: `L28190-L28209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28190-L28209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28190-L28209) · [Before (L27318-L27335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27318-L27335)

```diff
-                           }), !0 === (null === wm || void 0 === wm ? void 0 : wm.repeats) && null === vx && Vx("repeats") && (0, Gm.jsx)(Rp, {
-                             icon: "arrows-rotate",
-                             title: Zm("Here it runs about 20 times a second: send it where something happens once, as a player joining"),
-                             children: Zm("This runs many times a second")
-                           }), (Vx("unknownApi") ? Hp(zm, rm) : []).map((mm => (0, Gm.jsx)(al, {
-                             name: mm,
-                             t: Zm
-                           }, mm))), (Vx("undefinedCalls") ? Hp(qm, rm) : []).map((mm => (0, Gm.jsxs)(Rp, {
-                             icon: "triangle-exclamation",
-                             title: Zm("Pasted without it, this code stops your game"),
-                             children: [Zm("Your game has no"), " ", (0, Gm.jsx)("code", {
-                               children: mm
-                             }), ": ", Zm("write it first or ask the AI Helper")]
-                           }, mm))), (Vx("missingCommands") ? Hp(Lm, rm) : []).map((mm => (0, Gm.jsx)(Rp, {
-                             icon: "triangle-exclamation",
-                             title: Zm(Sp),
- ... (2 more removed lines; see GitHub link above)
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioAiTrackLine StudioAiNextChangeCode",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioAiTrackLineHeader",
+                               children: [(0, xU.jsxs)("span", {
+                                 children: [(0, xU.jsx)(fU.d, {
+                                   name: "terminal",
+                                   "aria-hidden": !0
+                                 }), " ", WU("Code")]
+                               }), (0, xU.jsx)(sg, {
+                                 code: null !== (vU = null !== (AU = null === pp || void 0 === pp ? void 0 : pp.code) && void 0 !== AU ? AU : hp) && void 0 !== vU ? vU : wU,
+                                 t: WU
+                               })]
+                             }), (0, xU.jsx)("pre", {
+                               children: (0, xU.jsx)("code", {
+                                 children: no(null !== (nU = null !== (MU = null === pp || void 0 === pp ? void 0 : pp.code) && void 0 !== MU ? MU : hp) && void 0 !== nU ? nU : wU, "next-change-code", TU, "pasteCode")
+ ... (4 more added lines; see GitHub link above)
```

#### 1692. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27337-L27344` → after: `L28211-L28315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28211-L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28211-L28315) · [Before (L27337-L27344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27337-L27344)

```diff
-                             })
-                           }, mm))), Jx, !xx && Vx("unbalanced") && (0, Gm.jsx)(Rp, {
-                             icon: "triangle-exclamation",
-                             children: Zm("Check this code before pasting")
-                           }), Px("after" === (null === yx || void 0 === yx ? void 0 : yx.kind) && null === vx && null !== Ox ? WT(Ox) : Ox)]
-                         })]
-                       })
-                     }
+                             }), null === Ap && null !== vp && (0, xU.jsx)(Rg, {
+                               place: vp,
+                               isOpen: TU.isCodeInPlaceOpen,
+                               t: WU
+                             }), null !== np && (0, xU.jsx)(Tg, {
+                               places: np,
+                               isOpen: TU.isCodeInPlaceOpen,
+                               t: WU
+                             }), ap.map(((UU, pU) => (0, xU.jsxs)("p", {
+                               className: "StudioAiNextChangeCodeNote",
+                               children: [(0, xU.jsx)("code", {
+                                 children: UU.name
+                               }), " ", (0, xU.jsx)(Ko, {
+                                 note: UU,
+                                 t: WU
+                               })]
+ ... (89 more added lines; see GitHub link above)
```

#### 1693. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27346-L27361` → after: `L28317-L28332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28317-L28332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28317-L28332) · [Before (L27346-L27361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27346-L27361)

```diff
-                     function Rp(mm) {
-                       let {
-                         icon: xm,
-                         title: Qm,
-                         className: am,
-                         children: Xm
-                       } = mm;
-                       return (0, Gm.jsxs)("p", {
-                         className: nm()("StudioAiNextChangeCodeCheck", am),
-                         title: Qm,
-                         children: [(0, Gm.jsx)(Am.d, {
-                           name: xm,
-                           "aria-hidden": !0
-                         }), " ", Xm]
-                       })
-                     }
+                       function vg(UU) {
+                         let {
+                           icon: pU,
+                           title: aU,
+                           className: EU,
+                           children: cU
+                         } = UU;
+                         return (0, xU.jsxs)("p", {
+                           className: dU()("StudioAiNextChangeCodeCheck", EU),
+                           title: aU,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: pU,
+                             "aria-hidden": !0
+                           }), " ", cU]
+                         })
+                       }
```

#### 1694. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27363-L27365` → after: `L28334-L28336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28334-L28336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28334-L28336) · [Before (L27363-L27365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27363-L27365)

```diff
-                     function Hp(mm, xm) {
-                       return xm ? mm.slice(0, 1) : mm
-                     }
+                       function Ag(UU, pU) {
+                         return pU ? UU.slice(0, 1) : UU
+                       }
```

#### 1695. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27367-L27379` → after: `L28338-L28350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28338-L28350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28338-L28350) · [Before (L27367-L27379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27367-L27379)

```diff
-                     function ml(mm) {
-                       let {
-                         names: xm,
-                         t: Qm
-                       } = mm;
-                       return (0, Gm.jsx)(Gm.Fragment, {
-                         children: xm.map(((mm, Xm) => (0, Gm.jsxs)(am.Fragment, {
-                           children: [Xm > 0 && (Xm === xm.length - 1 ? ` ${Qm("and")} ` : ", "), (0, Gm.jsx)("code", {
-                             children: mm
-                           })]
-                         }, mm)))
-                       })
-                     }
+                       function ng(UU) {
+                         let {
+                           names: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsx)(xU.Fragment, {
+                           children: pU.map(((UU, cU) => (0, xU.jsxs)(EU.Fragment, {
+                             children: [cU > 0 && (cU === pU.length - 1 ? ` ${aU("and")} ` : ", "), (0, xU.jsx)("code", {
+                               children: UU
+                             })]
+                           }, UU)))
+                         })
+                       }
```

#### 1696. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27381-L27384` → after: `L28352-L28384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28352-L28384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28352-L28384) · [Before (L27381-L27384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27381-L27384)

```diff
-                     function xl(mm, xm) {
-                       var Qm;
-                       return mm.length <= 1 ? null !== (Qm = mm[0]) && void 0 !== Qm ? Qm : "" : `${mm.slice(0,-1).join(", ")} ${xm("and")} ${mm[mm.length-1]}`
-                     }
+                       function Mg(UU, pU) {
+                         var aU;
+                         return UU.length <= 1 ? null !== (aU = UU[0]) && void 0 !== aU ? aU : "" : `${UU.slice(0,-1).join(", ")} ${pU("and")} ${UU[UU.length-1]}`
+                       }
+ 
+                       function Kg(UU) {
+                         let {
+                           said: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+                         if (aU) {
+                           const UU = "secondMessage" === pU.kind || "sameWords" === pU.kind && ("onPlayerJoin" === pU.where || /\bwelcome\b/i.test(pU.text));
+                           return (0, xU.jsx)(vg, {
+                             icon: "layer-group",
+                             children: "gives" === pU.kind ? `${EU("You already give")} ${Mg(pU.items,EU)}.` : EU(UU ? "You already have this welcome message." : "You already have this message.")
+ ... (17 more added lines; see GitHub link above)
```

#### 1697. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27386-L27396` → after: `L28386-L28396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28386-L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28386-L28396) · [Before (L27386-L27396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27386-L27396)

```diff
-                     function Ql(mm) {
-                       let {
-                         said: xm,
-                         isKid: Qm,
-                         t: am
-                       } = mm;
-                       if (Qm) {
-                         const mm = "secondMessage" === xm.kind || "sameWords" === xm.kind && ("onPlayerJoin" === xm.where || /\bwelcome\b/i.test(xm.text));
-                         return (0, Gm.jsx)(Rp, {
-                           icon: "layer-group",
-                           children: "gives" === xm.kind ? `${am("You already give")} ${xl(xm.items,am)}.` : am(mm ? "You already have this welcome message." : "You already have this message.")
+                       function Vg(UU) {
+                         let {
+                           name: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "triangle-exclamation",
+                           title: aU("Pasted, this code stops at that line: ask the AI Helper which call Bloxd has for it"),
+                           children: [aU("Bloxd has no"), " ", (0, xU.jsx)("code", {
+                             children: `api.${pU}`
+                           }), ": ", aU("ask the AI Helper what to use")]
```

#### 1698. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27399-L27409` → after: `L28399-L28410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28399-L28410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28399-L28410) · [Before (L27399-L27409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27399-L27409)

```diff
-                       return (0, Gm.jsx)(Rp, {
-                         icon: "layer-group",
-                         children: "gives" === xm.kind ? (0, Gm.jsxs)(Gm.Fragment, {
-                           children: [am("Your game already does this"), ": ", (0, Gm.jsx)("code", {
-                             children: xm.where
-                           }), " ", am("gives"), " ", xl(xm.items, am)]
-                         }) : (0, Gm.jsxs)(Gm.Fragment, {
-                           children: ["sameWords" === xm.kind ? am("Your game already does this: your message says it") : am("Your game already has a welcome message: change its text rather than add a second"), " ", "(", (0, Gm.jsx)("code", {
-                             children: xm.where
-                           }), "): ", null === xm.line ? `"${xm.text}"` : (0, Gm.jsx)("code", {
-                             children: xm.line
+ 
+                       function bg(UU) {
+                         let {
+                           name: pU,
+                           alias: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "plus",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [EU("Add this line first"), ": ", (0, xU.jsx)("code", {
+                             children: `const ${pU} = ${aU}`
```

#### 1699. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27412-L27442` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28413) · [Before (L27412-L27442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27412-L27442)

```diff
-                       })
-                     }
- 
-                     function al(mm) {
-                       let {
-                         name: xm,
-                         t: Qm
-                       } = mm;
-                       return (0, Gm.jsxs)(Rp, {
-                         icon: "triangle-exclamation",
-                         title: Qm("Pasted, this code stops at that line: ask the AI Helper which call Bloxd has for it"),
-                         children: [Qm("Bloxd has no"), " ", (0, Gm.jsx)("code", {
-                           children: `api.${xm}`
-                         }), ": ", Qm("ask the AI Helper what to use")]
-                       })
-                     }
- ... (15 more removed lines; see GitHub link above)
+                       }
```

#### 1700. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27444-L27482` → after: `L28415-L28430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28415-L28430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28415-L28430) · [Before (L27444-L27482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27444-L27482)

```diff
-                     function Ol(mm) {
-                       let {
-                         runnable: xm,
-                         young: Qm,
-                         t: Xm
-                       } = mm;
-                       const {
-                         renamed: Om,
-                         loopName: nm,
-                         isBroadcast: gm,
-                         once: Ym,
-                         flagNames: cm
-                       } = xm, Km = [];
-                       null !== Om && Km.push((0, Gm.jsxs)(am.Fragment, {
-                         children: [Xm("Uses your callback's"), " ", (0, Gm.jsx)("code", {
-                           children: Om.to
- ... (23 more removed lines; see GitHub link above)
+                       function Cg(UU) {
+                         let {
+                           runnable: pU,
+                           young: aU,
+                           t: cU
+                         } = UU;
+                         const {
+                           renamed: XU,
+                           loopName: dU,
+                           isBroadcast: HU,
+                           once: sU,
+                           flagNames: hU
+                         } = pU, DU = [];
+                         null !== XU && DU.push((0, xU.jsxs)(EU.Fragment, {
+                           children: [cU("Uses your callback's"), " ", (0, xU.jsx)("code", {
+                             children: XU.to
```

#### 1701. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27484-L27516` → after: `L28432-L28460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28432-L28460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28432-L28460) · [Before (L27484-L27516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27484-L27516)

```diff
-                         }, "once"))
-                       } else null !== nm && Km.push((0, Gm.jsx)(am.Fragment, {
-                         children: Xm("Runs for each player")
-                       }, "loop"));
-                       return 0 === Km.length ? null : (0, Gm.jsxs)("p", {
-                         className: "StudioAiNextChangeCodeNote",
-                         children: [(0, Gm.jsx)(Am.d, {
-                           name: "user-check",
-                           "aria-hidden": !0
-                         }), " ", Km.map(((mm, xm) => (0, Gm.jsxs)(am.Fragment, {
-                           children: [xm > 0 && ". ", mm]
-                         }, xm)))]
-                       })
-                     }
- 
-                     function nl(mm, xm) {
- ... (17 more removed lines; see GitHub link above)
+                         }, "renamed"));
+                         for (const {
+                             from: AU,
+                             to: nU
+                           }
+                           of null !== (vU = null === aU || void 0 === aU ? void 0 : aU.renames) && void 0 !== vU ? vU : []) {
+                           var vU;
+                           (null === XU || void 0 === XU ? void 0 : XU.from) !== AU && DU.push((0, xU.jsxs)(EU.Fragment, {
+                             children: [cU("Uses your game's"), " ", (0, xU.jsx)("code", {
+                               children: nU
+                             })]
+                           }, `young-${AU}`))
+                         }
+                         if (!0 === (null === aU || void 0 === aU ? void 0 : aU.rewrites.includes("joinGuard")) && DU.push((0, xU.jsx)(EU.Fragment, {
+                             children: cU("No check needed: this runs once each time a player joins")
+                           }, "joinGuard")), HU && DU.push((0, xU.jsx)(EU.Fragment, {
+ ... (13 more added lines; see GitHub link above)
```

#### 1702. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27518` → after: `L28462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28462) · [Before (L27518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27518)

```diff
-                             name: "file-lines",
+                             name: "user-check",
```

#### 1703. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27520-L27546` → after: `L28464-L28507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28464-L28507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28464-L28507) · [Before (L27520-L27546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27520-L27546)

```diff
-                           }), " ", Xm("In your code"), ": ", (0, Gm.jsx)("code", {
-                             children: nm
-                           }), ", ", nl(gm, Xm)]
-                         }), (0, Gm.jsx)("pre", {
-                           children: (0, Gm.jsx)("code", {
-                             children: xm.map(((mm, xm) => "top" !== mm.kind ? (0, Gm.jsxs)(am.Fragment, {
-                               children: [xm > 0 && (0, Gm.jsxs)("span", {
-                                 className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceMore",
-                                 children: [(0, Gm.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceGutter"
-                                 }), (0, Gm.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceText",
-                                   children: "\u2026"
-                                 })]
-                               }), (0, Gm.jsx)(el, {
-                                 place: mm,
- ... (11 more removed lines; see GitHub link above)
+                           }), " ", DU.map(((UU, pU) => (0, xU.jsxs)(EU.Fragment, {
+                             children: [pU > 0 && ". ", UU]
+                           }, pU)))]
+                         })
+                       }
+ 
+                       function rg(UU, pU) {
+                         const aU = [...new Set(UU)];
+                         return 1 === aU.length ? `${pU("line")} ${aU[0]}` : `${pU("lines")} ${Mg(aU.map(String),pU)}`
+                       }
+ 
+                       function Tg(UU) {
+                         let {
+                           places: pU,
+                           isOpen: aU,
+                           t: cU
+ ... (28 more added lines; see GitHub link above)
```

#### 1704. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27548-L27555` → after: `L28509-L28527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28509-L28527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28509-L28527) · [Before (L27548-L27555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27548-L27555)

```diff
-                               }, xm))), null !== mm.first && (0, Gm.jsxs)("span", {
-                                 className: "StudioAiCodeInPlaceLine",
-                                 children: [(0, Gm.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceGutter",
-                                   children: "1"
-                                 }), (0, Gm.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceText",
-                                   children: mm.first
+                               }, pU) : (0, xU.jsxs)(EU.Fragment, {
+                                 children: [UU.added.map(((UU, pU) => (0, xU.jsxs)("span", {
+                                   className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceAdded",
+                                   children: [(0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: "+"
+                                   }), (0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceText",
+                                     children: UU
+                                   })]
+                                 }, pU))), null !== UU.first && (0, xU.jsxs)("span", {
+                                   className: "StudioAiCodeInPlaceLine",
+                                   children: [(0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: "1"
+                                   }), (0, xU.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 1705. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27557-L27562` → after: `L28529-L28533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28529-L28533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28529-L28533) · [Before (L27557-L27562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27557-L27562)

```diff
-                               })]
-                             }, xm)))
-                           })
-                         })]
-                       })
-                     }
+                               }, pU)))
+                             })
+                           })]
+                         })
+                       }
```

#### 1706. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27564-L27577` → after: `L28535-L28536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28535-L28536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28535-L28536) · [Before (L27564-L27577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27564-L27577)

```diff
-                     function Yl(mm) {
-                       let {
-                         names: xm,
-                         isOneLine: Qm,
-                         isKid: am,
-                         t: Xm
-                       } = mm;
-                       const Om = 1 === xm.length,
-                         nm = Xm(Om ? Qm ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : Qm ? "aren't in your code yet, so make them first or this line won't work." : "aren't in your code … [truncated]
-                         gm = Xm(Om ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
-                       return (0, Gm.jsxs)(Rp, {
-                         icon: "triangle-exclamation",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [(0, Gm.jsx)(ml, {
+                       function fg(UU) {
+                         let {
```

#### 1707. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27580-L27582` → after: `L28541-L28553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28541-L28553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28541-L28553) · [Before (L27580-L27582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27580-L27582)

```diff
-                         }), " ", am ? nm : gm]
-                       })
-                     }
+                         } = UU;
+                         const XU = 1 === pU.length,
+                           dU = cU(XU ? aU ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : aU ? "aren't in your code yet, so make them first or this line won't work." : "aren't in your co … [truncated]
+                           HU = cU(XU ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
+                         return (0, xU.jsxs)(vg, {
+                           icon: "triangle-exclamation",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [(0, xU.jsx)(ng, {
+                             names: pU,
+                             t: cU
+                           }), " ", EU ? dU : HU]
+                         })
+                       }
```

#### 1708. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27584-L27592` → after: `L28555-L28556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28555-L28556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28555-L28556) · [Before (L27584-L27592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27584-L27592)

```diff
-                     function vl(mm) {
-                       let {
-                         names: xm,
-                         t: Qm
-                       } = mm;
-                       return (0, Gm.jsxs)(Rp, {
-                         icon: "plus",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [Qm("Your game has no"), " ", (0, Gm.jsx)(ml, {
+                       function Wg(UU) {
+                         let {
```

#### 1709. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27595-L27618` → after: `L28559-L28564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28559-L28564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28559-L28564) · [Before (L27595-L27618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27595-L27618)

```diff
-                         }), " ", Qm("yet: add"), " ", 1 === xm.length ? Qm("it") : Qm("them"), " ", Qm("before pasting this")]
-                       })
-                     }
- 
-                     function cl(mm) {
-                       let {
-                         top: xm,
-                         join: Qm,
-                         isKid: am,
-                         t: Xm
-                       } = mm;
-                       const Om = xm.join("\n"),
-                         nm = Qm.join("\n");
-                       return (0, Gm.jsxs)("div", {
-                         className: "StudioAiTrackLine StudioAiSetupLines",
-                         children: [(0, Gm.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "plus",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [aU("Your game has no"), " ", (0, xU.jsx)(ng, {
+                             names: pU,
```

#### 1710. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27620-L27625` → after: `L28566-L28580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28566-L28580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28566-L28580) · [Before (L27620-L27625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27620-L27625)

```diff
-                           })]
-                         }), (0, Gm.jsx)("pre", {
-                           children: (0, Gm.jsx)("code", {
-                             children: Om
-                           })
-                         }), "" !== nm && (0, Gm.jsxs)(Gm.Fragment, {
+                           }), " ", aU("yet: add"), " ", 1 === pU.length ? aU("it") : aU("them"), " ", aU("before pasting this")]
+                         })
+                       }
+ 
+                       function qg(UU) {
+                         let {
+                           top: pU,
+                           join: aU,
+                           isKid: EU,
+                           t: cU
+                         } = UU;
+                         const XU = pU.join("\n"),
+                           dU = aU.join("\n");
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiTrackLine StudioAiSetupLines",
```

#### 1711. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27629-L27631` → after: `L28584-L28587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28584-L28587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28584-L28587) · [Before (L27629-L27631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27629-L27631)

```diff
-                               children: [Xm("And this as the first line inside"), " ", (0, Gm.jsx)("code", {
-                                 children: "onPlayerJoin"
-                               })]
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "plus",
+                                 "aria-hidden": !0
+                               }), " ", cU(EU ? "Paste this at the very top of your code first" : "Add this at the top of your World Code first")]
```

#### 1712. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27641-L27644` → after: `L28613-L28615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28613-L28615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28613-L28615) · [Before (L27641-L27644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27641-L27644)

```diff
-                         })]
-                       })
-                     }
-                     const Kl = 2;
+                         })
+                       }
+                       const lg = 2;
```

#### 1713. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27646-L27669` → after: `L28617-L28641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28617-L28641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28617-L28641) · [Before (L27646-L27669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27646-L27669)

```diff
-                     function yl(mm) {
-                       let {
-                         place: xm,
-                         isOpen: Qm,
-                         t: am
-                       } = mm;
-                       const {
-                         at: Xm
-                       } = xm;
-                       return (0, Gm.jsxs)("details", {
-                         className: "StudioAiCodeInPlace",
-                         open: Qm,
-                         children: [(0, Gm.jsxs)("summary", {
-                           children: [(0, Gm.jsx)(Am.d, {
-                             name: "file-lines",
-                             "aria-hidden": !0
- ... (8 more removed lines; see GitHub link above)
+                       function Rg(UU) {
+                         let {
+                           place: pU,
+                           isOpen: aU,
+                           t: EU
+                         } = UU;
+                         const {
+                           at: cU
+                         } = pU;
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiCodeInPlace",
+                           open: aU,
+                           children: [(0, xU.jsxs)("summary", {
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "file-lines",
+                               "aria-hidden": !0
+ ... (9 more added lines; see GitHub link above)
```

#### 1714. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27696-L27711` → after: `L28644-L28691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28644-L28691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28644-L28691) · [Before (L27696-L27711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27696-L27711)

```diff
-                         }), xm.added.map(((mm, Qm) => (0, Gm.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceAdded",
-                           children: [(0, Gm.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter",
-                             children: "+"
-                           }), (0, Gm.jsx)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: "insert" === xm.kind ? `  ${mm}` : mm
-                           })]
-                         }, `added-${Qm}`))), "insert" === xm.kind && xm.next.map(((mm, xm) => (0, Gm.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine",
-                           children: [(0, Gm.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter"
-                           }), (0, Gm.jsx)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: `  ${mm}`
+                         })
+                       }
+ 
+                       function Fg(UU) {
+                         let {
+                           place: pU,
+                           t: aU
+                         } = UU;
+                         const {
+                           at: EU
+                         } = pU;
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [(0, xU.jsxs)("span", {
+                             className: dU()("StudioAiCodeInPlaceLine", {
+                               StudioAiCodeInPlaceRemoved: "replace" === pU.kind
+                             }),
+ ... (32 more added lines; see GitHub link above)
```

#### 1715. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27713-L27719` → after: `L28693-L28770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28693-L28770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28693-L28770) · [Before (L27713-L27719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27713-L27719)

```diff
-                         }, `next-${xm}`))), "insert" === xm.kind && xm.next.length >= Kl && (0, Gm.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceMore",
-                           children: [(0, Gm.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter"
-                           }), (0, Gm.jsxs)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: ["  \u2026 ", Qm("the rest of"), " ", xm.name]
+                         })
+                       }
+                       const Pg = 2;
+ 
+                       function Ig(UU) {
+                         let {
+                           facts: pU,
+                           hardestSteps: aU = null,
+                           afterHardestStep: EU = null,
+                           feature: cU = null,
+                           askedAbout: XU = null,
+                           isAlso: HU = !1,
+                           context: sU
+                         } = UU;
+                         const {
+                           t: hU
+ ... (62 more added lines; see GitHub link above)
```

#### 1716. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27721-L27724` → after: `L28772-L28773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28772-L28773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28772-L28773) · [Before (L27721-L27724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27721-L27724)

```diff
-                         })]
-                       })
-                     }
-                     const Fl = 2;
+                         })
+                       }
```

#### 1717. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27726-L27744` → after: `L28775-L28806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28775-L28806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28775-L28806) · [Before (L27726-L27744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27726-L27744)

```diff
-                     function bl(mm) {
-                       let {
-                         facts: xm,
-                         hardestSteps: Qm = null,
-                         afterHardestStep: am = null,
-                         feature: Xm = null,
-                         askedAbout: Om = null,
-                         isAlso: gm = !1,
-                         context: Ym
-                       } = mm;
-                       const {
-                         t: cm
-                       } = Ym, Km = cI(Ym.worldCode, cm), ym = new Set, em = mm => KI(mm, Km, ym);
-                       return (0, Gm.jsxs)("div", {
-                         className: nm()("StudioAiDataFacts", {
-                           StudioAiAlsoInData: gm
- ... (3 more removed lines; see GitHub link above)
+                       function Zg(UU, pU) {
+                         return [UU, ...pU.map((UU => "string" === typeof UU ? UU : "code" in UU ? UU.code : ""))].join(" ")
+                       }
+ 
+                       function xg(UU, pU, aU, EU, cU, XU) {
+                         const dU = aU.map((UU => {
+                           const {
+                             label: pU,
+                             parts: aU
+                           } = il(UU, cU, XU);
+                           return Zg(pU, aU)
+                         }));
+                         return [UU, ...pU, ...dU, ...null === EU ? [] : [Zg("", [...EU.label, ...EU.parts])]].join("\n")
+                       }
+ 
+                       function zg(UU, pU, aU, EU, cU, XU) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1718. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27746` → after: `L28808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28808) · [Before (L27746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27746)

```diff
-                             name: gm ? "eye" : "magnifying-glass",
+                             name: "list",
```

#### 1719. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27748-L27750` → after: `L28810-L28816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28810-L28816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28810-L28816) · [Before (L27748-L27750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27748-L27750)

```diff
-                           }), cm(gm ? "Also in your data" : "What your data shows")]
-                         }), (0, Gm.jsxs)("ul", {
-                           children: [xm.map(((mm, xm) => {
+                           }), cU("Your events"), (0, xU.jsx)(fU.d, {
+                             name: "caret-right",
+                             className: "StudioAiYourEventsCaret",
+                             "aria-hidden": !0
+                           })]
+                         }), dU = jl(pU, cU), HU = (0, xU.jsx)("ul", {
+                           children: pU.map((UU => {
```

#### 1720. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27755` → after: `L28821-L28825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28821-L28825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28821-L28825) · [Before (L27755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27755)

```diff
-                               Xm = "deaths" === mm.kind ? Gk(Qm.parts, sk(mm.death, Ym.worldCode)) : Qm.parts;
+                               {
+                                 fact: XU
+                               } = UU,
+                               dU = "spot" === XU.kind && (0, NA.k)(UU.eventType) && "" !== XU.value ? `${UU.eventType}: ${XU.value}` : null,
+                               HU = null === dU ? pU.parts : CZ(pU.parts, bZ(dU, EU.worldCode));
```

#### 1721. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27760` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28830) · [Before (L27760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27760)

```diff
-                                 parts: em(Xm),
+                                 parts: HU,
```

#### 1722. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27763-L27863` → after: `L28833-L28848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28833-L28848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28833-L28848) · [Before (L27763-L27863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27763-L27863)

```diff
-                             }, xm)
-                           })), null !== Qm && (0, Gm.jsxs)("li", {
-                             className: "StudioAiHardestSteps",
-                             children: [(0, Gm.jsxs)("strong", {
-                               children: [Qm.title, ":"]
-                             }), (0, Gm.jsx)("ol", {
-                               children: Qm.rows.map(((mm, xm) => {
-                                 let {
-                                   label: Qm,
-                                   parts: am
-                                 } = mm;
-                                 return (0, Gm.jsxs)("li", {
-                                   children: [(0, Gm.jsxs)("strong", {
-                                     children: [Qm, ":"]
-                                   }), " ", (0, Gm.jsx)(Ep, {
-                                     parts: em(am),
- ... (85 more removed lines; see GitHub link above)
+                             }, UU.eventType)
+                           }))
+                         });
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiDataFacts StudioAiYourEvents",
+                           open: !aU,
+                           children: [(0, xU.jsx)("summary", {
+                             className: "StudioAiDataFactsTitle",
+                             children: XU
+                           }), null !== dU && (0, xU.jsx)("p", {
+                             className: "StudioAiYourEventsHint",
+                             children: dU
+                           }), HU]
+                         })
+                       }
+                       const Yg = 2;
```

#### 1723. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27865-L27886` → after: `L28850-L28856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28850-L28856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28850-L28856) · [Before (L27865-L27886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27865-L27886)

```diff
-                     function tl(mm) {
-                       let {
-                         card: xm,
-                         events: Qm,
-                         trackHeading: am,
-                         isGentle: Xm,
-                         context: Om
-                       } = mm;
-                       const {
-                         t: gm
-                       } = Om, {
-                         missing: Ym,
-                         next: cm,
-                         hint: Km
-                       } = function(mm, xm, Qm, am, Xm) {
-                         if (xF(Qm)) return {
- ... (6 more removed lines; see GitHub link above)
+                       function Ng(UU) {
+                         let {
+                           card: pU,
+                           events: aU,
+                           trackHeading: EU,
+                           isGentle: cU,
+                           context: XU
```

#### 1724. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27888-L27901` → after: `L28858-L28860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28858-L28860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28858-L28860) · [Before (L27888-L27901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27888-L27901)

```diff
-                         let nm, gm = [];
-                         if ("fewPlayers" === Om.kind) {
-                           const mm = Om.days < 7 ? ` (${Om.days} ${1===Om.days?Xm("day"):Xm("days")})` : "",
-                             xm = 1 === Om.players ? Xm("player this week") : Xm("players this week");
-                           nm = 0 === Om.players ? Xm("No players this week, so treat the reasons below as guesses.") : `${Xm("Only")} ${Om.players} ${xm}${mm}: ${Xm("too few to tell why people leave, so treat the reasons below as guesses.")}`, gm = Om.eventTypes
-                         } else nm = Om.isInCode ? Xm("None of your game's events has reached Studio yet, so it sees when players leave but not what they were doing.") : Xm("Your game sends no events yet, so Studio sees when players leave but not what they were doing.");
-                         let Ym = null;
-                         0 === xm.length && gm.length > 0 ? Ym = [`${Xm("You already log")} `, ...mt(gm.slice(0, xt), Xm), `: ${Xm("they will say more as players come.")}`] : 0 === xm.length && null !== am && (Ym = [`${Xm("Start with the line under")} "${am}" ${Xm("below.")}`]);
-                         let cm = null;
-                         return xm.length > 0 ? cm = [`${Xm("Studio shows each one after about")} ${sP} ${Xm("players send it")}: `, {
-                           stat: "playersPerEvent"
-                         }] : "fewPlayers" === Om.kind && (cm = [`${Xm("Studio can say why players leave after about")} ${dP} ${Xm("players a week")}: `, {
-                           stat: "sessionDropoff"
-                         }]), {
+                         const {
+                           t: HU
+                         } = XU, {
```

#### 1725. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27905-L27929` → after: `L28864-L28865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28864-L28865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28864-L28865) · [Before (L27905-L27929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27905-L27929)

```diff
-                         }
-                       }(xm, Qm, Om.ageBand, am, gm), ym = xF(Om.ageBand), em = null === Km ? null : (0, Gm.jsx)("p", {
-                         className: "StudioAiMeasureFirstHint",
-                         children: (0, Gm.jsx)(Ep, {
-                           parts: Km,
-                           context: Om
-                         })
-                       }), Fm = `${Qm.length} ${1===Qm.length?gm("event to log"):gm("events to log")}`;
-                       return (0, Gm.jsxs)("div", {
-                         className: nm()("StudioAiMeasureFirst", {
-                           StudioAiMeasureFirstInvite: ym
-                         }),
-                         children: [(0, Gm.jsxs)("p", {
-                           className: "StudioAiMeasureFirstTitle",
-                           children: [(0, Gm.jsx)(Am.d, {
-                             name: ym ? "lightbulb" : "hourglass",
- ... (9 more removed lines; see GitHub link above)
+                         } = iq(pU, aU, XU.ageBand, EU, HU), vU = FV(XU.ageBand), AU = null === DU ? null : (0, xU.jsx)("p", {
+                           className: "StudioAiMeasureFirstHint",
```

#### 1726. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27934-L27936` → after: `L28870-L28876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28870-L28876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28870-L28876) · [Before (L27934-L27936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27934-L27936)

```diff
-                         }), 0 === Qm.length ? em : (0, Gm.jsxs)("details", {
-                           open: Qm.length <= Pl,
-                           children: [(0, Gm.jsxs)("summary", {
+                         }), nU = `${aU.length} ${1===aU.length?HU("event to log"):HU("events to log")}`;
+                         return (0, xU.jsxs)("div", {
+                           className: dU()("StudioAiMeasureFirst", {
+                             StudioAiMeasureFirstInvite: vU
+                           }),
+                           children: [(0, xU.jsxs)("p", {
+                             className: "StudioAiMeasureFirstTitle",
```

#### 1727. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27938-L27939` → after: `L28878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28878) · [Before (L27938-L27939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27938-L27939)

```diff
-                               name: "caret-right",
-                               className: "StudioAiMeasureFirstCaret",
+                               name: vU ? "lightbulb" : "hourglass",
```

#### 1728. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27942-L27963` → after: `L28919-L28921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28919-L28921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28919-L28921) · [Before (L27942-L27963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27942-L27963)

```diff
-                           }), (0, Gm.jsx)("ul", {
-                             children: Qm.map((mm => (0, Gm.jsxs)("li", {
-                               children: [(0, Gm.jsxs)("p", {
-                                 children: [(0, Gm.jsx)("code", {
-                                   children: mm.eventType
-                                 }), " ", gm("shows"), " ", gm(ym ? mm.youngSees : mm.sees), "."]
-                               }), (0, Gm.jsx)(Lp, {
-                                 line: {
-                                   id: "",
-                                   callback: mm.callback,
-                                   eventType: mm.eventType,
-                                   code: mm.code,
-                                   sees: mm.sees
-                                 },
-                                 isGentle: Xm,
-                                 t: gm
- ... (6 more removed lines; see GitHub link above)
+                           })]
+                         })
+                       }
```

#### 1729. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27965-L27989` → after: `L28923-L28951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28923-L28951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28923-L28951) · [Before (L27965-L27989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27965-L27989)

```diff
-                     function Jl(mm) {
-                       let {
-                         stages: xm,
-                         isGentle: Qm,
-                         context: am
-                       } = mm;
-                       const {
-                         onOpenStat: Xm,
-                         t: Om
-                       } = am;
-                       return (0, Gm.jsx)("ol", {
-                         className: "StudioAiJourneyStrip",
-                         "aria-label": Om("How players get on in your game"),
-                         children: xm.map((mm => {
-                           const xm = mm.statKeys.slice(0, Fl).flatMap((mm => {
-                               const xm = rQ(mm);
- ... (9 more removed lines; see GitHub link above)
+                       function Lg(UU) {
+                         let {
+                           stages: pU,
+                           isGentle: aU,
+                           context: EU
+                         } = UU;
+                         const {
+                           onOpenStat: cU,
+                           t: XU
+                         } = EU;
+                         return (0, xU.jsx)("ol", {
+                           className: "StudioAiJourneyStrip",
+                           "aria-label": XU("How players get on in your game"),
+                           children: pU.map((UU => {
+                             const pU = UU.statKeys.slice(0, Pg).flatMap((UU => {
+                                 const pU = ya(UU);
+ ... (13 more added lines; see GitHub link above)
```

#### 1730. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27991-L27992` → after: `L28953-L28957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28953-L28957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28953-L28957) · [Before (L27991-L27992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27991-L27992)

```diff
-                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${mm.verdict}`,
-                                   children: Om(RY(mm.verdict, Qm))
+                                   className: "StudioAiJourneyStepReason",
+                                   children: UU.reason
+                                 }), (0, xU.jsxs)("span", {
+                                   className: "StudioAiJourneyStepTypical",
+                                   children: [XU(wD), ": ", UU.typical]
```

#### 1731. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L27994-L27999` → after: `L28959-L28977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28959-L28977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28959-L28977) · [Before (L27994-L27999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L27994-L27999)

```diff
-                               }), (0, Gm.jsx)("span", {
-                                 className: "StudioAiJourneyStepReason",
-                                 children: mm.reason
-                               }), (0, Gm.jsxs)("span", {
-                                 className: "StudioAiJourneyStepTypical",
-                                 children: [Om(Ov), ": ", mm.typical]
+                               });
+                             return (0, xU.jsxs)("li", {
+                               className: `StudioAiJourneyStep StudioAiJourneyStep-${UU.verdict}`,
+                               children: [void 0 === cU || void 0 === dU ? (0, xU.jsx)("div", {
+                                 className: "StudioAiJourneyStepOpen",
+                                 children: HU
+                               }) : (0, xU.jsx)("button", {
+                                 type: "button",
+                                 className: "StudioAiJourneyStepOpen",
+                                 onClick: () => {
+                                   cU(dU.key)
+                                 },
+                                 children: HU
+                               }), pU.length > 0 && (0, xU.jsx)("span", {
+                                 className: "StudioAiJourneyStepLinks",
+                                 children: pU.map((UU => (0, xU.jsx)(Co, {
+ ... (3 more added lines; see GitHub link above)
```

#### 1732. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28001-L28024` → after: `L28979-L28982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28979-L28982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28979-L28982) · [Before (L28001-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28001-L28024)

```diff
-                             });
-                           return (0, Gm.jsxs)("li", {
-                             className: `StudioAiJourneyStep StudioAiJourneyStep-${mm.verdict}`,
-                             children: [void 0 === Xm || void 0 === nm ? (0, Gm.jsx)("div", {
-                               className: "StudioAiJourneyStepOpen",
-                               children: gm
-                             }) : (0, Gm.jsx)("button", {
-                               type: "button",
-                               className: "StudioAiJourneyStepOpen",
-                               onClick: () => {
-                                 Xm(nm.key)
-                               },
-                               children: gm
-                             }), xm.length > 0 && (0, Gm.jsx)("span", {
-                               className: "StudioAiJourneyStepLinks",
-                               children: xm.map((mm => (0, Gm.jsx)(gp, {
- ... (8 more removed lines; see GitHub link above)
+                             }, UU.key)
+                           }))
+                         })
+                       }
```

#### 1733. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28026-L28032` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28984) · [Before (L28026-L28032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28026-L28032)

```diff
-                     function Al(mm) {
-                       let {
-                         sectionKey: xm,
-                         heading: Qm,
-                         t: am
-                       } = mm;
-                       const Xm = OY.find((mm => {
+                       function Gg(UU) {
```

#### 1734. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28034` → after: `L28986-L28988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28986-L28988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28986-L28988) · [Before (L28034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28034)

```diff
-                           key: Qm
+                           sectionKey: pU,
+                           heading: aU,
+                           t: EU
```

#### 1735. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28036-L28044` → after: `L28990-L29002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR28990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L28990-L29002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L28990-L29002) · [Before (L28036-L28044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28036-L28044)

```diff
-                         return Qm === xm
-                       }));
-                       return (0, Gm.jsxs)("h3", {
-                         children: [(0, Gm.jsx)(Am.d, {
-                           name: Xm.icon,
-                           "aria-hidden": !0
-                         }), am(Qm)]
-                       })
-                     }
+                         const cU = oh.find((UU => {
+                           let {
+                             key: aU
+                           } = UU;
+                           return aU === pU
+                         }));
+                         return (0, xU.jsxs)("h3", {
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: cU.icon,
+                             "aria-hidden": !0
+                           }), EU(aU)]
+                         })
+                       }
```

#### 1736. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28046-L28059` → after: `L29004-L29017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29004-L29017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29004-L29017) · [Before (L28046-L28059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28046-L28059)

```diff
-                     function Zl(mm, xm, Qm) {
-                       return (0, Gm.jsx)("ul", {
-                         className: "StudioAiTrackItems",
-                         children: mm.map((mm => (0, Gm.jsxs)("li", {
-                           children: [(0, Gm.jsx)("p", {
-                             children: kp(mm.text, Qm, RB)
-                           }), (0, Gm.jsx)(Lp, {
-                             line: mm.line,
-                             isGentle: xm,
-                             t: Qm.t
-                           })]
-                         }, mm.line.id)))
-                       })
-                     }
+                       function Sg(UU, pU, aU) {
+                         return (0, xU.jsx)("ul", {
+                           className: "StudioAiTrackItems",
+                           children: UU.map((UU => (0, xU.jsxs)("li", {
+                             children: [(0, xU.jsx)("p", {
+                               children: Lo(UU.text, aU, so)
+                             }), (0, xU.jsx)(hg, {
+                               line: UU.line,
+                               isGentle: pU,
+                               t: aU.t
+                             })]
+                           }, UU.line.id)))
+                         })
+                       }
```

#### 1737. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28061-L28144` → after: `L29019-L29022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29019-L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29019-L29022) · [Before (L28061-L28144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28061-L28144)

```diff
-                     function kl(mm) {
-                       var xm, Qm, Xm, Om, nm;
-                       let {
-                         markdown: gm,
-                         onOpenStat: Ym,
-                         statDays: cm = 7,
-                         nextChangeKey: Km,
-                         nextChangeTarget: ym = null,
-                         journey: em,
-                         trackLines: Fm = null,
-                         isGentle: bm,
-                         knownCodeNames: Dm = null,
-                         checkedNumbers: um = null,
-                         knownConstantLines: Pm = null,
-                         worldCode: tm = null,
-                         checkData: Jm = null,
- ... (68 more removed lines; see GitHub link above)
+                       function ig(UU) {
+                         var pU, aU, cU, XU, dU;
+                         let {
+                           markdown: HU,
```

#### 1738. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28146-L28189` → after: `L29024-L29028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29024-L29028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29024-L29028) · [Before (L28146-L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28146-L28189)

```diff
-                           days: cm,
-                           t: Um,
-                           codeNames: Dm,
-                           checkedNumbers: Mm.checkedNumbers,
-                           goodStages: Mm.goodStages,
-                           constantLines: Pm,
-                           constantDirections: Mm.constantDirections,
-                           constantRoles: Mm.constantRoles,
-                           constantGoals: Mm.constantGoals,
-                           turnedGoals: Mm.turnedGoals,
-                           itemNames: Em,
-                           apiNames: Bm,
-                           worldCode: tm,
-                           isCodeInPlaceOpen: null === Zm ? !0 === bm : xF(Zm),
-                           fewPlayers: Lm && "fewPlayers" === (null === dm || void 0 === dm ? void 0 : dm.thin.kind) ? dm.thin.players : null,
-                           checkData: Jm,
- ... (28 more removed lines; see GitHub link above)
+                           statDays: hU = 7,
+                           nextChangeKey: DU,
+                           nextChangeTarget: vU = null,
+                           journey: AU,
+                           trackLines: nU = null,
```

#### 1739. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28191-L28264` → after: `L29030-L29057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29030-L29057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29030-L29057) · [Before (L28191-L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28191-L28264)

```diff
-                           context: Cm
-                         }),
-                         ax = mm => 0 === RK(mm).length ? mm : HK(mm),
-                         Xx = null === im || void 0 === im ? void 0 : im.sections.find((mm => "fixFirst" === mm.key)),
-                         Ox = void 0 === Xx ? null : zb(ax(Xx.markdown)),
-                         nx = null !== (Qm = null === Ox || void 0 === Ox ? void 0 : Ox.nextChange) && void 0 !== Qm ? Qm : null,
-                         gx = null !== Qx || null !== nx;
-                       if ((0, am.useLayoutEffect)((() => {
-                           null === hm || void 0 === hm || hm(gx)
-                         }), [gx, hm]), null === im) return (0, Gm.jsxs)("div", {
-                         className: "StudioAiAnswerText",
-                         children: [Qx, gx ? (0, Gm.jsxs)("div", {
-                           className: "StudioAiAnswerBody",
-                           children: [Np(ax(zm), Cm), Hm]
-                         }) : (0, Gm.jsxs)(Gm.Fragment, {
-                           children: [Np(ax(zm), Cm), Hm]
- ... (58 more removed lines; see GitHub link above)
+                           knownCodeNames: VU = null,
+                           checkedNumbers: bU = null,
+                           knownConstantLines: CU = null,
+                           worldCode: rU = null,
+                           checkData: TU = null,
+                           ageBand: WU = null,
+                           numberFacts: qU = null,
+                           dataFacts: lU = null,
+                           moreDataFacts: RU = null,
+                           yourEvents: FU = null,
+                           weeklyPlayers: PU = null,
+                           measureFirst: IU = null,
+                           hardestSteps: ZU = null,
+                           askedAbout: zU = null,
+                           onHiddenBodyChange: BU
+                         } = UU;
+ ... (12 more added lines; see GitHub link above)
```

#### 1740. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28266-L28289` → after: `L29059-L29172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29059-L29172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29059-L29172) · [Before (L28266-L28289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28266-L28289)

```diff
-                         }(Ax, Zm, Um),
-                         kx = 0 === ux.length ? null : (0, Gm.jsx)(bl, {
-                           facts: ux,
-                           isAlso: !0,
-                           context: Cm
-                         }),
-                         ox = [...Px, ...(null !== (nm = null === Jx || void 0 === Jx ? void 0 : Jx.rows) && void 0 !== nm ? nm : []).map((mm => {
-                           let {
-                             label: xm,
-                             parts: Qm
-                           } = mm;
-                           return Vl(xm, Qm)
-                         })), ...null === Zx ? [] : [Vl("", Zx.parts)]],
-                         Sx = DB([Dx, ...ox].join("\n"), tm),
-                         Tx = null === Tm ? [] : function(mm, xm, Qm) {
-                           if (!xF(Qm)) return [];
- ... (8 more removed lines; see GitHub link above)
+                         }), [LU]);
+                         const GU = (0, EU.useMemo)((() => null === YU || null === rU ? null : {
+                             bloxd: YU,
+                             game: MR(rU)
+                           }), [YU, rU]),
+                           [SU, iU] = (0, EU.useState)(null),
+                           jU = (0, EU.useMemo)((() => fF(HU, null !== VU && void 0 !== VU ? VU : new Set)), [HU, VU]);
+                         (0, EU.useEffect)((() => {
+                           if (!jU) return;
+                           let UU = !0;
+                           return AI().then((pU => {
+                             UU && iU(pU)
+                           }), (UU => {
+                             console.error("Studio AI couldn't load Bloxd's game API names", UU)
+                           })), () => {
+                             UU = !1
+ ... (98 more added lines; see GitHub link above)
```

#### 1741. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28295-L28317` → after: `L29178-L29191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29178-L29191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29178-L29191) · [Before (L28295-L28317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28295-L28317)

```diff
-                           }));
-                           return [mm, ...xm, ...nm, ...null === am ? [] : [Vl("", [...am.label, ...am.parts])]].join("\n")
-                         }(Dx, ox, Tx, dx, Zm, Um), tm),
-                         Gx = [...Tx.map((mm => {
-                           let {
-                             eventType: xm
-                           } = mm;
-                           return xm
-                         })), ...null === rx ? [] : [rx.event.eventType]],
-                         fx = null === fm ? null : function(mm, xm) {
-                           var Qm;
-                           let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-                           return null !== (Qm = mm.find((mm => !am.includes(mm.eventType) && !LF(mm, xm)))) && void 0 !== Qm ? Qm : null
-                         }(fm, sx, Gx),
-                         hx = null === fx ? null : function(mm, xm, Qm) {
-                           const am = "young" === xm,
- ... (7 more removed lines; see GitHub link above)
+                           })),
+                           rp = null === ZU ? [] : Dl(ZU, [...Kp, ...bp], `${Vp}\n${zg(Xp,TU,vU,PU,HU,gU)}`, WU),
+                           Tp = null === ZU || 0 === rp.length ? null : vl(ZU, rp, WU, uU),
+                           fp = Hq(null === ZU || void 0 === ZU ? void 0 : ZU.after, [Vp, ...Cp].join("\n"), WU),
+                           Wp = null === fp ? null : sq(fp, WU, uU),
+                           qp = 0 === bp.length ? null : (0, xU.jsx)(Ig, {
+                             facts: bp,
+                             isAlso: !0,
+                             context: gU
+                           }),
+                           lp = [...Cp, ...(null !== (dU = null === Tp || void 0 === Tp ? void 0 : Tp.rows) && void 0 !== dU ? dU : []).map((UU => {
+                             let {
+                               label: pU,
+                               parts: aU
```

#### 1742. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28319-L28465` → after: `L29193-L29315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29193-L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29193-L29315) · [Before (L28319-L28465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28319-L28465)

```diff
-                           switch (nm.kind) {
-                             case "step": {
-                               const xm = [`${(0,lO.e)(mm.said)} ${Qm("in your description")}`],
-                                 gm = null === nm.category ? "" : ` ${Qm("in")} ${nm.category}`;
-                               if (am) return {
-                                 label: xm,
-                                 parts: [`${(0,lO.j)(nm.players)} ${Qm("players got to")} ${nm.step} ${Om}, ${Qm("of")} ${(0,lO.j)(nm.first.players)} ${Qm("who got to")} ${nm.first.name}${gm} `, Xm]
-                               };
-                               const Ym = null === nm.before ? "" : `, ${(0,lO.j)(nm.before.players)} \u2192 ${(0,lO.j)(nm.players)} ${Qm("from")} ${nm.before.name}`;
-                               return {
-                                 label: xm,
-                                 parts: [`${(0,lO.j)(nm.players)} ${Qm("of the")} ${(0,lO.j)(nm.first.players)} ${Qm("players who reached")} ${nm.first.name} ${Qm("got to")} ${nm.step}${Ym}${gm} (${Om}) `, Xm]
-                               }
-                             }
-                             case "deaths": {
-                               const xm = "" === nm.category ? "" : ` ${Qm("in")} ${nm.category}`,
- ... (131 more removed lines; see GitHub link above)
+                             return Zg(pU, aU)
+                           })), ...null === Wp ? [] : [Zg("", Wp.parts)]],
+                           Rp = Mk([Vp, ...lp].join("\n"), rU),
+                           Fp = null === FU ? [] : Ll(FU, Rp, WU),
+                           Pp = null === FU ? null : LZ(FU, rU, Rp, Fp, WU),
+                           Ip = null === Pp ? null : iZ(Pp, WU, uU),
+                           Zp = Mk(xg(Vp, lp, Fp, Ip, WU, uU), rU),
+                           xp = [...Fp.map((UU => {
+                             let {
+                               eventType: pU
+                             } = UU;
+                             return pU
+                           })), ...null === Pp ? [] : [Pp.event.eventType]],
+                           zp = null === zU ? null : ub(zU, Zp, xp),
+                           Bp = null === zp ? null : Yb(zp, WU, uU),
+                           Yp = 0 === Kp.length && null === Tp && null === Wp && null === Pp && null === Bp ? null : (0, xU.jsx)(Ig, {
+ ... (107 more added lines; see GitHub link above)
```

#### 1743. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28474-L28515` → after: `L29319-L29339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29319-L29339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29319-L29339) · [Before (L28474-L28515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28474-L28515)

```diff
-                           }, null !== xx && void 0 !== xx ? xx : ""), null !== ex && void 0 !== ex ? ex : Ox.rest)
-                         } else Bx && "tryNext" === am.key ? Wx(am, null, (0, Tb.w)(ax(am.markdown)), null === qx) : ix(px(am, Np(ax(am.markdown), Cm)));
-                         "goingWell" === am.key && (Lx = lx.length)
-                       }
-                       if (wx && null !== Ex && lx.splice(Lx, 0, Ex), !vx && Yx.length > 0) {
-                         const mm = {
-                           key: "trackNext",
-                           heading: YY("trackNext", mx)
-                         };
-                         ix(px(mm, Zl(Qy("", Yx, Um), mx, Cm)))
-                       }
-                       0 === lx.length && Mx.length > 0 && lx.push(Mx.shift());
-                       const Rx = (0, Gm.jsxs)(Gm.Fragment, {
-                           children: [lx, Mx.length > 0 && (0, Gm.jsxs)("details", {
-                             className: "StudioAiKidMore",
-                             children: [(0, Gm.jsxs)("summary", {
- ... (26 more removed lines; see GitHub link above)
+                           });
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiAnswerText",
+                           children: ["" !== Mp && (0, xU.jsx)("div", {
+                             className: "StudioAiAnswerSummary",
+                             children: go(ap(Mp), gU)
+                           }), null !== op && (0, xU.jsxs)("p", {
+                             className: "StudioAiKidGoingWell",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "star",
+                               "aria-hidden": !0
+                             }), (0, xU.jsxs)("span", {
+                               children: [(0, xU.jsxs)("strong", {
+                                 children: [uU("Going well"), ":"]
+                               }), " ", Lo(op, gU)]
+                             })]
+ ... (5 more added lines; see GitHub link above)
```

#### 1744. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28517-L28532` → after: `L29341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29341) · [Before (L28517-L28532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28517-L28532)

```diff
-                         }), !wx && Ex, Ux, kx, Nx, Qx, Hx, gx ? (0, Gm.jsxs)("div", {
-                           className: "StudioAiAnswerBody",
-                           children: [Rx, Rm, Hm]
-                         }) : (0, Gm.jsxs)(Gm.Fragment, {
-                           children: [Rx, Rm, Hm]
-                         })]
-                       })
-                     }
-                     var ol = Qm(433),
-                       Sl = Qm(1485),
-                       Tl = Qm(10254),
-                       rl = Qm(1397);
-                     const dl = 102e4;class sl {
-                       constructor(mm, xm) {
-                         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                         this.userContext = mm, this.gameAnalyticsId = xm, this.overviewGameServerUrl = Qm
+                         })
```

#### 1745. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28534-L28536` → after: `L29343-L29377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29343-L29377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29343-L29377) · [Before (L28534-L28536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28534-L28536)

```diff
-                       async askOverview(mm, xm) {
-                         for (let am = 0;; am++) {
-                           const Xm = (0, aY.i)(dl, xm);
+                       var jg = aU(434),
+                         eg = aU(1577),
+                         Qg = aU(10419),
+                         tg = aU(1484);
+                       const Jg = 102e4;class yg {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                           this.userContext = UU, this.gameAnalyticsId = pU, this.overviewGameServerUrl = aU
+                         }
+                         async askOverview(UU, pU) {
+                           for (let EU = 0;; EU++) {
+                             const cU = (0, yh.g)(Jg, pU);
+                             try {
+                               const {
+                                 gameServerUrl: pU
+                               } = await bU.e.getStudioAiGameServer(this.userContext, cU.signal);
+ ... (19 more added lines; see GitHub link above)
```

#### 1746. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28538-L28543` → after: `L29379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29379) · [Before (L28538-L28543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28538-L28543)

```diff
-                             const {
-                               gameServerUrl: xm
-                             } = await um.b.getStudioAiGameServer(this.userContext, Xm.signal);
-                             if (null === xm) throw new Error("Studio AI: the social server knows of no game server");
-                             const Qm = await this.post(xm, "overview", mm, Xm.signal);
-                             return this.overviewGameServerUrl = xm, Qm
+                             return await this.post(this.overviewGameServerUrl, "repair", UU, aU.signal)
```

#### 1747. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28545-L28546` → after: `L29381-L29382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29381-L29382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29381-L29382) · [Before (L28545-L28546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28545-L28546)

```diff
-                             if (xm.aborted) throw (0, aY.h)(xm);
-                             if (am >= 1 || Xm.signal.aborted || Qm instanceof ol.d && 435 === Qm.httpCode) return console.warn("Studio AI: the game server couldn't answer", Qm), {
+                             if (pU.aborted) throw (0, yh.f)(pU);
+                             return console.warn("Studio AI: the game server couldn't repair its answer", EU), {
```

#### 1748. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28548-L28549` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29384) · [Before (L28548-L28549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28548-L28549)

```diff
-                             };
-                             console.warn("Studio AI: the game server couldn't be reached, so another is asked", Qm)
+                             }
```

#### 1749. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28555-L28559` → after: `L29405-L29448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29405-L29448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29405-L29448) · [Before (L28555-L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28555-L28559)

```diff
-                       async askRepair(mm, xm) {
-                         if (null === this.overviewGameServerUrl) return {
-                           outcome: "failed"
-                         };
-                         const Qm = (0, aY.i)(dl, xm);
+                       class kg {
+                         constructor(UU) {
+                           this.userContext = UU
+                         }
+                         getGameStats(UU) {
+                           return eU.d.getGameStats(this.userContext, UU, "all")
+                         }
+                         getCustomGameBaseline() {
+                           return eU.d.getCustomGameBaseline(this.userContext, "all")
+                         }
+                         getGameCcu(UU, pU) {
+                           return eU.d.getGameCcu(this.userContext, UU, pU, "all")
+                         }
+                         getGameCustomEvents(UU) {
+                           return eU.d.getGameCustomEvents(this.userContext, UU)
+                         }
+ ... (28 more added lines; see GitHub link above)
```

#### 1750. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28561` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29450) · [Before (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28561)

```diff
-                           return await this.post(this.overviewGameServerUrl, "repair", mm, Qm.signal)
+                           return await aU()
```

#### 1751. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28563-L28568` → after: `L29452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29452) · [Before (L28563-L28568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28563-L28568)

```diff
-                           if (xm.aborted) throw (0, aY.h)(xm);
-                           return console.warn("Studio AI: the game server couldn't repair its answer", am), {
-                             outcome: "failed"
-                           }
-                         } finally {
-                           Qm.clear()
+                           return console.error(`The Studio AI export couldn't load ${pU}`, EU), UU.push(pU), null
```

#### 1752. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28571-L28625` → after: `L29455-L29506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29455-L29506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29455-L29506) · [Before (L28571-L28625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28571-L28625)

```diff
-                       async post(mm, xm, Qm, am) {
-                         const Xm = Sl.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Tl.c.hostFor(mm));
-                         if (Xm.isError()) throw new Error(`Studio AI: ${Xm.asError().message}`);
-                         const Om = `${Sl.clientSideServerUrls.getHttpUrlFromWebSocketUrl(Xm.getValue())}/studio-ai/ask`,
-                           nm = {
-                             gameAnalyticsId: this.gameAnalyticsId,
-                             ageBand: Qm.ageBand,
-                             gameTier: Qm.gameTier,
-                             step: xm
-                           };
-                         return await (0, rl.postJsonWithMetricsCookiesAndJsonResponse)(Om, nm, {
-                           retries: 0,
-                           signal: am
-                         }, this.userContext.getMetricsCookies())
-                       }
-                     }
- ... (39 more removed lines; see GitHub link above)
+                       async function Og(UU, pU, aU, EU) {
+                         const cU = Object.entries(EU.playerTotals).filter((UU => {
+                             let [pU] = UU;
+                             return pU !== GE.b
+                           })).map((UU => {
+                             let [pU, aU] = UU;
+                             const EU = Object.entries(aU).flatMap((UU => {
+                                 let [aU, EU] = UU;
+                                 return Object.entries(EU).map((UU => {
+                                   let [EU, cU] = UU;
+                                   return {
+                                     event: {
+                                       game_category_id: pU,
+                                       event_type: aU,
+                                       event_value: EU
+                                     },
+ ... (36 more added lines; see GitHub link above)
```

#### 1753. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28627-L28634` → after: `L29508-L29540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29508-L29540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29508-L29540) · [Before (L28627-L28634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28627-L28634)

```diff
-                     }
-                     const fl = 15,
-                       hl = 3,
-                       Ul = "how many players got each event in the flow and went from one to the next";async function Nl(mm, xm, Qm) {
-                       try {
-                         return await Qm()
-                       } catch (am) {
-                         return console.error(`The Studio AI export couldn't load ${xm}`, am), mm.push(xm), null
+                       async function Um(UU, pU, aU, EU, cU) {
+                         let XU = "saved",
+                           dU = EU;
+                         if (null === dU && null !== cU && (XU = "automatic", dU = await Og(UU, pU, aU, cU)), null === dU) return null;
+                         const HU = TX(aU, dU, !1),
+                           sU = await wg(UU, "the event flow's counts", (() => pU.getGameEventFlow({
+                             ...HU.request,
+                             requestedNodeIndices: HU.nodeKeys.map(((UU, pU) => pU))
+                           })));
+                         if (null === sU) return null;
+                         if (sU.arrowsPaused) return UU.push(mg), null;
+                         const hU = lX(HU, WX(HU, sU), new Map),
+                           DU = RX(dU);
+                         return {
+                           source: XU,
+                           edges: FX(dU, hU).flatMap((UU => {
+ ... (17 more added lines; see GitHub link above)
```

#### 1754. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28636-L28681` → after: `L29542-L29551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29542-L29551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29542-L29551) · [Before (L28636-L28681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28636-L28681)

```diff
-                     }
-                     async function wl(mm, xm, Qm, am, Xm) {
-                       let Om = "saved",
-                         nm = am;
-                       if (null === nm && null !== Xm && (Om = "automatic", nm = await async function(mm, xm, Qm, am) {
-                           const Xm = Object.entries(am.playerTotals).filter((mm => {
-                               let [xm] = mm;
-                               return xm !== Ka.c
-                             })).map((mm => {
-                               let [xm, Qm] = mm;
-                               const am = Object.entries(Qm).flatMap((mm => {
-                                   let [Qm, am] = mm;
-                                   return Object.entries(am).map((mm => {
-                                     let [am, Xm] = mm;
-                                     return {
-                                       event: {
- ... (30 more removed lines; see GitHub link above)
+                       async function pm(UU, pU, aU) {
+                         const EU = await wg(UU, "player heatmaps", (() => pU.getGamePlayerHeatmap(aU)));
+                         if (null === EU) return [];
+                         const cU = Object.entries(EU.heatmapsByCategory).sort(((UU, pU) => {
+                             let [, aU] = UU, [, EU] = pU;
+                             return EU.totalCount - aU.totalCount
+                           })).slice(0, gg),
+                           XU = [],
+                           dU = await Promise.all(cU.map((async UU => {
+                             var EU;
```

#### 1755. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28684-L28685` → after: `L29555-L29557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29555-L29557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29555-L29557) · [Before (L28684-L28685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28684-L28685)

```diff
-                               from: nm[xm],
-                               to: nm[Qm]
+                               gameCategoryId: cU,
+                               players: dU,
+                               events: null !== (EU = null === HU || void 0 === HU ? void 0 : HU.events) && void 0 !== EU ? EU : []
```

#### 1756. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28687-L28720` → after: `L29559-L29560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29559-L29560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29559-L29560) · [Before (L28687-L28720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28687-L28720)

```diff
-                           }));
-                           return 0 === Ym.length ? null : {
-                             nodes: nm,
-                             edges: Ym
-                           }
-                         }(mm, xm, Qm, Xm)), null === nm) return null;
-                       const gm = dX(Qm, nm, !1),
-                         Ym = await Nl(mm, "the event flow's counts", (() => xm.getGameEventFlow({
-                           ...gm.request,
-                           requestedNodeIndices: gm.nodeKeys.map(((mm, xm) => xm))
-                         })));
-                       if (null === Ym) return null;
-                       if (Ym.arrowsPaused) return mm.push(Ul), null;
-                       const cm = fX(gm, sX(gm, Ym), new Map),
-                         Km = hX(nm);
-                       return {
- ... (18 more removed lines; see GitHub link above)
+                           })));
+                         return XU.length > 0 && UU.push(1 === XU.length ? XU[0] : `event heatmaps in ${XU.length} game categories`), dU
```

#### 1757. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28722-L28734` → after: `L29562-L29571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29562-L29571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29562-L29571) · [Before (L28722-L28734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28722-L28734)

```diff
-                     }
-                     async function Il(mm, xm, Qm) {
-                       const am = await Nl(mm, "player heatmaps", (() => xm.getGamePlayerHeatmap(Qm)));
-                       if (null === am) return [];
-                       const Xm = Object.entries(am.heatmapsByCategory).sort(((mm, xm) => {
-                           let [, Qm] = mm, [, am] = xm;
-                           return am.totalCount - Qm.totalCount
-                         })).slice(0, hl),
-                         Om = [],
-                         nm = await Promise.all(Xm.map((async mm => {
-                           var am;
-                           let [Xm, nm] = mm;
-                           const gm = await Nl(Om, "event heatmaps in " + ("" === Xm ? "the default game category" : "a game category"), (() => xm.getGameEventHeatmaps(Qm, Xm)));
+ 
+                       function am(UU) {
+                         const {
+                           [RE]: pU, ...aU
+                         } = UU;
+                         return aU
+                       }
+                       async function Em(UU, pU, aU, EU) {
+                         const [cU, XU, dU, HU, sU] = await Promise.all([wg(UU, "custom events", (async () => {
+                           const UU = await pU.getGameCustomEvents(aU);
```

#### 1758. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28736-L28738` → after: `L29573-L29574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29573-L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29573-L29574) · [Before (L28736-L28738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28736-L28738)

```diff
-                             gameCategoryId: Xm,
-                             players: nm,
-                             events: null !== (am = null === gm || void 0 === gm ? void 0 : gm.events) && void 0 !== am ? am : []
+                             byEvent: am(UU.byEvent),
+                             byGameCategory: UU.byGameCategory.filter((UU => UU.gameCategoryId !== RE))
```

#### 1759. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28740-L28752` → after: `L29576-L29578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29576-L29578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29576-L29578) · [Before (L28740-L28752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28740-L28752)

```diff
-                         })));
-                       return Om.length > 0 && mm.push(1 === Om.length ? Om[0] : `event heatmaps in ${Om.length} game categories`), nm
-                     }
- 
-                     function El(mm) {
-                       const {
-                         [xa]: xm, ...Qm
-                       } = mm;
-                       return Qm
-                     }
-                     async function Bl(mm, xm, Qm, am) {
-                       const [Xm, Om, nm, gm, Ym] = await Promise.all([Nl(mm, "custom events", (async () => {
-                         const mm = await xm.getGameCustomEvents(Qm);
+                         })), wg(UU, "how many players sent each custom event", (async () => ({
+                           playerTotals: am((await pU.getGameCustomEventsPlayerTotals(aU)).playerTotals)
+                         }))), wg(UU, "the numbers custom events carry", (() => pU.getGameEventValues(aU))), wg(UU, "each player's latest number in custom events", (() => pU.getGamePlayerEventValues(aU))), pm(UU, pU, aU)]);
```

#### 1760. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28754-L28766` → after: `L29580-L29586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29580-L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29580-L29586) · [Before (L28754-L28766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28754-L28766)

```diff
-                           byEvent: El(mm.byEvent),
-                           byGameCategory: mm.byGameCategory.filter((mm => mm.gameCategoryId !== xa))
-                         }
-                       })), Nl(mm, "how many players sent each custom event", (async () => ({
-                         playerTotals: El((await xm.getGameCustomEventsPlayerTotals(Qm)).playerTotals)
-                       }))), Nl(mm, "the numbers custom events carry", (() => xm.getGameEventValues(Qm))), Nl(mm, "each player's latest number in custom events", (() => xm.getGamePlayerEventValues(Qm))), Il(mm, xm, Qm)]);
-                       return {
-                         customEvents: Xm,
-                         playerTotals: Om,
-                         eventValues: nm,
-                         playerEventValues: gm,
-                         heatmaps: Ym,
-                         flow: await wl(mm, xm, Qm, am, Om)
+                           customEvents: cU,
+                           playerTotals: XU,
+                           eventValues: dU,
+                           playerEventValues: HU,
+                           heatmaps: sU,
+                           flow: await Um(UU, pU, aU, EU, XU)
+                         }
```

#### 1761. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28768-L28776` → after: `L29588-L29615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29588-L29615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29588-L29615) · [Before (L28768-L28776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28768-L28776)

```diff
-                     }
-                     async function pl(mm, xm, Qm) {
-                       var am;
-                       const Xm = Qm.gameAnalyticsId;
-                       if (null === (0, gm.i)(Xm)) return null;
-                       const Om = await Nl(mm, Oy, (() => xm.getGameWorldCodeDigest(Xm)));
-                       return null !== Om && null === Om.digest && "isMissing" in Om && !0 === Om.isMissing && mm.push(Oy), null !== (am = null === Om || void 0 === Om ? void 0 : Om.digest) && void 0 !== am ? am : null
-                     }
-                     var ll = Qm(10268);
+                       async function cm(UU, pU, aU) {
+                         var EU;
+                         const cU = aU.gameAnalyticsId;
+                         if (null === (0, HU.j)(cU)) return null;
+                         const XU = await wg(UU, MM, (() => pU.getGameWorldCodeDigest(cU)));
+                         return null !== XU && null === XU.digest && "isMissing" in XU && !0 === XU.isMissing && UU.push(MM), null !== (EU = null === XU || void 0 === XU ? void 0 : XU.digest) && void 0 !== EU ? EU : null
+                       }
+                       async function Xm(UU, pU, aU) {
+                         const EU = [],
+                           cU = pU.gameAnalyticsId,
+                           [XU, dU, HU, sU, hU] = await Promise.all([wg(EU, "the game's daily stats", (() => UU.getGameStats(cU))), wg(EU, "the median custom game's figures", (() => UU.getCustomGameBaseline())), wg(EU, "concurrent players", (() => UU.getGameCcu(cU, "30d"))), Em(EU … [truncated]
+                         return {
+                           game: pU,
+                           exportedAtMs: Date.now(),
+                           stats: XU,
+                           baseline: dU,
+ ... (12 more added lines; see GitHub link above)
```

#### 1762. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28778-L28850` → after: `L29617-L29690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29617-L29690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29617-L29690) · [Before (L28778-L28850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28778-L28850)

```diff
-                     function Ml(mm) {
-                       let {
-                         title: xm,
-                         text: Qm,
-                         renderText: Xm,
-                         loadingText: Om,
-                         isLoadingStopped: gm = !1,
-                         loadingAction: Ym,
-                         note: cm,
-                         actions: Km,
-                         notice: ym,
-                         isExpanded: em,
-                         onExpandedChange: Fm
-                       } = mm;
-                       const {
-                         t: bm
- ... (57 more removed lines; see GitHub link above)
+                       function Hm(UU) {
+                         let {
+                           title: pU,
+                           text: aU,
+                           renderText: cU,
+                           loadingText: XU,
+                           isLoadingStopped: HU = !1,
+                           loadingAction: sU,
+                           note: hU,
+                           actions: DU,
+                           notice: vU,
+                           isExpanded: AU,
+                           onExpandedChange: nU
+                         } = UU;
+                         const {
+                           t: MU
+ ... (58 more added lines; see GitHub link above)
```

#### 1763. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28872-L28873` → after: `L29693-L29697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29693-L29697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29693-L29697) · [Before (L28872-L28873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28872-L28873)

```diff
-                       }))
-                     }
+                       }
+                       const sm = 6e4,
+                         hm = 3,
+                         Dm = 2e4,
+                         Am = 1e3;
```

#### 1764. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28875-L28878` → after: `L29699-L29711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29699-L29711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29699-L29711) · [Before (L28875-L28878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28875-L28878)

```diff
-                     function Ll(mm) {
-                       return {
-                         checkedNumbers: Pb(mm),
-                         numberFacts: mf(mm)
+                       function nm(UU, pU) {
+                         return new Promise(((aU, EU) => {
+                           if (pU.aborted) return void EU((0, yh.f)(pU));
+                           const cU = () => {
+                               clearTimeout(XU), EU((0, yh.f)(pU))
+                             },
+                             XU = setTimeout((() => {
+                               pU.removeEventListener("abort", cU), aU()
+                             }), UU);
+                           pU.addEventListener("abort", cU, {
+                             once: !0
+                           })
+                         }))
```

#### 1765. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28882-L28884` → after: `L29714-L29719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29714-L29719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29714-L29719) · [Before (L28882-L28884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28882-L28884)

```diff
-                     function Cl(mm) {
-                       return `${mm.ageBand}|${mm.gameTier}`
-                     }
+                       function Mm(UU) {
+                         return {
+                           checkedNumbers: HC(UU),
+                           numberFacts: zG(UU)
+                         }
+                       }
```

#### 1766. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28886-L28890` → after: `L29721-L29722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29721-L29722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29721-L29722) · [Before (L28886-L28890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28886-L28890)

```diff
-                     function Rl(mm) {
-                       const [xm, Qm] = mm.split("|");
-                       return {
-                         ageBand: xm,
-                         gameTier: Qm
+                       function Km(UU) {
+                         return `${UU.ageBand}|${UU.gameTier}`
```

#### 1767. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28894-L28930` → after: `L29725-L29757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29725-L29757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29725-L29757) · [Before (L28894-L28930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28894-L28930)

```diff
-                     function Hl(mm) {
-                       var xm, Qm;
-                       let {
-                         game: Xm,
-                         canOverride: Om,
-                         onOpenStat: nm,
-                         onAnswerShown: gm
-                       } = mm;
-                       const {
-                         t: Ym
-                       } = (0, Vm.A)(), {
-                         userContext: cm,
-                         isUserContextUpdating: Km
-                       } = (0, Dm.d)(), [ym, em] = (0, am.useState)(null), [Fm, bm] = (0, am.useState)(null), [um, Pm] = (0, am.useState)(null), [tm, Zm] = (0, am.useState)(null), [km, om] = (0, am.useState)("asking"), [Sm, Tm] = (0, am.useState)(0), rm = (0, am.useRef)(null), dm  … [truncated]
-                       (0, am.useEffect)((() => {
-                         if (Km) return;
- ... (21 more removed lines; see GitHub link above)
+                       function Vm(UU) {
+                         const [pU, aU] = UU.split("|");
+                         return {
+                           ageBand: pU,
+                           gameTier: aU
+                         }
+                       }
+ 
+                       function bm(UU) {
+                         var pU, aU;
+                         let {
+                           game: cU,
+                           canOverride: XU,
+                           onOpenStat: dU,
+                           onAnswerShown: HU
+                         } = UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 1768. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28932-L28967` → after: `L29759-L29765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29759-L29765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29759-L29765) · [Before (L28932-L28967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28932-L28967)

```diff
-                         }(new Gl(cm), Nm, xm.edges.length > 0 ? xm : null).then((xm => {
-                           mm && em(xm)
-                         })).catch((mm => {
-                           console.error("Studio AI couldn't load the game's data", mm)
-                         })), () => {
-                           mm = !1
-                         }
-                       }), [Km, cm, Nm]), (0, am.useEffect)((() => {
-                         if (!hm) return;
-                         const mm = setTimeout((() => {
-                           Um(!1)
-                         }), 2e3);
-                         return () => {
-                           clearTimeout(mm)
-                         }
-                       }), [hm]);
- ... (20 more removed lines; see GitHub link above)
+                         }), [DU, hU, YU]), (0, EU.useEffect)((() => {
+                           if (!BU) return;
+                           const UU = setTimeout((() => {
+                             uU(!1)
+                           }), 2e3);
+                           return () => {
+                             clearTimeout(UU)
```

#### 1769. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28969-L28980` → after: `L29767-L29769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29767-L29769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29767-L29769) · [Before (L28969-L28980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28969-L28980)

```diff
-                         }(ym)), [ym]),
-                         pm = (0, am.useMemo)((() => null === ym || null === Em ? null : Ll(JF(ym, Rl(Em)))), [ym, Em]),
-                         lm = null === pm ? null : Jb(pm.checkedNumbers),
-                         Mm = null !== Fm,
-                         im = Kx(Xm.name) || "game",
-                         Wm = function(mm, xm) {
-                           var Qm, am;
-                           return JSON.stringify([ie, mm.gameAnalyticsId, mm.name, null !== (Qm = mm.genre) && void 0 !== Qm ? Qm : null, null !== (am = mm.description) && void 0 !== am ? am : null, mm.gameUpdatedAt, null === mm.ranks, null !== xm && void 0 !== xm ? xm : "estimate … [truncated]
-                         }(Nm, null === Fm ? null : Cl(Fm));
-                       (0, am.useEffect)((() => {
-                         var mm, xm;
-                         const Qm = rF(Wm),
+                         }), [BU]);
+                         const NU = null === vU ? null : eV(vU),
+                           LU = null !== nU && void 0 !== nU ? nU : NU,
```

#### 1770. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L28982-L29011` → after: `L29771-L29779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29771-L29779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29771-L29779) · [Before (L28982-L29011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L28982-L29011)

```diff
-                           Xm = null !== (mm = null === am || void 0 === am ? void 0 : am.ageBand) && void 0 !== mm ? mm : null,
-                           Om = void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.ageBand) && null !== Xm && Qm.ageBand !== Xm,
-                           nm = void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.numbersKey) && Qm.numbersKey === lm ? pm : null;
-                         if (Pm(null === Qm || Om ? null : {
-                             text: Qm.text,
-                             trackLines: null !== (xm = Qm.trackLines) && void 0 !== xm ? xm : null,
-                             checks: nm
-                           }), Zm(null), om("asking"), null === ym || null === am || null === Xm || null === lm) return;
-                         const gm = null === ym.worldCode && ym.missing.includes(Oy),
-                           Ym = null !== Qm && function(mm, xm) {
-                             return !(void 0 !== mm.ageBand && mm.ageBand !== xm.ageBand || !0 === mm.isCodeMissing && !xm.isCodeMissing) && (mm.isFinal || mm.numbersKey === xm.numbersKey)
-                           }(Qm, {
-                             ageBand: Xm,
-                             isCodeMissing: gm,
-                             numbersKey: lm
-                           }) ? Qm : null;
- ... (14 more removed lines; see GitHub link above)
+                           SU = (0, EU.useMemo)((() => Ql(vU)), [vU]),
+                           iU = (0, EU.useMemo)((() => null === vU || null === GU ? null : Mm(mV(vU, Vm(GU)))), [vU, GU]),
+                           jU = null === iU ? null : hC(iU.checkedNumbers),
+                           eU = null !== nU,
+                           QU = vp(cU.name) || "game",
+                           tU = ab(YU, null === nU ? null : Km(nU));
+                         (0, EU.useEffect)((() => {
+                           var UU, pU;
+                           const aU = (EU = tU, cb(Hb(), EU, Date.now()));
```

#### 1771. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29013-L29064` → after: `L29781-L29791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29781-L29791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29781-L29791) · [Before (L29013-L29064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29013-L29064)

```diff
-                           const Xm = await em.askRepair(am, Km.signal);
-                           "unchanged" !== Xm.outcome ? "answered" === Xm.outcome ? (bm({
-                             text: Xm.text,
-                             trackLines: null !== (Qm = mm.trackLines) && void 0 !== Qm ? Qm : null,
-                             checks: xm
-                           }), sF(Wm, {
-                             ...mm,
-                             text: Xm.text,
-                             isFinal: !0
-                           })) : console.warn(`Studio AI couldn't repair its answer (${Xm.outcome}), so the first one stays`) : dF(Wm)
-                         };
-                         return (async () => {
-                           if (Mm && await zl(ql, Km.signal), null === Ym)
-                             for (let mm = 1;; mm++) {
-                               const xm = await em.askOverview(am, Km.signal);
-                               if ("answered" === xm.outcome) {
- ... (36 more removed lines; see GitHub link above)
+                           const cU = null === GU ? null : Vm(GU),
+                             XU = null !== (UU = null === cU || void 0 === cU ? void 0 : cU.ageBand) && void 0 !== UU ? UU : null,
+                             dU = void 0 !== (null === aU || void 0 === aU ? void 0 : aU.ageBand) && null !== XU && aU.ageBand !== XU,
+                             HU = void 0 !== (null === aU || void 0 === aU ? void 0 : aU.numbersKey) && aU.numbersKey === jU ? iU : null;
+                           if (CU(null === aU || dU ? null : {
+                               text: aU.text,
+                               trackLines: null !== (pU = aU.trackLines) && void 0 !== pU ? pU : null,
+                               checks: HU
+                             }), WU(null), lU("asking"), null === vU || null === cU || null === XU || null === jU) return;
+                           const sU = null === vU.worldCode && vU.missing.includes(MM),
+                             DU = null !== aU && sb(aU, {
```

#### 1772. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29066` → after: `L29793-L29801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29793-L29801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29793-L29801) · [Before (L29066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29066)

```diff
-                               gameTier: xm
+                               isCodeMissing: sU,
+                               numbersKey: jU
+                             }) ? aU : null;
+                           if (null !== DU && (DU.isFinal || null === IU.current)) return;
+                           const AU = new AbortController,
+                             nU = new yg(hU, YU.gameAnalyticsId, IU.current);
+                           let MU = null !== aU && !dU;
+                           const KU = UU => {
+                               MU ? WU(UU) : (MU = !0, CU(UU))
```

#### 1773. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29068-L29071` → after: `L29803-L29851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29803-L29851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29803-L29851) · [Before (L29068-L29071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29068-L29071)

```diff
-                             am = null !== wm && Cl(wm) === Cl(Qm);
-                           return {
-                             value: Cl(Qm),
-                             label: am ? `${qm(Qm)} (${Ym("estimate")})` : qm(Qm)
+                             VU = setTimeout((() => {
+                               lU((UU => "asking" === UU ? "slow" : UU))
+                             }), Dm);
+                           PU.current = () => {
+                             AU.abort(), lU("stopped")
+                           };
+                           const bU = async (UU, pU) => {
+                             var aU;
+                             const EU = await nU.askRepair(cU, AU.signal);
+                             "unchanged" !== EU.outcome ? "answered" === EU.outcome ? (KU({
+                               text: EU.text,
+                               trackLines: null !== (aU = UU.trackLines) && void 0 !== aU ? aU : null,
+                               checks: pU
+                             }), Db(tU, {
+                               ...UU,
+                               text: EU.text,
+ ... (33 more added lines; see GitHub link above)
```

#### 1774. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29073-L29111` → after: `L29853-L29919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29853-L29919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29853-L29919) · [Before (L29073-L29111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29073-L29111)

```diff
-                         })))),
-                         Lm = {
-                           value: "",
-                           label: Ym("Estimating...")
-                         },
-                         Cm = {
-                           asking: Ym("Bot.xd is thinking"),
-                           slow: Ym("Bot.xd is still thinking. When the AI is busy, this can take a few minutes."),
-                           stopped: Ym("Stopped."),
-                           failed: Ym("Bot.xd couldn't answer right now.")
-                         } [km];
-                       return (0, Gm.jsx)(Ml, {
-                         title: Ym("AI overview"),
-                         text: null !== (Qm = null === um || void 0 === um ? void 0 : um.text) && void 0 !== Qm ? Qm : null,
-                         renderText: (mm, xm) => {
-                           var Qm, am, Xm, Om, gm, Ym;
- ... (23 more removed lines; see GitHub link above)
+                         }), [vU, GU, iU, jU, eU, tU, hU, YU, RU]), (0, EU.useLayoutEffect)((() => {
+                           ZU || null === rU || (CU(rU), WU(null))
+                         }), [ZU, rU]);
+                         const JU = null !== (pU = null === bU || void 0 === bU ? void 0 : bU.text) && void 0 !== pU ? pU : null;
+                         (0, EU.useEffect)((() => {
+                           null !== JU && (null === HU || void 0 === HU || HU())
+                         }), [JU, HU]);
+                         const yU = UU => `${sU(IV[UU.ageBand])}, ${sU(xV.get(UU.gameTier))}`,
+                           kU = PV.flatMap((UU => ZV.map((pU => {
+                             const aU = {
+                                 ageBand: UU,
+                                 gameTier: pU
+                               },
+                               EU = null !== NU && Km(NU) === Km(aU);
+                             return {
+                               value: Km(aU),
+ ... (51 more added lines; see GitHub link above)
```

#### 1775. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29113` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29921) · [Before (L29113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29113)

```diff
-                               Tm((mm => mm + 1))
+                               CU(rU), WU(null)
```

#### 1776. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29115-L29134` → after: `L29923-L29942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29923-L29942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29923-L29942) · [Before (L29115-L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29115-L29134)

```diff
-                             children: Ym("Ask again")
-                           })]
-                         }),
-                         note: Ym("Answered by AI. AI can get things wrong, so try its ideas and check your numbers afterwards."),
-                         isExpanded: sm,
-                         onExpandedChange: fm,
-                         notice: null === tm ? void 0 : (0, Gm.jsxs)(Jm._, {
-                           onClick: () => {
-                             Pm(tm), Zm(null)
-                           },
-                           children: [(0, Gm.jsx)(Am.d, {
-                             name: "sparkle"
-                           }), Ym("A better answer is available")]
-                         }),
-                         actions: (0, Gm.jsxs)(Gm.Fragment, {
-                           children: [Om && (0, Gm.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "sparkle"
+                             }), sU("A better answer is available")]
+                           }),
+                           actions: (0, xU.jsxs)(xU.Fragment, {
+                             children: [XU && (0, xU.jsx)("div", {
+                               className: "StudioAiAskOverride",
+                               children: (0, xU.jsx)(Up.d, {
+                                 options: null === LU ? [oU] : kU,
+                                 value: null === LU ? oU : kU.find((UU => UU.value === Km(LU))),
+                                 disabled: null === LU,
+                                 onChange: UU => {
+                                   const pU = Vm(UU.value);
+                                   UU.value !== GU && zU(!1), MU(null !== NU && Km(pU) === Km(NU) ? null : pU)
+                                 }
+                               })
+ ... (4 more added lines; see GitHub link above)
```

#### 1777. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29136-L29138` → after: `L29944-L29947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29944-L29947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29944-L29947) · [Before (L29136-L29138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29136-L29138)

```diff
-                               onChange: mm => {
-                                 const xm = Rl(mm.value);
-                                 mm.value !== Em && fm(!1), bm(null !== wm && Cl(xm) === Cl(wm) ? null : xm)
+                               onClick: () => {
+                                 null !== vU && (0, np.downloadBlob)(new Blob([(0, dm.c)(OV(vU))], {
+                                   type: "application/zip"
+                                 }), `${QU} - AI prompts.zip`)
```

#### 1778. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29140-L29167` → after: `L29949-L29966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29949-L29966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29949-L29966) · [Before (L29140-L29167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29140-L29167)

```diff
-                             })
-                           }), Om && (0, Gm.jsx)(ex, {
-                             small: !0,
-                             icon: "layer-group",
-                             label: Ym("Download the AI prompt for every age and game stage"),
-                             disabled: null === ym,
-                             onClick: () => {
-                               null !== ym && (0, yx.downloadBlob)(new Blob([(0, ll.c)(ZF(ym))], {
-                                 type: "application/zip"
-                               }), `${im} - AI prompts.zip`)
-                             }
-                           }), (0, Gm.jsx)(ex, {
-                             small: !0,
-                             icon: hm ? "check" : "file-lines",
-                             label: Ym("Download and copy this prompt to ask any AI about your game"),
-                             disabled: null === Im,
- ... (12 more removed lines; see GitHub link above)
+                             }), (0, xU.jsx)(Mp, {
+                               small: !0,
+                               icon: BU ? "check" : "file-lines",
+                               label: sU("Download and copy this prompt to ask any AI about your game"),
+                               disabled: null === LU,
+                               onClick: () => {
+                                 if (null === vU || null === LU) return;
+                                 const UU = wV(vU, LU);
+                                 (0, np.downloadBlob)(new Blob([UU], {
+                                   type: "text/markdown;charset=utf-8"
+                                 }), `${QU} - AI prompt.md`), (0, kh.h)(UU).then((() => {
+                                   uU(!0)
+                                 }), (UU => {
+                                   console.error("Studio AI couldn't copy the prompt", UU)
+                                 }))
+                               }
+ ... (2 more added lines; see GitHub link above)
```

#### 1779. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29169-L29175` → after: `L29968-L29973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29968-L29973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29968-L29973) · [Before (L29169-L29175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29169-L29175)

```diff
-                       })
-                     }
-                     var mM = Qm(3002),
-                       xM = Qm(8645),
-                       QM = Qm(2033);
-                     const aM = 8,
-                       XM = 300;
+                       }
+                       var Cm = aU(3098),
+                         rm = aU(8774),
+                         Tm = aU(2097);
+                       const fm = 8,
+                         Wm = 300;
```

#### 1780. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29177-L29206` → after: `L29975-L30027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR29975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L29975-L30027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L29975-L30027) · [Before (L29177-L29206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29177-L29206)

```diff
-                     function OM(mm) {
-                       let {
-                         isSelected: xm,
-                         onSelect: Qm,
-                         icon: am,
-                         thumbnail: Xm,
-                         name: Om
-                       } = mm;
-                       return (0, Gm.jsxs)("div", {
-                         className: nm()("StudioComparisonPickerOption", {
-                           StudioComparisonPickerOptionSelected: xm
-                         }),
-                         role: "button",
-                         tabIndex: 0,
-                         onClick: Qm,
-                         onKeyDown: mm => {
- ... (14 more removed lines; see GitHub link above)
+                       function qm(UU, pU) {
+                         if ("firstPartyGame" === UU.type) {
+                           const aU = UU.gameNameWithVariation;
+                           return {
+                             gameAnalyticsId: (0, HU.f)(aU, !0),
+                             name: (0, Tm.q)(aU, pU),
+                             thumbnail: (0, xU.jsx)(rm.b, {
+                               game: aU
+                             })
+                           }
+                         }
+                         const {
+                           preview: aU
+                         } = UU;
+                         return {
+                           gameAnalyticsId: (0, HU.d)(aU.schematicId),
+ ... (37 more added lines; see GitHub link above)
```

#### 1781. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29208-L29260` → after: `L30029-L30048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30029-L30048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30029-L30048) · [Before (L29208-L29260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29208-L29260)

```diff
-                     function nM(mm) {
-                       let {
-                         selection: xm,
-                         onSelect: Qm,
-                         excludeSchematicId: Xm
-                       } = mm;
-                       const {
-                         t: Om
-                       } = (0, Vm.A)(), {
-                         userContext: nm,
-                         isUserContextUpdating: Ym
-                       } = (0, Dm.d)(), [cm, Km] = (0, am.useState)(!1), [ym, em] = (0, am.useState)(""), [Fm, Pm] = (0, am.useState)(""), [tm, om] = (0, am.useState)(null), [Sm, Tm] = (0, am.useState)(!1), rm = (0, am.useRef)(null), sm = (0, am.useRef)(null), fm = (0, am.useRef)( … [truncated]
-                       (0, mM.b)(rm, (() => {
-                         Km(!1)
-                       }), sm), (0, am.useEffect)((() => {
-                         const mm = setTimeout((() => {
- ... (37 more removed lines; see GitHub link above)
+                       function Rm(UU) {
+                         let {
+                           selection: pU,
+                           onSelect: aU,
+                           excludeSchematicId: cU
+                         } = UU;
+                         const {
+                           t: XU
+                         } = (0, KU.J)(), {
+                           userContext: dU,
+                           isUserContextUpdating: HU
+                         } = (0, VU.d)(), [sU, hU] = (0, EU.useState)(!1), [DU, vU] = (0, EU.useState)(""), [AU, nU] = (0, EU.useState)(""), [CU, rU] = (0, EU.useState)(null), [qU, lU] = (0, EU.useState)(!1), RU = (0, EU.useRef)(null), FU = (0, EU.useRef)(null), PU = (0, EU.useRef … [truncated]
+                         (0, Cm.e)(RU, (() => {
+                           hU(!1)
+                         }), FU), (0, EU.useEffect)((() => {
+                           const UU = setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1782. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29262-L29269` → after: `L30050-L30095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30050-L30095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30050-L30095) · [Before (L29262-L29269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29262-L29269)

```diff
-                           const {
-                             preview: Qm
-                           } = mm;
-                           return {
-                             gameAnalyticsId: (0, gm.e)(Qm.schematicId),
-                             name: Qm.name,
-                             thumbnail: (0, Gm.jsx)(km.c, {
-                               game: Qm
+                         }), [DU]);
+                         const ZU = dU.playerHasRank("developer");
+                         (0, EU.useEffect)((() => {
+                           if (!sU || HU) return;
+                           const UU = PU.current + 1;
+                           PU.current = UU, lU(!1), bU.e.getPublishedGamePreviews(dU, {
+                             searchQuery: "" === AU ? null : AU,
+                             pageNumber: 1,
+                             pageSize: fm,
+                             onlyFavouriteGames: !1,
+                             onlyOwnedGames: !1,
+                             onlyApprovedGames: !1,
+                             schematicIdsToExclude: null === cU ? [] : [cU],
+                             gameCategories: [],
+                             upAndComing: !1,
+                             firstPartyGameNames: ZU ? MU.e : void 0
+ ... (30 more added lines; see GitHub link above)
```

#### 1783. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29271-L29317` → after: `L30097-L30104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30097-L30104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30097-L30104) · [Before (L29271-L29317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29271-L29317)

```diff
-                           }
-                         }(mm, Om))),
-                         Nm = {
-                           type: "customGamePercentiles"
-                         },
-                         wm = "customGamePercentiles" === xm.type ? Om("studio:comparisonCustomGamePercentiles") : xm.name,
-                         Im = mm => {
-                           Qm(mm), Km(!1)
-                         };
-                       return (0, Gm.jsxs)("div", {
-                         className: "StudioComparisonPicker",
-                         children: [(0, Gm.jsx)("div", {
-                           className: "StudioComparisonPickerAnchor",
-                           ref: sm,
-                           children: (0, Gm.jsxs)(Jm._, {
-                             active: cm,
- ... (31 more removed lines; see GitHub link above)
+                           }), sU && (0, xU.jsxs)(Tp.e, {
+                             level: 2,
+                             surface: "card",
+                             className: "StudioComparisonPickerPanel",
+                             ref: RU,
+                             children: [(0, xU.jsx)(lm, {
+                               isSelected: Ra(pU, BU),
+                               onSelect: () => {
```

#### 1784. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29319-L29342` → after: `L30106-L30117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30106-L30117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30106-L30117) · [Before (L29319-L29342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29319-L29342)

```diff
-                               }
-                             })]
-                           }), (0, Gm.jsxs)("div", {
-                             className: "StudioComparisonPickerResults",
-                             children: [null === Um && !Sm && (0, Gm.jsx)("div", {
-                               className: "StudioComparisonPickerMessage",
-                               children: (0, Gm.jsx)(Zm.c, {
-                                 loaderType: "Secondary"
-                               })
-                             }), Sm && (0, Gm.jsx)("div", {
-                               className: "StudioComparisonPickerMessage SmallTextLight",
-                               children: Om("studio:comparisonSearchFailed")
-                             }), !Sm && null !== Um && 0 === Um.length && (0, Gm.jsx)("div", {
-                               className: "StudioComparisonPickerMessage SmallTextLight",
-                               children: Om("general:noResults")
-                             }), !Sm && null !== Um && Um.map((mm => {
- ... (8 more removed lines; see GitHub link above)
+                               },
+                               icon: (0, xU.jsx)(fU.d, {
+                                 name: "globe"
+                               }),
+                               name: XU("studio:comparisonCustomGamePercentiles")
+                             }), (0, xU.jsxs)("div", {
+                               className: "StudioComparisonPickerSearch",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "magnifying-glass"
+                               }), (0, xU.jsx)(IU.e, {
+                                 placeholderText: XU("studio:comparisonSearchGames"),
+                                 onValueChange: UU => {
```

#### 1785. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29344-L29348` → after: `L30119-L30149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30119-L30149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30119-L30149) · [Before (L29344-L29348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29344-L29348)

```diff
-                                 },
-                                 thumbnail: mm.thumbnail,
-                                 name: mm.name
-                               }, mm.gameAnalyticsId)
-                             }))]
+                                 }
+                               })]
+                             }), (0, xU.jsxs)("div", {
+                               className: "StudioComparisonPickerResults",
+                               children: [null === zU && !qU && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage",
+                                 children: (0, xU.jsx)(WU.c, {
+                                   loaderType: "Secondary"
+                                 })
+                               }), qU && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage SmallTextLight",
+                                 children: XU("studio:comparisonSearchFailed")
+                               }), !qU && null !== zU && 0 === zU.length && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage SmallTextLight",
+                                 children: XU("general:noResults")
+                               }), !qU && null !== zU && zU.map((UU => {
+ ... (15 more added lines; see GitHub link above)
```

#### 1786. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29350-L29352` → after: `L30151-L30152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30151-L30152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30151-L30152) · [Before (L29350-L29352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29350-L29352)

```diff
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1787. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29354-L29376` → after: `L30154-L30155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30154-L30155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30154-L30155) · [Before (L29354-L29376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29354-L29376)

```diff
-                     function gM(mm) {
-                       let {
-                         selection: xm,
-                         onSelect: Qm,
-                         excludeSchematicId: am,
-                         isUnavailable: Xm,
-                         platformScope: Om,
-                         onPlatformScopeChange: nm
-                       } = mm;
-                       const {
-                         t: gm
-                       } = (0, Vm.A)(), Ym = function(mm) {
-                         return wQ.b.map((xm => ({
-                           value: xm,
-                           label: pQ(xm, mm)
-                         })))
- ... (7 more removed lines; see GitHub link above)
+                       function Fm(UU) {
+                         let {
```

#### 1788. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29379-L29384` → after: `L30158-L30167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30158-L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30158-L30167) · [Before (L29379-L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29379-L29384)

```diff
-                           excludeSchematicId: am
-                         }), (0, Gm.jsx)(Mm.c, {
-                           hoverInfo: gm("studio:comparisonInfo"),
-                           placement: "top"
-                         }), (0, Gm.jsxs)("span", {
-                           className: "StudioComparisonBarDevice",
+                           excludeSchematicId: EU,
+                           isUnavailable: cU,
+                           platformScope: XU,
+                           onPlatformScopeChange: dU
+                         } = UU;
+                         const {
+                           t: HU
+                         } = (0, KU.J)(), sU = dE(HU);
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioComparisonBar",
```

#### 1789. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29387` → after: `L30170-L30174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30170-L30174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30170-L30174) · [Before (L29387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29387)

```diff
-                             children: gm("studio:device")
+                             children: HU("studio:compareAgainst")
+                           }), (0, xU.jsx)(Rm, {
+                             selection: pU,
+                             onSelect: aU,
+                             excludeSchematicId: EU
```

#### 1790. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29389-L29394` → after: `L30176-L30193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30176-L30193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30176-L30193) · [Before (L29389-L29394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29389-L29394)

```diff
-                             options: Ym,
-                             value: Ym.find((mm => mm.value === Om)),
-                             onChange: mm => {
-                               nm(mm.value)
-                             },
-                             keyboard: !0
+                             hoverInfo: HU("studio:comparisonInfo"),
+                             placement: "top"
+                           }), (0, xU.jsxs)("span", {
+                             className: "StudioComparisonBarDevice",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioComparisonBarLabel SmallTextLight",
+                               children: HU("studio:device")
+                             }), (0, xU.jsx)(Up.d, {
+                               options: sU,
+                               value: sU.find((UU => UU.value === XU)),
+                               onChange: UU => {
+                                 dU(UU.value)
+                               },
+                               keyboard: !0
+                             })]
+                           }), cU && (0, xU.jsx)("span", {
+ ... (2 more added lines; see GitHub link above)
```

#### 1791. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29396-L29415` → after: `L30195-L30210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30195-L30210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30195-L30210) · [Before (L29396-L29415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29396-L29415)

```diff
-                         }), Xm && (0, Gm.jsx)("span", {
-                           className: "StudioComparisonBarUnavailable SmallTextLight",
-                           children: gm("studio:comparisonUnavailable")
-                         })]
-                       })
-                     }
-                     var YM = Qm(5355),
-                       vM = Qm(5364),
-                       cM = Qm(5433),
-                       KM = Qm(10277),
-                       yM = Qm(6390);
-                     const eM = 1e3;
- 
-                     function FM(mm, xm) {
-                       const Qm = Math.max(0, Math.round(mm / 1e3));
-                       return xm("studio:boostDuration", {
- ... (4 more removed lines; see GitHub link above)
+                         })
+                       }
+                       var Pm = aU(5405),
+                         Im = aU(5414),
+                         Zm = aU(5475),
+                         xm = aU(10451),
+                         zm = aU(6503);
+                       const Bm = 1e3;
+ 
+                       function um(UU, pU) {
+                         const aU = Math.max(0, Math.round(UU / 1e3));
+                         return pU("studio:boostDuration", {
+                           minutes: Math.floor(aU / 60),
+                           seconds: String(aU % 60).padStart(2, "0")
+                         })
+                       }
```

#### 1792. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29417-L29421` → after: `L30212-L30216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30212-L30216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30212-L30216) · [Before (L29417-L29421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29417-L29421)

```diff
-                     function bM(mm) {
-                       const xm = Math.ceil(Math.max(0, mm) / 36e5),
-                         Qm = Math.floor(xm / 24);
-                       return Qm >= 1 ? `${Qm} day${1===Qm?"":"s"}` : xm >= 1 ? `${xm} hour${1===xm?"":"s"}` : "less than an hour"
-                     }
+                       function Ym(UU) {
+                         const pU = Math.ceil(Math.max(0, UU) / 36e5),
+                           aU = Math.floor(pU / 24);
+                         return aU >= 1 ? `${aU} day${1===aU?"":"s"}` : pU >= 1 ? `${pU} hour${1===pU?"":"s"}` : "less than an hour"
+                       }
```

#### 1793. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29423-L29459` → after: `L30218-L30252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30218-L30252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30218-L30252) · [Before (L29423-L29459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29423-L29459)

```diff
-                     function VM(mm) {
-                       var xm, Qm, Xm;
-                       let {
-                         schematicId: Om,
-                         published: gm,
-                         approvalInfo: Ym,
-                         userContext: cm
-                       } = mm;
-                       const {
-                         t: Km
-                       } = (0, Vm.A)(), {
-                         statusText: ym,
-                         rowText: em
-                       } = (0, KM.h)(), [Fm, bm] = (0, am.useState)(null), [Dm, Pm] = (0, am.useState)(!1);
-                       (0, cM.c)();
-                       const tm = (0, YM.v)();
- ... (21 more removed lines; see GitHub link above)
+                       function Nm(UU) {
+                         var pU, aU, cU;
+                         let {
+                           schematicId: XU,
+                           published: HU,
+                           approvalInfo: sU,
+                           userContext: hU
+                         } = UU;
+                         const {
+                           t: DU
+                         } = (0, KU.J)(), {
+                           statusText: vU,
+                           rowText: AU
+                         } = (0, xm.d)(), [nU, MU] = (0, EU.useState)(null), [VU, CU] = (0, EU.useState)(!1);
+                         (0, Zm.e)();
+                         const rU = (0, Pm.A)();
+ ... (19 more added lines; see GitHub link above)
```

#### 1794. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29461-L29463` → after: `L30254-L30269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30254-L30269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30254-L30269) · [Before (L29461-L29463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29461-L29463)

```diff
-                             className: "StudioGameBoostTitle",
-                             children: [(0, Gm.jsx)(Am.d, {
-                               name: "ranking-star"
+                             className: "StudioGameBoostInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGameBoostTitle",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "ranking-star"
+                               }), (0, xU.jsx)("span", {
+                                 children: DU("studio:boostTitle")
+                               })]
+                             }), (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostExplainer")
+                             })]
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioGameBoostStat",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatValue StudioGameBoostSkeletonBar"
```

#### 1795. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29465` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30271-L30272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30271-L30272) · [Before (L29465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29465)

```diff
-                               children: Km("studio:boostTitle")
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTokensLeftLabel")
```

#### 1796. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29467-L29512` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30274-L30275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30274-L30275) · [Before (L29467-L29512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29467-L29512)

```diff
-                           }), (0, Gm.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: Km("studio:boostExplainer")
-                           })]
-                         }), (0, Gm.jsxs)("div", {
-                           className: "StudioGameBoostStat",
-                           children: [(0, Gm.jsx)("span", {
-                             className: "StudioGameBoostStatValue StudioGameBoostSkeletonBar"
-                           }), (0, Gm.jsx)("span", {
-                             className: "StudioGameBoostStatLabel",
-                             children: Km("studio:boostTokensLeftLabel")
-                           })]
-                         }), (0, Gm.jsxs)(Jm.f, {
-                           disabled: !0,
-                           children: [(0, Gm.jsx)(Am.d, {
-                             name: "ranking-star"
- ... (30 more removed lines; see GitHub link above)
+                           }), (0, xU.jsxs)(TU.c, {
+                             disabled: !0,
```

#### 1797. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29516` → after: `L30334-L30335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30334-L30335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30334-L30335) · [Before (L29516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29516)

```diff
-                               children: Km("studio:boostTitle")
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTimeLeftLabel")
```

#### 1798. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29518-L29548` → after: `L30337-L30390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30337-L30390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30337-L30390) · [Before (L29518-L29548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29518-L29548)

```diff
-                           }), null !== km && (0, Gm.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: Km("studio:boostRunning")
-                           }), null === km && !dm && (0, Gm.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: Km("studio:boostExplainer")
-                           }), null === km && !dm && !sm && null !== Fm.nextTokenAvailableAt && (0, Gm.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: Km("studio:boostNoTokensLeft", {
-                               time: bM(Fm.nextTokenAvailableAt - tm)
-                             })
-                           }), dm && (0, Gm.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: Km("studio:boostBusyOnOtherGame")
-                           })]
-                         }), !dm && null !== km && (0, Gm.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+                           }), !IU && null === qU && (0, xU.jsxs)("div", {
+                             className: "StudioGameBoostStat",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatValue",
+                               children: DU("studio:boostTokensValue", {
+                                 remaining: nU.tokensRemaining,
+                                 total: nU.tokensPerPeriod
+                               })
+                             }), (0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTokensLeftLabel")
+                             })]
+                           }), null === qU && (0, xU.jsx)(QU.g, {
+                             hideTooltip: RU,
+                             delayShow: 0,
+                             tooltipInner: (0, xU.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 1799. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29550-L29574` → after: `L30392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30392) · [Before (L29550-L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29550-L29574)

```diff
-                           }), (0, Gm.jsx)("span", {
-                             className: "StudioGameBoostStatLabel",
-                             children: Km("studio:boostTokensLeftLabel")
-                           })]
-                         }), null === km && (0, Gm.jsx)(Mm.g, {
-                           hideTooltip: Sm,
-                           delayShow: 0,
-                           tooltipInner: (0, Gm.jsxs)("div", {
-                             className: "StudioGameBoostApprovalTooltip",
-                             children: [(0, Gm.jsx)("div", {
-                               children: Km("studio:boostNeedsApproval")
-                             }), null !== Ym && 0 === fm.length && (0, Gm.jsx)("div", {
-                               children: ym(Ym.status)
-                             }), fm.map((mm => {
-                               const {
-                                 label: xm,
- ... (9 more removed lines; see GitHub link above)
+                           }), null !== qU && (0, xU.jsx)(TU.K, {
```

#### 1800. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29578-L29586` → after: `L30396-L30399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30396-L30399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30396-L30399) · [Before (L29578-L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29578-L29586)

```diff
-                                 icon: "ranking-star",
-                                 title: "studio:boostStartConfirmTitle",
-                                 subtitle: "studio:boostStartConfirmSubtitle",
-                                 textOpts: {
-                                   subtitle: {
-                                     remaining: Fm.tokensRemaining
-                                   }
-                                 },
-                                 confirmText: "studio:boostStart",
+                                 title: "studio:boostStopConfirmTitle",
+                                 subtitle: "studio:boostStopConfirmSubtitle",
+                                 confirmText: "studio:boostStop",
+                                 tone: "destructive",
```

#### 1801. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29588` → after: `L30401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30401) · [Before (L29588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29588)

```diff
-                                 unlockPointerKey: "startGameBoostPrompt"
+                                 unlockPointerKey: "stopGameBoostPrompt"
```

#### 1802. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29590` → after: `L30403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30403) · [Before (L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29590)

```diff
-                                 !0 === mm && Tm(um.b.startGameBoost(cm, Om))
+                                 !0 === UU && FU(bU.e.stopGameBoost(hU, XU))
```

#### 1803. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29593-L29639` → after: `L30406-L30446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30406-L30446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30406-L30446) · [Before (L29593-L29639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29593-L29639)

```diff
-                             children: [(0, Gm.jsx)(Am.d, {
-                               name: "ranking-star"
-                             }), " ", Km("studio:boostStart")]
-                           })
-                         }), null !== km && (0, Gm.jsx)(Jm.T, {
-                           loading: Dm,
-                           onClick: () => {
-                             ya.NotificationProvider.showPromptPopup({
-                               title: "studio:boostStopConfirmTitle",
-                               subtitle: "studio:boostStopConfirmSubtitle",
-                               confirmText: "studio:boostStop",
-                               tone: "destructive",
-                               cancelText: "general:cancel",
-                               unlockPointerKey: "stopGameBoostPrompt"
-                             }).getResult().then((mm => {
-                               !0 === mm && Tm(um.b.stopGameBoost(cm, Om))
- ... (31 more removed lines; see GitHub link above)
+                             children: DU("studio:boostStop")
+                           })]
+                         })
+                       }
+                       var Lm = aU(10457);
+ 
+                       function Gm(UU, pU, aU) {
+                         const [cU, XU] = (0, EU.useState)(null), [dU, HU] = (0, EU.useState)(0);
+                         (0, EU.useEffect)((() => {
+                           XU(null)
+                         }), [UU, aU]), (0, EU.useEffect)((() => {
+                           if (!aU) return;
+                           let EU = !1;
+                           return bU.e.getGameApprovalInfo(pU, UU).then((UU => {
+                             EU || XU(UU)
+                           })).catch((UU => {
+ ... (25 more added lines; see GitHub link above)
```

#### 1804. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29727-L29729` → after: `L30465-L30547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30465-L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30465-L30547) · [Before (L29727-L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29727-L29729)

```diff
-                     function dM() {
-                       return Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(129), Qm.e(176)]).then((() => Qm(44286)))
-                     }
+                       function om(UU) {
+                         let {
+                           canManage: pU,
+                           isOwnerOrDeveloper: aU,
+                           gameAnalyticsId: cU,
+                           userContext: XU,
+                           content: dU
+                         } = UU;
+                         const {
+                           t: HU
+                         } = (0, KU.J)(), [sU, hU] = (0, YU.l)(), DU = (0, jm.p)();
+                         (0, EU.useEffect)((() => {
+                           aU && im.c.startNow()
+                         }), [aU]);
+                         const [vU] = (0, EU.useState)((() => (0, jm.f)() || "replays" === sU.get(tm))), [AU] = (0, EU.useState)((() => null !== sU.get(tm))), [nU, MU] = (0, EU.useState)(null);
+                         km(nU, AU);
+ ... (67 more added lines; see GitHub link above)
```

#### 1805. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29731-L29739` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30549-L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30549-L30551) · [Before (L29731-L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29731-L29739)

```diff
-                     function sM(mm) {
-                       let {
-                         children: xm
-                       } = mm;
-                       return (0, Gm.jsx)("div", {
-                         className: "StudioMonetise StudioGameMonetise",
-                         children: xm
-                       })
-                     }
+                       function Om() {
+                         return Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(129), aU.e(176)]).then((() => aU(44826)))
+                       }
```

#### 1806. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29741-L29748` → after: `L30553-L30559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30553-L30559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30553-L30559) · [Before (L29741-L29748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29741-L29748)

```diff
-                     function GM() {
-                       const {
-                         t: mm
-                       } = (0, Vm.A)();
-                       return (0, Gm.jsx)(sM, {
-                         children: (0, Gm.jsx)("div", {
-                           className: "StudioPageMessage",
-                           children: mm("creatorMonetise:failedToLoad")
+                       function Uw(UU) {
+                         let {
+                           children: pU
+                         } = UU;
+                         return (0, xU.jsx)("div", {
+                           className: "StudioMonetise StudioGameMonetise",
+                           children: pU
```

#### 1807. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29750-L29752` → after: `L30561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30561) · [Before (L29750-L29752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29750-L29752)

```diff
-                       })
-                     }
-                     const fM = (0, am.lazy)((() => (0, TM.d)(dM(), (mm => mm.default), GM)));
+                       }
```

#### 1808. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29754-L29756` → after: `L30563-L30567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30563-L30567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30563-L30567) · [Before (L29754-L29756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29754-L29756)

```diff
-                     function hM(mm) {
-                       return (0, Gm.jsx)(am.Suspense, {
-                         fallback: (0, Gm.jsx)(sM, {
+                       function pw() {
+                         const {
+                           t: UU
+                         } = (0, KU.J)();
+                         return (0, xU.jsx)(Uw, {
```

#### 1809. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29758-L29759` → after: `L30569-L30570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30569-L30570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30569-L30570) · [Before (L29758-L29759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29758-L29759)

```diff
-                             className: "StudioPageLoader",
-                             children: (0, Gm.jsx)(Zm.c, {})
+                             className: "StudioPageMessage",
+                             children: UU("creatorMonetise:failedToLoad")
```

#### 1810. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29765-L29768` → after: `L30573-L30574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30573-L30574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30573-L30574) · [Before (L29765-L29768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29765-L29768)

```diff
-                       })
-                     }
-                     var UM = Qm(10327);
-                     const NM = "metrics";
+                       }
+                       const aw = (0, EU.lazy)((() => (0, mm.c)(Om(), (UU => UU.default), pw)));
```

#### 1811. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29770-L29815` → after: `L30576-L30582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30576-L30582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30576-L30582) · [Before (L29770-L29815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29770-L29815)

```diff
-                     function wM(mm) {
-                       let {
-                         tab: xm,
-                         game: Qm,
-                         ai: Xm,
-                         manage: Om,
-                         statRequests: gm,
-                         replays: Ym = null,
-                         monetise: cm = null
-                       } = mm;
-                       const [Km, ym] = (0, am.useState)({
-                         type: "customGamePercentiles"
-                       }), [em, Fm] = (0, am.useState)("all"), bm = function(mm, xm) {
-                         const {
-                           userContext: Qm,
-                           isUserContextUpdating: Xm
- ... (30 more removed lines; see GitHub link above)
+                       function Ew(UU) {
+                         return (0, xU.jsx)(EU.Suspense, {
+                           fallback: (0, xU.jsx)(Uw, {
+                             children: (0, xU.jsx)("div", {
+                               className: "StudioPageLoader",
+                               children: (0, xU.jsx)(WU.c, {})
+                             })
```

#### 1812. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29817-L29843` → after: `L30584-L30590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30584-L30590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30584-L30590) · [Before (L29817-L29843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29817-L29843)

```diff
-                           children: Xm
-                         }), "metrics" === xm && (0, Gm.jsx)(RQ, {
-                           game: Qm,
-                           comparisonSelection: Km,
-                           comparisonStats: bm,
-                           platformScope: em
-                         }), "replays" === xm && Ym, "customEvents" === xm && (0, Gm.jsx)(QY, {
-                           game: Qm,
-                           statRequest: gm.request,
-                           onStatRequestApplied: gm.onApplied,
-                           answerId: gm.answerId
-                         }, Qm.gameAnalyticsId), "manage" === xm && Om, "monetise" === xm && cm]
-                       })
-                     }
-                     const IM = 15e3;
- 
- ... (11 more removed lines; see GitHub link above)
+                           children: (0, xU.jsx)(aw, {
+                             ...UU
+                           })
+                         })
+                       }
+                       var Xw = aU(10498);
+                       const dw = "metrics";
```

#### 1813. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29845-L29850` → after: `L30592-L30600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30592-L30600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30592-L30600) · [Before (L29845-L29850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29845-L29850)

```diff
-                     function pM(mm, xm) {
-                       return null === xm ? {
-                         ranks: null,
-                         ranksByPlatform: {}
-                       } : ma(["bloxd", (0, QM.h)(mm)], xm)
-                     }
+                       function Hw() {
+                         const [UU, pU] = (0, YU.l)();
+                         return [(aU = UU.get(Tm.B), "manage" === aU || "customEvents" === aU ? aU : dw), function(UU) {
+                           pU((pU => {
+                             (0, YU.h)(pU, Tm.B, UU === dw ? null : UU)
+                           }))
+                         }];
+                         var aU
+                       }
```

#### 1814. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29852-L29859` → after: `L30602-L30642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30602-L30642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30602-L30642) · [Before (L29852-L29859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29852-L29859)

```diff
-                     function lM(mm, xm, Qm) {
-                       return {
-                         gameAnalyticsId: (0, gm.h)(mm, !0),
-                         name: (0, QM.q)(mm, Qm),
-                         ...pM(mm, xm),
-                         gameUpdatedAt: null,
-                         gameBoostHistory: [],
-                         schematicId: null
+                       function sw(UU) {
+                         let {
+                           tab: pU,
+                           game: aU,
+                           ai: cU,
+                           manage: XU,
+                           statRequests: HU,
+                           replays: sU = null,
+                           monetise: hU = null
+                         } = UU;
+                         const [DU, vU] = (0, EU.useState)({
+                           type: "customGamePercentiles"
+                         }), [AU, nU] = (0, EU.useState)("all"), MU = UE(DU, AU);
+                         return (0, xU.jsxs)(Tp.e, {
+                           level: 2,
+                           surface: "panel",
+ ... (25 more added lines; see GitHub link above)
```

#### 1815. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29861` → after: `L30644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30644) · [Before (L29861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29861)

```diff
-                     }
+                       const hw = 15e3;
```

#### 1816. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29863-L29892` → after: `L30646-L30652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30646-L30652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30646-L30652) · [Before (L29863-L29892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29863-L29892)

```diff
-                     function MM(mm, xm) {
-                       const [Qm, Xm] = (0, am.useState)({
-                         ccu: mm.ccu,
-                         favourites: mm.favourites,
-                         publishedAt: mm.publishedAt,
-                         gameUpdatedAt: mm.gameUpdatedAt,
-                         gameBoostHistory: mm.gameBoostHistory
-                       }), {
-                         schematicId: Om
-                       } = mm;
-                       return (0, am.useEffect)((() => {
-                         let mm = !1;
-                         const Qm = setInterval((() => {
-                           um.b.getGame(xm, Om, !0).then((xm => {
-                             mm || Xm({
-                               ccu: xm.ccu,
- ... (14 more removed lines; see GitHub link above)
+                       function Dw(UU) {
+                         return new Date(UU).toLocaleDateString(void 0, {
+                           year: "numeric",
+                           month: "short",
+                           day: "numeric"
+                         })
+                       }
```

#### 1817. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29894-L29911` → after: `L30654-L30656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30654-L30656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30654-L30656) · [Before (L29894-L29911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29894-L29911)

```diff
-                     function iM(mm) {
-                       let {
-                         playUrl: xm
-                       } = mm;
-                       const {
-                         t: Qm
-                       } = (0, Vm.A)(), am = (0, hm.useNavigatePreserveSearch)();
-                       return (0, Gm.jsxs)(Jm.f, {
-                         onClick: () => {
-                           tm.gameBridge.send("leaveGame", {
-                             reloadPath: "/"
-                           }), (0, Pm.o)("studioLeaderboard"), am(xm)
-                         },
-                         children: [(0, Gm.jsx)(Am.d, {
-                           name: "joystick"
-                         }), " ", Qm("general:playGame")]
- ... (2 more removed lines; see GitHub link above)
+                       function vw(UU, pU) {
+                         return pU.playerHasRank("developer") ? ["bloxd", "playerSchematic", UU.gameCategory] : ["playerSchematic", UU.gameCategory]
+                       }
```

#### 1818. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29913-L29992` → after: `L30658-L30663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30658-L30663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30658-L30663) · [Before (L29913-L29992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29913-L29992)

```diff
-                     function WM(mm) {
-                       let {
-                         title: xm,
-                         thumbnail: Qm,
-                         playUrl: am,
-                         category: Xm,
-                         ccu: Om,
-                         favourites: gm,
-                         publishedAt: Km,
-                         gameUpdatedAt: ym,
-                         status: em,
-                         approvalChip: Fm,
-                         actions: bm
-                       } = mm;
-                       const {
-                         t: Dm
- ... (64 more removed lines; see GitHub link above)
+                       function Aw(UU, pU) {
+                         return null === pU ? {
+                           ranks: null,
+                           ranksByPlatform: {}
+                         } : lE(["bloxd", (0, Tm.i)(UU)], pU)
+                       }
```

#### 1819. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29994-L30020` → after: `L30665-L30674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30665-L30674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30665-L30674) · [Before (L29994-L30020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L29994-L30020)

```diff
-                     function jM(mm) {
-                       let {
-                         schematicId: xm,
-                         approvalInfo: Qm,
-                         canOverride: am,
-                         onApprovalChanged: Xm
-                       } = mm;
-                       const {
-                         t: Om
-                       } = (0, Vm.A)(), gm = Qm.overallPassed, Ym = (0, KM.d)(Qm);
-                       return (0, Gm.jsxs)("button", {
-                         type: "button",
-                         className: nm()("StudioGamePageApprovalChip", {
-                           StudioGamePageApprovalChipPassed: gm
-                         }),
-                         onClick: () => {
- ... (11 more removed lines; see GitHub link above)
+                       function nw(UU, pU) {
+                         return {
+                           gameAnalyticsId: (0, HU.d)(UU.schematicId),
+                           name: UU.name,
+                           ...lE(vw(UU, pU), UU),
+                           gameUpdatedAt: UU.gameUpdatedAt,
+                           gameBoostHistory: UU.gameBoostHistory,
+                           schematicId: UU.schematicId
+                         }
+                       }
```

#### 1820. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30022-L30042` → after: `L30676-L30685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30676-L30685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30676-L30685) · [Before (L30022-L30042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30022-L30042)

```diff
-                     function qM(mm) {
-                       let {
-                         selectedTab: xm,
-                         setSelectedTab: Qm,
-                         statRequests: Xm,
-                         gameAnalyticsId: Om,
-                         aiGame: nm,
-                         isDeveloper: gm
-                       } = mm;
-                       const Ym = Pn(Qm, Xm.onRequest),
-                         cm = JSON.stringify([nm.name, nm.genre, nm.description]),
-                         [Km, ym] = (0, am.useState)(cm);
-                       return (0, am.useEffect)((() => {
-                         "manage" !== xm && ym(cm)
-                       }), [xm, cm]), (0, Gm.jsx)(Hl, {
-                         game: nm,
- ... (5 more removed lines; see GitHub link above)
+                       function Mw(UU, pU, aU) {
+                         return {
+                           gameAnalyticsId: (0, HU.f)(UU, !0),
+                           name: (0, Tm.q)(UU, aU),
+                           ...Aw(UU, pU),
+                           gameUpdatedAt: null,
+                           gameBoostHistory: [],
+                           schematicId: null
+                         }
+                       }
```

#### 1821. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30044-L30063` → after: `L30687-L30688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30687-L30688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30687-L30688) · [Before (L30044-L30063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30044-L30063)

```diff
-                     function zM(mm) {
-                       let {
-                         game: xm,
-                         userContext: Qm
-                       } = mm;
-                       const Xm = MM(xm, Qm),
-                         [Om, nm] = (0, am.useState)(null);
-                       return (0, Gm.jsxs)(SM.h.Provider, {
-                         value: !0,
-                         children: [(0, Gm.jsx)(SM.d, {
-                           name: xm.owner.name,
-                           exitTo: (0, UM.f)(xm.schematicId),
-                           tabTo: null === Om ? void 0 : (0, UM.c)(Om, !0)
-                         }), (0, Gm.jsx)(WM, {
-                           title: xm.name,
-                           thumbnail: (0, Gm.jsx)(km.c, {
- ... (4 more removed lines; see GitHub link above)
+                       function Kw(UU, pU) {
+                         const [aU, cU] = (0, EU.useState)({
```

#### 1822. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30068-L30122` → after: `L30693-L30707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30693-L30707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30693-L30707) · [Before (L30068-L30122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30068-L30122)

```diff
-                           status: (0, QM.g)(xm.gamePublished, null !== xm.takedown)
-                         }), (0, Gm.jsx)(Px.e, {
-                           level: 2,
-                           surface: "panel",
-                           className: "StudioGamePageContent",
-                           children: (0, Gm.jsx)(hM, {
-                             schematicId: xm.schematicId,
-                             gameName: xm.name,
-                             published: xm.gamePublished,
-                             earnings: (0, ym.h)(xm),
-                             isOwner: !1,
-                             isDeveloper: !0,
-                             onOwnerKnown: nm
-                           })
-                         })]
-                       })
- ... (39 more removed lines; see GitHub link above)
+                           gameBoostHistory: UU.gameBoostHistory
+                         }), {
+                           schematicId: XU
+                         } = UU;
+                         return (0, EU.useEffect)((() => {
+                           let UU = !1;
+                           const aU = setInterval((() => {
+                             bU.e.getGame(pU, XU, !0).then((pU => {
+                               UU || cU({
+                                 ccu: pU.ccu,
+                                 favourites: pU.favourites,
+                                 publishedAt: pU.publishedAt,
+                                 gameUpdatedAt: pU.gameUpdatedAt,
+                                 gameBoostHistory: pU.gameBoostHistory
+                               })
```

#### 1823. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30124-L30147` → after: `L30709-L30713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30709-L30713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30709-L30713) · [Before (L30124-L30147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30124-L30147)

```diff
-                               console.error("Failed to load game approval info", mm)
-                             })), () => {
-                               am = !0
-                             }
-                           }), [mm, xm, Qm, nm]), {
-                             approvalInfo: Xm,
-                             reloadApprovalInfo: (0, am.useCallback)((() => {
-                               gm((mm => mm + 1))
-                             }), [])
-                           }
-                         }(Jm.schematicId, Om, bm && Jm.gamePublished),
-                         rm = {
-                           ...xm,
-                           ...Jm,
-                           ...tm
-                         },
- ... (8 more removed lines; see GitHub link above)
+                               console.error("Failed to refresh studio game stats", UU)
+                             }))
+                           }), hw);
+                           return () => {
+                             UU = !0, clearInterval(aU)
```

#### 1824. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30149-L30159` → after: `L30715-L30719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30715-L30719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30715-L30719) · [Before (L30149-L30159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30149-L30159)

```diff
-                         }(rm, Om),
-                         sm = {
-                           ...dm,
-                           genre: "Other" === rm.gameCategory ? null : (0, Ym.yb)(rm.gameCategory),
-                           description: rm.description
-                         },
-                         hm = (0, Fm.w)((0, Km.u)(Jm.schematicId), Jm),
-                         Um = Qm ? (0, Gm.jsx)(Sm.d, {
-                           editor: cm,
-                           publishRefusal: null !== xm.takedown ? nm("creatorModeration:publishRefused") : null
-                         }) : (0, Gm.jsx)(iM, {
+                         }), [XU, pU]), aU
+                       }
+ 
+                       function Vw(UU) {
+                         let {
```

#### 1825. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30161-L30167` → after: `L30721-L30740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30721-L30740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30721-L30740) · [Before (L30161-L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30161-L30167)

```diff
-                         });
-                       return (0, Gm.jsxs)(Gm.Fragment, {
-                         children: [(0, Gm.jsx)(WM, {
-                           title: Jm.name,
-                           thumbnail: (0, Gm.jsx)(km.c, {
-                             game: Jm
-                           }),
+                         } = UU;
+                         const {
+                           t: aU
+                         } = (0, KU.J)(), EU = (0, uU.useNavigatePreserveSearch)();
+                         return (0, xU.jsxs)(TU.c, {
+                           onClick: () => {
+                             rU.gameBridge.send("leaveGame", {
+                               reloadPath: "/"
+                             }), (0, CU.m)("studioLeaderboard"), EU(pU)
+                           },
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "joystick"
+                           }), " ", aU("general:playGame")]
+                         })
+                       }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 1826. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30169-L30180` → after: `L30742-L30748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30742-L30748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30742-L30748) · [Before (L30169-L30180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30169-L30180)

```diff
-                           category: Jm.gameCategory,
-                           ccu: tm.ccu,
-                           favourites: tm.favourites,
-                           publishedAt: tm.publishedAt,
-                           gameUpdatedAt: tm.gameUpdatedAt,
-                           status: Qm ? (0, QM.g)(Jm.gamePublished, null !== xm.takedown) : null,
-                           approvalChip: null !== Am && (0, Gm.jsx)(jM, {
-                             schematicId: Jm.schematicId,
-                             approvalInfo: Am,
-                             canOverride: em,
-                             onApprovalChanged: Zm
-                           }),
+                           category: cU,
+                           ccu: XU,
+                           favourites: HU,
+                           publishedAt: DU,
+                           gameUpdatedAt: vU,
+                           status: AU,
+                           approvalChip: nU,
```

#### 1827. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30182-L30184` → after: `L30750-L30820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30750-L30820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30750-L30820) · [Before (L30182-L30184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30182-L30184)

```diff
-                         }), Xm && (0, Gm.jsx)(VM, {
-                           schematicId: Jm.schematicId,
-                           published: Jm.gamePublished,
+                         } = UU;
+                         const {
+                           t: VU
+                         } = (0, KU.J)();
+                         return (0, xU.jsxs)(Tp.e, {
+                           level: 2,
+                           surface: "panel",
+                           className: "StudioGamePageHeader",
+                           children: [(0, xU.jsx)("div", {
+                             className: "StudioGamePageThumbnail",
+                             children: aU
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioGamePageHeaderInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGamePageTitleRow",
+                               children: [(0, xU.jsxs)("div", {
+ ... (55 more added lines; see GitHub link above)
```

#### 1828. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30187-L30197` → after: `L30872-L30897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30872-L30897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30872-L30897) · [Before (L30187-L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30187-L30197)

```diff
-                         }), (0, Gm.jsx)(oM, {
-                           canManage: Qm,
-                           isOwnerOrDeveloper: bm,
-                           gameAnalyticsId: (0, gm.e)(xm.schematicId),
-                           userContext: Om,
-                           content: (mm, Qm, am) => (0, Gm.jsx)(wM, {
-                             tab: mm,
-                             game: dm,
-                             statRequests: Pm,
-                             replays: Qm,
-                             monetise: (0, Gm.jsx)(hM, {
+                         } = UU;
+                         const cU = Kw(pU, aU),
+                           [XU, dU] = (0, EU.useState)(null);
+                         return (0, xU.jsxs)(gm.g.Provider, {
+                           value: !0,
+                           children: [(0, xU.jsx)(gm.e, {
+                             name: pU.owner.name,
+                             exitTo: (0, Xw.f)(pU.schematicId),
+                             tabTo: null === XU ? void 0 : (0, Xw.d)(XU, !0)
+                           }), (0, xU.jsx)(bw, {
+                             title: pU.name,
+                             thumbnail: (0, xU.jsx)(qU.c, {
+                               game: pU
+                             }),
+                             playUrl: (0, nU.A)((0, DU.w)(pU.schematicId), pU),
+                             category: pU.gameCategory,
+ ... (10 more added lines; see GitHub link above)
```

#### 1829. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30201-L30203` → after: `L30901-L30974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30901-L30974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30901-L30974) · [Before (L30201-L30203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30201-L30203)

```diff
-                               earnings: (0, ym.h)(xm),
-                               isOwner: Xm,
-                               isDeveloper: em
+                               earnings: (0, vU.g)(pU),
+                               isOwner: !1,
+                               isDeveloper: !0,
+                               onOwnerKnown: dU
+                             })
+                           })]
+                         })
+                       }
+ 
+                       function fw(UU) {
+                         let {
+                           game: pU,
+                           canManage: aU,
+                           isOwner: cU,
+                           userContext: XU
+                         } = UU;
+ ... (58 more added lines; see GitHub link above)
```

#### 1830. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30205-L30207` → after: `L30976-L30989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30976-L30989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30976-L30989) · [Before (L30205-L30207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30205-L30207)

```diff
-                             ai: bm ? (0, Gm.jsx)(qM, {
-                               selectedTab: mm,
-                               setSelectedTab: am,
+                             actions: zU
+                           }), cU && (0, xU.jsx)(Nm, {
+                             schematicId: rU.schematicId,
+                             published: rU.gamePublished,
+                             approvalInfo: TU,
+                             userContext: XU
+                           }), (0, xU.jsx)(om, {
+                             canManage: aU,
+                             isOwnerOrDeveloper: MU,
+                             gameAnalyticsId: (0, HU.d)(pU.schematicId),
+                             userContext: XU,
+                             content: (UU, aU, EU) => (0, xU.jsx)(sw, {
+                               tab: UU,
+                               game: PU,
```

#### 1831. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30209-L30220` → after: `L30991-L31018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30991-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L30991-L31018) · [Before (L30209-L30220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30209-L30220)

```diff
-                               gameAnalyticsId: dm.gameAnalyticsId,
-                               aiGame: sm,
-                               isDeveloper: em
-                             }) : null,
-                             manage: (0, Gm.jsxs)("div", {
-                               className: "SchematicPage",
-                               children: [(0, Gm.jsxs)("div", {
-                                 className: "SchematicPageBody",
-                                 children: [null !== xm.takedown && (0, Gm.jsx)(fm, {
-                                   schematicId: xm.schematicId,
-                                   takedown: xm.takedown
-                                 }), (0, Gm.jsx)(om.c, {
+                               replays: aU,
+                               monetise: (0, xU.jsx)(Ew, {
+                                 schematicId: rU.schematicId,
+                                 gameName: rU.name,
+                                 published: rU.gamePublished,
+                                 earnings: (0, vU.g)(pU),
+                                 isOwner: cU,
+                                 isDeveloper: AU
+                               }),
+                               ai: MU ? (0, xU.jsx)(rw, {
+                                 selectedTab: UU,
+                                 setSelectedTab: EU,
+                                 statRequests: bU,
+                                 gameAnalyticsId: PU.gameAnalyticsId,
+                                 aiGame: IU,
+                                 isDeveloper: AU
+ ... (12 more added lines; see GitHub link above)
```

#### 1832. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30223-L30225` → after: `L31021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31021) · [Before (L30223-L30225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30223-L30225)

```diff
-                               }), (0, Gm.jsx)(om.b, {
-                                 editor: cm
-                               })]
+                               })
```

#### 1833. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30227-L30230` → after: `L31023-L31025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31023-L31025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31023-L31025) · [Before (L30227-L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30227-L30230)

```diff
-                           })
-                         })]
-                       })
-                     }
+                           })]
+                         })
+                       }
```

#### 1834. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30232-L30268` → after: `L31027-L31047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31027-L31047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31027-L31047) · [Before (L30232-L30268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30232-L30268)

```diff
-                     function CM() {
-                       const {
-                         t: mm
-                       } = (0, Vm.A)(), {
-                         gameAnalyticsId: xm
-                       } = (0, Xm.C)(), Qm = (0, hm.useNavigatePreserveSearch)(), {
-                         userContext: Om,
-                         isUserContextUpdating: nm
-                       } = (0, Dm.d)(), Ym = (0, SM.l)();
-                       (0, Nm.f)();
-                       const cm = (0, Nm.k)(),
-                         [Km, ym] = (0, am.useState)({
-                           status: "loading"
-                         }),
-                         [Fm, Pm] = function() {
-                           const [mm, xm] = (0, Um.p)();
- ... (21 more removed lines; see GitHub link above)
+                       function Ww() {
+                         const {
+                           t: UU
+                         } = (0, KU.J)(), {
+                           gameAnalyticsId: pU
+                         } = (0, cU.B)(), aU = (0, uU.useNavigatePreserveSearch)(), {
+                           userContext: XU,
+                           isUserContextUpdating: dU
+                         } = (0, VU.d)(), sU = (0, gm.l)();
+                         (0, NU.i)();
+                         const hU = (0, NU.k)(),
+                           [DU, vU] = (0, EU.useState)({
+                             status: "loading"
+                           }),
+                           [nU, CU] = Hw(),
+                           rU = uH(pU),
+ ... (5 more added lines; see GitHub link above)
```

#### 1835. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30271-L30291` → after: `L31050-L31079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31050-L31079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31050-L31079) · [Before (L30271-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30271-L30291)

```diff
-                           if (!Om.playerHasRank("developer")) return void ym({
-                             status: "notAuthorised"
-                           });
-                           let am = !1;
-                           ym({
-                             status: "loaded",
-                             game: {
-                               type: "firstPartyGame",
-                               game: mm,
-                               rankFields: null
-                             }
-                           });
-                           const Xm = (0, gm.h)(mm, !0);
-                           return um.b.getGamesByAnalyticsIds(Om, [Xm]).then((mm => {
-                             am || ym((xm => {
-                               var Qm;
- ... (5 more removed lines; see GitHub link above)
+                           const UU = (0, HU.j)(pU);
+                           if (null === UU) {
+                             const UU = (0, MU.f)(pU);
+                             if (!UU) return (0, AU.Ic)(pU) ? void aU((0, Tm.t)((0, HU.d)(pU)), {
+                               replace: !0
+                             }) : void vU({
+                               status: "error"
+                             });
+                             if (!XU.playerHasRank("developer")) return void vU({
+                               status: "notAuthorised"
+                             });
+                             let EU = !1;
+                             vU({
+                               status: "loaded",
+                               game: {
+                                 type: "firstPartyGame",
+ ... (14 more added lines; see GitHub link above)
```

#### 1836. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30294` → after: `L31103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31103) · [Before (L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30294)

```diff
-                             }))
+                             })
```

#### 1837. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30296` → after: `L31105-L31108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31105-L31108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31105-L31108) · [Before (L30296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30296)

```diff
-                             console.error("Failed to load first party game ranks", mm)
+                             console.error("Failed to load studio game", UU), cU || vU({
+                               status: "error",
+                               isTakenDown: null !== (0, bU.m)(UU)
+                             })
```

#### 1838. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30300-L30385` → after: `L31112-L31127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31112-L31127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31112-L31127) · [Before (L30300-L30385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30300-L30385)

```diff
-                         }
-                         const am = Om.playerHasRank("developer") || Om.playerHasRank("admin");
-                         let Xm = !1;
-                         return ym({
-                           status: "loading"
-                         }), um.b.getGame(Om, mm, !0).then((mm => {
-                           if (Xm) return;
-                           const xm = Om.getPlayerName() === mm.owner.name;
-                           ym({
-                             status: "loaded",
-                             game: {
-                               type: "customGame",
-                               game: mm,
-                               canManage: xm || am,
-                               isOwner: xm
-                             }
- ... (70 more removed lines; see GitHub link above)
+                         }), [dU, pU, XU, aU]);
+                         const RU = "loaded" === DU.status ? DU.game : null;
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioGamePage",
+                           children: ["loading" === DU.status && (0, xU.jsx)("div", {
+                             className: "StudioGamePageCentredMessage",
+                             children: (0, xU.jsx)(WU.c, {})
+                           }), "error" === DU.status && sU && (0, xU.jsx)(gm.e, {
+                             name: null,
+                             exitTo: Tm.A.monetise
+                           }), "error" === DU.status && (0, xU.jsxs)("div", {
+                             className: "StudioGamePageCentredMessage StudioGamePageError",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "face-dizzy"
+                             }), (0, xU.jsx)("div", {
+                               children: UU(sU && !0 === DU.isTakenDown ? "creatorMonetise:viewTakenDown" : "studio:failedToLoadGame")
```

#### 1839. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30387-L30391` → after: `L31129-L31175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31129-L31175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31129-L31175) · [Before (L30387-L30391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30387-L30391)

```diff
-                           }), (0, Gm.jsx)(wM, {
-                             tab: om,
-                             game: lM(Sm.game, Sm.rankFields, mm),
-                             statRequests: tm,
-                             ai: (0, Gm.jsx)(Hl, {
+                           }), "notAuthorised" === DU.status && (0, xU.jsxs)("div", {
+                             className: "StudioGamePageCentredMessage StudioGamePageError",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "face-dizzy"
+                             }), (0, xU.jsx)("div", {
+                               children: UU("studio:notAuthorised")
+                             })]
+                           }), "customGame" === (null === RU || void 0 === RU ? void 0 : RU.type) && sU && (0, xU.jsx)(Tw, {
+                             game: RU.game,
+                             userContext: XU
+                           }, RU.game.schematicId), "customGame" === (null === RU || void 0 === RU ? void 0 : RU.type) && !sU && (0, xU.jsx)(fw, {
+                             game: RU.game,
+                             canManage: RU.canManage,
+                             isOwner: RU.isOwner,
+                             userContext: XU
+                           }, RU.game.schematicId), "firstPartyGame" === (null === RU || void 0 === RU ? void 0 : RU.type) && (0, xU.jsxs)(xU.Fragment, {
+ ... (31 more added lines; see GitHub link above)
```

#### 1840. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30393-L30397` → after: `L31177-L31185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31177-L31185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31177-L31185) · [Before (L30393-L30397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30393-L30397)

```diff
-                               canOverride: !0,
-                               onOpenStat: km,
-                               onAnswerShown: tm.onAnswerShown
-                             }, `${Sm.game}|${null===Sm.rankFields}`),
-                             manage: null
+                               statRequests: rU,
+                               ai: (0, xU.jsx)(bm, {
+                                 game: Mw(RU.game, RU.rankFields, UU),
+                                 canOverride: !0,
+                                 onOpenStat: qU,
+                                 onAnswerShown: rU.onAnswerShown
+                               }, `${RU.game}|${null===RU.rankFields}`),
+                               manage: null
+                             })]
```

#### 1841. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30399-L30420` → after: `L31187-L31192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31187-L31192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31187-L31192) · [Before (L30399-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30399-L30420)

```diff
-                         })]
-                       })
-                     }
-                   }, 8645: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       c: () => Km,
-                       f: () => cm
-                     });
-                     var am = Qm(715),
-                       Xm = Qm(1469),
-                       Om = Qm(1809),
-                       nm = Qm(2033),
-                       gm = Qm(1375);
- 
-                     function Ym(mm) {
-                       let {
- ... (6 more removed lines; see GitHub link above)
+                         })
+                       }
+                     }, 8774: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => DU,
+                         d: () => hU
```

#### 1842. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30422-L30429` → after: `L31194-L31217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31194-L31217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31194-L31217) · [Before (L30422-L30429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30422-L30429)

```diff
-                       return (0, gm.jsx)(Om.g, {
-                         tooltipInner: nm,
-                         hoverOnly: !0,
-                         children: (0, gm.jsx)("span", {
-                           className: "StudioTableThumbnailCcu SmallTextBold",
-                           role: "img",
-                           "aria-label": nm,
-                           children: (0, am.E)(xm)
+                       var EU = aU(768),
+                         cU = aU(1609),
+                         XU = aU(1906),
+                         dU = aU(2097),
+                         HU = aU(1455);
+ 
+                       function sU(UU) {
+                         let {
+                           ccu: pU
+                         } = UU;
+                         const {
+                           t: aU
+                         } = (0, cU.J)(), dU = aU("studio:liveCcu", {
+                           players: (0, EU.H)(pU)
+                         });
+                         return (0, HU.jsx)(XU.g, {
+ ... (8 more added lines; see GitHub link above)
```

#### 1843. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30431-L30432` → after: `L31219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31219) · [Before (L30431-L30432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30431-L30432)

```diff
-                       })
-                     }
+                       }
```

#### 1844. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30434-L30445` → after: `L31221-L31236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31221-L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31221-L31236) · [Before (L30434-L30445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30434-L30445)

```diff
-                     function cm(mm) {
-                       let {
-                         thumbnail: xm,
-                         name: Qm,
-                         ccu: am = null
-                       } = mm;
-                       return (0, gm.jsxs)("div", {
-                         className: "StudioTableGameCell",
-                         children: [(0, gm.jsxs)("div", {
-                           className: "StudioTableThumbnail",
-                           children: [xm, null !== am && (0, gm.jsx)(Ym, {
-                             ccu: am
+                       function hU(UU) {
+                         let {
+                           thumbnail: pU,
+                           name: aU,
+                           ccu: EU = null
+                         } = UU;
+                         return (0, HU.jsxs)("div", {
+                           className: "StudioTableGameCell",
+                           children: [(0, HU.jsxs)("div", {
+                             className: "StudioTableThumbnail",
+                             children: [pU, null !== EU && (0, HU.jsx)(sU, {
+                               ccu: EU
+                             })]
+                           }), (0, HU.jsx)("span", {
+                             className: "StudioTableGameName",
+                             children: aU
```

#### 1845. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30447-L30452` → after: `L31238-L31239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31238-L31239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31238-L31239) · [Before (L30447-L30452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30447-L30452)

```diff
-                         }), (0, gm.jsx)("span", {
-                           className: "StudioTableGameName",
-                           children: Qm
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1846. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30454-L30491` → after: `L31241-L31322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31241-L31322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31241-L31322) · [Before (L30454-L30491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30454-L30491)

```diff
-                     function Km(mm) {
-                       let {
-                         game: xm
-                       } = mm;
-                       return (0, gm.jsx)("img", {
-                         className: "StudioTableThumbnailImage",
-                         src: (0, nm.o)(xm),
-                         alt: ""
-                       })
-                     }
-                   }, 10291: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       B: () => hm,
-                       E: () => Fm,
-                       F: () => Am,
-                       G: () => bm,
- ... (22 more removed lines; see GitHub link above)
+                       function DU(UU) {
+                         let {
+                           game: pU
+                         } = UU;
+                         return (0, HU.jsx)("img", {
+                           className: "StudioTableThumbnailImage",
+                           src: (0, dU.p)(pU),
+                           alt: ""
+                         })
+                       }
+                     }, 10469: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         B: () => KU,
+                         D: () => nU,
+                         H: () => rU,
+                         I: () => CU,
+ ... (66 more added lines; see GitHub link above)
```

#### 1847. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30493-L30501` → after: `L31324-L31325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31324-L31325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31324-L31325) · [Before (L30493-L30501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30493-L30501)

```diff
-                     function Ym(mm) {
-                       switch (gm(mm)) {
-                         case "mobile":
-                         case "tablet":
-                           return "coarse";
-                         case "desktop":
-                           return "fine";
-                         default:
-                           return null
+                       function VU(UU) {
+                         return 0 === UU.length ? null : UU.join(",")
```

#### 1848. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30525-L30527` → after: `L31328-L31331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31328-L31331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31328-L31331) · [Before (L30525-L30527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30525-L30527)

```diff
-                     function Fm(mm, xm) {
-                       return ym[xm](mm)
-                     }
+                       function bU(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                         return UU.filter((UU => (null === aU || lU(UU, aU)) && pU.every((pU => AU[pU](UU)))))
+                       }
```

#### 1849. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30529-L30533` → after: `L31333-L31342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31333-L31342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31333-L31342) · [Before (L30529-L30533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30529-L30533)

```diff
-                     function bm(mm) {
-                       var xm;
-                       const Qm = new Set(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.split(",")) && void 0 !== xm ? xm : []);
-                       return em.filter((mm => Qm.has(mm)))
-                     }
+                       function CU(UU, pU, aU) {
+                         return null === aU || pU.some((UU => UU.recordingId === aU)) ? pU : UU.filter((UU => UU.recordingId === aU || pU.includes(UU)))
+                       }
+                       const rU = {
+                           replay: "replay",
+                           filters: "filters",
+                           endedAt: "endedAt"
+                         },
+                         TU = 10,
+                         fU = 4;
```

#### 1850. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30535-L30537` → after: `L31344-L31354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31344-L31354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31344-L31354) · [Before (L30535-L30537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30535-L30537)

```diff
-                     function Vm(mm) {
-                       return 0 === mm.length ? null : mm.join(",")
-                     }
+                       function WU(UU) {
+                         const pU = null === UU ? null : /^(\d{1,4})(\+?)$/.exec(UU);
+                         return null === pU ? null : {
+                           minute: Number(pU[1]),
+                           orLonger: "+" === pU[2]
+                         }
+                       }
+ 
+                       function qU(UU) {
+                         return null === UU ? null : `${UU.minute}${UU.orLonger?"+":""}`
+                       }
```

#### 1851. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30539-L30541` → after: `L31356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31356) · [Before (L30539-L30541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30539-L30541)

```diff
-                     function Dm(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                       return mm.filter((mm => (null === Qm || function(mm, xm) {
+                       function lU(UU, pU) {
```

#### 1852. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30546-L30558` → after: `L31361-L31374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31361-L31374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31361-L31374) · [Before (L30546-L30558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30546-L30558)

```diff
-                       }(mm, Qm)) && xm.every((xm => ym[xm](mm)))))
-                     }
- 
-                     function um(mm, xm, Qm) {
-                       return null === Qm || xm.some((mm => mm.recordingId === Qm)) ? xm : mm.filter((mm => mm.recordingId === Qm || xm.includes(mm)))
-                     }
-                     const Pm = {
-                         replay: "replay",
-                         filters: "filters",
-                         endedAt: "endedAt"
-                       },
-                       tm = 10,
-                       Jm = 4;
+                       }
+                       const RU = {
+                           mobile: UU => "mobile" === HU(UU),
+                           tablet: UU => "tablet" === HU(UU),
+                           chromebook: AU.chromebooks,
+                           newPlayer: AU.newPlayers,
+                           quickQuit: AU.quickQuits,
+                           neverMoved: AU.neverMoved,
+                           leftAfterDying: AU.leftAfterDying,
+                           unboundKeys: AU.unboundKeys,
+                           lowFps: AU.lowFps,
+                           error: AU.errors
+                         },
+                         FU = Object.keys(RU);
```

#### 1853. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30560-L30564` → after: `L31376-L31377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31376-L31377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31376-L31377) · [Before (L30560-L30564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30560-L30564)

```diff
-                     function Am(mm) {
-                       const xm = null === mm ? null : /^(\d{1,4})(\+?)$/.exec(mm);
-                       return null === xm ? null : {
-                         minute: Number(xm[1]),
-                         orLonger: "+" === xm[2]
+                       function PU(UU) {
+                         return FU.filter((pU => RU[pU](UU)))
```

#### 1854. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30568-L30583` → after: `L31380-L31388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31380-L31388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31380-L31388) · [Before (L30568-L30583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30568-L30583)

```diff
-                     function Zm(mm) {
-                       return null === mm ? null : `${mm.minute}${mm.orLonger?"+":""}`
-                     }
-                     const km = {
-                         mobile: mm => "mobile" === gm(mm),
-                         tablet: mm => "tablet" === gm(mm),
-                         chromebook: ym.chromebooks,
-                         newPlayer: ym.newPlayers,
-                         quickQuit: ym.quickQuits,
-                         neverMoved: ym.neverMoved,
-                         leftAfterDying: ym.leftAfterDying,
-                         unboundKeys: ym.unboundKeys,
-                         lowFps: ym.lowFps,
-                         error: ym.errors
-                       },
-                       om = Object.keys(km);
+                       function IU(UU) {
+                         return new Date(UU).toLocaleString(void 0, {
+                           month: "short",
+                           day: "numeric",
+                           hour: "2-digit",
+                           minute: "2-digit",
+                           hourCycle: "h23"
+                         })
+                       }
```

#### 1855. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30585-L30587` → after: `L31390-L31438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31390-L31438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31390-L31438) · [Before (L30585-L30587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30585-L30587)

```diff
-                     function Sm(mm) {
-                       return om.filter((xm => km[xm](mm)))
-                     }
+                       function ZU(UU, pU) {
+                         return UU instanceof XU.c && null !== UU.errorMessageForUser ? UU.errorMessageForUser : pU
+                       }
+                       async function xU(UU) {
+                         const pU = await fetch(UU);
+                         if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+                         return (0, dU.d)(await pU.arrayBuffer())
+                       }
+                       async function zU(UU) {
+                         const pU = await fetch(UU);
+                         if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+                         let aU = new Uint8Array(await pU.arrayBuffer());
+                         if (31 === aU[0] && 139 === aU[1]) {
+                           const UU = new Blob([aU]).stream().pipeThrough(new DecompressionStream("gzip"));
+                           aU = new Uint8Array(await new Response(UU).arrayBuffer())
+                         }
+ ... (33 more added lines; see GitHub link above)
```

#### 1856. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30589-L30597` → after: `L31440-L31467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31440-L31467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31440-L31467) · [Before (L30589-L30597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30589-L30597)

```diff
-                     function Tm(mm) {
-                       return new Date(mm).toLocaleString(void 0, {
-                         month: "short",
-                         day: "numeric",
-                         hour: "2-digit",
-                         minute: "2-digit",
-                         hourCycle: "h23"
-                       })
-                     }
+                       function NU(UU) {
+                         return {
+                           videoSegments: UU.videoSegments.map((UU => {
+                             const {
+                               sequence: pU,
+                               startMs: aU,
+                               endMs: EU,
+                               width: cU,
+                               height: XU
+                             } = UU;
+                             return {
+                               ..."url" in UU ? {
+                                 url: UU.url
+                               } : {
+                                 parts: UU.parts,
+                                 partUrls: UU.partUrls
+ ... (12 more added lines; see GitHub link above)
```

#### 1857. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30599-L30636` → after: `L31469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31469) · [Before (L30599-L30636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30599-L30636)

```diff
-                     function rm(mm, xm) {
-                       return mm instanceof Om.d && null !== mm.errorMessageForUser ? mm.errorMessageForUser : xm
-                     }
-                     async function dm(mm) {
-                       const xm = await fetch(mm);
-                       if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
-                       return (0, nm.g)(await xm.arrayBuffer())
-                     }
-                     async function sm(mm) {
-                       const xm = await fetch(mm);
-                       if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
-                       let Qm = new Uint8Array(await xm.arrayBuffer());
-                       if (31 === Qm[0] && 139 === Qm[1]) {
-                         const mm = new Blob([Qm]).stream().pipeThrough(new DecompressionStream("gzip"));
-                         Qm = new Uint8Array(await new Response(mm).arrayBuffer())
-                       }
- ... (22 more removed lines; see GitHub link above)
+                       function LU(UU, pU, aU) {
```

#### 1858. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30638-L30639` → after: `L31471-L31480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31471-L31480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31471-L31480) · [Before (L30638-L30639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30638-L30639)

```diff
-                           replay: am,
-                           domEvents: await mm.loadDomEvents(am.rrwebUrl)
+                           ...NU(UU),
+                           windows: UU.windows,
+                           domEvents: pU,
+                           recordedPointer: sU(UU),
+                           chapters: UU.windows.map(((UU, pU) => ({
+                             label: aU(pU + 1),
+                             startMs: UU.startMs,
+                             endMs: UU.endMs
+                           }))),
+                           markers: []
```
