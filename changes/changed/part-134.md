# Changed — Bundle Modifications Report (Part 134 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `134 / 210` (**325** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 133](part-133.md) · [Part 135 →](part-135.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L379-L626` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L20-L26) · [Before (L379-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L379-L626)

```diff
-       } = (0, nm.A)(), Am = Wm(Mm()), [Zm, km] = (0, am.useState)(null), {
-         useWebGpu: om
-       } = (0, Om.s)(["clientEscMenuOptions"]).clientEscMenuOptions, rm = cx(Dm.shaderPackPresetV2ShowsLow, om) && null === Zm, Gm = cx(Dm.shaderPackPresetV2OffersLow, om), Um = (0, am.useRef)(!1);
-       (0, am.useEffect)((() => {
-         rm && (Um.current = !0)
-       }), [rm]);
-       const [Nm, wm] = (0, am.useState)(null), [Im, Em] = (0, am.useState)(null), [Bm, pm] = (0, am.useState)(null), [lm] = (0, am.useState)(cm.k), [im, qm] = (0, am.useState)(!1), [zm, Lm] = (0, am.useState)(!0), [Cm, Rm] = (0, am.useState)(!1), Hm = (0, Ox.c)(), [mx, xx] = (0,  … [truncated]
-         loading: nx,
-         error: yx,
-         setError: ex,
-         onFiles: Fx
-       } = (0, hm.f)((async mm => {
-         const xm = await (0, Ym.loadPageShaderPackCompiler)();
-         if (!xm) return void ex(Jm("shaderPack:compilerUnavailable"));
-         Em(xm);
-         const Qm = (0, ym.toStoredShaderPack)(mm, await (0, em.g)(xm, mm.files));
- ... (232 more removed lines; see GitHub link above)
+       } = (0, XU.J)();
+       return null === pU.renderId || pU.previewsOutdated ? (0, dU.jsx)("div", {
+         className: cU()("ShaderPackPreviewsNotice", aU),
+         children: (0, dU.jsx)("span", {
+           children: EU(null === pU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L629` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L29) · [Before (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L629)

```diff
-   11048: (mm, xm, Qm) => {
+   11175: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L631-L632` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L31) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L631-L632)

```diff
-       c: () => Vm,
-       f: () => Dm
+       b: () => hU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L634-L635` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L33) · [Before (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L634-L635)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var EU = aU(1423),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L637-L645` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L35-L38) · [Before (L637-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L637-L645)

```diff
-       nm = Qm(8710),
-       gm = Qm(1949),
-       Ym = Qm(1835),
-       cm = Qm(1469),
-       Km = Qm(11055),
-       ym = Qm(6811),
-       em = Qm(8750),
-       Fm = Qm(8767),
-       bm = Qm(1375);
+       XU = aU(11153),
+       dU = aU(1609),
+       HU = aU(11149),
+       sU = aU(1455);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L649-L652` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L42-L44) · [Before (L649-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L649-L652)

```diff
-         busy: xm,
-         disabled: Qm,
-         onFiles: am,
-         footer: Xm
+         selected: pU,
+         onSelect: aU,
+         imageUrl: EU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L656-L693` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L48-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L48-L69) · [Before (L656-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L656-L693)

```diff
-       } = (0, cm.A)(), {
-         getRootProps: ym,
-         getInputProps: em,
-         isDragActive: Vm,
-         open: Dm
-       } = (0, nm.c)({
-         onDrop: am,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Qm
-       });
-       return (0, bm.jsxs)("div", {
-         ...ym({
-           className: Om()("ShaderPackDropZone", {
-             ActiveDrag: Vm,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, dU.J)();
+       return (0, sU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: XU.K.map((UU => {
+           const XU = EU(UU);
+           return (0, sU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === pU,
+             className: cU()("ShaderPackViewOption", {
+               Selected: UU === pU
+             }),
+             onClick: () => {
+               aU(UU)
+             },
+             children: [null !== XU && (0, sU.jsx)("img", {
+               src: XU,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L695-L702` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L71-L72) · [Before (L695-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L695-L702)

```diff
-           })]
-         }), Xm && (0, bm.jsx)("div", {
-           className: "ShaderPackDropZoneFooter",
-           onDrop: mm => {
-             mm.preventDefault()
-           },
-           children: Xm
-         })]
+           }, UU)
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L729` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L76) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L729)

```diff
-   11101: (mm, xm, Qm) => {
+   11164: (UU, pU, aU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L731` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L78-L80) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L731)

```diff
-       e: () => em
+       e: () => vU,
+       i: () => DU,
+       m: () => AU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L733-L740` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L82-L88) · [Before (L733-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L733-L740)

```diff
-     var am = Qm(54),
-       Xm = Qm(11011),
-       Om = Qm(1469),
-       nm = Qm(11007),
-       gm = Qm(1375);
-     const Ym = "\ue000",
-       cm = "\ue001",
-       Km = new RegExp(`([${Ym}${cm}])`);
+     var EU = aU(76),
+       cU = aU(11153),
+       XU = aU(2056),
+       dU = aU(11168),
+       HU = aU(1482);
+     const sU = "shaderPackListingView",
+       hU = "shaderPackListingFilterOpen";
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L742-L753` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L90-L93) · [Before (L742-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L742-L753)

```diff
-     function ym(mm) {
-       let {
-         href: xm,
-         text: Qm
-       } = mm;
-       return (0, gm.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: xm,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: Qm
-       })
+     function DU() {
+       var UU;
+       const [pU, aU] = (0, dU.c)(sU, cU.K[0]);
+       return [null !== (UU = cU.K.find((UU => UU === pU))) && void 0 !== UU ? UU : cU.K[0], aU]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L756-L759` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L96-L100) · [Before (L756-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L756-L759)

```diff
-     function em(mm) {
-       let {
-         className: xm
-       } = mm;
+     function vU() {
+       return (0, dU.c)(hU, !1)
+     }
+ 
+     function AU() {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L761-L777` → after: `L102-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L102-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L102-L134) · [Before (L761-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L761-L777)

```diff
-         t: Qm
-       } = (0, Om.A)(), em = Qm("shaderPackListing:bloxdhubHelp", {
-         site: Ym,
-         docs: cm
-       }).split(Km);
-       return (0, gm.jsx)("p", {
-         className: xm,
-         children: em.map(((mm, xm) => mm === Ym ? (0, gm.jsx)(ym, {
-           href: Xm.g,
-           text: Xm.b
-         }, xm) : mm === cm ? (0, gm.jsx)(ym, {
-           href: nm.d,
-           text: Qm("shaderPackListing:docsLinkText")
-         }, xm) : (0, gm.jsx)(am.Fragment, {
-           children: mm
-         }, xm)))
- ... (1 more removed lines; see GitHub link above)
+         userContext: UU,
+         isUserContextUpdating: pU
+       } = (0, HU.d)(), [aU, cU] = (0, EU.useState)(null), dU = (0, EU.useRef)(new Set);
+ 
+       function sU(UU, pU) {
+         cU((aU => {
+           const EU = new Set(aU);
+           return pU ? EU.add(UU) : EU.delete(UU), EU
+         }))
+       }
+       return (0, EU.useEffect)((() => {
+         if (pU) return;
+         let aU = !1;
+         return XU.e.getFavouriteShaderPacks(UU).then((UU => {
+           aU || cU(new Set(UU))
+         })).catch((UU => {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L780` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L137) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L780)

```diff
-   11007: (mm, xm, Qm) => {
+   11149: (UU, pU, aU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L783` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L141-L142) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L783)

```diff
-       C: () => Tm,
+       B: () => lU,
+       E: () => FU,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L785-L787` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L144-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L144-L145) · [Before (L785-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L785-L787)

```diff
-       G: () => Nm,
-       K: () => hm,
-       O: () => Um,
+       I: () => YU,
+       L: () => BU,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L791-L794` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L148-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L148-L151) · [Before (L791-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L791-L794)

```diff
-       X: () => fm,
-       Y: () => Dm,
-       ab: () => Sm,
-       d: () => Ym,
+       V: () => HU,
+       W: () => xU,
+       Z: () => zU,
+       cb: () => RU,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L796-L799` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L153-L155) · [Before (L796-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L796-L799)

```diff
-       g: () => Zm,
-       h: () => Fm,
-       k: () => rm,
-       n: () => Km,
+       i: () => KU,
+       l: () => WU,
+       o: () => nU,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L802-L803` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L158-L160) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L802-L803)

```diff
-       v: () => ym,
-       x: () => bm
+       x: () => IU,
+       y: () => NU,
+       z: () => vU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L805-L809` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L162-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L162-L166) · [Before (L805-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L805-L809)

```diff
-     var am = Qm(11011),
-       Xm = Qm(433),
-       Om = Qm(7712),
-       nm = Qm(7966);
-     const gm = `${nm.f}/publish`,
+     var EU = aU(11153),
+       cU = aU(434),
+       XU = aU(7848),
+       dU = aU(8115);
+     const HU = `${dU.e}/publish`,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L813` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L170) · [Before (L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L813)

```diff
-       return `${nm.f}/${encodeURIComponent(mm)}`
+       return `${dU.e}/${encodeURIComponent(UU)}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L860` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L217) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L860)

```diff
-         gm = (null !== (xm = mm.get(tm)) && void 0 !== xm ? xm : km).split(","),
+         HU = (null !== (pU = UU.get(rU)) && void 0 !== pU ? pU : qU).split(","),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L863-L868` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L220-L225) · [Before (L863-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L863-L868)

```diff
-         section: "favourites" === nm || "mine" === nm ? nm : "explore",
-         sort: null !== (Qm = am.D.find((xm => xm === mm.get(Pm)))) && void 0 !== Qm ? Qm : Zm,
-         withFeatures: ym.filter((mm => gm.includes(mm) && !gm.includes(`-${mm}`))),
-         withoutFeatures: ym.filter((mm => gm.includes(`-${mm}`))),
-         searchQuery: (null === (Xm = mm.get(Jm)) || void 0 === Xm ? void 0 : Xm.slice(0, am.R)) || null,
-         pageNumber: (0, Om.h)(mm.get(Om.e)),
+         section: "favourites" === dU || "mine" === dU ? dU : "explore",
+         sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
+         withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
+         withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
+         searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
+         pageNumber: (0, XU.f)(UU.get(XU.e)),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L876` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L233) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L876)

```diff
-       (0, Om.j)(mm, um, "explore" === xm.section ? null : xm.section), (0, Om.j)(mm, Pm, xm.sort === Zm ? null : xm.sort), (0, Om.j)(mm, tm, am === km ? null : am), (0, Om.j)(mm, Jm, xm.searchQuery), (0, Om.j)(mm, Am, null !== (Qm = Vm(xm.banned)) && void 0 !== Qm ? Qm : null), ( … [truncated]
+       (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), ( … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L889` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L246) · [Before (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L889)

```diff
-       }), `${nm.f}?${xm.toString()}`
+       }), `${dU.e}?${pU.toString()}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L903` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L260) · [Before (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L903)

```diff
-         return "with" === Qm ? [xm] : "without" === Qm ? [`-${xm}`] : []
+         return "with" === aU ? [pU] : "without" === aU ? [`-${pU}`] : []
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L940` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L297) · [Before (L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L940)

```diff
-         detail: (0, am.k)(nm.error) ? null : nm.error
+         detail: (0, EU.p)(dU.error) ? null : dU.error
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L966` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L323) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L966)

```diff
-       return mm instanceof Xm.d && mm.errorMessageForUser ? mm.errorMessageForUser : xm(Qm)
+       return UU instanceof cU.c && UU.errorMessageForUser ? UU.errorMessageForUser : pU(aU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L969` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L326) · [Before (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L969)

```diff
-   11074: (mm, xm, Qm) => {
+   11168: (UU, pU, aU) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L971-L972` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L328) · [Before (L971-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L971-L972)

```diff
-       c: () => nm,
-       shaderPackTextures: () => gm
+       c: () => XU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L974-L976` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L330-L331) · [Before (L974-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L974-L976)

```diff
-     var am = Qm(8762);
-     let Xm = null,
-       Om = null;
+     var EU = aU(76),
+       cU = aU(43);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L978-L1008` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L333) · [Before (L978-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L978-L1008)

```diff
-     function nm() {
-       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: xm,
-           textureNameToIndex: Qm,
-           textureAnimationData: Om
-         } = mm;
-         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
-       })), Om
-     }
- 
-     function gm() {
-       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return Xm
-     }
-   },
- ... (15 more removed lines; see GitHub link above)
+     function XU(UU, pU) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1010-L1099` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L335-L338) · [Before (L1010-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1010-L1099)

```diff
-       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
-         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
-       return am ? {
-         forWarnings: am,
-         errors: Qm,
-         warnings: []
-       } : {
-         forWarnings: am,
-         errors: mm.errors,
-         warnings: Qm
-       }
-     }
- 
-     function ym(mm, xm, Qm) {
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
-       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
- ... (74 more removed lines; see GitHub link above)
+       const [XU, dU] = (0, EU.useState)(null !== (aU = cU.g.getItem(UU)) && void 0 !== aU ? aU : pU);
+       return [XU, pU => {
+         cU.g.setItem(UU, pU), dU(pU)
+       }]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1102` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L341) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1102)

```diff
-   11011: (mm, xm, Qm) => {
+   11153: (UU, pU, aU) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1104` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L343-L345) · [Before (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1104)

```diff
-       D: () => Om,
+       A: () => cU,
+       C: () => lU,
+       E: () => XU,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1108-L1110` → after: `L349-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L349-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L349-L352) · [Before (L1108-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1108-L1110)

```diff
-       N: () => em,
-       R: () => Km,
-       T: () => Am,
+       O: () => AU,
+       P: () => DU,
+       Q: () => fU,
+       U: () => vU,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1112-L1119` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L354-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L354-L358) · [Before (L1112-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1112-L1119)

```diff
-       Z: () => cm,
-       b: () => Vm,
-       f: () => um,
-       g: () => Dm,
-       i: () => Fm,
-       k: () => Jm,
-       o: () => bm,
-       r: () => km,
+       e: () => KU,
+       h: () => bU,
+       l: () => VU,
+       n: () => nU,
+       p: () => TU,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1121-L1122` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L360-L361) · [Before (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1121-L1122)

```diff
-       w: () => Xm,
-       z: () => Zm
+       u: () => RU,
+       y: () => sU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1170` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L409) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1170)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1181` → after: `L420-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L420-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L420-L428) · [Before (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1181)

```diff
-       return `shaderPacks/${mm}/${xm}.json`
+       return `shaderPacks/${UU}/${pU}.json`
+     }
+ 
+     function WU(UU, pU, aU, EU) {
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1185` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L432) · [Before (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1185)

```diff
-       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1189` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/200.js#L436) · [Before (L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/200.js#L1189)

```diff
-       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L2)

```diff
- export const ids = [201];
+ export const ids = [201, 208];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L7)

```diff
-   44316: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Fm,
-       installListedShaderPack: () => em
+   45584: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       ShaderPackCategory: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L27` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L8-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L8-L85) · [Before (L9-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L9-L27)

```diff
-     var am = Qm(11011),
-       Xm = Qm(8762),
-       Om = Qm(1485),
-       nm = Qm(11064),
-       gm = Qm(8753),
-       Ym = Qm(6493),
-       cm = Qm(6511),
-       Km = Qm(11093),
-       ym = Qm(11082);
-     async function em(mm) {
-       const xm = await (0, nm.loadPageShaderPackCompiler)();
-       if (null === xm) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Qm = await Fm(mm, xm);
- ... (3 more removed lines; see GitHub link above)
+     var EU = aU(76),
+       cU = aU(2018),
+       XU = aU(28),
+       dU = aU(1609),
+       HU = aU(106),
+       sU = aU(11217),
+       hU = aU(1041),
+       DU = aU(6604),
+       vU = aU(11263),
+       AU = aU(11252),
+       nU = aU(11270),
+       MU = aU(11259),
+       KU = aU(6586),
+       VU = aU(6617),
+       bU = aU(8115),
+       CU = aU(11273),
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L30-L31` → after: `L126-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L126-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L126-L148) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L30-L31)

```diff
-     async function Fm(mm, xm) {
-       const Qm = await async function(mm) {
+     var LU = aU(11204),
+       GU = aU(2082),
+       SU = aU(2071),
+       iU = aU(2760),
+       jU = aU(2231),
+       eU = aU(1428),
+       QU = aU(1436),
+       tU = aU(116),
+       JU = aU(11064);
+ 
+     function yU() {
+       const {
+         gameState: UU
+       } = (0, XU.o)(["gameState"]);
+       return "landingPage" === UU || "studio" === UU ? "inPlace" : HU.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L33-L35` → after: `L150-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L150-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L150-L413) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L33-L35)

```diff
-           packId: xm,
-           sourceHash: Qm
-         } = mm;
+           returnPath: aU = `${UU}${pU}`,
+           leavesGame: EU = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, bU.d)(aU, !EU && (0, QU.q)(eU.d.stack())), (0, jU.l)()
+       }
+     }
+     async function oU() {
+       const UU = "shaderPackListing:leaveGameToBrowse";
+       return iU.gameBridge.latest("connectedGame").replay ? (0, JU.b)(UU) : (0, JU.d)(UU)
+     }
+ 
+     function gU(UU) {
+       const pU = kU(),
+         aU = (0, SU.useNavigatePreserveSearch)(),
+         cU = (0, EU.useRef)(!1);
+       return EU => {
+ ... (248 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L37-L44` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L415) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L37-L44)

```diff
-           const mm = await fetch(`${Om.clientSideServerUrls.s3Url}/${(0,am.T)(xm,Qm)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!mm.ok) return console.error(`Failed to download shader pack ${xm} (${mm.status})`), null;
-           const Xm = await mm.json();
-           return "object" !== typeof Xm || null === Xm ? (console.error(`Shader pack ${xm}'s source isn't an object`), null) : Xm
+           await pU()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L46` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L417-L419) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${xm}`, Xm), null
+           console.error("Failed to change the shader pack", aU), Ep(TU("shaderPack:unexpectedError"))
+         } finally {
+           JU(!1), Up(null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L48-L55` → after: `L421-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L421-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L421-L588) · [Before (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L48-L55)

```diff
-       }(mm);
-       if (null === Qm) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: nm,
-         keepCircleShadows: Ym
+       }
+ 
+       function Vp(UU) {
+         return "low" === UU && PU ? Dp("low", (async () => {
+           if (!await (0, vU.switchShaderPack)(null, YU)) return void Ep(TU("shaderPack:saveFailed"));
+           (0, VU.noteShaderPackPresetV2BackToArm)();
+           const UU = Kp(WU);
+           null !== UU && BU(UU), qU(null), (0, DU.d)(), aU(rU.h)
+         })) : Dp(UU, (async () => {
+           let pU = YU,
+             aU = null;
+           if ("none" !== UU) {
+             if (pU = await (0, sU.loadPageShaderPackCompiler)(), !pU) return void Ep(TU("shaderPack:compilerUnavailable"));
+             GU(pU);
+             const EU = await (0, MU.loadShaderPackPreset)(UU);
+             aU = (0, MU.toStoredPreset)(EU, await (0, AU.g)(pU, EU.files, UU), UU)
+ ... (152 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L57-L74` → after: `L590-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L590-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L590-L683) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L57-L74)

```diff
-       if (!(0, gm.j)(nm)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const cm = (0, Xm.r)(Qm.files);
-       if ("string" === typeof cm) return console.error(`A listed shader pack breaks the pack rules: ${cm}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const em = await (0, ym.g)(xm, cm);
-       if (!1 === (null === em || void 0 === em ? void 0 : em.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const Fm = {
-         manifest: (0, am.o)(mm, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, XU.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [pU.map(((UU, pU) => {
+           const aU = (0, cU.h)(UU),
+             dU = hU(UU.variants, EU);
+           return (0, XU.jsxs)("li", {
+             children: [aU && (0, XU.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: aU
+             }), UU.message, dU && (0, XU.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: EU("shaderPack:onlyIn", {
+                 variants: dU
+               })
+             })]
+           }, pU)
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L76` → after: `L685-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L685-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L685-L836) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L76)

```diff
-         files: cm
+         children: [(0, MU.jsx)("input", {
+           ...AU({
+             webkitdirectory: "true"
+           })
+         }), (0, MU.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [pU && (0, MU.jsx)(HU.c, {}), !pU && (0, MU.jsxs)(MU.Fragment, {
+             children: [(0, MU.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, MU.jsx)(sU.d, {
+                 name: "up-from-bracket"
+               })
+             }), (0, MU.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: DU((0, nU.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, MU.jsx)(nU.e, {
+ ... (136 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L79-L82` → after: `L873-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L873-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L873-L961) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, Km.toStoredShaderPack)(Fm, em, {
-           packId: mm.packId,
-           sourceHash: mm.sourceHash
+         section: "favourites" === dU || "mine" === dU ? dU : "explore",
+         sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
+         withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
+         withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
+         searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
+         pageNumber: (0, XU.f)(UU.get(XU.e)),
+         banned: "only" === sU ? "with" : "include" === sU ? null : "without"
+       }
+     }
+ 
+     function RU(UU, pU) {
+       var aU;
+       const EU = ZU(pU);
+       (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), ( … [truncated]
+     }
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L87` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L979) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L87)

```diff
-   55021: (mm, xm, Qm) => {
+   11237: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L89` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L981-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L981-L982) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L89)

```diff
-       followListingUpdates: () => bm
+       e: () => dU,
+       shaderPackTextures: () => HU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L91-L182` → after: `L984-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L984-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L984-L1001) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L91-L182)

```diff
-     var am = Qm(123),
-       Xm = Qm(16),
-       Om = Qm(1994),
-       nm = Qm(1397),
-       gm = Qm(11064),
-       Ym = Qm(8753),
-       cm = Qm(6493),
-       Km = Qm(44316),
-       ym = Qm(11093),
-       em = Qm(11097);
-     const Fm = ["apiVersion", "invalid", "errors"];
-     async function bm(mm, xm) {
-       const Qm = await nm.userContextManager.getCurrentUserContext(),
-         bm = await Om.b.getShaderPackVersions(Qm, [xm.packId]),
-         Vm = function(mm, xm, Qm) {
-           var am;
- ... (76 more removed lines; see GitHub link above)
+     var EU = aU(8907);
+     let cU = null,
+       XU = null;
+ 
+     function dU() {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: pU,
+           textureNameToIndex: aU,
+           textureAnimationData: XU
+         } = UU;
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
+       })), XU
+     }
+ 
+     function HU() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L185` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1004) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L185)

```diff
-   11082: (mm, xm, Qm) => {
+   11252: (UU, pU, aU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L187` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1006) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L187)

```diff
-       c: () => Km,
+       b: () => DU,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L191-L195` → after: `L1010-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1010-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1010-L1014) · [Before (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L191-L195)

```diff
-     var am = Qm(6520),
-       Xm = Qm(11086),
-       Om = Qm(11093),
-       nm = Qm(11074),
-       gm = Qm(774);
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+       dU = aU(11237),
+       HU = aU(829);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L201` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1020) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L201)

```diff
-       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+       const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L215-L216` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1034-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1034-L1035) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L215-L216)

```diff
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
-       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
+       return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L220-L223` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1039) · [Before (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L220-L223)

```diff
-       const Om = await
-       function(mm) {
-         return (0, gm.c)(mm, "validate the shader pack")
-       }(Xm);
+       const XU = await KU(cU);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L225-L232` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1041-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1041-L1042) · [Before (L225-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L225-L232)

```diff
-       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
-       const nm = await async function(mm) {
-         try {
-           return await mm.requestDevice()
-         } catch (xm) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
-         }
-       }(Om);
+       if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
+       const dU = await VU(XU);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L239-L258` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1049-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1049-L1050) · [Before (L239-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L239-L258)

```diff
-         const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
-           xm.pushErrorScope("validation");
-           const am = xm.createShaderModule({
-               code: Qm.code
-             }),
-             Xm = xm.popErrorScope(),
-             {
-               messages: Om
-             } = await am.getCompilationInfo(),
-             nm = Om.filter((mm => "error" === mm.type)).map((xm => mm.mapValidationMessage(Qm, xm))),
-             gm = await Xm;
-           gm && 0 === nm.length && nm.push({
-             file: null,
-             line: 0,
-             message: gm.message,
-             variants: [Qm.key]
- ... (4 more removed lines; see GitHub link above)
+         const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
+         return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L267` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1059) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L267)

```diff
-       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
+       let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L269` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1061) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L269)

```diff
-       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
+       const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L274` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1066) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L274)

```diff
-           validation: Km ? cm : {
+           validation: DU ? hU : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L293` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1114) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L293)

```diff
-   11011: (mm, xm, Qm) => {
+   11153: (UU, pU, aU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L295` → after: `L1116-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1116-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1116-L1118) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L295)

```diff
-       D: () => Om,
+       A: () => cU,
+       C: () => lU,
+       E: () => XU,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L299-L301` → after: `L1122-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1122-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1122-L1125) · [Before (L299-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L299-L301)

```diff
-       N: () => em,
-       R: () => Km,
-       T: () => Am,
+       O: () => AU,
+       P: () => DU,
+       Q: () => fU,
+       U: () => vU,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L303-L310` → after: `L1127-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1127-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1127-L1131) · [Before (L303-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L303-L310)

```diff
-       Z: () => cm,
-       b: () => Vm,
-       f: () => um,
-       g: () => Dm,
-       i: () => Fm,
-       k: () => Jm,
-       o: () => bm,
-       r: () => km,
+       e: () => KU,
+       h: () => bU,
+       l: () => VU,
+       n: () => nU,
+       p: () => TU,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L312-L313` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1133-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1133-L1134) · [Before (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L312-L313)

```diff
-       w: () => Xm,
-       z: () => Zm
+       u: () => RU,
+       y: () => sU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L361` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1182) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L372` → after: `L1193-L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1193-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1193-L1201) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L372)

```diff
-       return `shaderPacks/${mm}/${xm}.json`
+       return `shaderPacks/${UU}/${pU}.json`
+     }
+ 
+     function WU(UU, pU, aU, EU) {
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L376` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1205) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L376)

```diff
-       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L380` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/201.js#L1209) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/201.js#L380)

```diff
-       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L4)

```diff
-   55013: (mm, xm, Qm) => {
+   44857: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L6)

```diff
-       startHarnessShaderPack: () => ym
+       e: () => nU,
+       installListedShaderPack: () => AU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L15` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L9-L29) · [Before (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L15)

```diff
-     var am = Qm(11011),
-       Xm = Qm(8762),
-       Om = Qm(6538),
-       nm = Qm(11064),
-       gm = Qm(8753),
-       Ym = Qm(42585),
-       cm = Qm(11074),
-       Km = Qm(11082);
+     var EU = aU(11153),
+       cU = aU(8907),
+       XU = aU(1577),
+       dU = aU(11217),
+       HU = aU(8898),
+       sU = aU(6604),
+       hU = aU(6617),
+       DU = aU(11263),
+       vU = aU(11252);
+     async function AU(UU) {
+       const pU = await (0, dU.loadPageShaderPackCompiler)();
+       if (null === pU) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const aU = await nU(UU, pU);
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L18-L31` → after: `L37-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L37-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L37-L156) · [Before (L18-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L18-L31)

```diff
-         stored: Qm,
-         info: ym
-       } = await async function(mm, xm) {
-         const Qm = await async function(mm) {
-           const xm = await fetch(mm);
-           if (!xm.ok) throw new Error(`Couldn't fetch the shader pack at ${mm}: HTTP ${xm.status}`);
-           const Qm = await xm.json();
-           if (!(0, am.i)(Qm)) throw new Error(`The shader pack at ${mm} isn't a shader pack listing source`);
-           return Qm
-         }(mm);
-         if (!(0, gm.j)(Qm.apiVersion)) throw new Error(`The pack is for shader pack API version ${Qm.apiVersion}; this build runs version ${gm.d}`);
-         const Ym = {
-             manifest: {
-               apiVersion: Qm.apiVersion,
+         apiVersion: XU,
+         keepCircleShadows: dU
+       } = aU;
+       if (!(0, HU.j)(XU)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const sU = (0, cU.u)(aU.files);
+       if ("string" === typeof sU) return console.error(`A listed shader pack breaks the pack rules: ${sU}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const hU = await (0, vU.g)(pU, sU);
+       if (!1 === (null === hU || void 0 === hU ? void 0 : hU.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (104 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L33-L63` → after: `L158-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L158-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L158-L184) · [Before (L33-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L33-L63)

```diff
-               author: Qm.author,
-               description: null,
-               keepCircleShadows: !0 === Qm.keepCircleShadows
-             },
-             files: Qm.files,
-             validation: null
-           },
-           ym = {
-             url: mm,
-             name: Qm.name,
-             features: [],
-             errors: [],
-             runsInMode: !1,
-             programsInMode: []
-           },
-           em = (0, Xm.r)(Qm.files);
- ... (15 more removed lines; see GitHub link above)
+               author: aU.ownerName,
+               description: aU.description || null
+             }
+           };
+         case "update": {
+           if (null === EU) return;
+           const {
+             sourceHash: cU,
+             name: XU,
+             ownerName: dU,
+             description: HU
+           } = aU, sU = await (0, DU.e)({
+             packId: pU.packId,
+             sourceHash: cU,
+             name: XU,
+             ownerName: dU,
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L90` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L189) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L90)

```diff
-   11082: (mm, xm, Qm) => {
+   11252: (UU, pU, aU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L92` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L191) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L92)

```diff
-       c: () => Km,
+       b: () => DU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L96-L100` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L195-L199) · [Before (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L96-L100)

```diff
-     var am = Qm(6520),
-       Xm = Qm(11086),
-       Om = Qm(11093),
-       nm = Qm(11074),
-       gm = Qm(774);
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+       dU = aU(11237),
+       HU = aU(829);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L106` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L205) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L106)

```diff
-       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+       const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L120-L121` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L219-L220) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L120-L121)

```diff
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
-       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
+       return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L125-L128` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L224) · [Before (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L125-L128)

```diff
-       const Om = await
-       function(mm) {
-         return (0, gm.c)(mm, "validate the shader pack")
-       }(Xm);
+       const XU = await KU(cU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L130-L137` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L226-L227) · [Before (L130-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L130-L137)

```diff
-       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
-       const nm = await async function(mm) {
-         try {
-           return await mm.requestDevice()
-         } catch (xm) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
-         }
-       }(Om);
+       if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
+       const dU = await VU(XU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L144-L163` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L234-L235) · [Before (L144-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L144-L163)

```diff
-         const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
-           xm.pushErrorScope("validation");
-           const am = xm.createShaderModule({
-               code: Qm.code
-             }),
-             Xm = xm.popErrorScope(),
-             {
-               messages: Om
-             } = await am.getCompilationInfo(),
-             nm = Om.filter((mm => "error" === mm.type)).map((xm => mm.mapValidationMessage(Qm, xm))),
-             gm = await Xm;
-           gm && 0 === nm.length && nm.push({
-             file: null,
-             line: 0,
-             message: gm.message,
-             variants: [Qm.key]
- ... (4 more removed lines; see GitHub link above)
+         const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
+         return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L172` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L244) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L172)

```diff
-       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
+       let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L174` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L246) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L174)

```diff
-       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
+       const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L179` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L251) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L179)

```diff
-           validation: Km ? cm : {
+           validation: DU ? hU : {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L198` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L299) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L198)

```diff
-   11011: (mm, xm, Qm) => {
+   11153: (UU, pU, aU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L200` → after: `L301-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L301-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L301-L303) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L200)

```diff
-       D: () => Om,
+       A: () => cU,
+       C: () => lU,
+       E: () => XU,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L204-L206` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L307-L310) · [Before (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L204-L206)

```diff
-       N: () => em,
-       R: () => Km,
-       T: () => Am,
+       O: () => AU,
+       P: () => DU,
+       Q: () => fU,
+       U: () => vU,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L208-L215` → after: `L312-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L312-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L312-L316) · [Before (L208-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L208-L215)

```diff
-       Z: () => cm,
-       b: () => Vm,
-       f: () => um,
-       g: () => Dm,
-       i: () => Fm,
-       k: () => Jm,
-       o: () => bm,
-       r: () => km,
+       e: () => KU,
+       h: () => bU,
+       l: () => VU,
+       n: () => nU,
+       p: () => TU,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L217-L218` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L318-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L318-L319) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L217-L218)

```diff
-       w: () => Xm,
-       z: () => Zm
+       u: () => RU,
+       y: () => sU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L266` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L367) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L277` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L378) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L277)

```diff
-       return `shaderPacks/${mm}/${xm}.json`
+       return `shaderPacks/${UU}/${pU}.json`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L281` → after: `L382-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L382-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L382-L386) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L281)

```diff
-       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L285` → after: `L390-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/202.js#L390-L394) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/202.js#L285)

```diff
-       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
+     }
+ 
+     function RU(UU, pU, aU, EU) {
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203, 211];
+ export const ids = [203];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L12)

```diff
-   11086: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       SHADER_PACK_PRESETS: () => Ym,
-       isShaderPackPreset: () => cm,
-       loadShaderPackPreset: () => ym,
-       shippedPresetOf: () => Km,
-       toStoredPreset: () => em,
-       turnOffFailedPreset: () => bm,
-       withCurrentPreset: () => Fm
+   55644: (UU, pU, aU) => {
+     aU.d(pU, {
+       startHarnessShaderPack: () => vU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L14-L26` → after: `L8-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L8-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L8-L82) · [Before (L14-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L14-L26)

```diff
-     var am = Qm(11055),
-       Xm = Qm(11093),
-       Om = Qm(11097),
-       nm = Qm(1210),
-       gm = Qm(6520);
-     const Ym = ["low", "high", "ultra"];
- 
-     function cm(mm) {
-       return Ym.includes(mm)
-     }
- 
-     function Km(mm) {
-       return cm(mm.preset) ? mm.preset : void 0
+     var EU = aU(11153),
+       cU = aU(8907),
+       XU = aU(6637),
+       dU = aU(11217),
+       HU = aU(8898),
+       sU = aU(43220),
+       hU = aU(11237),
+       DU = aU(11252);
+     async function vU(UU, pU) {
+       const {
+         stored: aU,
+         info: EU
+       } = await AU(UU, pU), [cU] = EU.errors;
+       if (cU) {
+         const UU = null === cU.file ? "" : `${cU.file}:${cU.line}: `,
+           pU = EU.errors.length > 1 ? ` (${EU.errors.length-1} more)` : "";
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L29-L32` → after: `L85-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L85-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L85-L159) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L29-L32)

```diff
-       const {
-         PRESET_SOURCES: xm
-       } = await Qm.e(343).then((() => Qm(44308)));
-       return (0, am.h)(xm[mm])
+       const pU = await fetch(UU);
+       if (!pU.ok) throw new Error(`Couldn't fetch the shader pack at ${UU}: HTTP ${pU.status}`);
+       const aU = await pU.json();
+       if (!(0, EU.n)(aU)) throw new Error(`The shader pack at ${UU} isn't a shader pack listing source`);
+       return aU
+     }
+   },
+   11252: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => DU,
+       e: () => nU,
+       g: () => vU
+     });
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L37-L65` → after: `L164-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L164-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L164-L174) · [Before (L37-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L37-L65)

```diff
-         ...(0, Xm.toStoredShaderPack)(mm, xm),
-         preset: Qm
-       }
-     }
-     async function Fm(mm, xm) {
-       if (!cm(mm.preset)) return mm;
-       const Qm = await Vm(mm.preset);
-       return null === Qm || Dm(mm, Qm) && !(0, gm.v)(mm.validation) ? mm : await (0, Xm.replaceShaderPack)(mm, Qm, xm) ? Qm : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), mm)
-     }
-     async function bm(mm) {
-       var xm, Qm;
-       if (!cm(mm.preset)) return;
-       const am = null !== (0, gm.n)(mm),
-         Ym = am ? await Vm(mm.preset) : null,
-         Km = await (0, Om.d)(!0);
-       if ((null === Km || void 0 === Km ? void 0 : Km.preset) !== mm.preset) return;
- ... (13 more removed lines; see GitHub link above)
+         headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === pU.length,
+         errors: pU.slice(0, sU),
+         moreErrors: Math.max(0, pU.length - sU),
+         offInStrict: aU.offInStrict,
+         warnings: aU.warnings
+       }
+     }
+ 
+     function KU(UU) {
+       return (0, HU.d)(UU, "validate the shader pack")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L69` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L178) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L69)

```diff
-         return em(await ym(mm), null, mm)
+         return await UU.requestDevice()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L71-L73` → after: `L180-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L180-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L180-L242) · [Before (L71-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L71-L73)

```diff
-         return console.error(`Failed to load shader pack preset ${mm}`, xm), null
-       }
-     }
+         return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
+       }
+     }
+     async function bU(UU, pU, aU) {
+       pU.pushErrorScope("validation");
+       const EU = pU.createShaderModule({
+           code: aU.code
+         }),
+         cU = pU.popErrorScope(),
+         {
+           messages: XU
+         } = await EU.getCompilationInfo(),
+         dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
+         HU = await cU;
+       return HU && 0 === dU.length && dU.push({
+         file: null,
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L76-L197` → after: `L245-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L245-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L245-L257) · [Before (L76-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L76-L197)

```diff
-       const Qm = Object.keys(mm.files);
-       return JSON.stringify(mm.manifest) === JSON.stringify(xm.manifest) && Qm.length === Object.keys(xm.files).length && Qm.every((Qm => Object.hasOwn(xm.files, Qm) && mm.files[Qm] === xm.files[Qm]))
-     }
-   },
-   11055: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => cm,
-       h: () => Km
-     });
-     var am = Qm(8762),
-       Xm = Qm(8753),
-       Om = Qm(6811);
-     const nm = 33554432,
-       gm = 1024,
-       Ym = 65536;
-     async function cm(mm) {
- ... (106 more removed lines; see GitHub link above)
+       return UU.slice(0, pU).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const DU = 64,
+       vU = 512,
+       AU = 18e5;
+ 
+     function nU(UU) {
+       const pU = UU,
+         aU = null === pU || void 0 === pU ? void 0 : pU.files;
+       return "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.apiVersion) && "string" === typeof pU.name && (null === pU.author || "string" === typeof pU.author) && (void 0 === pU.keepCircleShadows || "boolean" === typeof pU.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function MU(UU, pU) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L199-L201` → after: `L259-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L259-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L259-L277) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L199-L201)

```diff
-         manifest: cm,
-         files: Fm
-       }
+         apiVersion: pU.apiVersion,
+         name: UU.name,
+         author: UU.ownerName,
+         description: UU.description || null,
+         keepCircleShadows: !0 === pU.keepCircleShadows
+       }
+     }
+     const KU = "Bloxdhub",
+       VU = "https://bloxdhub.com/shaders";
+ 
+     function bU(UU) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
+     }
+     const CU = "Screenshot generation failed.",
+       rU = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L205-L247` → after: `L281-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L281-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L281-L286) · [Before (L205-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L205-L247)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(mm)
-       } catch (Qm) {
-         throw new Om.c("shaderPack:loadNotUtf8", {
-           path: xm
-         }, {
-           cause: Qm
-         })
-       }
-     }
-   },
-   11093: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       forgetOwnShaderPack: () => Am,
- ... (27 more removed lines; see GitHub link above)
+       return `shaderPacks/${UU}/${pU}.json`
+     }
+ 
+     function WU(UU, pU, aU, EU) {
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L250-L391` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L289-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/203.js#L289-L297) · [Before (L250-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/203.js#L250-L391)

```diff
-       return {
-         manifest: mm.manifest,
-         files: (0, am.v)(mm.files),
-         validation: xm,
-         ...Qm && {
-           listing: Qm
-         }
-       }
-     }
- 
-     function bm(mm) {
-       return Object.keys(mm.files).map((xm => ({
-         path: xm,
-         source: mm.files[xm]
-       })))
-     }
- ... (126 more removed lines; see GitHub link above)
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
+     }
+ 
+     function lU(UU, pU, aU, EU) {
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
+     }
+ 
+     function RU(UU, pU, aU, EU) {
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L2)

```diff
- export const ids = [204];
+ export const ids = [204, 212];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   11064: (mm, xm, Qm) => {
+   11259: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L6)

```diff
-       loadPageShaderPackCompiler: () => bx
+       SHADER_PACK_PRESETS: () => sU,
+       isShaderPackPreset: () => hU,
+       loadShaderPackPreset: () => vU,
+       shippedPresetOf: () => DU,
+       toStoredPreset: () => AU,
+       turnOffFailedPreset: () => MU,
+       withCurrentPreset: () => nU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L8` → after: `L14-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L14-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L14-L223) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L8)

```diff
-     var am = {};
+     var EU = aU(11212),
+       cU = aU(11263),
+       XU = aU(11270),
+       dU = aU(1297),
+       HU = aU(6620);
+     const sU = ["low", "high", "ultra"];
+ 
+     function hU(UU) {
+       return sU.includes(UU)
+     }
+ 
+     function DU(UU) {
+       return hU(UU.preset) ? UU.preset : void 0
+     }
+     async function vU(UU) {
+       const {
+ ... (194 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L10-L23` → after: `L225-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L225-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L225-L241) · [Before (L10-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L10-L23)

```diff
-       v_: () => Xm,
-       jB: () => Om,
-       default: () => jm,
-       axm: () => nm,
-       Xxm: () => gm,
-       initSync: () => Wm,
-       XQ: () => Ym,
-       qB: () => cm,
-       Oxm: () => Km,
-       nxm: () => ym,
-       WU: () => em,
-       gxm: () => Fm,
-       oN: () => bm,
-       Yxm: () => Vm
+       forgetOwnShaderPack: () => fU,
+       forgetShaderPackActiveHint: () => uU,
+       isOtherApiVersion: () => ZU,
+       isShaderPackActive: () => PU,
+       loadOwnShaderPack: () => TU,
+       pageShaderPackValidationVersion: () => xU,
+       reconcileStoredShaderPackHint: () => BU,
+       removeShaderPack: () => RU,
+       removeShaderPackIf: () => FU,
+       replaceShaderPack: () => WU,
+       restoreOwnShaderPack: () => rU,
+       saveShaderPack: () => bU,
+       shaderPackNeedsCheck: () => zU,
+       storedPackOutcome: () => IU,
+       storedShaderPackFiles: () => MU,
+       switchShaderPack: () => CU,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L25-L44` → after: `L243-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L243-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L243-L260) · [Before (L25-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L25-L44)

```diff
-     class Xm {
-       static __wrap(mm) {
-         const xm = Object.create(Xm.prototype);
-         return xm.__wbg_ptr = mm, um.register(xm, xm.__wbg_ptr, xm), xm
-       }
-       __destroy_into_raw() {
-         const mm = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, um.unregister(this), mm
-       }
-       free() {
-         const mm = this.__destroy_into_raw();
-         lm.momH(mm, 0)
-       }
-       get vxm() {
-         let mm, xm;
-         try {
- ... (4 more removed lines; see GitHub link above)
+     var EU = aU(8907),
+       cU = aU(8898),
+       XU = aU(43),
+       dU = aU(6620),
+       HU = aU(1135),
+       sU = aU(6586),
+       hU = aU(11270),
+       DU = aU(11237);
+     const vU = "shaderPackOwn";
+     let AU = null;
+ 
+     function nU(UU, pU, aU) {
+       return {
+         manifest: UU.manifest,
+         files: (0, EU.x)(UU.files),
+         validation: pU,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L47-L131` → after: `L263-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L263-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L263-L301) · [Before (L47-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L47-L131)

```diff
-       get features() {
-         const mm = lm.lKlW(this.__wbg_ptr);
-         var xm = tm(mm[0], mm[1]);
-         return lm.kOj4(mm[0], 4 * mm[1], 4), xm
-       }
-       get hooks() {
-         const mm = lm.rMG1(this.__wbg_ptr);
-         var xm = Jm(mm[0], mm[1]).slice();
-         return lm.kOj4(mm[0], 1 * mm[1], 1), xm
-       }
-       mapValidationMessage(mm, xm, Qm, am, Xm) {
-         let Om, nm;
-         try {
-           const cm = lm.X1pw(this.__wbg_ptr, mm, xm, Qm, Pm(am), Pm(Xm));
-           var gm = cm[0],
-             Ym = cm[1];
- ... (69 more removed lines; see GitHub link above)
+     }
+ 
+     function MU(UU) {
+       return Object.keys(UU.files).map((pU => ({
+         path: pU,
+         source: UU.files[pU]
+       })))
+     }
+     let KU = Promise.resolve();
+ 
+     function VU(UU) {
+       const pU = KU.then(UU);
+       return KU = pU.catch((() => {})), pU
+     }
+ 
+     function bU(UU, pU) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L135-L137` → after: `L305-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L305-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L305-L318) · [Before (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L135-L137)

```diff
-       const mm = lm.VEPC();
-       var xm = tm(mm[0], mm[1]);
-       return lm.kOj4(mm[0], 4 * mm[1], 4), xm
+       return VU((async () => {
+         await XU.f.removeItem(vU)
+       }))
+     }
+ 
+     function WU(UU, pU, aU) {
+       return VU((async () => JSON.stringify(await (0, hU.e)()) === JSON.stringify(UU) && (null === pU ? (await lU(), !0) : qU(pU, aU))))
+     }
+     async function qU(UU, pU) {
+       const aU = await XU.f.setItem(hU.c, UU);
+       return aU && YU(UU, pU), aU
+     }
+     async function lU() {
+       await XU.f.removeItem(hU.c), (0, HU.f)(null)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L141-L143` → after: `L322-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L322-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L322-L386) · [Before (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L141-L143)

```diff
-       const mm = lm.XKN1();
-       var xm = tm(mm[0], mm[1]);
-       return lm.kOj4(mm[0], 4 * mm[1], 4), xm
+       return VU(lU)
+     }
+ 
+     function FU(UU) {
+       return VU((async () => {
+         const pU = await (0, hU.e)(!0);
+         return !(null === pU || !UU(pU)) && (await lU(), !0)
+       }))
+     }
+ 
+     function PU(UU, pU) {
+       return "active" === IU(UU, pU).kind
+     }
+ 
+     function IU(UU, pU) {
+       var aU;
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L147-L768` → after: `L390-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L390-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/204.js#L390-L396) · [Before (L147-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/204.js#L147-L768)

```diff
-       lm.EWLc()
-     }
- 
-     function cm(mm, xm, Qm, am, Xm) {
-       let Om, nm;
-       try {
-         const cm = hm(mm, lm.mICS),
-           Km = Mm,
-           ym = fm(xm, lm.mICS),
-           em = Mm,
-           Fm = hm(Qm, lm.mICS),
-           bm = Mm,
-           Vm = fm(am, lm.mICS),
-           Dm = Mm,
-           um = function(mm, xm) {
-             const Qm = xm(1 * mm.length, 1) >>> 0;
- ... (606 more removed lines; see GitHub link above)
+       return VU((async () => {
+         (0, HU.f)(null)
+       }))
+     }
+ 
+     function YU(UU, pU) {
+       null !== UU && PU(UU, pU) && !(0, sU.shaderPackPresetTestStopsForcing)(UU) ? (0, HU.f)(null !== (0, dU.o)(UU) ? "builtIn" : "active") : (0, HU.f)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205, 306];
+ export const ids = [205];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L4)

```diff
-   41923: (mm, xm, Qm) => {
+   11217: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Om,
-       reportCappedWasmFailure: () => Ym,
-       reportUncappedWasmFailure: () => gm,
-       reportWasmCrash: () => Xm,
-       reportWasmFailure: () => nm
+       loadPageShaderPackCompiler: () => Rp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L12` → after: `L8-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L8-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L8-L112) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L12)

```diff
-     var am = Qm(2469);
+     var EU = {};
+     aU.r(EU), aU.d(EU, {
+       S_: () => cU,
+       yN: () => XU,
+       default: () => OU,
+       cpU: () => dU,
+       XpU: () => HU,
+       initSync: () => wU,
+       HE: () => sU,
+       kN: () => hU,
+       HpU: () => DU,
+       spU: () => vU,
+       mI: () => AU,
+       hpU: () => nU,
+       vx: () => MU,
+       DpU: () => KU
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L14-L15` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L114-L131) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L14-L15)

```diff
-     function Xm(mm) {
-       (0, am.reportClientError)("wasm_load", mm.message, mm.code)
+     function XU(UU, pU, aU, EU, XU, dU, HU) {
+       const sU = LU(UU, kU.Ugc9),
+         hU = oU,
+         DU = LU(pU, kU.Ugc9),
+         vU = oU,
+         AU = LU(aU, kU.Ugc9),
+         nU = oU,
+         MU = YU(EU, kU.Ugc9),
+         KU = oU,
+         VU = LU(XU, kU.Ugc9),
+         bU = oU,
+         CU = LU(dU, kU.Ugc9),
+         rU = oU,
+         TU = LU(HU, kU.Ugc9),
+         fU = oU,
+         WU = kU.l8BS(sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L19-L22` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L134-L137) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L19-L22)

```diff
-     function nm(mm, xm, Qm, Xm) {
-       (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
-         context: Xm
-       })
+     function dU() {
+       const UU = kU.B374();
+       var pU = TU(UU[0], UU[1]);
+       return kU.vr17(UU[0], 4 * UU[1], 4), pU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L25-L28` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L140-L143) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L25-L28)

```diff
-     function gm(mm, xm, Qm, Xm) {
-       (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
-         context: Xm
-       })
+     function HU() {
+       const UU = kU.yfWg();
+       var pU = TU(UU[0], UU[1]);
+       return kU.vr17(UU[0], 4 * UU[1], 4), pU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L31-L34` → after: `L146-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L146-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L146-L193) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L31-L34)

```diff
-     function Ym(mm, xm, Qm, Xm) {
-       (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
-         context: Xm
-       })
+     function sU() {
+       kU.AOcb()
+     }
+ 
+     function hU(UU, pU, aU, EU, cU) {
+       let XU, dU;
+       try {
+         const hU = LU(UU, kU.Ugc9),
+           DU = oU,
+           vU = YU(pU, kU.Ugc9),
+           AU = oU,
+           nU = LU(aU, kU.Ugc9),
+           MU = oU,
+           KU = YU(EU, kU.Ugc9),
+           VU = oU,
+           bU = NU(cU, kU.Ugc9),
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L47` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L197) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L47)

```diff
-       return nm()('(()=>{var mm={d:(xm,Qm)=>{for(var am in Qm)mm.o(Qm,am)&&!mm.o(xm,am)&&Object.defineProperty(xm,am,{enumerable:!0,get:Qm[am]})},o:(mm,xm)=>Object.prototype.hasOwnProperty.call(mm,xm),r:mm=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(m … [truncated]
+       return kU.cQxt() >>> 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L55-L61` → after: `L201-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L201-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L201-L237) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L55-L61)

```diff
-       return ym ??= (async () => (0, cm.c)((() => (0, Ym.B)(new URL(new URL(new Qm.U(Qm(41949)).href, globalThis.location?.href).href), (0, Km.d)("bloxd_wasm_textures", "optional")))))().catch((mm => {
-         throw function(mm, xm) {
-           return new Error(`${mm}: ${xm instanceof Error?`${xm.name}: ${xm.message}`:String(xm)}`, {
-             cause: xm
-           })
-         }((0, Ym.D)(mm), mm)
-       })), ym
+       let UU, pU;
+       try {
+         const aU = kU.H5i4();
+         return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
+       } finally {
+         kU.vr17(UU, pU, 1)
+       }
+     }
+ 
+     function MU(UU, pU) {
+       let aU, EU;
+       try {
+         const dU = LU(UU, kU.Ugc9),
+           HU = oU,
+           sU = YU(pU, kU.Ugc9),
+           hU = oU,
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L69` → after: `L241-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L241-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L241-L280) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       return {
+         __proto__: null,
+         xpNj: {
+           __proto__: null,
+           B2PO: function(UU, pU) {
+             return CU(Error(RU(UU, pU)))
+           },
+           vWF2: function(UU) {
+             return null === zU(UU)
+           },
+           IvJO: function(UU) {
+             return "string" === typeof zU(UU)
+           },
+           qw8M: function(UU, pU) {
+             const aU = zU(pU),
+               EU = "string" === typeof aU ? aU : void 0;
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L71-L73` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L282-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L282-L286) · [Before (L71-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L71-L73)

```diff
-     var Dm = Qm(6919),
-       um = Qm(6910),
-       Pm = Qm(6882);
+     Symbol.dispose && (cU.prototype[Symbol.dispose] = cU.prototype.free);
+     const bU = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((UU => kU.q0G0(UU, 1)));
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L76` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L289-L291) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L76)

```diff
-       return "" === mm ? [] : mm.split("\0")
+       uU === BU.length && BU.push(BU.length + 1);
+       const pU = uU;
+       return uU = BU[pU], BU[pU] = UU, pU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L80-L81` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L295) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L80-L81)

```diff
-       if ("" !== mm)
-         for (const xm of mm.split("\n")) console.error(xm)
+       UU < 1028 || (BU[UU] = uU, uU = UU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L85-L129` → after: `L299-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L299-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L299-L316) · [Before (L85-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L85-L129)

```diff
-       return async function(mm, xm) {
-         const Qm = Object.keys(mm),
-           am = [],
-           Xm = new Map,
-           Om = new Uint32Array(Qm.length);
-         for (const [nm, gm] of Qm.entries()) {
-           const {
-             url: xm
-           } = mm[gm];
-           Xm.has(xm) || (Xm.set(xm, am.length), am.push(xm)), Om[nm] = Xm.get(xm)
-         }
-         return {
-           sources: await xm(am),
-           names: Qm.join("\0"),
-           sourceOfName: Om
-         }
- ... (29 more removed lines; see GitHub link above)
+       UU >>>= 0;
+       const aU = lU(),
+         EU = [];
+       for (let cU = UU; cU < UU + 4 * pU; cU += 4) EU.push(SU(aU.getUint32(cU, !0)));
+       return EU
+     }
+ 
+     function fU(UU, pU) {
+       return UU >>>= 0, PU().subarray(UU / 2, UU / 2 + pU)
+     }
+ 
+     function WU(UU, pU) {
+       return UU >>>= 0, xU().subarray(UU / 1, UU / 1 + pU)
+     }
+     let qU = null;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L133-L134` → after: `L320-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L320-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L320-L331) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L133-L134)

```diff
-       const Qm = Dm.r.from(mm, xm ? Dm.n.Optional : Dm.n.Error);
-       return Qm.code !== Dm.n.Fetch && Qm.code !== Dm.n.Error && (0, bm.c)(Qm.message), Qm
+       return QU(UU >>> 0, pU)
+     }
+     let FU = null;
+ 
+     function PU() {
+       return null !== FU && 0 !== FU.byteLength || (FU = new Uint16Array(kU.memory.buffer)), FU
+     }
+     let IU = null;
+     let ZU = null;
+ 
+     function xU() {
+       return null !== ZU && 0 !== ZU.byteLength || (ZU = new Uint8Array(kU.memory.buffer)), ZU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L138` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L335) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L138)

```diff
-       return mm.message ? new Error(`the texture worker failed: ${mm.message}`) : new Dm.r(Dm.n.Load, "the texture worker failed to start")
+       return BU[UU]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L140-L260` → after: `L337-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L337-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L337-L362) · [Before (L140-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L140-L260)

```diff
-     class om {
-       constructor(mm) {
-         this.worker = mm, this.failure = void 0, this.abandonStep = null, mm.addEventListener("error", (mm => {
-           mm.preventDefault(), this.failure ??= km(mm)
-         }))
-       }
-       static async generateRequired(mm, xm, Qm, Om) {
-         let nm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dm.c,
-           Ym = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const cm = function() {
-           if (Vm()) return "this browser has no WebAssembly";
-           const mm = (0, Fm.p)();
-           return "compile" === mm || "instantiate" === mm ? `the core wasm didn't load here (${(0,Fm.i)()})` : null
-         }();
-         if (null !== cm) throw Zm(new Dm.r(Dm.n.Load, cm), !1);
-         let Km;
- ... (105 more removed lines; see GitHub link above)
+     let BU = new Array(1024).fill(void 0);
+     BU.push(void 0, null, !0, !1);
+     let uU = BU.length;
+ 
+     function YU(UU, pU) {
+       const aU = pU(4 * UU.length, 4) >>> 0;
+       return (null !== IU && 0 !== IU.byteLength || (IU = new Uint32Array(kU.memory.buffer)), IU).set(UU, aU / 4), oU = UU.length, aU
+     }
+ 
+     function NU(UU, pU) {
+       const aU = pU(1 * UU.length, 1) >>> 0;
+       return xU().set(UU, aU / 1), oU = UU.length, aU
+     }
+ 
+     function LU(UU, pU) {
+       const aU = pU(4 * UU.length, 4) >>> 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L262-L335` → after: `L364-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L364-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L364-L376) · [Before (L262-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L262-L335)

```diff
-       async generateOptional() {
-         let mm;
-         try {
-           mm = await this.request({
-             type: "optional"
-           }, [])
-         } catch (xm) {
-           throw Zm(xm, !0)
-         } finally {
-           this.terminate()
-         }
-         return Jm(mm.warnings),
-           function(mm) {
-             let {
-               blocks: xm,
-               counts: Qm,
- ... (58 more removed lines; see GitHub link above)
+       let EU = UU.length,
+         cU = pU(EU, 1) >>> 0;
+       const XU = xU();
+       let dU = 0;
+       for (; dU < EU; dU++) {
+         const pU = UU.charCodeAt(dU);
+         if (pU > 127) break;
+         XU[cU + dU] = pU
+       }
+       if (dU !== EU) {
+         0 !== dU && (UU = UU.slice(dU)), cU = aU(cU, EU, EU = dU + 3 * UU.length, 1) >>> 0;
+         const pU = xU().subarray(cU + dU, cU + EU);
+         dU += tU.encodeInto(UU, pU).written, cU = aU(cU, EU, dU, 1) >>> 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L339-L340` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L381-L383) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L339-L340)

```diff
-     function Sm(mm, xm) {
-       return xm > 0 ? `${mm}, its module's memory ${Math.round(xm/2**20)} MiB` : mm
+     function SU(UU) {
+       const pU = zU(UU);
+       return rU(UU), pU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L342-L347` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L385-L387) · [Before (L342-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L342-L347)

```diff
-   },
-   41929: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am,
-       h: () => Xm,
-       l: () => Om
+     let iU = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L349-L350` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L389-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L389-L391) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L349-L350)

```diff
-     const am = 1024,
-       Xm = 1024 * am;
+     iU.decode();
+     const jU = 2146435072;
+     let eU = 0;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L352-L353` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L393-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L393-L397) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L352-L353)

```diff
-     function Om(mm) {
-       return (mm / Xm).toFixed(1)
+     function QU(UU, pU) {
+       return eU += pU, eU >= jU && (iU = new TextDecoder("utf-8", {
+         ignoreBOM: !0,
+         fatal: !0
+       }), iU.decode(), eU = pU), iU.decode(xU().subarray(UU, UU + pU))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L355-L360` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L399-L405) · [Before (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L355-L360)

```diff
-   },
-   41938: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => gm,
-       c: () => Om,
-       d: () => cm
+     const tU = new TextEncoder;
+     "encodeInto" in tU || (tU.encodeInto = function(UU, pU) {
+       const aU = tU.encode(UU);
+       return pU.set(aU), {
+         read: UU.length,
+         written: aU.length
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L362-L363` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L407) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L362-L363)

```diff
-     var am = Qm(10);
-     const Xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     let JU, yU, kU, oU = 0;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L365-L368` → after: `L409-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L409-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L409-L437) · [Before (L365-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L365-L368)

```diff
-     function Om(mm) {
-       if (mm instanceof WebAssembly.RuntimeError) return !0;
-       const xm = mm instanceof Error ? mm.stack : void 0;
-       return "string" === typeof xm && Xm.test(xm)
+     function gU(UU, pU) {
+       return yU = UU, kU = UU.exports, JU = pU, qU = null, FU = null, IU = null, ZU = null, kU.DC1k(), kU
+     }
+     async function mU(UU, pU) {
+       if ("function" === typeof Response && UU instanceof Response) {
+         if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
+         if ("function" === typeof WebAssembly.instantiateStreaming) try {
+           return await WebAssembly.instantiateStreaming(UU, pU)
+         } catch (aU) {
+           if (! function(UU) {
+               switch (UU) {
+                 case "basic":
+                 case "cors":
+                 case "default":
+                   return !0
+               }
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L373-L380` → after: `L441-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L441-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L441-L469) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L373-L380)

```diff
-       var xm;
-       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(mm instanceof Error) || !nm.test(mm.message)) return {};
-       if (!("detached" in Qm)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, am.U)(null === (xm = (0, am.M)(Qm, "detached")) || void 0 === xm ? void 0 : xm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       if (void 0 !== kU) return kU;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module: UU
+       } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const pU = VU();
+       UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
+       return gU(new WebAssembly.Instance(UU, pU), UU)
+     }
+     async function OU(UU) {
+       if (void 0 !== kU) return kU;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module_or_path: UU
+       } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const pU = VU();
+       ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
+       const {
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L383` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L472-L473) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L383)

```diff
-     const Ym = 500;
+     let Ep = null,
+       cp = null;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L385-L390` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L475-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L475-L481) · [Before (L385-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L385-L390)

```diff
-     function cm(mm) {
-       let xm = "[object Object]";
-       try {
-         xm = String(mm)
-       } catch {}
-       if ("[object Object]" !== xm) return xm;
+     function Xp() {
+       return Ep ? Promise.resolve(Ep) : (cp || (cp = dp(), cp.then(void 0, (() => {
+         cp = null
+       }))), cp)
+     }
+     async function dp() {
+       let UU;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L392-L395` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L483-L485) · [Before (L392-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L392-L395)

```diff
-         var Qm, am;
-         return null !== (Qm = null === (am = JSON.stringify(mm)) || void 0 === am ? void 0 : am.slice(0, Ym)) && void 0 !== Qm ? Qm : xm
-       } catch {
-         return xm
+         UU = await (0, Up.H)(new aU.U(aU(11231)), (0, pp.c)("bloxd_wasm_shader_pack", "optional"))
+       } catch (pU) {
+         throw new ap((0, Up.M)(pU), pU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L403-L416` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L488-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L488-L490) · [Before (L403-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L403-L416)

```diff
-         try {
-           var Om;
-           try {
-             Om = new Xm.Blob([mm])
-           } catch (cm) {
-             (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
-           }
-           var nm = Xm.URL || Xm.webkitURL,
-             gm = nm.createObjectURL(Om),
-             Ym = new Xm[xm](gm, Qm);
-           return nm.revokeObjectURL(gm), Ym
-         } catch (cm) {
-           return new Xm[xm]("data:application/javascript,".concat(encodeURIComponent(mm)), Qm)
-         }
+         await OU({
+           module_or_path: UU
+         })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L418-L419` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L492) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L418-L419)

```diff
-         if (!am) throw Error("Inline worker is not supported");
-         return new Xm[xm](am, Qm)
+         throw new ap("instantiate", pU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L422-L434` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L496) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L422-L434)

```diff
-   },
-   41949: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/bloxd_wasm_textures_bg.a0abd7b53707c2dc16d8.wasm"
-   },
-   41947: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Ym,
-       e: () => cm,
-       f: () => Km,
-       g: () => Om
-     });
-     var am = Qm(4182);
-     let Xm = null;
+     var Hp = aU(11246);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L436-L445` → after: `L498-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L498-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L498-L505) · [Before (L436-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L436-L445)

```diff
-     function Om() {
-       if (null === Xm) {
-         const mm = (0, am.l)((mm => {
-           mm()
-         }));
-         Xm = {
-           core: mm,
-           optional: mm
-         }
-       }
+     function sp(UU) {
+       let [pU, aU, EU, cU] = UU;
+       const XU = {
+         file: pU,
+         line: aU,
+         message: EU
+       };
+       return cU && (XU.variants = cU.map(Hp.h)), XU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L449-L454` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L509) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L449-L454)

```diff
-       return (0, am.l)((xm => {
-         const Qm = () => {
-           xm()
-         };
-         (0, am.u)(mm, Qm, Qm)
-       }))
+       return JSON.parse(UU).map(sp)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L458-L468` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L513-L514) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L458-L468)

```diff
-       return (0, am.l)(((Qm, Xm) => {
-         const Om = () => {
-           let mm;
-           try {
-             mm = xm()
-           } catch (Om) {
-             return void Xm(Om)
-           }(0, am.u)(mm, Qm, Xm)
-         };
-         (0, am.u)(mm, Om, Om)
-       }))
+       if (!Number.isInteger(UU) || UU < 0 || UU > 4294967295) throw new Error(`${pU} ${UU} is not a whole number from 0 to 4294967295`);
+       return UU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L472-L474` → after: `L518-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L518-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L518-L568) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L472-L474)

```diff
-       if (null === Xm) return mm();
-       const xm = gm(Xm.core, mm);
-       return Xm.core = nm(xm), xm
+       return [UU.named.map((UU => UU.name)), Uint32Array.from(UU.named, (UU => Dp(UU.id, "Texture ID")))]
+     }
+     const Ap = new WeakMap;
+ 
+     function np(UU, pU, aU) {
+       const EU = UU.yN(pU.map((UU => UU.path)), pU.map((UU => UU.source)), ...vp(aU), aU.aliases.map((UU => UU.name)), aU.aliases.map((UU => UU.texture)), aU.aliases.map((UU => UU.kind)));
+       let cU = !1;
+       try {
+         const UU = EU.validationModuleCodes,
+           pU = Array.from(EU.validationModuleKeys, ((pU, aU) => ({
+             key: (0, Hp.h)(pU),
+             code: UU[aU]
+           }))),
+           aU = {
+             errors: hp(EU.vpU),
+             offInStrict: hp(EU.ApU),
+ ... (35 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L478-L499` → after: `L572-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L572-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L572-L601) · [Before (L478-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L478-L499)

```diff
-       if (null === Xm) return mm();
-       const xm = Xm.optional,
-         Qm = gm((0, am.l)((mm => {
-           const Qm = () => {
-               mm()
-             },
-             Om = () => {
-               (0, am.u)((0, am.l)((mm => {
-                 const xm = () => {
-                   const Qm = Xm?.core;
-                   if (void 0 === Qm) return void mm();
-                   const Om = () => {
-                     Xm?.core === Qm ? mm() : xm()
-                   };
-                   (0, am.u)(Qm, Om, Om)
-                 };
- ... (6 more removed lines; see GitHub link above)
+       let pU = Kp.get(UU);
+       if (!pU) {
+         let aU, EU;
+         pU = {
+           yN: (pU, aU) => bp(UU, (() => np(UU, pU, aU))),
+           mapValidationMessage: (pU, aU) => {
+             const EU = Ap.get(pU);
+             if (!EU) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return sp(JSON.parse(bp(UU, (() => EU.pack.mapValidationMessage(EU.index, aU.lineNum, aU.linePos, aU.message, aU.type)))))
+           },
+           kN: pU => bp(UU, (() => Mp(UU, pU))),
+           vx: pU => bp(UU, (() => UU.vx(...vp(pU)))),
+           get SHADER_PACK_HEADER_VERSION() {
+             return aU ??= bp(UU, (() => UU.hpU())), aU
+           },
+           get DEFAULT_SHADER_PACK_FILES() {
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L503` → after: `L614-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L614-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L614-L630) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L503)

```diff
-       return null !== Xm
+       return lp ??= Fp(), lp
+     }
+     async function Fp() {
+       if ("undefined" === typeof WebAssembly) return Pp("unsupported", "This browser has no WebAssembly"), null;
+       const UU = (0, Wp.e)().then((() => !0), (UU => (console.error("Could not load the shader pack textures, so shader packs can't run", UU), !1)));
+       try {
+         await (0, fp.k)();
+         const pU = await rp();
+         return await UU ? pU : null
+       } catch (pU) {
+         const UU = pU instanceof Error ? pU.message : String(pU);
+         return Pp(Tp.b[pU instanceof ap ? pU.stage : "instantiate"], UU), null
+       }
+     }
+ 
+     function Pp(UU, pU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L506` → after: `L633-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L633-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L633-L636) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L506)

```diff
-   11069: (mm, xm, Qm) => {
+   11231: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/bloxd_wasm_shader_pack_bg.1078d230a217abd25fe5.wasm"
+   },
+   11225: (UU, pU, aU) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L508` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L638) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L508)

```diff
-       d: () => nm
+       c: () => dU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L510` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L640) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L510)

```diff
-     var am = Qm(4176);
+     var EU = aU(4233);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L512-L523` → after: `L642-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L642-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L642-L653) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L512-L523)

```diff
-       bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
-       bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
-       bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
-       bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
-       bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
-       bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
-       bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
-       bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
-       bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
-       bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
-       bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
-       bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
+       bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
+       bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
+       bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
+       bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
+       bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
+       bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
+       bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
+       bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
+       bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
+       bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
+       bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
+       bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L525` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L655) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L525)

```diff
-     var Om = Qm(8265);
+     var XU = aU(8427);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L532` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L662) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L532)

```diff
-           (0, Om.o)(mm, xm)
+           (0, XU.r)(UU, pU)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L535` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L665) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L535)

```diff
-           (0, Om.o)(mm, "reload")
+           (0, XU.r)(UU, "reload")
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L538` → after: `L668-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L668-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/205.js#L668-L792) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/205.js#L538)

```diff
-       throw new am.h(`${mm} has no release digest, so this build refuses it`)
+       throw new EU.m(`${UU} has no release digest, so this build refuses it`)
+     }
+   },
+   11246: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => IU,
+       d: () => ZU,
+       g: () => RU,
+       h: () => lU
+     });
+     var EU = aU(6637);
+     const cU = 8,
+       XU = 3,
+       dU = 1,
+       HU = 2,
+       sU = 4,
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206];
+ export const ids = [206, 307];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L7)

```diff
-   44492: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => gm,
-       g: () => Ym
+   42512: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       CAPPED_COUNTS_VISIT_CAP: () => XU,
+       reportCappedWasmFailure: () => sU,
+       reportUncappedWasmFailure: () => HU,
+       reportWasmCrash: () => cU,
+       reportWasmFailure: () => dU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L9-L12)

```diff
-     var am = Qm(41947),
-       Xm = Qm(44496),
-       Om = Qm(6608),
-       nm = Qm(3265);
+     var EU = aU(2526);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L14-L15)

```diff
-     function gm() {
-       (0, nm.i)() && (0, am.g)()
+     function cU(UU) {
+       (0, EU.reportClientError)("wasm_load", UU.message, UU.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L18-L19)

```diff
-     function Ym() {
-       (0, Om.h)() && (0, Xm.k)()
+     function dU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, EU.MAX_ERRORS_PER_VISIT, {
+         context: cU
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L21-L36)

```diff
-   },
-   44511: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => cm,
-       d: () => Km
-     });
-     var am = Qm(44513),
-       Xm = Qm(44475),
-       Om = Qm(7528),
-       nm = Qm(978),
-       gm = Qm(42204),
-       Ym = Qm(44492);
-     async function cm(mm, xm) {
-       return await Promise.all([(0, Om.g)(), (0, nm.k)()]), (0, Ym.c)(), (0, Ym.g)(), (0, am.p)(mm, Xm.g, {
-         ...xm,
-         memoryMaximumBytes: (0, gm.o)()
+ 
+     function HU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, 1 / 0, {
+         context: cU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L39-L40)

```diff
-     async function Km() {
-       return await (0, Om.g)(), (0, am.t)((0, gm.o)())
+ 
+     function sU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, XU, {
+         context: cU
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L43-L58)

```diff
-   44489: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/bloxd_wasm_models_bg.cee4d6e73210392de78a.wasm"
-   },
-   44483: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/bloxd_wasm_workers_bg.7761e691a0742e23df49.wasm"
-   },
-   44513: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => um,
-       e: () => Am,
-       g: () => Sm,
-       k: () => Vm,
-       m: () => km,
-       p: () => Dm,
-       r: () => Pm,
-       t: () => Jm
+   42506: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       WasmTextureWorker: () => BU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L60-L70` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L41-L44) · [Before (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L60-L70)

```diff
-     var am = Qm(4168),
-       Xm = Qm(4182),
-       Om = Qm(41947),
-       nm = Qm(11069),
-       gm = Qm(8265),
-       Ym = Qm(44496);
-     let cm = null,
-       Km = !1;
-     const ym = new Map,
-       em = new Map;
-     let Fm = null;
+     var EU = aU(438),
+       cU = aU(6992),
+       XU = aU(42508),
+       dU = aU.n(XU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L72-L75` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L46-L47) · [Before (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L72-L75)

```diff
-     function bm(mm) {
-       const xm = xm => mm.filter((mm => ym.get(mm)?.state === xm)).length,
-         Qm = xm("compiled");
-       return Qm > 0 && Qm === mm.length ? "compiled" : Qm + xm("compiling") > 0 ? "compiling" : "none"
+     function HU() {
+       return dU()('(()=>{var UU={d:(pU,aU)=>{for(var EU in aU)UU.o(aU,EU)&&!UU.o(pU,EU)&&Object.defineProperty(pU,EU,{enumerable:!0,get:aU[EU]})},o:(UU,pU)=>Object.prototype.hasOwnProperty.call(UU,pU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(U … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L78-L79` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L53-L56) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L78-L79)

```diff
-     function Vm() {
-       return Fm ?? bm([...ym.keys()])
+     function vU(UU, pU) {
+       return new Error(`${UU}: ${pU instanceof Error?`${pU.name}: ${pU.message}`:String(pU)}`, {
+         cause: pU
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L82-L87` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L64-L65) · [Before (L82-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L82-L87)

```diff
-     function Dm(mm, xm, Qm) {
-       if (null === cm) cm = Zm(mm, xm, Qm?.memoryMaximumBytes);
-       else if (function(mm, xm, Qm) {
-           xm !== mm.build ? console.warn(`Bloxd wasm: ${xm.name} was asked for after ${mm.build.name} started loading, which this thread keeps`) : Qm.name !== mm.workers.name && console.warn(`Bloxd wasm: ${Qm.name} was asked for workers after ${mm.workers.name}, which this thread … [truncated]
-         }(cm, mm, xm), cm.recycled && null !== cm.RK.compiled) return cm = tm(cm.build, cm.workers, cm.RK.compiled, Qm?.memoryMaximumBytes ?? cm.memoryMaximumBytes), cm.loaded;
-       return Qm?.reloadFailedDownload && !Km && (0, am.$)() && (Km = !0, cm = Zm(cm.build, cm.workers, cm.memoryMaximumBytes)), cm.loaded
+     function KU() {
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L91` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L69-L71) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L91)

```diff
-       return null !== cm && !cm.recycled && null !== cm.RK.compiled && "ready" === (0, am.y)() && (0, am.k)() === cm.build && "function" === typeof cm.build.bindings.Hy
+       return AU ??= (async () => (0, hU.b)((() => (0, sU.H)(new URL(new URL(new aU.U(aU(42532)).href, globalThis.location?.href).href), (0, DU.c)("bloxd_wasm_textures", "optional")))))().catch((UU => {
+         throw vU((0, sU.M)(UU), UU)
+       })), AU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L95-L101` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L75-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L75-L77) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L95-L101)

```diff
-       return !(null === cm || !um()) && (cm.build.bindings.Hy(), (0, am.ab)(), em.clear(), cm = {
-         ...cm,
-         loaded: (0, Xm.l)((mm => {
-           mm(!1)
-         })),
-         recycled: !0
-       }, !0)
+       if (KU()) return "this browser has no WebAssembly";
+       const UU = (0, nU.l)();
+       return "compile" === UU || "instantiate" === UU ? `the core wasm didn't load here (${(0,nU.f)()})` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L104-L118` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L83-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L83-L88) · [Before (L104-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L104-L118)

```diff
-     function tm(mm, xm, Qm, Xm) {
-       const Om = (0, am.F)((() => ((0, gm.p)(), em.clear(), em.set(mm.name, {
-         path: "RK",
-         ms: 0
-       }), em.set(xm.name, {
-         path: "RK",
-         ms: 0
-       }), Promise.resolve(Qm))), mm, Xm);
-       return {
-         build: mm,
-         workers: xm,
-         memoryMaximumBytes: Xm,
-         loaded: Om,
-         RK: {
-           compiled: Qm
+     function fU(UU, pU, aU) {
+       const EU = [],
+         cU = new Map,
+         XU = UU => {
+           let pU = cU.get(UU);
+           return void 0 === pU && (pU = EU.length, EU.push(UU), cU.set(UU, pU)), pU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L120` → after: `L90-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L90-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L90-L126) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L120)

```diff
-         recycled: !1
+         dU = [],
+         HU = [],
+         sU = new Map,
+         hU = (UU, pU) => {
+           const aU = "object" === typeof UU && null !== UU && "animTextures" in UU ? UU.animTextures : void 0;
+           if (!Array.isArray(aU) || !aU.every((UU => "string" === typeof UU))) throw new Error(`Block ${pU} has textureInfo the encoding doesn't cover`);
+           dU.push(aU.length, ...aU.map(XU))
+         };
+       let DU = 0;
+       for (const nU in UU) {
+         const pU = UU[nU];
+         dU.push(XU(nU));
+         const aU = (pU.transTex ? 1 : 0) | (pU.YA ? 2 : 0) | (pU.particlesIgnoreBlack ? 4 : 0),
+           EU = "string" === typeof pU.itemTexture ? XU(pU.itemTexture) : 4294967295,
+           cU = `${aU},${EU}`,
+           vU = pU.textureInfo,
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L125-L128` → after: `L131-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L131-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L131-L138) · [Before (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L125-L128)

```diff
-       if (null === cm) return (0, Xm.l)((mm => {
-         mm(!1)
-       }));
-       if (!cm.recycled && (0, am.Z)()) {
+       return `the texture module didn't load (${(0,rU.e)(UU)})`
+     }
+     async function qU(UU, pU) {
+       const aU = Object.keys(UU),
+         EU = [],
+         cU = new Map,
+         XU = new Uint32Array(aU.length);
+       for (const [dU, HU] of aU.entries()) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L130-L134` → after: `L140-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L140-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L140-L147) · [Before (L130-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L130-L134)

```diff
-           build: xm,
-           workers: Qm,
-           RK: am
-         } = cm, Xm = mm ?? cm.memoryMaximumBytes;
-         cm = null === am.compiled ? Zm(xm, Qm, Xm) : tm(xm, Qm, am.compiled, Xm)
+           url: pU
+         } = UU[HU];
+         cU.has(pU) || (cU.set(pU, EU.length), EU.push(pU)), XU[dU] = cU.get(pU)
+       }
+       return {
+         sources: await pU(EU),
+         names: aU.join("\0"),
+         sourceOfName: XU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L139-L171` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L151-L152) · [Before (L139-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L139-L171)

```diff
-     function Am(mm, xm, Qm) {
-       if (null !== cm) return (0, Xm.h)([]);
-       const am = mm.filter((mm => !ym.has(mm.name))).map((mm => {
-         const am = new AbortController,
-           gm = () => {
-             Km.downloaded = !1, null !== cm && am.abort()
-           },
-           Km = {
-             compiled: (0, Om.c)((() => (0, Ym.d)(mm, (0, nm.d)(mm.name, "ahead"), {
-               priority: xm,
-               bQ: am.signal,
-               onProgress: Qm,
-               onDownloaded: () => {
-                 Km.downloaded = !0
-               },
-               onRefetch: gm,
- ... (17 more removed lines; see GitHub link above)
+     function lU(UU) {
+       return "" === UU ? [] : UU.split("\0")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L174-L201` → after: `L155-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L155-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L155-L166) · [Before (L174-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L174-L201)

```diff
-     function Zm(mm, xm, Qm) {
-       Fm ??= bm(xm.name === mm.name ? [mm.name] : [mm.name, xm.name]);
-       const Om = {
-           compiled: null
-         },
-         nm = (0, am.F)((async () => {
-           (0, gm.p)(), em.clear();
-           const Qm = om(mm),
-             am = xm.name === mm.name ? Qm : om(xm);
-           for (const {
-               cancel: mm
-             }
-             of ym.values()) mm.abort();
-           ym.clear(), await (0, Xm.h)([Qm, am]);
-           const nm = await Qm,
-             Ym = await am;
- ... (12 more removed lines; see GitHub link above)
+     function RU(UU) {
+       let {
+         blocks: pU,
+         counts: aU,
+         values: EU
+       } = UU;
+       const cU = {};
+       let XU = 0;
+       for (const [dU, HU] of lU(pU).entries()) {
+         const UU = [];
+         for (let pU = 0; pU < aU[dU]; pU++, XU += 3) UU.push([EU[XU], EU[XU + 1], EU[XU + 2]]);
+         cU[HU] = UU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L206` → after: `L172-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L172-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L172-L219) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L206)

```diff
-       return em.get(mm)
+       if ("" !== UU)
+         for (const pU of UU.split("\n")) console.error(pU)
+     }
+     async function PU(UU, pU) {
+       const aU = new AbortController,
+         EU = () => {
+           aU.abort()
+         };
+       pU.addEventListener("abort", EU);
+       try {
+         const pU = await Promise.all(UU.map((async UU => {
+           try {
+             const pU = await fetch(UU, {
+               signal: aU.signal
+             });
+             if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+ ... (32 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L210-L230` → after: `L223-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L223-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L223-L304) · [Before (L210-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L210-L230)

```diff
-       let xm = performance.now();
-       const Qm = ym.get(mm.name);
-       ym.delete(mm.name);
-       const am = !0 === Qm?.downloaded ? Qm : void 0;
-       return void 0 !== Qm && void 0 === am && Qm.cancel.abort(), (0, Xm.l)(((Qm, nm) => {
-         const gm = (am, Xm) => {
-             em.set(mm.name, {
-               path: Xm,
-               ms: performance.now() - xm
-             }), Qm(am)
-           },
-           Ym = () => {
-             (0, Xm.u)(Tm(mm, "load", {}, (() => {
-               (0, Om.f)() && (xm = performance.now())
-             })), (mm => {
-               let {
- ... (5 more removed lines; see GitHub link above)
+       return UU.message ? new Error(`the texture worker failed: ${UU.message}`) : new CU.o(CU.l.Load, "the texture worker failed to start")
+     }
+     class BU {
+       constructor(UU) {
+         this.worker = UU, this.failure = void 0, this.abandonStep = null, UU.addEventListener("error", (UU => {
+           UU.preventDefault(), this.failure ??= zU(UU)
+         }))
+       }
+       static async generateRequired(UU, pU, aU, XU) {
+         let dU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CU.c,
+           HU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const sU = bU();
+         if (null !== sU) throw ZU(new CU.o(CU.l.Load, sU), !1);
+         let hU;
+         const DU = new AbortController;
+         try {
+ ... (66 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L232-L235` → after: `L306-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L306-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L306-L330) · [Before (L232-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L232-L235)

```diff
-         void 0 === am ? Ym() : (0, Xm.u)(am.compiled, (mm => {
-           gm(mm, "ahead")
-         }), Ym)
-       }))
+           this.abandonStep = () => {
+             sU(), cU(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = pU => {
+             let {
+               data: hU
+             } = pU;
+             var DU;
+             if ("progress" === hU.type) return XU = hU.stage, dU = hU.wasmBytes, void(null === (DU = HU) || void 0 === DU || DU.restart(XU === CU.r.Generating ? CU.f : CU.i));
+             "sheet" === hU.type && aU ? aU(hU.sheet, hU.pixels) : (sU(), "failed" === hU.type ? cU(hU.moduleLoad ? new CU.o(CU.l.Load, hU.reason) : YU(hU, dU)) : hU.type !== UU.type ? cU(new Error(`the texture worker answered ${hU.type} to ${UU.type}`)) : EU(hU))
+           }, this.worker.onerror = UU => {
+             sU(), cU(zU(UU))
+           }, this.worker.onmessageerror = () => {
+             sU(), cU(new Error("the texture worker's answer couldn't be read"))
+           };
+           try {
+             this.worker.postMessage(UU, pU), HU = (0, CU.t)((() => {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L237-L242` → after: `L332-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L332-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L332-L352) · [Before (L237-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L237-L242)

```diff
-     async function Sm(mm, xm) {
-       const {
-         module: Qm
-       } = await Tm(mm, "optional", {
-         retries: xm
-       });
+ 
+     function uU(UU, pU) {
+       return pU > 0 ? `${UU}, its module's memory ${Math.round(pU/2**20)} MiB` : UU
+     }
+ 
+     function YU(UU, pU) {
+       let {
+         reason: aU,
+         stack: EU
+       } = UU;
+       const cU = new Error(uU(aU, pU));
+       return void 0 !== EU && (cU.stack = EU), cU
+     }
+ 
+     function NU(UU, pU) {
+       const aU = [];
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L245-L249` → after: `L355-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L355-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L355-L366) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L245-L249)

```diff
-     async function Tm(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         am = arguments.length > 3 ? arguments[3] : void 0;
-       const Xm = () => (am?.(), (0, Ym.g)(mm, (0, nm.d)(mm.name, xm), Qm));
-       return await ("optional" === xm ? (0, Om.e)(Xm) : (0, Om.c)(Xm))
+   },
+   42514: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU,
+       e: () => cU,
+       i: () => XU
+     });
+     const EU = 1024,
+       cU = 1024 * EU;
+ 
+     function XU(UU) {
+       return (UU / cU).toFixed(1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L252` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L369) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L252)

```diff
-   44475: (mm, xm, Qm) => {
+   42517: (UU, pU, aU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L254-L255` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L371-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L371-L373) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L254-L255)

```diff
-       c: () => Xm,
-       g: () => am
+       b: () => HU,
+       f: () => XU,
+       h: () => hU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L257-L260` → after: `L375-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L375-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L375-L393) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L257-L260)

```diff
-     const am = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new Qm.U(Qm(44483))
+     var EU = aU(14);
+     const cU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function XU(UU) {
+       if (UU instanceof WebAssembly.RuntimeError) return !0;
+       const pU = UU instanceof Error ? UU.stack : void 0;
+       return "string" === typeof pU && cU.test(pU)
+     }
+     const dU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function HU(UU) {
+       var pU;
+       let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !dU.test(UU.message)) return {};
+       if (!("detached" in aU)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L262-L266` → after: `L395-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L395-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L395-L432) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L262-L266)

```diff
-     };
-     const Xm = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new Qm.U(Qm(44489))
+     }
+     const sU = 500;
+ 
+     function hU(UU) {
+       let pU = "[object Object]";
+       try {
+         pU = String(UU)
+       } catch {}
+       if ("[object Object]" !== pU) return pU;
+       try {
+         var aU, EU;
+         return null !== (aU = null === (EU = JSON.stringify(UU)) || void 0 === EU ? void 0 : EU.slice(0, sU)) && void 0 !== aU ? aU : pU
+       } catch {
+         return pU
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L270` → after: `L436-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L436-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L436-L439) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L270)

```diff
-   41947: (mm, xm, Qm) => {
+   42532: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/bloxd_wasm_textures_bg.b1460bc3d7e5b108b964.wasm"
+   },
+   42525: (UU, pU, aU) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L272` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L441-L442) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L272)

```diff
-       c: () => Ym,
+       b: () => sU,
+       d: () => hU,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L277` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L446) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L277)

```diff
-     var am = Qm(4182);
+     var EU = aU(4245);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L282` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L451) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L282)

```diff
-         const mm = (0, am.l)((mm => {
+         const UU = (0, EU.h)((UU => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L293` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L462) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L293)

```diff
-       return (0, am.l)((xm => {
+       return (0, EU.h)((pU => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L297` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L466) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L297)

```diff
-         (0, am.u)(mm, Qm, Qm)
+         (0, EU.q)(UU, aU, aU)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L302` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L471) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L302)

```diff
-       return (0, am.l)(((Qm, Xm) => {
+       return (0, EU.h)(((aU, cU) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L309` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L478) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L309)

```diff
-           }(0, am.u)(mm, Qm, Xm)
+           }(0, EU.q)(UU, aU, cU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L311` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L480) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L311)

```diff
-         (0, am.u)(mm, Om, Om)
+         (0, EU.q)(UU, XU, XU)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L324` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L493) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L324)

```diff
-         Qm = gm((0, am.l)((mm => {
+         aU = HU((0, EU.h)((UU => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L329` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L498) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L329)

```diff
-               (0, am.u)((0, am.l)((mm => {
+               (0, EU.q)((0, EU.h)((UU => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L336` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L505) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L336)

```diff
-                   (0, am.u)(Qm, Om, Om)
+                   (0, EU.q)(aU, XU, XU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L341` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L510) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L341)

```diff
-           (0, am.u)(xm, Om, Om)
+           (0, EU.q)(pU, XU, XU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L350` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L519) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L350)

```diff
-   11069: (mm, xm, Qm) => {
+   11225: (UU, pU, aU) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L352` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L521) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L352)

```diff
-       d: () => nm
+       c: () => dU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L354` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L523) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L354)

```diff
-     var am = Qm(4176);
+     var EU = aU(4233);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L356-L367` → after: `L525-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L525-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L525-L536) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L356-L367)

```diff
-       bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
-       bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
-       bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
-       bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
-       bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
-       bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
-       bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
-       bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
-       bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
-       bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
-       bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
-       bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
+       bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
+       bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
+       bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
+       bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
+       bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
+       bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
+       bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
+       bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
+       bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
+       bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
+       bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
+       bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L369` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L538) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L369)

```diff
-     var Om = Qm(8265);
+     var XU = aU(8427);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L376` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L545) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L376)

```diff
-           (0, Om.o)(mm, xm)
+           (0, XU.r)(UU, pU)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L379-L671` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L548) · [Before (L379-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L379-L671)

```diff
-           (0, Om.o)(mm, "reload")
-         }
-       };
-       throw new am.h(`${mm} has no release digest, so this build refuses it`)
-     }
-   },
-   44499: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Km,
-       g: () => ym,
-       k: () => cm,
-       o: () => Ym
-     });
-     var am = Qm(4180),
-       Xm = Qm(4176),
-       Om = Qm(44502);
- ... (277 more removed lines; see GitHub link above)
+           (0, XU.r)(UU, "reload")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L733-L922` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/206.js#L551) · [Before (L733-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/206.js#L733-L922)

```diff
-       let dm = !1;
-       Qm.addEventListener("abort", (() => {
-         dm && tm.markWorkerFailed(), rm(new Error(`${mm} stalled`))
-       }), {
-         once: !0
-       }), (0, Om.u)(em, (() => {}), rm);
-       try {
-         let Ym;
-         try {
-           Ym = await fetch(mm, {
-             signal: Qm
-           })
-         } catch (fm) {
-           throw new Error(`Fetching ${mm} failed: ${(0,am.g)(fm)}`)
-         }
-         const {
- ... (174 more removed lines; see GitHub link above)
+       throw new EU.m(`${UU} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L632) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/207.js#L4)

```diff
-   11074: (mm, xm, Qm) => {
+   45028: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => HU,
+       c: () => sU
+     });
+     var EU = aU(42525),
+       cU = aU(45033),
+       XU = aU(6723),
+       dU = aU(3351);
+ 
+     function HU() {
+       (0, dU.j)() && (0, EU.g)()
+     }
+ 
+     function sU() {
+       (0, XU.i)() && (0, cU.l)()
+ ... (613 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L7` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L635-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/207.js#L635-L638) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/207.js#L7)

```diff
-       shaderPackTextures: () => gm
+       f: () => jU,
+       d: () => kU,
+       h: () => QU,
+       l: () => NU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L9-L18` → after: `L640-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L640-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/207.js#L640-L875) · [Before (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/207.js#L9-L18)

```diff
-     var am = Qm(8762);
-     let Xm = null,
-       Om = null;
- 
-     function nm() {
-       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: xm,
-           textureNameToIndex: Qm,
-           textureAnimationData: Om
+     var EU = aU(4237),
+       cU = aU(4233),
+       XU = aU(4245),
+       dU = aU(45037),
+       HU = aU(45044),
+       sU = aU(8427);
+     const hU = Reflect.apply,
+       DU = "undefined" === typeof Worker ? void 0 : Worker,
+       vU = DU?.prototype.postMessage,
+       AU = DU?.prototype.terminate,
+       nU = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+       MU = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
+       KU = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
+       VU = function() {
+         try {
+           return (0, sU.h)(DU, "Worker", !0) && (0, sU.h)(vU, "postMessage") && (0, sU.h)(AU, "terminate") && (0, sU.h)(KU, "buffer") && void 0 !== nU && void 0 !== MU
+ ... (220 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L20-L25` → after: `L877-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L877-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/207.js#L877-L937) · [Before (L20-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/207.js#L20-L25)

```diff
-         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
-       })), Om
-     }
- 
-     function gm() {
-       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
+         return {
+           ok: UU,
+           status: aU,
+           body: WU(cU.db, pU, [])
+         }
+       } catch {
+         throw new Error(`${UU} came in a response a page script made`)
+       }
+     }
+ 
+     function xU(UU) {
+       try {
+         let UU;
+         const pU = new RU({
+             __proto__: null,
+             start(pU) {
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/208.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/208.js#L2)

```diff
- export const ids = [207, 208, 211];
+ export const ids = [208];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/208.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/208.js#L4-L180)

```diff
-   11093: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       forgetOwnShaderPack: () => Am,
-       forgetShaderPackActiveHint: () => Um,
-       isOtherApiVersion: () => sm,
-       isShaderPackActive: () => rm,
-       loadOwnShaderPack: () => Jm,
-       pageShaderPackValidationVersion: () => Gm,
-       reconcileStoredShaderPackHint: () => hm,
-       removeShaderPack: () => Sm,
-       removeShaderPackIf: () => Tm,
-       replaceShaderPack: () => Zm,
-       restoreOwnShaderPack: () => tm,
-       saveShaderPack: () => um,
-       shaderPackNeedsCheck: () => fm,
-       storedPackOutcome: () => dm,
- ... (161 more removed lines; see GitHub link above)
+   11237: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/208.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/208.js#L182)

```diff
-       c: () => nm,
+       e: () => dU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/208.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/208.js#L185)

```diff
-     var am = Qm(8762);
+     var EU = aU(8907);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/208.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/208.js#L190)

```diff
-       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/208.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/208.js#L196)

```diff
-         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [208, 209, 212];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L180) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   11078: (mm, xm, Qm) => {
+   11263: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       forgetOwnShaderPack: () => fU,
+       forgetShaderPackActiveHint: () => uU,
+       isOtherApiVersion: () => ZU,
+       isShaderPackActive: () => PU,
+       loadOwnShaderPack: () => TU,
+       pageShaderPackValidationVersion: () => xU,
+       reconcileStoredShaderPackHint: () => BU,
+       removeShaderPack: () => RU,
+       removeShaderPackIf: () => FU,
+       replaceShaderPack: () => WU,
+       restoreOwnShaderPack: () => rU,
+       saveShaderPack: () => bU,
+       shaderPackNeedsCheck: () => zU,
+       storedPackOutcome: () => IU,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L9` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/209.js#L182-L183) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/209.js#L6-L9)

```diff
-       b: () => dm,
-       f: () => sm,
-       i: () => Sm,
-       j: () => om
+       e: () => dU,
+       shaderPackTextures: () => HU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L11-L34` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L185-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/209.js#L185-L201) · [Before (L11-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/209.js#L11-L34)

```diff
-     var am = Qm(6538);
-     const Xm = 8,
-       Om = 3,
-       nm = 1,
-       gm = 2,
-       Ym = 4,
-       cm = 8,
-       Km = 16,
-       ym = 32,
-       em = 64,
-       Fm = 128,
-       bm = 256,
-       Vm = 512,
-       Dm = 1024,
-       um = 2048,
-       Pm = 4096,
- ... (8 more removed lines; see GitHub link above)
+     var EU = aU(8907);
+     let cU = null,
+       XU = null;
+ 
+     function dU() {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: pU,
+           textureNameToIndex: aU,
+           textureAnimationData: XU
+         } = UU;
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
+       })), XU
+     }
+ 
+     function HU() {
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L247) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/210.js#L4)

```diff
-   55e3: (mm, xm, Qm) => {
+   11246: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => IU,
+       d: () => ZU,
+       g: () => RU,
+       h: () => lU
+     });
+     var EU = aU(6637);
+     const cU = 8,
+       XU = 3,
+       dU = 1,
+       HU = 2,
+       sU = 4,
+       hU = 8,
+       DU = 16,
+       vU = 32,
+ ... (228 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L6-L8` → after: `L249-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L249-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/210.js#L249-L280) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/210.js#L6-L8)

```diff
-       compilePagePack: () => Km,
-       prefetchCompiler: () => Ym,
-       reconcileHint: () => cm
+       SHADER_PACK_BUILT_IN_PRESETS: () => cU.d,
+       SHADER_PACK_INPUTS_BINDING: () => dU.e,
+       SHADER_PACK_INPUTS_GROUP: () => dU.i,
+       SHADER_PACK_INPUTS_SIZE: () => dU.j,
+       SHADER_PACK_INPUTS_VAR: () => dU.k,
+       SHADER_PACK_MODES: () => dU.n,
+       SHADER_PACK_NOISE_BINDINGS: () => dU.p,
+       SHADER_PACK_NOISE_SIZE: () => dU.q,
+       SHADER_PACK_PROGRAMS: () => EU.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => dU.s,
+       SHADER_PACK_SKY_BINDINGS: () => dU.w,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => dU.y,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => dU.B,
+       SHADER_PACK_TEXTURES_BINDING: () => dU.F,
+       SKY_ACCESSOR: () => EU.e,
+       SKY_DEFAULT_ACCESSOR: () => EU.g,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L10-L170` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/210.js#L282-L285) · [Before (L10-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/210.js#L10-L170)

```diff
-     var am = Qm(11064),
-       Xm = Qm(11093),
-       Om = Qm(11074),
-       nm = Qm(11082),
-       gm = Qm(11086);
- 
-     function Ym() {
-       (0, am.loadPageShaderPackCompiler)()
-     }
-     async function cm() {
-       const mm = await (0, am.loadPageShaderPackCompiler)();
-       await (mm ? (0, Xm.reconcileStoredShaderPackHint)(mm) : (0, Xm.forgetShaderPackActiveHint)())
-     }
-     async function Km(mm) {
-       var xm;
-       const Qm = await (0, am.loadPageShaderPackCompiler)();
- ... (145 more removed lines; see GitHub link above)
+     var EU = aU(6637),
+       cU = aU(6630),
+       XU = aU(11246),
+       dU = aU(42968)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L4)

```diff
-   11093: (mm, xm, Qm) => {
+   55629: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L6-L8) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => Am,
-       forgetShaderPackActiveHint: () => Um,
-       isOtherApiVersion: () => sm,
-       isShaderPackActive: () => rm,
-       loadOwnShaderPack: () => Jm,
-       pageShaderPackValidationVersion: () => Gm,
-       reconcileStoredShaderPackHint: () => hm,
-       removeShaderPack: () => Sm,
-       removeShaderPackIf: () => Tm,
-       replaceShaderPack: () => Zm,
-       restoreOwnShaderPack: () => tm,
-       saveShaderPack: () => um,
-       shaderPackNeedsCheck: () => fm,
-       storedPackOutcome: () => dm,
-       storedShaderPackFiles: () => bm,
-       switchShaderPack: () => Pm,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => DU,
+       prefetchCompiler: () => sU,
+       reconcileHint: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L24-L33` → after: `L10-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L10-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L10-L132) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L24-L33)

```diff
-     var am = Qm(8762),
-       Xm = Qm(8753),
-       Om = Qm(32),
-       nm = Qm(6520),
-       gm = Qm(1067),
-       Ym = Qm(6464),
-       cm = Qm(11097),
-       Km = Qm(11074);
-     const ym = "shaderPackOwn";
-     let em = null;
+     var EU = aU(11217),
+       cU = aU(11263),
+       XU = aU(11237),
+       dU = aU(11252),
+       HU = aU(11259);
+ 
+     function sU() {
+       (0, EU.loadPageShaderPackCompiler)()
+     }
+     async function hU() {
+       const UU = await (0, EU.loadPageShaderPackCompiler)();
+       await (UU ? (0, cU.reconcileStoredShaderPackHint)(UU) : (0, cU.forgetShaderPackActiveHint)())
+     }
+     async function DU(UU) {
+       var pU;
+       const aU = await (0, EU.loadPageShaderPackCompiler)();
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L37-L42` → after: `L136-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L136-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L136-L141) · [Before (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L37-L42)

```diff
-         manifest: mm.manifest,
-         files: (0, am.v)(mm.files),
-         validation: xm,
-         ...Qm && {
-           listing: Qm
-         }
+         headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === pU.length,
+         errors: pU.slice(0, sU),
+         moreErrors: Math.max(0, pU.length - sU),
+         offInStrict: aU.offInStrict,
+         warnings: aU.warnings
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L47-L50` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L146) · [Before (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L47-L50)

```diff
-       return Object.keys(mm.files).map((xm => ({
-         path: xm,
-         source: mm.files[xm]
-       })))
+       return (0, HU.d)(UU, "validate the shader pack")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L52-L146` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L148-L152) · [Before (L52-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L52-L146)

```diff
-     let Vm = Promise.resolve();
- 
-     function Dm(mm) {
-       const xm = Vm.then(mm);
-       return Vm = xm.catch((() => {})), xm
-     }
- 
-     function um(mm, xm) {
-       return Dm((async () => {
-         const Qm = await km(mm, xm);
-         return Qm && void 0 === mm.preset && await Om.e.removeItem(ym), Qm
-       }))
-     }
- 
-     function Pm(mm, xm) {
-       return Dm((async () => {
- ... (79 more removed lines; see GitHub link above)
+     async function VU(UU) {
+       try {
+         return await UU.requestDevice()
+       } catch (pU) {
+         return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L149-L177` → after: `L155-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L155-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/211.js#L155-L171) · [Before (L149-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/211.js#L149-L177)

```diff
- 
-     function sm(mm) {
-       return !(0, Xm.j)(mm.manifest.apiVersion)
-     }
- 
-     function Gm(mm) {
-       return em ??= mm.oN((0, Km.shaderPackTextures)()), em
-     }
- 
-     function fm(mm, xm) {
-       var Qm;
-       return (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.headerVersion) !== Gm(xm)
-     }
- 
-     function hm(mm) {
-       return Dm((async () => {
- ... (13 more removed lines; see GitHub link above)
+     async function bU(UU, pU, aU) {
+       pU.pushErrorScope("validation");
+       const EU = pU.createShaderModule({
+           code: aU.code
+         }),
+         cU = pU.popErrorScope(),
+         {
+           messages: XU
+         } = await EU.getCompilationInfo(),
+         dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
+         HU = await cU;
+       return HU && 0 === dU.length && dU.push({
+         file: null,
+         line: 0,
+         message: HU.message,
+         variants: [aU.key]
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L22) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L9)

```diff
-   11133: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => um,
-       g: () => km,
-       h: () => Pm,
-       l: () => Zm
+   11263: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       forgetOwnShaderPack: () => fU,
+       forgetShaderPackActiveHint: () => uU,
+       isOtherApiVersion: () => ZU,
+       isShaderPackActive: () => PU,
+       loadOwnShaderPack: () => TU,
+       pageShaderPackValidationVersion: () => xU,
+       reconcileStoredShaderPackHint: () => BU,
+       removeShaderPack: () => RU,
+       removeShaderPackIf: () => FU,
+       replaceShaderPack: () => WU,
+       restoreOwnShaderPack: () => rU,
+       saveShaderPack: () => bU,
+       shaderPackNeedsCheck: () => zU,
+       storedPackOutcome: () => IU,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L11-L24` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L24-L33) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L11-L24)

```diff
-     var am = Qm(54),
-       Xm = Qm(11136),
-       Om = Qm(7469),
-       nm = Qm(1809),
-       gm = Qm(5911),
-       Ym = Qm(1349),
-       cm = Qm.n(Ym),
-       Km = Qm(16),
-       ym = Qm(2162),
-       em = Qm(1805),
-       Fm = Qm(2403),
-       bm = Qm(11124),
-       Vm = Qm(11161),
-       Dm = Qm(1375);
+     var EU = aU(8907),
+       cU = aU(8898),
+       XU = aU(43),
+       dU = aU(6620),
+       HU = aU(1135),
+       sU = aU(6586),
+       hU = aU(11270),
+       DU = aU(11237);
+     const vU = "shaderPackOwn";
+     let AU = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L26-L803` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L35-L41) · [Before (L26-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L26-L803)

```diff
-     function um(mm) {
-       let {
-         label: xm,
-         onClick: Qm,
-         checked: am,
-         circleInfoText: Xm,
-         className: gm,
-         disabled: Ym,
-         note: Km
-       } = mm;
-       return (0, Dm.jsxs)("div", {
-         "aria-disabled": Ym || void 0,
-         "data-pad-focusable": !0,
-         className: cm()("SettingBox CheckboxContainer", {
-           [gm]: gm,
-           SettingBoxDisabled: Ym
- ... (762 more removed lines; see GitHub link above)
+     function nU(UU, pU, aU) {
+       return {
+         manifest: UU.manifest,
+         files: (0, EU.x)(UU.files),
+         validation: pU,
+         ...aU && {
+           listing: aU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L809-L840` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L47-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L47-L82) · [Before (L809-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L809-L840)

```diff
-       let {
-         packUse: xm
-       } = mm;
-       const {
-         t: Qm
-       } = (0, km.A)(), {
-         webGpuUsable: am,
-         inUse: Xm,
-         busy: Om,
-         errorKey: nm,
-         use: gm
-       } = xm, Ym = (0, Rm.c)(), cm = Xm && !Ym;
-       return (0, sm.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, sm.jsxs)(bm.l, {
-           disabled: !0 !== am || Xm || Ym,
- ... (16 more removed lines; see GitHub link above)
+       return Object.keys(UU.files).map((pU => ({
+         path: pU,
+         source: UU.files[pU]
+       })))
+     }
+     let KU = Promise.resolve();
+ 
+     function VU(UU) {
+       const pU = KU.then(UU);
+       return KU = pU.catch((() => {})), pU
+     }
+ 
+     function bU(UU, pU) {
+       return VU((async () => {
+         const aU = await qU(UU, pU);
+         return aU && void 0 === UU.preset && await XU.f.removeItem(vU), aU
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L844-L916` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L86-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L86-L103) · [Before (L844-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L844-L916)

```diff
-       var mm;
-       const {
-         t: xm
-       } = (0, km.A)(), {
-         packId: Qm
-       } = (0, gm.C)(), {
-         userContext: am,
-         isUserContextUpdating: Ym
-       } = (0, Jm.d)(), [cm, Km] = (0, nm.useState)(null), [Fm, Vm] = (0, nm.useState)(null), [um, Pm] = (0, nm.useState)(0), Zm = (0, nm.useRef)(0), {
-         label: om,
-         goBack: Sm
-       } = (0, rm.i)();
-       (0, tm.c)(Sm), (0, nm.useEffect)((() => {
-         if (Ym || void 0 === Qm) return;
-         const mm = ++Zm.current;
-         Vm(null), Am.b.getShaderPack(am, Qm).then((xm => {
- ... (57 more removed lines; see GitHub link above)
+       return VU((async () => {
+         await XU.f.removeItem(vU)
+       }))
+     }
+ 
+     function WU(UU, pU, aU) {
+       return VU((async () => JSON.stringify(await (0, hU.e)()) === JSON.stringify(UU) && (null === pU ? (await lU(), !0) : qU(pU, aU))))
+     }
+     async function qU(UU, pU) {
+       const aU = await XU.f.setItem(hU.c, UU);
+       return aU && YU(UU, pU), aU
+     }
+     async function lU() {
+       await XU.f.removeItem(hU.c), (0, HU.f)(null)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L920-L938` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L107-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L107-L147) · [Before (L920-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L920-L938)

```diff
-       let {
-         item: xm,
-         favourites: Qm,
-         packUse: am
-       } = mm;
-       const Xm = Qm.isFavourite(xm.packId);
-       return (0, sm.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [Zm.featureFlags.settings.canUseShaderPacks && (0, sm.jsx)(Qx, {
-           packUse: am
-         }), (0, sm.jsx)(bm.B, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             Qm.toggle(xm.packId)
-           },
-           isLiked: !0 === Xm,
- ... (3 more removed lines; see GitHub link above)
+       return VU((async () => {
+         const pU = await (0, hU.e)(!0);
+         return !(null === pU || !UU(pU)) && (await lU(), !0)
+       }))
+     }
+ 
+     function PU(UU, pU) {
+       return "active" === IU(UU, pU).kind
+     }
+ 
+     function IU(UU, pU) {
+       var aU;
+       if (null === UU) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L942-L1031` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L151) · [Before (L942-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L942-L1031)

```diff
-       let {
-         item: xm,
-         ownerPreview: Qm,
-         bloxdhubSlug: am,
-         actions: Xm
-       } = mm;
-       const {
-         t: Om
-       } = (0, km.A)(), nm = (0, Pm.m)(), gm = null === am ? null : (0, Ym.f)(am);
-       return (0, sm.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [xm.description && (0, sm.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: xm.description
-         }), (0, sm.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (74 more removed lines; see GitHub link above)
+       return !(0, cU.j)(UU.manifest.apiVersion)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1035-L1060` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L155) · [Before (L1035-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L1035-L1060)

```diff
-       let {
-         label: xm,
-         time: Qm,
-         now: am
-       } = mm;
-       const {
-         t: Xm,
-         selectedLanguage: Om
-       } = (0, km.A)(), nm = new Date(Qm);
-       let gm = nm.toLocaleDateString();
-       if (am - Qm <= 30 * Km.e) {
-         const mm = (0, km.n)(Om.code, "shaderPackListing:timeAgo");
-         gm = Xm("shaderPackListing:timeAgo", {
-           time: (0, Km.K)(mm, Qm, am)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return AU ??= UU.vx((0, DU.shaderPackTextures)()), AU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1079-L1121` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L158-L160) · [Before (L1079-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L1079-L1121)

```diff
-     function ym(mm, xm, Qm) {
-       const Xm = (0, am.useRef)(Qm);
-       Xm.current = Qm, (0, am.useEffect)((() => {
-         const Qm = mm.current;
-         if (!xm || null === Qm) return;
-         let am = null;
-         const Om = mm => {
-             am = null;
-             const xm = mm.touches[0];
-             1 !== mm.touches.length || !(mm.target instanceof Element) || xm.clientX < cm || xm.clientX > window.innerWidth - cm || null !== mm.target.closest(Km) || (am = {
-               x: xm.clientX,
-               y: xm.clientY,
-               time: mm.timeStamp,
-               target: mm.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function zU(UU, pU) {
+       var aU;
+       return (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.headerVersion) !== xU(pU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L1123-L1165` → after: `L162-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L162-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/212.js#L162-L177) · [Before (L1123-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/212.js#L1123-L1165)

```diff
-   },
-   11124: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Om,
-       f: () => nm
-     });
-     var am = Qm(54);
-     const Xm = new WeakMap,
-       Om = mm => {
-         var xm;
-         const Qm = mm.closest("[data-pad-slider]");
-         return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
-       },
-       nm = (mm, xm) => {
-         const Qm = (0, am.useRef)(xm);
-         Qm.current = xm, (0, am.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function BU(UU) {
+       return VU((async () => {
+         const pU = await (0, hU.e)(!0);
+         (null !== UU || null !== pU && null !== (0, dU.o)(pU)) && YU(pU, UU)
+       }))
+     }
+ 
+     function uU() {
+       return VU((async () => {
+         (0, HU.f)(null)
+       }))
+     }
+ 
+     function YU(UU, pU) {
+       null !== UU && PU(UU, pU) && !(0, sU.shaderPackPresetTestStopsForcing)(UU) ? (0, HU.f)(null !== (0, dU.o)(UU) ? "builtIn" : "active") : (0, HU.f)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L4)

```diff
-   13685: (mm, xm, Qm) => {
+   11293: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L6-L3226` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L6-L9) · [Before (L6-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L6-L3226)

```diff
-       d: () => gm
-     });
-     var am = Qm(16),
-       Xm = Qm(1469),
-       Om = Qm(11133),
-       nm = Qm(1375);
- 
-     function gm(mm) {
-       let {
-         note: xm
-       } = mm;
-       const {
-         t: Qm
-       } = (0, Xm.A)(), {
-         clientEscMenuOptions: gm
-       } = (0, am.s)(["clientEscMenuOptions"]);
- ... (3205 more removed lines; see GitHub link above)
+       b: () => bU,
+       c: () => qU,
+       f: () => CU,
+       h: () => WU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3228-L3233` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L11-L16) · [Before (L3228-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3228-L3233)

```diff
-     var am = Qm(54),
-       Xm = Qm(11136),
-       Om = Qm(7469),
-       nm = Qm(1809),
-       gm = Qm(5911),
-       Ym = Qm(1349),
+     var EU = aU(76),
+       cU = aU(11302),
+       XU = aU(7609),
+       dU = aU(1906),
+       HU = aU(5980),
+       sU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3235-L3241` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L18-L24) · [Before (L3235-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3235-L3241)

```diff
-       Km = Qm(16),
-       ym = Qm(2162),
-       em = Qm(1805),
-       Fm = Qm(2403),
-       bm = Qm(11124),
-       Vm = Qm(11161),
-       Dm = Qm(1375);
+       DU = aU(28),
+       vU = aU(2231),
+       AU = aU(1897),
+       nU = aU(2485),
+       MU = aU(11288),
+       KU = aU(11328),
+       VU = aU(1455);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3267` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L50) · [Before (L3267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3267)

```diff
-             children: (0, Dm.jsx)(Om.c, {
+             children: (0, VU.jsx)(XU.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3321` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L104) · [Before (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3321)

```diff
-         fm = sm && Pm && (!tm || rm) ? Pm : Jm,
+         zU = ZU && CU && (!rU || PU) ? CU : TU,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3324` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L107) · [Before (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3324)

```diff
-           children: [`${xm}: ${em?em(om):om}`, Km && (0, Dm.jsx)(nm.c, {
+           children: [`${pU}: ${AU?AU(lU):lU}`, DU && (0, VU.jsx)(dU.c, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3368` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L151) · [Before (L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3368)

```diff
-       return (null !== (xm = String(mm).split(".")[1]) && void 0 !== xm ? xm : "").length
+       return (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3394` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L177) · [Before (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3394)

```diff
-         const am = null !== (mm = null === (xm = om.current) || void 0 === xm ? void 0 : xm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
+         const EU = null !== (UU = null === (pU = lU.current) || void 0 === pU ? void 0 : pU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3447` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L230) · [Before (L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3447)

```diff
-           const am = null !== Zm && void 0 !== Zm ? Zm : Math.max(nm, Math.round((Om - Qm) / 20 / nm) * nm),
+           const EU = null !== WU && void 0 !== WU ? WU : Math.max(dU, Math.round((XU - aU) / 20 / dU) * dU),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3453` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L236) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3453)

```diff
-           const am = rm(Qm + (cm ? 1 - mm : mm) * (Om - Qm));
+           const EU = PU(aU + (hU ? 1 - UU : UU) * (XU - aU));
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3464` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L247) · [Before (L3464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3464)

```diff
-         ...Vm.c,
+         ...KU.e,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3493-L3504` → after: `L276-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L276-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L276-L809) · [Before (L3493-L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3493-L3504)

```diff
-     async function Zm() {
-       const mm = em.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== Km.e.get("gameState") || (0, ym.s)() ? "confirm" : "cancel"
-       });
-       !0 === await mm.getResult() && (0, Fm.reloadBloxd)()
+     async function WU() {
+       const UU = AU.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== DU.e.get("gameState") || (0, vU.s)() ? "confirm" : "cancel"
+       });
+       !0 === await UU.getResult() && (0, nU.reloadBloxd)()
+     }
+ 
+     function qU(UU) {
+       let {
+ ... (518 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3509-L3514` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L814) · [Before (L3509-L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3509-L3514)

```diff
-         label: xm,
-         options: Qm,
-         value: am,
-         onChange: Xm,
-         circleInfoText: Om,
-         note: Ym
+         packUse: pU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3517-L3528` → after: `L826-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L826-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L826-L833) · [Before (L3517-L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3517-L3528)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, Dm.jsxs)("div", {
-           className: "SliderText",
-           children: [xm, Om && (0, Dm.jsx)(nm.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Om
-           })]
-         }), (0, Dm.jsx)(gm.d, {
-           ariaLabel: xm,
-           options: Qm,
-           value: am,
-           onChange: Xm
+         className: "ShaderPackUse",
+         children: [(0, ZU.jsxs)(MU.j, {
+           disabled: !0 !== EU || cU || sU,
+           loading: XU,
+           onClick: HU,
+           children: [(0, ZU.jsx)(RU.d, {
+             name: hU ? "check" : "download"
+           }), " ", aU(hU ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3530-L3531` → after: `L835-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L835-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L835-L842) · [Before (L3530-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3530-L3531)

```diff
-           className: "SettingNote",
-           children: Ym
+           className: "ShaderPackUseNote",
+           children: aU("shaderPack:pausedOnIos")
+         }), !sU && !1 === EU && (0, ZU.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: aU((0, gU.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), dU && (0, ZU.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: aU(dU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3535-L3578` → after: `L846-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L846-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L846-L868) · [Before (L3535-L3578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3535-L3578)

```diff
-   },
-   13436: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => um,
-       e: () => Dm,
-       i: () => Km,
-       j: () => Pm,
-       m: () => tm,
-       o: () => em
-     });
-     var am = Qm(2282),
-       Xm = Qm(1557);
-     const Om = mm => mm >= 56320 && mm <= 57343,
-       nm = mm => mm >= 55296 && mm <= 56319,
-       gm = (mm, xm) => xm >= 2 && Om(mm.charCodeAt(xm - 1)) && nm(mm.charCodeAt(xm - 2)) ? xm - 2 : Math.max(0, xm - 1),
-       Ym = (mm, xm) => {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function ap() {
+       var UU;
+       const {
+         t: pU
+       } = (0, qU.J)(), {
+         packId: aU
+       } = (0, HU.B)(), {
+         userContext: EU,
+         isUserContextUpdating: sU
+       } = (0, TU.d)(), [hU, DU] = (0, dU.useState)(null), [nU, KU] = (0, dU.useState)(null), [bU, CU] = (0, dU.useState)(0), WU = (0, dU.useRef)(0), {
+         label: lU,
+         goBack: RU
+       } = (0, PU.i)();
+       (0, rU.c)(RU), (0, dU.useEffect)((() => {
+         if (sU || void 0 === aU) return;
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3580-L3615` → after: `L870-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L870-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L870-L1053) · [Before (L3580-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3580-L3615)

```diff
-       };
-     let bm = !1;
-     const Vm = (mm, xm) => !!document.execCommand(mm, !1, xm) || (bm || (bm = !0, console.warn(`execCommand("${mm}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       Dm = (mm, xm) => {
-         Vm("insertText", xm) || Fm(mm, function(mm, xm) {
-           let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const am = mm.value.slice(0, mm.start),
-             Xm = mm.value.slice(mm.end);
-           let Om = Qm < 0 ? xm.length : Math.max(0, Qm - am.length - Xm.length);
-           Om > 0 && Om < xm.length && nm(xm.charCodeAt(Om - 1)) && Om--;
-           const gm = xm.slice(0, Om),
-             Ym = am.length + gm.length;
-           return {
-             value: am + gm + Xm,
-             start: Ym,
-             end: Ym
- ... (20 more removed lines; see GitHub link above)
+       }), [aU, EU, sU, bU]);
+       const FU = () => {
+           CU((UU => UU + 1))
+         },
+         xU = (null === hU || void 0 === hU ? void 0 : hU.packId) === aU ? hU : null,
+         BU = (0, GU.m)(),
+         uU = Up(null !== (UU = null === xU || void 0 === xU ? void 0 : xU.live) && void 0 !== UU ? UU : null),
+         YU = null !== xU && void 0 !== xU && xU.live ? (0, ZU.jsx)(Ep, {
+           item: xU.live,
+           favourites: BU,
+           packUse: uU
+         }) : null;
+       return (0, ZU.jsxs)("article", {
+         className: cU()("ShaderPackInformation AnimFadeIn", (0, XU.k)()),
+         children: [null !== xU && (0, ZU.jsx)(VU.d, {
+           meta: (0, vU._)(xU.name)
+ ... (168 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3618` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1067) · [Before (L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3618)

```diff
-   13660: (mm, xm, Qm) => {
+   11328: (UU, pU, aU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3620-L3623` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1069) · [Before (L3620-L3623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3620-L3623)

```diff
-       b: () => Ym,
-       c: () => Om,
-       d: () => nm,
-       g: () => Xm,
+       e: () => XU,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3626-L3659` → after: `L1072-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1072-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1072-L1075) · [Before (L3626-L3659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3626-L3659)

```diff
-     var am = Qm(2733);
-     const Xm = "controllerPadShopOpen",
-       Om = mm => am.q.includes(mm),
-       nm = mm => Object.values(mm).some((mm => !1 !== mm.canBuy && !mm.isRewardedAd)),
-       gm = (mm, xm, Qm) => {
-         var am, Xm, nm, gm;
-         const Ym = mm.filter((mm => !Om(mm))),
-           cm = null !== xm && mm.includes(xm) ? xm : null;
-         return null !== cm && !Om(cm) && Qm(cm) ? cm : null !== (am = null !== (Xm = null !== (nm = null !== (gm = Ym.find(Qm)) && void 0 !== gm ? gm : Ym[0]) && void 0 !== nm ? nm : cm) && void 0 !== Xm ? Xm : mm[0]) && void 0 !== am ? am : null
-       },
-       Ym = mm => mm.userInput || mm.isRewardedAd || "boolean" === typeof mm.isSelected ? null : JSON.stringify([mm.image, mm.cost, mm.currency, mm.amount, mm.customTitle, mm.buyButtonText, mm.description, mm.canBuy])
-   },
-   13678: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => cm,
-       e: () => Km
- ... (18 more removed lines; see GitHub link above)
+     var EU = aU(76);
+     const cU = "data-tab-swipe-ignore",
+       XU = {
+         [cU]: ""
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3661-L3698` → after: `L1077-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1077-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1077-L1125) · [Before (L3661-L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3661-L3698)

```diff
-       Km = () => {
-         var mm;
-         const xm = (0, nm.o)(),
-           [, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
-         return (0, Xm.d)(Om.d, Qm), null !== (mm = null === xm || void 0 === xm ? void 0 : xm.hasActivePad()) && void 0 !== mm && mm
-       }
-   },
-   13422: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       D: () => rm,
-       F: () => km,
-       H: () => om,
-       L: () => um,
-       N: () => cm,
-       P: () => ym,
-       d: () => Pm,
- ... (22 more removed lines; see GitHub link above)
+       dU = 60,
+       HU = 2.5,
+       sU = 700,
+       hU = 24,
+       DU = `input, textarea, select, [contenteditable], [${cU}]`;
+ 
+     function vU(UU, pU) {
+       for (let aU = UU; null !== aU && aU !== pU; aU = aU.parentElement)
+         if (aU.scrollWidth > aU.clientWidth + 1) {
+           const UU = getComputedStyle(aU).overflowX;
+           if ("auto" === UU || "scroll" === UU) return !0
+         } return !1
+     }
+ 
+     function AU(UU, pU, aU) {
+       const cU = (0, EU.useRef)(aU);
+ ... (33 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3700-L3813` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1127-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1127-L1128) · [Before (L3700-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3700-L3813)

```diff
-       },
-       ym = (mm, xm, Qm) => ({
-         bubbles: !0,
-         cancelable: !0,
-         composed: !0,
-         view: window,
-         clientX: mm.x,
-         clientY: mm.y,
-         screenX: mm.x,
-         screenY: mm.y,
-         button: xm,
-         buttons: Qm,
-         pointerId: 1,
-         pointerType: "mouse",
-         isPrimary: !0
-       }),
- ... (98 more removed lines; see GitHub link above)
+       }), [UU, pU])
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3815` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1130) · [Before (L3815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3815)

```diff
-   11124: (mm, xm, Qm) => {
+   11288: (UU, pU, aU) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3817` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1132) · [Before (L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3817)

```diff
-       d: () => Om,
+       c: () => dU,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3820` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1135) · [Before (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3820)

```diff
-     var am = Qm(54);
+     var EU = aU(76);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3825` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1143) · [Before (L3825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3825)

```diff
-         return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
+         return aU && null !== (pU = cU.get(aU)) && void 0 !== pU ? pU : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3830-L3832` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1148) · [Before (L3830-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3830-L3832)

```diff
-           if (mm.current) return ((mm, xm) => (Xm.set(mm, xm), () => {
-             Xm.get(mm) === xm && Xm.delete(mm)
-           }))(mm.current, {
+           if (UU.current) return XU(UU.current, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3846-L3861` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1162) · [Before (L3846-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3846-L3861)

```diff
-   13619: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Om,
-       d: () => Xm
-     });
-     let am = null;
- 
-     function Xm() {
-       am = performance.now()
-     }
- 
-     function Om() {
-       return am
-     }
-   },
-   13691: (mm, xm, Qm) => {
+   11270: (UU, pU, aU) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3863-L3866` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1164-L1165) · [Before (L3863-L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3863-L3866)

```diff
-       d: () => Xm,
-       g: () => nm,
-       i: () => gm,
-       k: () => Ym
+       c: () => cU,
+       e: () => XU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L3868-L3881` → after: `L1167-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1167-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/213.js#L1167-L1172) · [Before (L3868-L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/213.js#L3868-L3881)

```diff
-     var am = Qm(23);
-     const Xm = "touchSprintChanged";
-     let Om = !0;
- 
-     function nm() {
-       return Om
-     }
- 
-     function gm(mm) {
-       mm !== Om && (Om = mm, am.k.LK(Xm, mm))
-     }
- 
-     function Ym(mm, xm) {
-       return null !== mm && null !== xm && mm > xm
+     var EU = aU(43);
+     const cU = "shaderPack";
+     async function XU() {
+       var UU;
+       let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L2)

```diff
- export const ids = [214, 298];
+ export const ids = [214];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L4)

```diff
-   42408: (mm, xm, Qm) => {
+   13997: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L6-L8)

```diff
-       d: () => Dm,
-       h: () => Fm,
-       l: () => Vm
+       e: () => HU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L10-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L8-L11) · [Before (L10-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L10-L18)

```diff
-     var am = Qm(1349),
-       Xm = Qm.n(am),
-       Om = Qm(5261),
-       nm = Qm(42432),
-       gm = Qm(42465),
-       Ym = Qm(1469),
-       cm = Qm(42416),
-       Km = Qm(42456),
-       ym = Qm(1375);
+     var EU = aU(28),
+       cU = aU(1609),
+       XU = aU(11293),
+       dU = aU(1455);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L22-L23` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L15) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L22-L23)

```diff
-         achievementKey: xm,
-         unlockedAt: Qm
+         note: pU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L26-L38` → after: `L18-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L18-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L31) · [Before (L26-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L26-L38)

```diff
-         t: am,
-         selectedLanguage: Xm
-       } = (0, Ym.A)(), gm = (0, Om.m)(xm), em = nm.f.getDefinition(xm);
-       if (!gm || !em) return null;
-       const Fm = null === Qm ? em.title : `${em.title}\n${am("achievements:unlockedOn",{date:(0,Km.e)(Xm.code,Qm)})}`;
-       return (0, ym.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Fm,
-         children: (0, ym.jsx)(cm.e, {
-           scope: gm.scope,
-           id: gm.name,
-           locked: !1
-         })
+         t: aU
+       } = (0, cU.J)(), {
+         clientEscMenuOptions: HU
+       } = (0, EU.o)(["clientEscMenuOptions"]);
+       return (0, dU.jsx)(XU.b, {
+         label: aU("touchSettings:actionButtons"),
+         checked: HU.touchActionButtons,
+         onClick: UU => {
+           EU.e.setClientEscMenuOptions({
+             touchActionButtons: UU
+           })
+         },
+         circleInfoText: aU("touchSettings:actionButtonsInfo"),
+         note: pU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L42-L47` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L65) · [Before (L42-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L42-L47)

```diff
-     function Fm(mm) {
-       var xm;
-       let {
-         unlock: Qm,
-         onPick: am
-       } = mm;
+     function qU() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L50-L68` → after: `L68-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L68-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L68-L126) · [Before (L50-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L50-L68)

```diff
-       } = (0, Ym.A)(), Om = null === Qm.achKey ? null : nm.f.getDefinition(Qm.achKey);
-       if (null !== Qm.achKey && !Om) return null;
-       const gm = null !== Qm.achKey ? (0, ym.jsx)(em, {
-         achievementKey: Qm.achKey,
-         unlockedAt: Qm.achUnlockedAt
-       }) : (0, ym.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Xm("achievements:secretTitle"),
-         children: (0, ym.jsx)(bm, {
-           scope: Qm.achScope
-         })
-       });
-       return am ? (0, ym.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (xm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== xm ? xm : Xm("achievements:secretTitle"),
- ... (3 more removed lines; see GitHub link above)
+       } = (0, EU.J)(), {
+         joystickMode: pU,
+         touchSpeedCurve: aU,
+         autorun: cU,
+         jumpLock: XU,
+         touchEdgeGuard: dU
+       } = (0, vU.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
+       return (0, fU.jsxs)(fU.Fragment, {
+         children: [(0, fU.jsx)(MU.c, {
+           label: UU("settingsMenu:joystick"),
+           options: TU.Zb.map((pU => ({
+             value: pU,
+             label: UU(WU[pU])
+           }))),
+           value: pU,
+           onChange: UU => {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L71-L80` → after: `L133-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L133-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L133-L149) · [Before (L71-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L71-L80)

```diff
-     function bm(mm) {
-       let {
-         scope: xm
-       } = mm;
-       return (0, ym.jsx)(cm.e, {
-         scope: xm,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+     function IU() {
+       const {
+         t: UU
+       } = (0, EU.J)(), {
+         gameState: pU
+       } = (0, vU.o)(["gameState"]), aU = (0, RU.l)((0, KU.h)("runningSpeed"), (0, KU.h)("walkingSpeed")), cU = !(0, FU.v)((0, PU.d)().hudElements, "sprint");
+       return "inGame" !== pU || aU ? (0, fU.jsx)(MU.b, {
+         label: UU("touchSettings:sprintKey"),
+         checked: cU,
+         onClick: UU => {
+           (0, FU.bb)("sprint", !UU), (0, lU.reportAnalyticsClick)({
+             id: "touch_settings.sprint_key",
+             value: UU ? "show" : "hide"
+           })
+         },
+         circleInfoText: UU("touchSettings:sprintKeyInfo")
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L83-L84` → after: `L153-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L153-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L153-L168) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L83-L84)

```diff
-     function Vm(mm) {
-       return nm.f.getKnownKeys(mm)
+     function xU() {
+       const {
+         t: UU
+       } = (0, EU.J)(), {
+         clientEscMenuOptions: pU
+       } = (0, vU.o)(["clientEscMenuOptions"]);
+       return (0, ZU.e)() ? (0, fU.jsx)(MU.b, {
+         label: UU("settingsMenu:vibration"),
+         checked: pU.vibration,
+         onClick: UU => {
+           vU.e.setClientEscMenuOptions({
+             vibration: UU
+           })
+         },
+         circleInfoText: UU("settingsMenu:vibrationInfo")
+       }) : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L89-L154` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L179-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L179-L180) · [Before (L89-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L89-L154)

```diff
-         showcase: xm,
-         compact: Qm = !1,
-         showsEmptySlots: am = !1,
-         onPick: Om
-       } = mm;
-       const Ym = Vm(xm);
-       return (0, ym.jsx)("div", {
-         className: Xm()("AchievementShowcaseBanner", {
-           Compact: Qm
-         }),
-         children: Array.from({
-           length: am ? gm.g : Ym.length
-         }, ((mm, xm) => {
-           const am = xm < Ym.length ? Ym[xm] : null,
-             gm = null === am ? null : nm.f.getDefinition(am),
-             cm = (0, ym.jsxs)(ym.Fragment, {
- ... (50 more removed lines; see GitHub link above)
+         className: pU,
+         keepPlace: aU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L156-L165` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L182-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L182-L184) · [Before (L156-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L156-L165)

```diff
-       const Xm = (0, Fm.usePlayerAchievements)({
-         ...(0, Fm.getPlayerAchievementsRequest)(xm),
-         achAll: !0
-       });
-       return (0, bm.jsx)(Dm, {
-         name: xm.name,
-         state: Xm,
-         own: Qm,
-         openOnKey: am
-       })
+       return aU ? (0, fU.jsx)("div", {
+         className: sU()(pU, "Placeholder")
+       }) : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L170-L173` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L189-L195) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L170-L173)

```diff
-         name: xm,
-         state: Qm,
-         own: am = null,
-         openOnKey: Xm = null
+         id: pU,
+         elements: aU,
+         actionButtons: cU,
+         keyNames: XU,
+         className: dU,
+         keepPlace: HU,
+         onHidden: sU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L177-L206` → after: `L199-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L199-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L199-L216) · [Before (L177-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L177-L206)

```diff
-       } = (0, Om.A)(), cm = (0, Km.c)(), Fm = "loaded" === Qm.status ? Qm.response : null, Vm = (0, Ym.e)(Fm, am), {
-         snapshot: Dm
-       } = Vm, um = {
-         claims: Vm.claims,
-         saveShowcase: Vm.saveShowcase,
-         rarities: cm,
-         friends: null
-       };
-       return (0, bm.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, bm.jsx)(em.c, {
-           children: gm("achievements:playerAchievements", {
-             name: xm
-           })
-         }), Dm && (0, bm.jsx)("div", {
-           className: "PlayerAchievementsCabinetLevel",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, EU.J)();
+       if (!LU.g[pU].hide) return (0, fU.jsx)(GU, {
+         className: dU,
+         keepPlace: HU
+       });
+       const vU = (0, FU.v)(aU, pU);
+       return (0, fU.jsx)(DU.V, {
+         className: dU,
+         ariaLabel: hU(vU ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, LU.u)(pU, cU, hU, XU)
+         }),
+         pressed: !vU,
+         onClick: () => {
+           sU(pU, !vU)
+         },
+         children: (0, fU.jsx)(uU.d, {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L219-L220` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L223-L232) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L219-L220)

```diff
-         claim: xm,
-         onClaim: Qm
+         id: cU,
+         elements: XU,
+         actionButtons: dU,
+         keyNames: HU,
+         className: sU,
+         keepPlace: hU,
+         onlyWhenMoved: vU,
+         locked: AU,
+         sizeOnly: nU = !1,
+         onReset: MU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L223-L233` → after: `L235-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L235-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L235-L254) · [Before (L223-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L223-L233)

```diff
-         t: am,
-         selectedLanguage: Xm
-       } = (0, Om.A)(), nm = Xm.code, gm = (0, km.i)(xm.keys.join()), Ym = xm.keys.length, cm = Ym > 0, Km = (0, tm.P)(am, nm, xm.xp);
-       let ym = null;
-       if (xm.inGames > 0) {
-         const mm = {
-           count: xm.inGames.toLocaleString(nm)
-         };
-         ym = null === xm.inGameScope ? am(cm ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", mm) : am(cm ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...mm,
-           game: (0, tm.y)(am, xm.inGameScope)
+         t: KU
+       } = (0, EU.J)(), VU = nU ? 1 === (null !== (pU = null === (aU = XU[cU]) || void 0 === aU ? void 0 : aU[2]) && void 0 !== pU ? pU : 1) : (0, FU.M)(XU[cU]);
+       return vU && VU ? (0, fU.jsx)(GU, {
+         className: sU,
+         keepPlace: hU
+       }) : (0, fU.jsx)(DU.V, {
+         className: sU,
+         disabled: VU || AU,
+         ariaLabel: KU("hudLayout:resetElement", {
+           name: (0, LU.u)(cU, dU, KU, HU)
+         }),
+         analyticsClick: {
+           id: "hud_layout.reset_element",
+           value: cU
+         },
+         onClick: UU => {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L259-L261` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L261-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L261-L268) · [Before (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L259-L261)

```diff
-         player: xm,
-         isOwnProfile: Qm,
-         onSettled: Xm
+         id: pU,
+         actionButtons: aU,
+         keyNames: cU,
+         className: XU,
+         keepPlace: dU,
+         locked: HU,
+         lockable: sU,
+         onLocked: hU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L263-L266` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L270-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L270-L276) · [Before (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L263-L266)

```diff
-       const Om = (0, Fm.usePlayerAchievements)((0, Fm.getPlayerAchievementsRequest)(xm)),
-         nm = (0, am.useRef)({
-           name: xm.name,
-           state: Om
+       const {
+         t: vU
+       } = (0, EU.J)();
+       return sU || HU ? (0, fU.jsx)(DU.V, {
+         className: XU,
+         ariaLabel: vU(HU ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, LU.u)(pU, aU, vU, cU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L268-L294` → after: `L278-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L278-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L278-L292) · [Before (L268-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L268-L294)

```diff
-         Km = nm.current,
-         ym = "loaded" === Km.state.status && Km.name !== xm.name;
-       ("loaded" === Om.status || "failed" === Om.status && !ym) && (nm.current = {
-         name: xm.name,
-         state: Om
-       });
-       const em = nm.current.state,
-         Dm = "loading" !== em.status;
-       return (0, am.useEffect)((() => {
-         Dm && Xm()
-       }), [Dm, Xm]), (0, bm.jsx)(Tm, {
-         state: em,
-         isOwnProfile: Qm,
-         onClaim: gm.d,
-         onSeeAll: mm => {
-           ! function(mm, xm) {
- ... (11 more removed lines; see GitHub link above)
+         pressed: HU,
+         active: HU,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${HU?"unlock":"lock"}:${pU}`
+         },
+         onClick: () => {
+           hU(pU, !HU)
+         },
+         children: (0, fU.jsx)(uU.d, {
+           name: HU ? "lock" : "lock-open"
+         })
+       }) : (0, fU.jsx)(GU, {
+         className: XU,
+         keepPlace: dU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L301-L304` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L298-L301) · [Before (L301-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L301-L304)

```diff
-         state: Qm,
-         isOwnProfile: am,
-         onClaim: Xm,
-         onSeeAll: nm
+         className: pU,
+         open: aU,
+         name: cU,
+         onToggle: XU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L308-L330` → after: `L305-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L305-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L305-L321) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L308-L330)

```diff
-       } = (0, Om.A)(), Ym = (0, Jm.e)(), cm = "loaded" === Qm.status ? Qm.response.achView : void 0;
-       if (null === cm || cm && !(0, Am.q)(cm, am)) return null;
-       const Km = "loaded" === Qm.status && am ? Qm.response.achOwnClaimable : null;
-       return (0, bm.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, bm.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: gm("achievementsTab:name")
-         }), "loading" === Qm.status && (0, bm.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === Qm.status && (0, bm.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: gm("achievements:loadFailed")
-         }), cm && ((null !== (xm = cm.achXp) && void 0 !== xm ? xm : 0) > 0 || (0, Am.o)(cm) ? (0, bm.jsx)(rm, {
-           view: cm,
-           isOwnProfile: am,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, EU.J)();
+       return (0, fU.jsx)(DU.V, {
+         className: pU,
+         ariaLabel: dU(aU ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: cU
+         }),
+         pressed: aU,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: aU ? "close" : "open"
+         },
+         onClick: () => {
+           XU(!aU)
+         },
+         children: (0, fU.jsx)(uU.d, {
+           name: aU ? "angle-up" : "angle-down"
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L334` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L325) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L334)

```diff
-     function rm(mm) {
+     function QU(UU, pU) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L336-L410` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L327-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L327-L329) · [Before (L336-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L336-L410)

```diff
-       let {
-         view: Qm,
-         isOwnProfile: gm,
-         claim: Ym,
-         onClaim: cm,
-         onSeeAll: Km
-       } = mm;
-       const {
-         t: ym,
-         selectedLanguage: em
-       } = (0, Om.A)(), [Fm, Vm] = (0, am.useState)(!1), Dm = (0, Pm.l)(Qm.achShowcase), Jm = (0, Am.n)(Qm), Zm = (0, Am.j)(Jm.length), km = (0, Am.d)(Qm);
-       return (0, bm.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [Xm.b && (0, bm.jsx)(nm.d, {
-           level: (0, Xm.n)(null !== (xm = Qm.achXp) && void 0 !== xm ? xm : 0),
-           totalXp: gm ? Qm.achXp : void 0
- ... (59 more removed lines; see GitHub link above)
+       UU.contains(document.activeElement) && pU.focus({
+         preventScroll: !0
+       }), null === (aU = (0, NU.g)()) || void 0 === aU || aU.handOverPadFocus(UU, pU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L427-L432` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L333-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L333-L335) · [Before (L427-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L427-L432)

```diff
-       return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
-     }
- 
-     function gm(mm, xm) {
-       var Qm;
-       return xm || (null !== (Qm = mm.achXp) && void 0 !== Qm ? Qm : 0) > 0 || nm(mm)
+       const pU = UU.closest("[data-hud-row]"),
+         aU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".HudElementRowName");
+       pU && aU && QU(pU, aU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L436-L451` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L339) · [Before (L436-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L436-L451)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.f;
-       const nm = [],
-         gm = [];
-       let Ym = 0;
-       for (const am of mm) {
-         const mm = Qm.getDefinition(am);
-         mm && Qm.givesClaimAt(am, xm) && (Qm.isClaimableIn(am, []) ? (nm.push(am), Ym += (0, Xm.X)(mm)) : gm.push((0, Om.m)(am).scope))
-       }
-       if (0 === nm.length && 0 === gm.length) return null;
-       const cm = new Set(gm);
-       return {
-         keys: nm,
-         xp: Ym,
-         inGames: gm.length,
-         inGameScope: 1 === cm.size ? [...cm][0] : null
-       }
+       return "joystick" === UU && !pU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L454-L455` → after: `L342-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L342-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L342-L357) · [Before (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L454-L455)

```diff
-     function cm(mm) {
-       return mm.achSets.filter((mm => mm.achScope !== Xm._ && mm.achUnlocked > 0)).sort(((mm, xm) => xm.achUnlocked - mm.achUnlocked || xm.achUnlocked / xm.achTotal - mm.achUnlocked / mm.achTotal))
+     function yU() {
+       const {
+         t: UU
+       } = (0, EU.J)();
+       return (0, fU.jsx)(DU.V, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: UU => {
+           tU(UU.currentTarget), vU.e.setClientEscMenuOptions({
+             joystickMode: "fixed_shown"
+           })
+         },
+         children: UU("hudLayout:fixJoystick")
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L457` → after: `L359-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L359-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L359-L371) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L457)

```diff
-     const Km = 4;
+     var kU = aU(1673),
+       oU = aU(5932),
+       gU = aU(6508),
+       mU = aU(8500),
+       wU = aU(8516);
+     const OU = 1.65,
+       Up = .68,
+       pp = 1,
+       ap = 14,
+       Ep = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
+       cp = 5,
+       Xp = ["Above", "Below", "Left", "Right"],
+       dp = (UU, pU) => UU.left <= pU.left && UU.top <= pU.top && UU.right >= pU.right && UU.bottom >= pU.bottom;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L459-L460` → after: `L373-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L373-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L373-L423) · [Before (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L459-L460)

```diff
-     function ym(mm) {
-       return mm > Km + 1 ? Km : mm
+     function Hp(UU, pU, aU, EU, cU, XU, dU) {
+       var HU;
+       let sU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const hU = (pU.left + pU.right) / 2,
+         DU = (pU.top + pU.bottom) / 2,
+         vU = ([...aU].reduce(((UU, pU) => UU + (Ep.test(pU) ? pp : Up)), 0) * dU + ap) / cU,
+         AU = OU * dU / cU,
+         nU = cp / cU,
+         MU = {
+           Above: {
+             left: hU - vU / 2,
+             top: pU.top - nU - AU,
+             right: hU + vU / 2,
+             bottom: pU.top - nU
+           },
+           Below: {
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L464-L495` → after: `L437-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L437-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L437-L444) · [Before (L464-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L464-L495)

```diff
-       return mm.achRecent.filter((xm => null === xm.achKey || !mm.achShowcase.includes(xm.achKey)))
-     }
-   },
-   39549: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => um
-     });
-     var am = Qm(1349),
-       Xm = Qm.n(am),
-       Om = Qm(54),
-       nm = Qm(63),
-       gm = Qm(39557),
-       Ym = Qm(39539),
-       cm = Qm(11161),
-       Km = Qm(6111),
-       ym = Qm(5911),
- ... (16 more removed lines; see GitHub link above)
+       let {
+         id: pU,
+         slot: aU,
+         icon: EU,
+         label: XU,
+         hidden: dU,
+         className: HU,
+         face: hU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L497-L540` → after: `L446-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L446-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L446-L451) · [Before (L497-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L497-L540)

```diff
-       const Zm = (0, Om.useRef)(null),
-         km = null !== tm && void 0 !== tm ? tm : Zm,
-         {
-           tabs: om,
-           body: Sm,
-           pageTabs: Tm
-         } = (0, Om.useContext)(Ym.l);
-       (0, cm.e)(Sm, Jm && null !== om, (mm => {
-         const Xm = xm.findIndex((mm => mm.value === Qm)),
-           Om = xm[Xm + mm];
-         void 0 !== Om && am(Om.value)
-       }));
-       const rm = (0, bm.k)(em.v),
-         dm = xm.length > 1 && (rm || Am || Tm),
-         sm = Tm && xm.length < 2;
-       if ((0, Fm.c)(km, {
- ... (28 more removed lines; see GitHub link above)
+       const DU = (0, cU.useRef)(null);
+       return (0, cU.useLayoutEffect)((() => {
+         hU && DU.current && (0, np.k)(DU.current, hU)
+       }), [hU]), (0, fU.jsxs)("div", {
+         className: sU()("TouchKeyHit", `TouchSlot${aU}`, HU, {
+           HudPreviewGhost: dU.has(pU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L542-L556` → after: `L453-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L453-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L453-L468) · [Before (L542-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L542-L556)

```diff
-         children: [dm && (0, Dm.jsx)(Km.c, {
-           options: Gm,
-           value: Qm,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: mm => {
-             am(mm.value)
-           }
-         }), !dm && (0, Dm.jsx)(ym.d, {
-           options: Gm,
-           value: Qm,
-           padTabs: "2",
-           ariaLabel: um,
-           reselectable: Pm,
-           onChange: am
+         ...Kp(pU),
+         children: [hU && (0, fU.jsx)("div", {
+           ref: DU,
+           className: sU()("TouchKey", {
+             Labelled: hU.classList.contains("Labelled")
+           })
+         }), !hU && (0, fU.jsxs)("div", {
+           className: sU()("TouchKey", {
+             Labelled: void 0 !== XU
+           }),
+           children: [EU && (0, fU.jsx)(uU.d, {
+             name: EU
+           }), void 0 !== XU && (0, fU.jsx)("span", {
+             className: "TouchKeyLabel",
+             children: XU
+           })]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L558` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L470) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L558)

```diff
-       }), om)
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L569-L586` → after: `L475-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L475-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L475-L486) · [Before (L569-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L569-L586)

```diff
-         attached: xm = !0,
-         onWheel: Qm
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Xm = (0, am.useRef)(Qm);
-       Xm.current = Qm, (0, am.useEffect)((() => {
-         if (!xm) return;
-         const Qm = mm.current;
- 
-         function am(mm) {
-           var xm;
-           null === (xm = Xm.current) || void 0 === xm || xm.call(Xm), Math.abs(mm.deltaY) <= Math.abs(mm.deltaX) || Qm.scrollWidth <= Qm.clientWidth || (mm.preventDefault(), Qm.scrollLeft += mm.deltaY)
-         }
-         return Qm.addEventListener("wheel", am, {
-           passive: !1
-         }), () => {
-           Qm.removeEventListener("wheel", am)
- ... (2 more removed lines; see GitHub link above)
+         item: pU,
+         selected: aU
+       } = UU;
+       const EU = (0, cU.useRef)(null);
+       return (0, cU.useLayoutEffect)((() => {
+         EU.current && (0, np.k)(EU.current, pU)
+       }), [pU]), (0, fU.jsx)("div", {
+         ref: EU,
+         className: sU()("InvenItem", {
+           Selected: aU
+         })
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L588-L608` → after: `L488-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L488-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L488-L494) · [Before (L588-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L588-L608)

```diff
-   },
-   39539: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => nm,
-       h: () => gm,
-       l: () => Om,
-       m: () => Ym
-     });
-     var am = Qm(54),
-       Xm = Qm(63);
-     const Om = (0, am.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
-         },
- ... (5 more removed lines; see GitHub link above)
+     const Cp = {
+       emotes: "face-smile",
+       perspective: "video",
+       settings: "gear",
+       menuChat: "comment-dots",
+       social: "user-group"
+     };
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L612` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L498-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L498-L501) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L612)

```diff
-         children: xm
+         id: pU,
+         hidden: aU,
+         parked: EU,
+         unslotted: cU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L614-L615` → after: `L503-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L503-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L503-L522) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L614-L615)

```diff
-       const Qm = (0, am.useContext)(Om).page;
-       return null === Qm ? null : (0, Xm.createPortal)(xm, Qm)
+       return (0, fU.jsx)("div", {
+         className: sU()("TopRightIcon", hp.p[pU], {
+           HudPreviewGhost: aU.has(pU),
+           [sp.d]: void 0 !== EU,
+           [sp.h]: cU
+         }),
+         style: void 0 === EU ? void 0 : {
+           "--parked": EU
+         },
+         children: (0, fU.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...Kp(pU),
+           children: (0, fU.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, fU.jsx)(uU.d, {
+               name: Cp[pU]
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L619-L624` → after: `L526-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L526-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L526-L558) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L619-L624)

```diff
-       const xm = (0, am.useContext)(nm);
-       (0, am.useLayoutEffect)((() => {
-         if (mm) return xm((mm => mm + 1)), () => {
-           xm((mm => mm - 1))
-         }
-       }), [mm, xm])
+       let {
+         portraitPhone: pU,
+         hidden: aU,
+         moved: EU
+       } = UU;
+       const cU = [...FU.H].reverse(),
+         XU = cU.filter((UU => aU.has(UU) && !EU.has(UU))),
+         dU = (0, Mp.b)();
+       return (0, fU.jsx)("div", {
+         className: sU()("TopRightIcons TouchInGame", {
+           Column: pU
+         }),
+         children: cU.map((UU => {
+           const pU = XU.indexOf(UU);
+           return [(0, fU.jsx)(rp, {
+             id: UU,
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L636` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L563-L565) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L636)

```diff
-         icon: xm
+         social: pU,
+         hidden: aU,
+         moved: EU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L638-L645` → after: `L567-L3194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L567-L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L567-L3194) · [Before (L638-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L638-L645)

```diff
-       return "string" === typeof xm ? (0, Xm.jsx)(am.d, {
-         name: xm
-       }) : (0, Xm.jsx)(xm, {})
-     }
-   },
-   11161: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Om,
+       const cU = FU.W.filter((UU => pU || "social" !== UU)),
+         XU = cU.filter((UU => aU.has(UU) && !EU.has(UU)));
+       return (0, fU.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...Kp("menuRow"),
+         children: cU.map((UU => {
+           const pU = XU.indexOf(UU);
+           return (0, fU.jsxs)("div", {
+             className: sU()("SecondaryButton LeftMenuButton", hp.p[UU], {
+               HudPreviewGhost: aU.has(UU),
+               [sp.d]: pU >= 0
+             }),
+             style: pU < 0 ? void 0 : {
+               "--parked": pU
+             },
+             ...Kp(UU),
+ ... (2612 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L648-L657` → after: `L3197-L3199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3197-L3199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3197-L3199) · [Before (L648-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L648-L657)

```diff
-     var am = Qm(54);
-     const Xm = "data-tab-swipe-ignore",
-       Om = {
-         [Xm]: ""
-       },
-       nm = 60,
-       gm = 2.5,
-       Ym = 700,
-       cm = 24,
-       Km = `input, textarea, select, [contenteditable], [${Xm}]`;
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(1455);
```
