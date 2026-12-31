# Changed — Bundle Modifications Report (Part 130 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `130 / 210` (**338** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 129](part-129.md) · [Part 131 →](part-131.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16683-L16690` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L37-L39) · [Before (L16683-L16690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16683-L16690)

```diff
-       if ("taken" !== Qm.outcome) return Qm;
-       for (const am of um) {
-         const Qm = Dm(xm, am),
-           Xm = await Vm(mm, Qm);
-         if ("taken" !== Xm.outcome) return Xm
-       }
-       return {
-         outcome: "taken"
+       return "failed" === aU.kind ? aU : await (0, DU.saveShaderPack)(aU.stored, pU) ? ((0, sU.d)(), (0, hU.noteShaderPackPresetV2Changed)(), aU) : {
+         kind: "failed",
+         reason: "save"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16693-L16705` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L42-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L42-L78) · [Before (L16693-L16705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16693-L16705)

```diff
-   },
-   39648: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => gm,
-       g: () => Om,
-       i: () => nm
-     });
-     var am = Qm(39530);
-     let Xm = null;
- 
-     function Om(mm) {
-       Xm = null === mm ? null : {
-         ...mm
+     async function nU(UU, pU) {
+       const aU = await MU(UU);
+       if (null === aU) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: XU,
+         keepCircleShadows: dU
+       } = aU;
+       if (!(0, HU.j)(XU)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const sU = (0, cU.u)(aU.files);
+       if ("string" === typeof sU) return console.error(`A listed shader pack breaks the pack rules: ${sU}`), {
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16708-L16712` → after: `L81-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L81-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L81-L96) · [Before (L16708-L16712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16708-L16712)

```diff
- 
-     function nm(mm) {
-       return null === Xm ? mm : {
-         horizontal: Math.min(mm.horizontal, Xm.horizontal),
-         vertical: Math.min(mm.vertical, Xm.vertical)
+     async function MU(UU) {
+       let {
+         packId: pU,
+         sourceHash: aU
+       } = UU;
+       try {
+         const UU = await fetch(`${XU.clientSideServerUrls.s3Url}/${(0,EU.Q)(pU,aU)}`, {
+           headers: {
+             Accept: "application/json"
+           }
+         });
+         if (!UU.ok) return console.error(`Failed to download shader pack ${pU} (${UU.status})`), null;
+         const cU = await UU.json();
+         return "object" !== typeof cU || null === cU ? (console.error(`Shader pack ${pU}'s source isn't an object`), null) : cU
+       } catch (cU) {
+         return console.error(`Failed to download shader pack ${pU}`, cU), null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16721` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L100) · [Before (L16721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16721)

```diff
-   39644: (mm, xm, Qm) => {
+   11237: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16723-L16724` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L102-L103) · [Before (L16723-L16724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16723-L16724)

```diff
-       c: () => gm,
-       d: () => Ym
+       e: () => dU,
+       shaderPackTextures: () => HU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16726-L16729` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L105-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L105-L107) · [Before (L16726-L16729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16726-L16729)

```diff
-     var am = Qm(16);
-     const Xm = 24,
-       Om = "farNametags",
-       nm = 1e5;
+     var EU = aU(8907);
+     let cU = null,
+       XU = null;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16732-L16733` → after: `L110-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L110-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L110-L117) · [Before (L16732-L16733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16732-L16733)

```diff
-       var mm;
-       return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: pU,
+           textureNameToIndex: aU,
+           textureAnimationData: XU
+         } = UU;
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
+       })), XU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16737-L16753` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L121) · [Before (L16737-L16753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16737-L16753)

```diff
-       var mm;
-       return null !== (mm = function() {
-         const mm = new URLSearchParams(window.location.search).get(Om),
-           xm = null === mm || "" === mm ? NaN : Number(mm);
-         return Number.isFinite(xm) && xm >= 0 ? Math.min(xm, nm) : null
-       }()) && void 0 !== mm ? mm : gm() ? 0 : Xm
-     }
-   },
-   10431: (mm, xm, Qm) => {
-     function am(mm) {
-       let xm = Om[mm];
-       const Qm = mm.split(" ");
-       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
-         const mm = Qm.join(" "),
-           am = Xm[mm];
-         am && (xm = am)
- ... (1 more removed lines; see GitHub link above)
+       if (null === cU) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16950` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L125) · [Before (L16950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16950)

```diff
-   10667: (mm, xm, Qm) => {
+   11252: (UU, pU, aU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16952-L16953` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L127-L129) · [Before (L16952-L16953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16952-L16953)

```diff
-       d: () => Xm,
-       f: () => nm
+       b: () => DU,
+       e: () => nU,
+       g: () => vU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16955-L17135` → after: `L131-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L131-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L131-L137) · [Before (L16955-L17135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L16955-L17135)

```diff
-     const am = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (165 more removed lines; see GitHub link above)
+     var EU = aU(6620),
+       cU = aU(11259),
+       XU = aU(11263),
+       dU = aU(11237),
+       HU = aU(829);
+     const sU = 100,
+       hU = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17138-L17173` → after: `L140-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L140-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L140-L150) · [Before (L17138-L17173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17138-L17173)

```diff
-       let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof mm) {
-         if (!Number.isFinite(mm)) return "0";
-         if (Math.abs(mm) < 100) {
-           const xm = mm < 0 ? "-" : "",
-             Qm = Math.abs(mm);
-           return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         xm = BigInt(Math.floor(mm))
-       } else xm = mm;
-       const Xm = xm < 0n ? -xm : xm,
-         Om = xm < 0n ? "-" : "",
-         nm = Xm.toString();
-       if (nm.length <= Qm) return `${Om}${nm}`;
-       const gm = 3 * Math.floor((nm.length - 1) / 3);
-       if (gm < 3) return `${Om}${nm}`;
- ... (20 more removed lines; see GitHub link above)
+       var pU;
+       const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
+         EU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && hU.some((pU => UU.message.includes(pU))) && aU.some((pU => pU.file === UU.file && pU.line === UU.line))));
+       return EU ? {
+         forWarnings: EU,
+         errors: aU,
+         warnings: []
+       } : {
+         forWarnings: EU,
+         errors: UU.errors,
+         warnings: aU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17204-L17205` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L154-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L154-L156) · [Before (L17204-L17205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17204-L17205)

```diff
-     function Xm(mm) {
-       return [Math.max(am.g.maxChunkHorizAddDistance, mm[0]), Math.max(am.g.maxChunkVertAddDistance, mm[1])]
+     function vU(UU, pU, aU) {
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
+       return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17207-L17226` → after: `L158-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L158-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L158-L176) · [Before (L17207-L17226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17207-L17226)

```diff
-   },
-   10417: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Dm,
-       c: () => um,
-       g: () => bm,
-       h: () => ym,
-       k: () => em
-     });
-     var am = Qm(10422),
-       Xm = Qm(10439),
-       Om = Qm(10431),
-       nm = Qm(123);
-     const gm = new Set(["Air", "Unloaded", "temp"]),
-       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       cm = new Set(am.f);
- ... (4 more removed lines; see GitHub link above)
+     async function AU(UU, pU, aU, cU) {
+       if (pU.errors.length > 0) return MU(UU, pU.errors, pU);
+       const XU = await KU(cU);
+       if (!XU) return null;
+       if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
+       const dU = await VU(XU);
+       if (!dU) return null;
+       let HU = !1;
+       dU.lost.then((() => {
+         HU = !0
+       }));
+       try {
+         const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
+         return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
+       } catch (sU) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", sU), null
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17228-L17230` → after: `L178-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L178-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L178-L192) · [Before (L17228-L17230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17228-L17230)

```diff
- 
-     function ym(mm) {
-       return cm.has(mm)
+     async function nU(UU, pU) {
+       var aU, EU;
+       let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
+       if (!(0, XU.shaderPackNeedsCheck)(UU, pU) || (0, XU.isOtherApiVersion)(UU) || null !== (aU = UU.validation) && void 0 !== aU && aU.failedInGame) return UU;
+       const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
+       if (!hU) return UU;
+       const DU = !1 === (null === (EU = UU.validation) || void 0 === EU ? void 0 : EU.ok) && !UU.validation.fromRecheck,
+         vU = {
+           ...UU,
+           validation: DU ? hU : {
+             ...hU,
+             fromRecheck: !0
+           }
+         };
+       return await (0, XU.replaceShaderPack)(UU, vU, pU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), vU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17233-L17234` → after: `L195-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L195-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L195-L203) · [Before (L17233-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17233-L17234)

```diff
-     function em(mm) {
-       return Km(mm) || ym(mm)
+     function MU(UU, pU, aU) {
+       return {
+         headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === pU.length,
+         errors: pU.slice(0, sU),
+         moreErrors: Math.max(0, pU.length - sU),
+         offInStrict: aU.offInStrict,
+         warnings: aU.warnings
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17239` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L207) · [Before (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17239)

```diff
-       return Fm.includes(mm)
+       return (0, HU.d)(UU, "validate the shader pack")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17241-L17244` → after: `L209-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L209-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L209-L214) · [Before (L17241-L17244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17241-L17244)

```diff
-     let Vm = null;
- 
-     function Dm() {
-       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
+     async function VU(UU) {
+       try {
+         return await UU.requestDevice()
+       } catch (pU) {
+         return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17246-L17249` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L216-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L216-L232) · [Before (L17246-L17249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17246-L17249)

```diff
- 
-     function um(mm) {
-       var xm, Qm;
-       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17252-L17260` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L235) · [Before (L17252-L17260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17252-L17260)

```diff
-   10422: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => am,
-       f: () => Xm
-     });
-     const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10575: (mm, xm, Qm) => {
+   8907: (UU, pU, aU) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17262-L17277` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L237) · [Before (L17262-L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17262-L17277)

```diff
-       e: () => Xm,
-       i: () => Om
-     });
-     var am = Qm(10480);
-     const Xm = "Air",
-       Om = new am.g(Xm, 0, "", (0, am.n)(""))
-   },
-   39912: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => am
-     });
-     const am = 10
-   },
-   39719: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => am,
+       B: () => nU,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17293-L17318` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L241) · [Before (L17293-L17318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17293-L17318)

```diff
-       m: () => Xm,
-       o: () => gm,
-       q: () => nm,
-       s: () => Km,
-       v: () => cm,
-       w: () => ym
-     });
-     var am = Qm(39719);
-     const Xm = "/v1/part",
-       Om = "/v1/finish",
-       nm = "/v1/release",
-       gm = "/v1/relay",
-       Ym = am.b,
-       cm = 6e4,
-       Km = 15e3;
- 
- ... (10 more removed lines; see GitHub link above)
+       k: () => VU,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17320-L17321` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L243) · [Before (L17320-L17321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17320-L17321)

```diff
-       n: () => ym,
-       o: () => Xm,
+       m: () => cU,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17323-L17324` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L245) · [Before (L17323-L17324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17323-L17324)

```diff
-       r: () => cm,
-       v: () => Km,
+       u: () => DU,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17344` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L281) · [Before (L17344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17344)

```diff
-         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         if ("string" !== typeof EU) return `${aU} isn't text.`;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17350-L17365` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L287) · [Before (L17350-L17365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17350-L17365)

```diff
-       return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
-         function(mm) {
-           if (0 === mm.length) return "The pack has no .wgsl files.";
-           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
-           const xm = new Set;
-           for (const {
-               path: Qm
-             }
-             of mm) {
-             const mm = Fm(Qm);
-             if (null !== mm) return mm;
-             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
-             xm.add(Qm)
-           }
-           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
-         }(xm) ?? xm
+       return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17389-L17392` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L311-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L311-L314) · [Before (L17389-L17392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17389-L17392)

```diff
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+       if (UU.length > sU) return `A file path is over ${sU} characters.`;
+       if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+       return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L17425` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/164.js#L347) · [Before (L17425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/164.js#L17425)

```diff
-           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+           return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 168, 207];
+ export const ids = [165, 167, 208, 209, 212];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8753: (mm, xm, Qm) => {
+   8898: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L6)

```diff
-       d: () => am.j,
+       c: () => EU.i,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L8)

```diff
-       j: () => am.o
+       j: () => EU.m
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L10)

```diff
-     var am = Qm(8762);
+     var EU = aU(8907);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L16-L19` → after: `L16-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L16-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L16-L34) · [Before (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L16-L19)

```diff
-   44316: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Fm,
-       installListedShaderPack: () => em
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L21-L31` → after: `L36-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L36-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L36-L130) · [Before (L21-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L21-L31)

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
+ ... (79 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L33-L34` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L132-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L132-L133) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L33-L34)

```diff
-         kind: "failed",
-         reason: "compiler"
+         kind: "none",
+         reason: "nothingStored"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L36-L60` → after: `L135-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L135-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L135-L145) · [Before (L36-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L36-L60)

```diff
-       const Qm = await Fm(mm, xm);
-       return "failed" === Qm.kind ? Qm : await (0, Km.saveShaderPack)(Qm.stored, xm) ? ((0, Ym.e)(), (0, cm.noteShaderPackPresetV2Changed)(), Qm) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function Fm(mm, xm) {
-       const Qm = await async function(mm) {
-         let {
-           packId: xm,
-           sourceHash: Qm
-         } = mm;
-         try {
-           const mm = await fetch(`${Om.clientSideServerUrls.s3Url}/${(0,am.T)(xm,Qm)}`, {
-             headers: {
-               Accept: "application/json"
- ... (9 more removed lines; see GitHub link above)
+       if ((0, dU.k)(UU)) return {
+         kind: "active"
+       };
+       if (ZU(UU)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L62-L63` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L147-L148) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L62-L63)

```diff
-         kind: "failed",
-         reason: "download"
+         kind: "none",
+         reason: "noCompiler"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L65-L96` → after: `L150-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L150-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L150-L189) · [Before (L65-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L65-L96)

```diff
-       const {
-         apiVersion: nm,
-         keepCircleShadows: Ym
-       } = Qm;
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
- ... (16 more removed lines; see GitHub link above)
+       const EU = zU(UU, pU);
+       return !EU && UU.validation.ok ? {
+         kind: "active"
+       } : void 0 !== UU.preset ? {
+         kind: "none",
+         reason: "presetOff"
+       } : {
+         kind: "blocked",
+         messageKey: EU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+       }
+     }
+ 
+     function ZU(UU) {
+       return !(0, cU.j)(UU.manifest.apiVersion)
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L99` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L192) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L99)

```diff
-   11074: (mm, xm, Qm) => {
+   11270: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L104` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L210) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L104)

```diff
-     var am = Qm(8762);
+     var EU = aU(8907);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L109` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L215) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L109)

```diff
-       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L115` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L221) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L115)

```diff
-         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L124` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L230) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L124)

```diff
-   11082: (mm, xm, Qm) => {
+   8907: (UU, pU, aU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L126` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L232-L233) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L126)

```diff
-       c: () => Km,
+       B: () => nU,
+       d: () => HU,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L128-L236` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L235-L236) · [Before (L128-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L128-L236)

```diff
-       g: () => ym
-     });
-     var am = Qm(6520),
-       Xm = Qm(11086),
-       Om = Qm(11093),
-       nm = Qm(11074),
-       gm = Qm(774);
-     const Ym = 100,
-       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Km(mm) {
-       var xm;
-       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
-         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
-       return am ? {
-         forWarnings: am,
- ... (93 more removed lines; see GitHub link above)
+       i: () => EU,
+       k: () => VU,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L238-L239` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L238) · [Before (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L238-L239)

```diff
-       n: () => ym,
-       o: () => Xm,
+       m: () => cU,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L241-L242` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L240) · [Before (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L241-L242)

```diff
-       r: () => cm,
-       v: () => Km,
+       u: () => DU,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L262` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L276) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L262)

```diff
-         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         if ("string" !== typeof EU) return `${aU} isn't text.`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L268-L283` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L282) · [Before (L268-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L268-L283)

```diff
-       return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
-         function(mm) {
-           if (0 === mm.length) return "The pack has no .wgsl files.";
-           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
-           const xm = new Set;
-           for (const {
-               path: Qm
-             }
-             of mm) {
-             const mm = Fm(Qm);
-             if (null !== mm) return mm;
-             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
-             xm.add(Qm)
-           }
-           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
-         }(xm) ?? xm
+       return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L307-L310` → after: `L306-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L306-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L306-L309) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L307-L310)

```diff
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+       if (UU.length > sU) return `A file path is over ${sU} characters.`;
+       if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+       return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L343` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/165.js#L342) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/165.js#L343)

```diff
-           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+           return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 168, 207, 208, 211];
+ export const ids = [166, 167, 208];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   8753: (mm, xm, Qm) => {
+   8898: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L6)

```diff
-       d: () => am.j,
+       c: () => EU.i,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L10)

```diff
-       j: () => am.o
-     });
-     var am = Qm(8762);
+       j: () => EU.m
+     });
+     var EU = aU(8907);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L16)

```diff
-   11093: (mm, xm, Qm) => {
+   43220: (UU, pU, aU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L86` → after: `L18-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L18-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L70) · [Before (L18-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L86)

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
- ... (53 more removed lines; see GitHub link above)
+       ShaderPackPage: () => nU,
+       harnessShaderPackMode: () => bU,
+       setHarnessUrlShaderPack: () => VU,
+       shaderPackPage: () => KU
+     });
+     var EU = aU(106),
+       cU = (aU(6598), aU(6620)),
+       XU = aU(6604),
+       dU = (aU(8898), aU(6593)),
+       HU = aU(1135),
+       sU = aU(11270),
+       hU = aU(6586),
+       DU = aU(6617);
+     aU(11237);
+     const vU = {
+         status: "active",
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L88-L90` → after: `L72-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L72-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L72-L129) · [Before (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L88-L90)

```diff
-         const Qm = null !== (xm = await Om.e.getItem(ym)) && void 0 !== xm ? xm : null;
-         return null !== Qm && await km(Qm, mm) ? (await Om.e.removeItem(ym), Qm) : null
-       }))
+         return "none" === (null === (UU = this.resolved) || void 0 === UU ? void 0 : UU.status)
+       }
+       presetLabel(UU) {
+         var pU, aU;
+         return UU && "active" === (null === (pU = this.resolved) || void 0 === pU ? void 0 : pU.status) ? null !== (aU = this.resolved.pack.preset) && void 0 !== aU ? aU : "custom" : "none"
+       }
+       block(UU) {
+         this.resolved = {
+           status: "blocked",
+           messageKey: UU,
+           variants: null
+         }, this.pagePack = Promise.resolve(this.resolved)
+       }
+       loadOnce() {
+         if (null === this.pagePack) {
+           const UU = this.read().catch((UU => (console.error("Failed to load the shader pack", UU), AU))).then((pU => (this.pagePack === UU && (this.resolved = pU), pU)));
+ ... (42 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L93-L95` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L132-L142) · [Before (L93-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L93-L95)

```diff
-       var mm;
-       return null !== (mm = await Om.e.getItem(ym)) && void 0 !== mm ? mm : null
-     }
+       if (!(0, dU.o)(EU.featureFlags.settings.canUseShaderPacks)) return null;
+       try {
+         const UU = await (0, sU.e)(!0);
+         return UU || (0, HU.f)("none"), await (0, DU.startShaderPackPresetV2)(UU), UU
+       } catch (UU) {
+         return console.error("Failed to read the stored shader pack", UU), (0, HU.f)(null), null
+       }
+     }
+     const KU = new nU;
+ 
+     function VU(UU, pU) {}
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L98-L189` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L145) · [Before (L98-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L98-L189)

```diff
-       return Dm((async () => {
-         await Om.e.removeItem(ym)
-       }))
-     }
- 
-     function Zm(mm, xm, Qm) {
-       return Dm((async () => JSON.stringify(await (0, cm.d)()) === JSON.stringify(mm) && (null === xm ? (await om(), !0) : km(xm, Qm))))
-     }
-     async function km(mm, xm) {
-       const Qm = await Om.e.setItem(cm.b, mm);
-       return Qm && Nm(mm, xm), Qm
-     }
-     async function om() {
-       await Om.e.removeItem(cm.b), (0, gm.k)(null)
-     }
- 
- ... (76 more removed lines; see GitHub link above)
+       return null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L192` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L148) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L192)

```diff
-   11097: (mm, xm, Qm) => {
+   11270: (UU, pU, aU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L194-L197` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L150-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L150-L153) · [Before (L194-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L194-L197)

```diff
-       b: () => Xm,
-       d: () => Om
-     });
-     var am = Qm(32);
+       c: () => cU,
+       e: () => XU
+     });
+     var EU = aU(43);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L202` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L158) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L202)

```diff
-       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
+       return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L205` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L161) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L205)

```diff
-   11074: (mm, xm, Qm) => {
+   11237: (UU, pU, aU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L207` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L163) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L207)

```diff
-       c: () => nm,
+       e: () => dU,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L210` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L166) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L210)

```diff
-     var am = Qm(8762);
+     var EU = aU(8907);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L215` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L171) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L215)

```diff
-       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L221` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L177) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L221)

```diff
-         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L230` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L186) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L230)

```diff
-   8762: (mm, xm, Qm) => {
+   8907: (UU, pU, aU) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L233-L234` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L191-L192) · [Before (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L233-L234)

```diff
-       h: () => nm,
-       j: () => am,
+       i: () => EU,
+       k: () => VU,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L236-L237` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L194) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L236-L237)

```diff
-       n: () => ym,
-       o: () => Xm,
+       m: () => cU,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L239-L240` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L196) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L239-L240)

```diff
-       r: () => cm,
-       v: () => Km,
+       u: () => DU,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L260` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L232) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L260)

```diff
-         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         if ("string" !== typeof EU) return `${aU} isn't text.`;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L266-L281` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L238) · [Before (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L266-L281)

```diff
-       return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
-         function(mm) {
-           if (0 === mm.length) return "The pack has no .wgsl files.";
-           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
-           const xm = new Set;
-           for (const {
-               path: Qm
-             }
-             of mm) {
-             const mm = Fm(Qm);
-             if (null !== mm) return mm;
-             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
-             xm.add(Qm)
-           }
-           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
-         }(xm) ?? xm
+       return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L305-L308` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L262-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L262-L265) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L305-L308)

```diff
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+       if (UU.length > sU) return `A file path is over ${sU} characters.`;
+       if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+       return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L341` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/166.js#L298) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/166.js#L341)

```diff
-           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+           return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 168, 207];
+ export const ids = [167, 208];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   8753: (mm, xm, Qm) => {
+   11237: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L6-L163` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L6) · [Before (L6-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L6-L163)

```diff
-       d: () => am.j,
-       f: () => Xm,
-       j: () => am.o
-     });
-     var am = Qm(8762);
-     const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
-       strict: mm,
-       program: xm
-     })))))
-   },
-   42585: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       ShaderPackPage: () => Fm,
-       harnessShaderPackMode: () => um,
-       setHarnessUrlShaderPack: () => Dm,
-       shaderPackPage: () => Vm
- ... (142 more removed lines; see GitHub link above)
+       e: () => dU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L166` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L9) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L166)

```diff
-     var am = Qm(8762);
+     var EU = aU(8907);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L171` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L14) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L171)

```diff
-       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+       return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L177` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L20) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L177)

```diff
-         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+         return cU ??= (0, EU.k)(aU, XU, pU), cU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L186` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L29) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L186)

```diff
-   8762: (mm, xm, Qm) => {
+   8907: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L189-L190` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L34-L35) · [Before (L189-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L189-L190)

```diff
-       h: () => nm,
-       j: () => am,
+       i: () => EU,
+       k: () => VU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L192-L193` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L37) · [Before (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L192-L193)

```diff
-       n: () => ym,
-       o: () => Xm,
+       m: () => cU,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L195-L196` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L39) · [Before (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L195-L196)

```diff
-       r: () => cm,
-       v: () => Km,
+       u: () => DU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L216` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L75) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L216)

```diff
-         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         if ("string" !== typeof EU) return `${aU} isn't text.`;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L222-L237` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L81) · [Before (L222-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L222-L237)

```diff
-       return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
-         function(mm) {
-           if (0 === mm.length) return "The pack has no .wgsl files.";
-           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
-           const xm = new Set;
-           for (const {
-               path: Qm
-             }
-             of mm) {
-             const mm = Fm(Qm);
-             if (null !== mm) return mm;
-             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
-             xm.add(Qm)
-           }
-           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
-         }(xm) ?? xm
+       return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L261-L264` → after: `L105-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L105-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L105-L108) · [Before (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L261-L264)

```diff
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+       if (UU.length > sU) return `A file path is over ${sU} characters.`;
+       if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+       return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L297` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/167.js#L141) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/167.js#L297)

```diff
-           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+           return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L2)

```diff
- export const ids = [168, 207];
+ export const ids = [168];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L7` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L5-L13) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L7)

```diff
-   11074: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm,
-       shaderPackTextures: () => gm
+   10335: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       Graph: () => yU,
+       debug: () => eE,
+       default: () => tE,
+       graphlib: () => dU,
+       layout: () => nE,
+       util: () => QE,
+       version: () => bp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L9-L11` → after: `L15-L1453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L15-L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L15-L1453) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L11)

```diff
-     var am = Qm(8762);
-     let Xm = null,
-       Om = null;
+     var EU = Object.defineProperty,
+       cU = (UU, pU, aU) => pU in UU ? EU(UU, pU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: aU
+       }) : UU[pU] = aU,
+       XU = (UU, pU, aU) => cU(UU, "symbol" != typeof pU ? pU + "" : pU, aU),
+       dU = {};
+     ((UU, pU) => {
+       for (var aU in pU) EU(UU, aU, {
+         get: pU[aU],
+         enumerable: !0
+       })
+     })(dU, {
+       Graph: () => yU,
+ ... (1423 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L13-L21` → after: `L1455-L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1455-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1455-L1457) · [Before (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L13-L21)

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
+     function Wa(UU) {
+       let pU = UU.width;
+       UU.width = UU.height, UU.height = pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L24-L26` → after: `L1460-L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1460-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1460-L1465) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L24-L26)

```diff
-     function gm() {
-       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return Xm
+     function qa(UU) {
+       UU.nodes().forEach((pU => la(UU.node(pU)))), UU.edges().forEach((pU => {
+         var aU;
+         let EU = UU.edge(pU);
+         null == (aU = EU.points) || aU.forEach(la), Object.hasOwn(EU, "y") && la(EU)
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L45` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1469) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L45)

```diff
-       return mm === am
+       UU.y = -UU.y
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L49` → after: `L1473-L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1473-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1473-L1477) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L49)

```diff
-       return [...mm.features]
+       UU.nodes().forEach((pU => Fa(UU.node(pU)))), UU.edges().forEach((pU => {
+         var aU;
+         let EU = UU.edge(pU);
+         null == (aU = EU.points) || aU.forEach(Fa), Object.hasOwn(EU, "x") && Fa(EU)
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L56-L63` → after: `L1481-L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1481-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1481-L1495) · [Before (L56-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L56-L63)

```diff
-       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
-       const xm = [];
-       for (const [Qm, am] of Object.entries(mm)) {
-         if ("string" !== typeof am) return `${Qm} isn't text.`;
-         xm.push({
-           path: Qm,
-           source: am
-         })
+       let pU = UU.x;
+       UU.x = UU.y, UU.y = pU
+     }
+ 
+     function Pa(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         aU = {},
+         EU = UU.nodes().filter((pU => !UU.children(pU).length)),
+         cU = EU.map((pU => UU.node(pU).rank)),
+         XU = vp(cp(Math.max, cU) + 1).map((() => []));
+ 
+       function dU(aU, EU) {
+         let cU = UU.node(aU),
+           XU = UU.node(EU);
+         return Vp(pU, cU, XU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L65-L71` → after: `L1497-L1549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1497-L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1497-L1549) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L65-L71)

```diff
-       return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
-         function(mm) {
-           if (0 === mm.length) return "The pack has no .wgsl files.";
-           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
-           const xm = new Set;
-           for (const {
-               path: Qm
+       return EU.sort(((pU, aU) => UU.node(pU).rank - UU.node(aU).rank)).forEach((function pU(EU) {
+         if (aU[EU]) return;
+         aU[EU] = !0;
+         let cU = UU.node(EU);
+         XU[cU.rank].push(EU);
+         let HU = UU.successors(EU);
+         HU && [...HU].sort(((UU, pU) => dU(UU, pU))).forEach(pU)
+       })), XU
+     }
+ 
+     function Ia(UU, pU) {
+       let aU = 0;
+       for (let EU = 1; EU < pU.length; ++EU) aU += Za(UU, pU[EU - 1], pU[EU]);
+       return aU
+     }
+ 
+ ... (37 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L73-L77` → after: `L1551-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1551-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1551-L1558) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L73-L77)

```diff
-             of mm) {
-             const mm = Fm(Qm);
-             if (null !== mm) return mm;
-             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
-             xm.add(Qm)
+           }), {
+             sum: 0,
+             weight: 0
+           });
+           return {
+             v: pU,
+             barycenter: EU.sum / EU.weight,
+             weight: EU.weight
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L79-L80` → after: `L1560-L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1560-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1560-L1579) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L79-L80)

```diff
-           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
-         }(xm) ?? xm
+         }
+       }))
+     }
+ 
+     function za(UU, pU) {
+       let aU = {};
+       return UU.forEach(((UU, pU) => {
+         let EU = {
+           indegree: 0,
+           in: [],
+           out: [],
+           vs: [UU.v],
+           i: pU
+         };
+         void 0 !== UU.barycenter && (EU.barycenter = UU.barycenter, EU.weight = UU.weight), aU[UU.v] = EU
+       })), pU.edges().forEach((UU => {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L84-L85` → after: `L1583-L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1583-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1583-L1638) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L84-L85)

```diff
-       const xm = {};
-       for (const Qm of mm) xm[Qm.path] = Qm.source;
+       let pU = [];
+ 
+       function aU(UU) {
+         return pU => {
+           pU.merged || (void 0 === pU.barycenter || void 0 === UU.barycenter || pU.barycenter >= UU.barycenter) && ua(UU, pU)
+         }
+       }
+ 
+       function EU(pU) {
+         return aU => {
+           aU.in.push(pU), 0 === --aU.indegree && UU.push(aU)
+         }
+       }
+       for (; UU.length;) {
+         let cU = UU.pop();
+         pU.push(cU), cU.in.reverse().forEach(aU(cU)), cU.out.forEach(EU(cU))
+ ... (40 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L90` → after: `L1719-L1721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1719-L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1719-L1721) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L90)

```diff
-       return mm < xm ? -1 : mm > xm ? 1 : 0
+       UU.forEach((UU => {
+         UU.vs = UU.vs.flatMap((UU => pU[UU] ? pU[UU].vs : UU))
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L93-L97` → after: `L1724-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1724-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1724-L1752) · [Before (L93-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L93-L97)

```diff
-     function em(mm) {
-       const xm = new TextEncoder;
-       let Qm = 0;
-       for (const {
-           source: am
+     function ia(UU, pU) {
+       void 0 !== UU.barycenter ? (UU.barycenter = (UU.barycenter * UU.weight + pU.barycenter * pU.weight) / (UU.weight + pU.weight), UU.weight += pU.weight) : (UU.barycenter = pU.barycenter, UU.weight = pU.weight)
+     }
+ 
+     function ja(UU, pU, aU, EU) {
+       EU || (EU = UU.nodes());
+       let cU = ea(UU),
+         XU = new yU({
+           compound: !0
+         }).setGraph({
+           root: cU
+         }).setDefaultNodeLabel((pU => UU.node(pU)));
+       return EU.forEach((EU => {
+         let dU = UU.node(EU),
+           HU = UU.parent(EU);
+         if (dU.rank === pU || dU.minRank <= pU && pU <= dU.maxRank) {
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L99` → after: `L1754-L1759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1754-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1754-L1759) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L99)

```diff
-         of mm) Qm += xm.encode(am).byteLength;
+       })), XU
+     }
+ 
+     function ea(UU) {
+       let pU;
+       for (; UU.hasNode(pU = Dp("_root")););
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L104-L107` → after: `L1775-L1819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1775-L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1775-L1819) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L104-L107)

```diff
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof pU.customOrder) return void pU.customOrder(UU, ta);
+       let EU = Xp(UU),
+         cU = Ja(UU, vp(1, EU + 1), "inEdges"),
+         XU = Ja(UU, vp(EU - 1, -1, -1), "outEdges"),
+         dU = Pa(UU, aU);
+       if (ka(UU, dU), pU.disableOptimalOrderHeuristic) return;
+       let HU, sU = Number.POSITIVE_INFINITY,
+         hU = pU.constraints || [];
+       for (let DU = 0, vU = 0; vU < 4; ++DU, ++vU) {
+         ya(DU % 2 ? cU : XU, DU % 4 >= 2, hU, aU), dU = wU(UU);
+         let pU = Ia(UU, dU);
+         pU < sU ? (vU = 0, HU = Object.assign({}, dU), sU = pU) : pU === sU && (HU = structuredClone(dU))
+       }
+       ka(UU, HU)
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L112-L119` → after: `L1823-L2076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1823-L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L1823-L2076) · [Before (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L112-L119)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const am = new Map;
-       xm.forEach(((mm, xm) => {
-         let {
-           numAnimStates: Qm,
-           animStartIdx: Xm
-         } = mm;
-         for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
+       Object.values(pU).forEach((pU => pU.forEach(((pU, aU) => UU.node(pU).order = aU))))
+     }
+ 
+     function oa(UU, pU) {
+       let aU = {};
+       return pU.length && pU.reduce((function(pU, EU) {
+         let cU = 0,
+           XU = 0,
+           dU = pU.length,
+           HU = EU[EU.length - 1];
+         return EU.forEach(((pU, sU) => {
+           let hU = ma(UU, pU),
+             DU = hU ? UU.node(hU).order : dU;
+           (hU || pU === HU) && (EU.slice(XU, sU + 1).forEach((pU => {
+             let EU = UU.predecessors(pU);
+             EU && EU.forEach((EU => {
+ ... (238 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L121-L140` → after: `L2078-L2226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2078-L2226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2078-L2226) · [Before (L121-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L121-L140)

```diff
-       const Xm = Object.entries(mm),
-         Om = new Map;
-       for (const [Vm, Dm] of Xm) {
-         const mm = bm.exec(Vm);
-         "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
-       }
-       const nm = mm => {
-           const xm = bm.exec(mm);
-           return xm && Om.has(xm[1]) ? {
-             root: xm[1],
-             rotation: Number(xm[2]) - 1
-           } : null
-         },
-         gm = new Set(Xm.map((mm => {
-           let [xm] = mm;
-           return nm(xm)?.root ?? xm
- ... (4 more removed lines; see GitHub link above)
+       let dU = EE(UU, XU);
+       return cE(XU, dU), XE(XU, UU.graph().align)
+     }
+ 
+     function HE(UU, pU, aU) {
+       return (EU, cU, XU) => {
+         let dU, HU = EU.node(cU),
+           sU = EU.node(XU),
+           hU = 0;
+         if (hU += HU.width / 2, Object.hasOwn(HU, "labelpos")) switch (HU.labelpos.toLowerCase()) {
+           case "l":
+             dU = -HU.width / 2;
+             break;
+           case "r":
+             dU = HU.width / 2
+         }
+ ... (133 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L143-L154` → after: `L2229-L2233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2229-L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2229-L2233) · [Before (L143-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L143-L154)

```diff
-       for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
-       const Km = Xm.reduce(((mm, xm) => {
-           let [, Qm] = xm;
-           return Math.max(mm, Qm + 1)
-         }), 0),
-         ym = Array.from({
-           length: Km
-         }, ((mm, xm) => ({
-           id: xm + 1,
-           rotation: 0
-         }))),
-         em = new Map,
+       cU.forEach((pU => {
+         let aU = UU.node(pU);
+         aU && aU.rankdir && XU[pU] && sU.set(pU, (UU.children(pU) || []).filter((UU => UU !== pU)))
+       }));
+       let hU = new Set([...sU.values()].flat()),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L156-L180` → after: `L2235-L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2235-L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2235-L2260) · [Before (L156-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L156-L180)

```diff
-       for (const [bm, Vm] of Xm) {
-         const mm = nm(bm),
-           xm = am.get(Vm);
-         if (void 0 !== xm) {
-           const Qm = cm.get(xm);
-           Fm.set(bm, {
-             name: bm,
-             texture: Qm,
-             kind: "frame"
-           }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
-             name: mm.root,
-             texture: Qm,
-             kind: "frame"
-           });
-           continue
-         }
- ... (9 more removed lines; see GitHub link above)
+       sU.forEach(((UU, pU) => {
+         hU.has(pU) || DU.set(pU, HU(pU))
+       }));
+       let vU = new Set([...DU.values()].flat()),
+         AU = UU => {
+           for (let [pU, aU] of DU)
+             if (aU.includes(UU)) return pU;
+           return UU
+         },
+         nU = [];
+       UU.edges().forEach((pU => {
+         (vU.has(pU.v) || vU.has(pU.w)) && nU.push({
+           edge: pU,
+           label: UU.edge(pU)
+         })
+       }));
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L182-L188` → after: `L2262-L2371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2262-L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2262-L2371) · [Before (L182-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L182-L188)

```diff
-             rotation: mm.rotation
-           }, em.set(Qm, xm), Fm.set(bm, {
-             name: bm,
-             texture: Qm,
-             kind: "rotation"
-           })
-         } else em.set(Qm, Vm + 1)
+             node: aU,
+             parent: MU.get(pU)
+           }), UU.removeNode(pU))
+         }));
+         let HU = nU.filter((UU => {
+             let {
+               edge: aU
+             } = UU;
+             return pU.includes(aU.v) || pU.includes(aU.w)
+           })),
+           sU = XU[aU];
+         EU && (dU.push({
+           clusterId: aU,
+           subgraph: EU._dagreClusterSubgraph,
+           bounds: sU,
+           children: pU,
+ ... (94 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L190-L193` → after: `L2373-L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2373-L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2373-L2485) · [Before (L190-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L190-L193)

```diff
-       for (const bm of em.keys()) Fm.delete(bm);
-       for (const [bm, Vm] of Qm) {
-         const mm = em.get(Vm);
-         void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
+     }
+ 
+     function bE(UU, pU) {
+       UU.nodes().forEach((aU => {
+         let EU = UU.node(aU),
+           cU = pU.node(aU);
+         EU && (EU.x = cU.x, EU.y = cU.y, EU.order = cU.order, EU.rank = cU.rank, pU.children(aU).length && (EU.width = cU.width, EU.height = cU.height))
+       })), UU.edges().forEach((aU => {
+         let EU = UU.edge(aU),
+           cU = pU.edge(aU);
+         EU.points = cU.points, Object.hasOwn(cU, "x") && (EU.x = cU.x, EU.y = cU.y)
+       })), UU.graph().width = pU.graph().width, UU.graph().height = pU.graph().height
+     }
+     var CE = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
+       rE = {
+         ranksep: 50,
+ ... (97 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L195-L203` → after: `L2487-L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2487-L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2487-L2662) · [Before (L195-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L195-L203)

```diff
-       return {
-         named: [...em].sort(((mm, xm) => {
-           let [Qm] = mm, [am] = xm;
-           return Qm < am ? -1 : Qm > am ? 1 : 0
-         })).map((mm => {
-           let [xm, Qm] = mm;
-           return {
-             name: xm,
-             id: Qm
+       UU.nodes().forEach((pU => sU(UU.node(pU)))), UU.edges().forEach((pU => {
+         let aU = UU.edge(pU);
+         Object.hasOwn(aU, "x") && sU(aU)
+       })), pU -= dU, EU -= HU, UU.nodes().forEach((aU => {
+         let cU = UU.node(aU);
+         cU.x -= pU, cU.y -= EU
+       })), UU.edges().forEach((aU => {
+         let cU = UU.edge(aU);
+         cU.points.forEach((UU => {
+           UU.x -= pU, UU.y -= EU
+         })), Object.hasOwn(cU, "x") && (cU.x -= pU), Object.hasOwn(cU, "y") && (cU.y -= EU)
+       })), XU.width = aU - pU + dU, XU.height = cU - EU + HU
+     }
+ 
+     function BE(UU) {
+       UU.edges().forEach((pU => {
+ ... (160 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L205-L208` → after: `L2664-L2697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2664-L2697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/168.js#L2664-L2697) · [Before (L205-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/168.js#L205-L208)

```diff
-         })),
-         aliases: [...Fm.values()],
-         layers: ym
-       }
+         }))
+       }))
+     }
+ 
+     function iE(UU, pU) {
+       return np(Ap(UU, pU), Number)
+     }
+ 
+     function jE(UU) {
+       let pU = {};
+       return UU && Object.entries(UU).forEach((UU => {
+         let [aU, EU] = UU;
+         "string" == typeof aU && (aU = aU.toLowerCase()), pU[aU] = EU
+       })), pU
+     }
+ 
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L5-L141` → after: `L4-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L92) · [Before (L5-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L5-L141)

```diff
-   10150: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       Graph: () => pm,
-       debug: () => sQ,
-       default: () => fQ,
-       graphlib: () => Om,
-       layout: () => FQ,
-       util: () => GQ,
-       version: () => nx
-     });
-     var am = Object.defineProperty,
-       Xm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? am(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
- ... (121 more removed lines; see GitHub link above)
+     10386: (UU, pU, aU) => {
+       aU.d(pU, {
+         C: () => KU,
+         G: () => xU,
+         e: () => YU,
+         g: () => hU,
+         k: () => AU,
+         n: () => FU,
+         p: () => iU,
+         t: () => bU,
+         w: () => vU,
+         z: () => sU
+       });
+       var EU = aU(10346),
+         cU = aU(10390);
+       const XU = {
+ ... (73 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L143-L193` → after: `L94-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L94-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L94-L110) · [Before (L143-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L143-L193)

```diff
-           let Qm;
-           return Qm = this.isDirected() ? this.successors(mm) : this.neighbors(mm), 0 === (null != (xm = null == Qm ? void 0 : Qm.length) ? xm : 0)
-         }
-         filterNodes(mm) {
-           let xm = new this.constructor({
-             directed: this._isDirected,
-             multigraph: this._isMultigraph,
-             compound: this._isCompound
-           });
-           xm.setGraph(this.graph()), Object.entries(this._nodes).forEach((Qm => {
-             let [am, Xm] = Qm;
-             mm(am) && xm.setNode(am, Xm)
-           })), Object.values(this._edgeObjs).forEach((mm => {
-             xm.hasNode(mm.v) && xm.hasNode(mm.w) && xm.setEdge(mm, this.edge(mm))
-           }));
-           let Qm = {},
- ... (35 more removed lines; see GitHub link above)
+           const pU = EU[1],
+             AU = sU(UU, EU.index + EU[0].length);
+           if (null === AU) continue;
+           const nU = Object.hasOwn(XU, pU) ? XU[pU] : void 0;
+           if (void 0 !== nU) {
+             var bU;
+             const UU = hU(AU[nU], KU),
+               EU = null === UU ? void 0 : (null !== (bU = aU.messages) && void 0 !== bU ? bU : []).find((aU => {
+                 var EU;
+                 const XU = void 0 === aU.line || null === (EU = /\bapi\.(\w+)/.exec(aU.line)) || void 0 === EU ? void 0 : EU[1];
+                 return (0, cU.i)(aU.where) === MU && !aU.text.includes("\u2026") && HU(aU.text) === HU(UU) && (void 0 === XU || XU === pU)
+               }));
+             var CU;
+             if (void 0 !== EU) return {
+               where: EU.where,
+               line: null !== (CU = EU.line) && void 0 !== CU ? CU : null,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L195-L218` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L112-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L112-L124) · [Before (L195-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L195-L218)

```diff
-             return am && (nm.name = am), nm
-           }(this._isDirected, Xm, Om, nm);
-           return Xm = em.v, Om = em.w, Object.freeze(em), this._edgeObjs[Km] = em, cm(this._preds[Om], Xm), cm(this._sucs[Xm], Om), this._in[Om][Km] = em, this._out[Xm][Km] = em, this._edgeCount++, this
-         }
-         edge(mm, xm, Qm) {
-           let am = 1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm);
-           return this._edgeLabels[am]
-         }
-         edgeAsObj(mm, xm, Qm) {
-           let am = 1 === arguments.length ? this.edge(mm) : this.edge(mm, xm, Qm);
-           return "object" != typeof am || null === am ? {
-             label: am
-           } : am
-         }
-         hasEdge(mm, xm, Qm) {
-           return (1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm)) in this._edgeLabels
- ... (8 more removed lines; see GitHub link above)
+             continue
+           }
+           if (!dU.has(pU)) continue;
+           const fU = AU.flatMap((UU => {
+               const pU = hU(UU, KU);
+               return null === pU ? [] : [pU]
+             })),
+             WU = 0 === fU.length ? void 0 : (null !== (VU = aU.calls) && void 0 !== VU ? VU : []).find((UU => UU.name === pU && (0, cU.i)(UU.where) === MU && UU.strings.join("\n") === fU.join("\n") && (void 0 === UU.line || vU(AU[0], UU.line, MU, aU)) && (DU || void 0 === UU.line … [truncated]
+           var rU;
+           if (void 0 !== WU) return {
+             where: WU.where,
+             line: null !== (rU = WU.line) && void 0 !== rU ? rU : null,
+             text: WU.strings.join(", ")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L242-L257` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L127) · [Before (L242-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L242-L257)

```diff
-       };
- 
-     function cm(mm, xm) {
-       mm[xm] ? mm[xm]++ : mm[xm] = 1
-     }
- 
-     function Km(mm, xm) {
-       void 0 !== mm[xm] && !--mm[xm] && delete mm[xm]
-     }
- 
-     function ym(mm, xm, Qm, am) {
-       let Xm = "" + xm,
-         Om = "" + Qm;
-       if (!mm && Xm > Om) {
-         let mm = Xm;
-         Xm = Om, Om = mm
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L259-L379` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L129-L130) · [Before (L259-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L259-L379)

```diff
-       return Xm + "\x01" + Om + "\x01" + (void 0 === am ? "\0" : am)
-     }
- 
-     function em(mm, xm) {
-       return ym(mm, xm.v, xm.w, xm.name)
-     }
- 
-     function Fm(mm) {
-       let xm = {
-           options: {
-             directed: mm.isDirected(),
-             multigraph: mm.isMultigraph(),
-             compound: mm.isCompound()
-           },
-           nodes: bm(mm),
-           edges: Vm(mm)
- ... (105 more removed lines; see GitHub link above)
+       const nU = /^\s*api\.\w+\s*\(/,
+         MU = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L381-L383` → after: `L132-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L132-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L132-L152) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L381-L383)

```diff
-     function Jm(mm) {
-       let xm, Qm = {},
-         am = [];
+       function KU(UU, pU, aU) {
+         if (null === UU || UU.length > EU.x) return null;
+         const cU = UU.split("\n"),
+           XU = [],
+           dU = [];
+         let HU = "";
+         for (const EU of cU) {
+           const UU = VU(EU) && !CU(HU) ? AU(EU, pU, aU) : null;
+           null !== UU && rU(EU, UU, aU) ? XU.push({
+             line: EU.trim(),
+             done: UU
+           }) : dU.push(EU), "" === EU.trim() || /^\s*\/\//.test(EU) || (HU = EU)
+         }
+         const sU = dU.join("\n").trim(),
+           hU = sU.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           DU = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(hU);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L386-L387` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L155-L158) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L386-L387)

```diff
-         var Om, nm;
-         am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
+         const pU = nU.exec(UU);
+         if (null === pU) return !1;
+         const aU = bU(UU, pU[0].length);
+         return null !== aU && /^\s*;?\s*(?:\/\/.*)?$/.test(UU.slice(aU + 1))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L389-L423` → after: `L160-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L160-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L160-L171) · [Before (L389-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L389-L423)

```diff
-       return mm.nodes().forEach((function(mm) {
-         xm = [], Xm(mm), xm.length && am.push(xm)
-       })), am
-     }
-     var Am = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((mm => mm.key))
-         }
-         has(mm) {
-           return mm in this._keyIndices
- ... (19 more removed lines; see GitHub link above)
+ 
+       function bU(UU, pU) {
+         let aU = 0,
+           EU = null;
+         for (let cU = pU; cU < UU.length; cU++) {
+           const pU = UU[cU];
+           if (null !== EU) "\\" === pU ? cU++ : pU === EU && (EU = null);
+           else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
+           else if ("([{".includes(pU)) aU++;
+           else if (")]}".includes(pU)) {
+             if (0 === aU) return cU;
+             aU--
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L447-L504` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L174-L175) · [Before (L447-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L447-L504)

```diff
-         _decrease(mm) {
-           let xm, Qm = this._arr,
-             am = Qm[mm].priority;
-           for (; 0 !== mm && (xm = mm >> 1, !(Qm[xm].priority < am));) this._swap(mm, xm), mm = xm
-         }
-         _swap(mm, xm) {
-           let Qm = this._arr,
-             am = this._keyIndices,
-             Xm = Qm[mm],
-             Om = Qm[xm];
-           Qm[mm] = Om, Qm[xm] = Xm, am[Om.key] = mm, am[Xm.key] = xm
-         }
-       },
-       Zm = () => 1;
- 
-     function km(mm, xm, Qm, am) {
- ... (42 more removed lines; see GitHub link above)
+         return null
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L507-L529` → after: `L178-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L178-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L178-L205) · [Before (L507-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L507-L529)

```diff
-         var gm;
-         let Ym = am[nm] = {
-           onStack: !0,
-           lowlink: xm,
-           index: xm++
-         };
-         if (Qm.push(nm), null == (gm = mm.successors(nm)) || gm.forEach((function(mm) {
-             if (mm in am) {
-               let xm = am[mm];
-               null != xm && xm.onStack && (Ym.lowlink = Math.min(Ym.lowlink, xm.index))
-             } else {
-               Om(mm);
-               let xm = am[mm];
-               xm && (Ym.lowlink = Math.min(Ym.lowlink, xm.lowlink))
-             }
-           })), Ym.lowlink === Ym.index) {
- ... (7 more removed lines; see GitHub link above)
+         const pU = UU.replace(/\/\/.*$/, "").trim();
+         return MU.test(pU) && !/[{;]$/.test(pU)
+       }
+ 
+       function rU(UU, pU, aU) {
+         var EU, cU;
+         if (!dU.has(null !== (EU = NU(UU)) && void 0 !== EU ? EU : "") || null === pU.line) return !0;
+         const XU = DU(UU),
+           HU = jU(null !== (cU = null === aU || void 0 === aU ? void 0 : aU.constants) && void 0 !== cU ? cU : []);
+         return null !== XU && TU(XU, pU.line, HU)
+       }
+ 
+       function TU(UU, pU, aU) {
+         var EU, cU;
+         let XU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const dU = DU(pU);
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L532-L535` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L209-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L209-L218) · [Before (L532-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L532-L535)

```diff
-       return mm.nodes().forEach((function(mm) {
-         mm in am || Om(mm)
-       })), Xm
-     }
+       const fU = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         WU = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qU = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         lU = /`([^`\n]+)`/g,
+         RU = 1e3;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L537-L565` → after: `L220-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L220-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L220-L245) · [Before (L537-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L537-L565)

```diff
-     function Tm(mm) {
-       return Sm(mm).filter((function(xm) {
-         var Qm;
-         let am = xm[0];
-         return !!am && (xm.length > 1 || 1 === xm.length && (null != (Qm = mm.outEdges(am, am)) ? Qm : []).length > 0)
-       }))
-     }
-     var rm = () => 1;
- 
-     function dm(mm, xm, Qm) {
-       return function(mm, xm, Qm) {
-         let am = {},
-           Xm = mm.nodes();
-         return Xm.forEach((function(mm) {
-           let Om = {};
-           am[mm] = Om, Om[mm] = {
- ... (13 more removed lines; see GitHub link above)
+       function FU(UU, pU) {
+         if (null === pU || void 0 === pU || UU.length > RU || !UU.includes("api.")) return null;
+         const aU = new Set([...UU.matchAll(cU.h)].map((UU => {
+           let [pU] = UU;
+           return pU
+         })));
+         if (aU.size > 1 || 0 === aU.size && !qU.test(UU)) return null;
+         const EU = 1 === aU.size ? [...aU][0] : "onPlayerJoin",
+           XU = jU(pU.constants);
+         for (const [, DU] of UU.matchAll(lU))
+           for (const UU of DU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+             var dU;
+             const aU = UU[1],
+               vU = Object.hasOwn(WU, aU) ? WU[aU] : void 0,
+               AU = void 0 === vU ? null : sU(DU, UU.index + UU[0].length),
+               nU = null === AU || void 0 === vU ? null : hU(AU[vU], XU);
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L567-L583` → after: `L247-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L247-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L247-L281) · [Before (L567-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L567-L583)

```diff
-           }))
-         })), Xm.forEach((function(mm) {
-           let xm = am[mm];
-           xm && Xm.forEach((function(Qm) {
-             let Om = am[Qm];
-             Om && Xm.forEach((function(Qm) {
-               let am = Om[mm],
-                 Xm = xm[Qm],
-                 nm = Om[Qm];
-               if (am && Xm && nm) {
-                 let mm = am.distance + Xm.distance;
-                 mm < nm.distance && (nm.distance = mm, nm.predecessor = Xm.predecessor)
-               }
-             }))
-           }))
-         })), am
- ... (1 more removed lines; see GitHub link above)
+           }
+         return null
+       }
+       const PU = 4,
+         IU = 2,
+         ZU = 50;
+ 
+       function xU(UU) {
+         var pU, aU;
+         if (null === UU || void 0 === UU) return null;
+         const EU = (null !== (pU = UU.calls) && void 0 !== pU ? pU : []).flatMap((UU => {
+             let {
+               name: pU,
+               strings: aU,
+               where: EU
+             } = UU;
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L585-L590` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L283) · [Before (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L585-L590)

```diff
-         return null != (Qm = mm.outEdges(xm)) ? Qm : []
-       })
-     }
-     var sm = class extends Error {
-       constructor(mm) {
-         super(mm), this.name = "CycleException"
+         return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L592` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L285) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L592)

```diff
-     };
+       const BU = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L594-L611` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L287-L288) · [Before (L594-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L594-L611)

```diff
-     function Gm(mm) {
-       let xm = {},
-         Qm = {},
-         am = [];
-       if (mm.sinks().forEach((function Xm(Om) {
-           var nm;
-           if (Om in Qm) throw new sm;
-           Om in xm || (Qm[Om] = !0, xm[Om] = !0, null == (nm = mm.predecessors(Om)) || nm.forEach(Xm), delete Qm[Om], am.push(Om))
-         })), Object.keys(xm).length !== mm.nodeCount()) throw new sm;
-       return am
-     }
- 
-     function fm(mm) {
-       try {
-         Gm(mm)
-       } catch (xm) {
- ... (2 more removed lines; see GitHub link above)
+       function uU(UU) {
+         return new Set(UU.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((UU => "" === UU || BU.has(UU) ? [] : /^(?:minutes?|mins?)$/.test(UU) ? ["min"] : /^(?:seconds?|secs?)$/.test(UU) ? ["sec"] : [UU.length > 3 && UU … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L616-L653` → after: `L291-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L291-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L291-L296) · [Before (L616-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L616-L653)

```diff
-     function hm(mm, xm, Qm, am, Xm) {
-       Array.isArray(xm) || (xm = [xm]);
-       let Om = xm => {
-           var Qm;
-           return null != (Qm = mm.isDirected() ? mm.successors(xm) : mm.neighbors(xm)) ? Qm : []
-         },
-         nm = {};
-       return xm.forEach((function(xm) {
-         if (!mm.hasNode(xm)) throw new Error("Graph does not have node: " + xm);
-         Xm = Um(mm, xm, "post" === Qm, nm, Om, am, Xm)
-       })), Xm
-     }
- 
-     function Um(mm, xm, Qm, am, Xm, Om, nm) {
-       return xm in am || (am[xm] = !0, Qm || (nm = Om(nm, xm)), Xm(xm).forEach((function(xm) {
-         nm = Um(mm, xm, Qm, am, Xm, Om, nm)
- ... (22 more removed lines; see GitHub link above)
+       function YU(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const EU = uU(UU),
+           cU = uU(pU);
+         return EU.size >= 2 && EU.size >= aU * cU.size && [...EU].every((UU => cU.has(UU)))
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L656-L661` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L299-L300) · [Before (L656-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L656-L661)

```diff
-         let Qm = mm.v === am ? mm.w : mm.v,
-           Xm = nm.priority(Qm);
-         if (void 0 !== Xm) {
-           let gm = xm(mm);
-           gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
-         }
+         var pU, aU;
+         return void 0 === UU ? null : null !== (pU = null === (aU = /\bapi\.(\w+)/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L663-L674` → after: `L302-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L302-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L302-L320) · [Before (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L663-L674)

```diff
-       if (0 === mm.nodeCount()) return Xm;
-       mm.nodes().forEach((function(mm) {
-         nm.add(mm, Number.POSITIVE_INFINITY), Xm.setNode(mm)
-       }));
-       let cm = mm.nodes()[0];
-       void 0 !== cm && nm.decrease(cm, 0);
-       let Km = !1;
-       for (; nm.size() > 0;) {
-         if (am = nm.removeMin(), am in Om) Xm.setEdge(am, Om[am]);
-         else {
-           if (Km) throw new Error("Input graph is not connected: " + mm);
-           Km = !0
+       const LU = .7,
+         GU = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         SU = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function iU(UU, pU, aU, dU, DU) {
+         var vU, nU;
+         if (null === UU || null === pU || null === DU || void 0 === DU || UU.length > EU.x) return null;
+         const MU = (null !== (vU = DU.messages) && void 0 !== vU ? vU : []).filter((UU => !UU.text.includes("\u2026"))),
+           KU = jU(DU.constants),
+           VU = [];
+         for (const EU of UU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const pU = EU[1],
+             aU = Object.hasOwn(XU, pU) ? XU[pU] : void 0,
+             cU = void 0 === aU ? null : sU(UU, EU.index + EU[0].length),
+             dU = null === cU || void 0 === aU ? null : hU(cU[aU], KU);
+           null !== dU && VU.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L676-L697` → after: `L322-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L322-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L322-L357) · [Before (L676-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L676-L697)

```diff
-         null == (Qm = mm.nodeEdges(am)) || Qm.forEach(gm)
-       }
-       return Xm
-     }
- 
-     function Bm(mm, xm, Qm, am) {
-       return function(mm, xm, Qm, am) {
-         if (void 0 === Qm) return km(mm, xm, Qm, am);
-         let Xm = !1,
-           Om = mm.nodes();
-         for (let nm = 0; nm < Om.length; nm++) {
-           let gm = Om[nm];
-           if (void 0 === gm) continue;
-           let Ym = am(gm);
-           for (let mm = 0; mm < Ym.length; mm++) {
-             let xm = Ym[mm];
- ... (6 more removed lines; see GitHub link above)
+         if (/\breplace\b/i.test(pU)) {
+           var bU, CU, rU;
+           const UU = null === (bU = /`([^`\n]+)`/.exec(pU)) || void 0 === bU || null === (CU = bU[1]) || void 0 === CU ? void 0 : CU.replace(/\s+/g, " ").trim(),
+             aU = void 0 === UU ? void 0 : MU.find((pU => void 0 !== pU.line && pU.line.replace(/\s+/g, " ").trim() === UU));
+           return void 0 !== aU && 1 === VU.length && NU(aU.line) === VU[0].name && YU(VU[0].text, aU.text, LU) && HU(VU[0].text) !== HU(aU.text) ? {
+             kind: "sameWords",
+             where: aU.where,
+             line: null !== (rU = aU.line) && void 0 !== rU ? rU : null,
+             text: aU.text
+           } : null
+         }
+         const TU = new Set(DU.callbacks.map((UU => {
+             let {
+               name: pU
+             } = UU;
+             return pU
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L701-L702` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L360-L361) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L701-L702)

```diff
-         return km(mm, xm, Qm, am)
-       }(mm, xm, Qm, null != am ? am : xm => {
+         const RU = qU.find((UU => void 0 !== UU.line && /\bapi\.sendMessage\b/.test(UU.line))),
+           FU = GU.test(`${null!==aU&&void 0!==aU?aU:""}\n${dU}`);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L704-L736` → after: `L363-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L363-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L363-L379) · [Before (L704-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L704-L736)

```diff
-         return null != (Qm = mm.outEdges(xm)) ? Qm : []
-       })
-     }
-     var pm = Ym;
- 
-     function lm(mm, xm, Qm, am) {
-       let Xm = am;
-       for (; mm.hasNode(Xm);) Xm = mx(am);
-       return Qm.dummy = xm, mm.setNode(Xm, Qm), Xm
-     }
- 
-     function Mm(mm) {
-       let xm = new pm({
-         multigraph: mm.isMultigraph()
-       }).setGraph(mm.graph());
-       return mm.nodes().forEach((Qm => {
- ... (17 more removed lines; see GitHub link above)
+         if ("onPlayerJoin" === WU && void 0 !== RU && FU && VU.some((UU => {
+             let {
+               name: pU
+             } = UU;
+             return "sendMessage" === pU
+           }))) return {
+           kind: "secondMessage",
+           where: RU.where,
+           line: null !== (PU = RU.line) && void 0 !== PU ? PU : null,
+           text: RU.text
+         };
+         const IU = (null !== (nU = DU.calls) && void 0 !== nU ? nU : []).filter((UU => "giveItem" === UU.name && (0, cU.i)(UU.where) === WU && void 0 !== UU.strings[0]));
+         return SU.test(null !== aU && void 0 !== aU ? aU : "") && UU.split("\n").some((UU => /\bapi\.giveItem\s*\(/.test(UU) && null !== AU(UU, pU, DU, !0))) && IU.length > 0 ? {
+           kind: "gives",
+           where: WU,
+           items: [...new Set(IU.map((UU => UU.strings[0])))]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L738-L769` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L381-L393) · [Before (L738-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L738-L769)

```diff
-     }
- 
-     function Wm(mm) {
-       let xm = xx(Lm(mm) + 1).map((() => []));
-       return mm.nodes().forEach((Qm => {
-         let am = mm.node(Qm),
-           Xm = am.rank;
-         void 0 !== Xm && (xm[Xm] || (xm[Xm] = []), xm[Xm][am.order] = Qm)
-       })), xm
-     }
- 
-     function jm(mm, xm, Qm, am) {
-       let Xm = {
-         width: 0,
-         height: 0
-       };
- ... (16 more removed lines; see GitHub link above)
+ 
+       function jU(UU) {
+         return new Map(UU.flatMap((UU => {
+           var pU;
+           let {
+             name: aU,
+             value: EU
+           } = UU;
+           const cU = null === (pU = /^(["'`])(.*)\1$/.exec(EU)) || void 0 === pU ? void 0 : pU[2];
+           return void 0 === cU ? [] : [
+             [aU, cU]
+           ]
+         })))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L771-L787` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L395-L408) · [Before (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L771-L787)

```diff
-       return mm(...xm)
-     }
- 
-     function Lm(mm) {
-       let xm = mm.nodes().map((xm => {
-         let Qm = mm.node(xm).rank;
-         return void 0 === Qm ? Number.MIN_VALUE : Qm
-       }));
-       return zm(Math.max, xm)
-     }
- 
-     function Cm(mm, xm) {
-       let Qm = Date.now();
-       try {
-         return xm()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     },
+     10390: (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => cU,
+         h: () => EU,
+         i: () => XU,
+         k: () => dU,
+         l: () => HU
+       });
+       const EU = /\b(?:on[A-Z]\w*|tick)\b/g,
+         cU = /tick|loop|update/i;
+ 
+       function XU(UU) {
+         return UU.split(" > ")[0].trim()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L962-L966` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L411-L413) · [Before (L962-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L962-L966)

```diff
-         function Om(xm) {
-           Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
-             Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
-           })), delete am[xm])
-         }
+       function dU(UU) {
+         return UU.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((UU => UU.split(">").map((UU => UU.trim()))))
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L968-L973` → after: `L415-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L415-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L415-L439) · [Before (L968-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L968-L973)

```diff
-         function nm(Om) {
-           var gm;
-           Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
-             var gm, Ym;
-             Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
-               let am = new Set;
+       function HU(UU) {
+         var pU;
+         const aU = UU.trim(),
+           EU = null === (pU = /^\((.*)\)$/.exec(aU)) || void 0 === pU ? void 0 : pU[1];
+         if (void 0 === EU) return aU;
+         let cU = 0;
+         for (const XU of EU)
+           if (cU += "(" === XU ? 1 : ")" === XU ? -1 : 0, cU < 0) return aU;
+         return EU.trim()
+       }
+     },
+     10379: (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => xU,
+         i: () => zU
+       });
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L975-L1119` → after: `L441-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L441-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L441-L459) · [Before (L975-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L975-L1119)

```diff
-               function Xm(xm) {
-                 var Om;
-                 if (mm.sources().includes(xm)) return !0;
-                 am.add(xm);
-                 for (let nm of null != (Om = mm.inEdges(xm)) ? Om : [])
-                   if ((nm.v !== Qm.v || nm.w !== Qm.w) && !am.has(nm.v) && Xm(nm.v)) return !0;
-                 return !1
-               }
-               return Xm(xm)
-             }(mm, Xm.w, Xm) ? Qm.push(Xm) : nm(Xm.w)
-           })), delete am[Om])
-         }
-         let gm = Om;
-         return xm && "function" == typeof xm.node && (gm = nm), mm.sources().forEach(gm), mm.nodes().forEach(gm), Qm
-       }(mm, null != xm ? xm : null)).forEach((xm => {
-         let Qm = mm.edge(xm);
- ... (129 more removed lines; see GitHub link above)
+       function AU(UU) {
+         return XU.test(UU.split(".").pop())
+       }
+ 
+       function nU(UU, pU, aU) {
+         let EU = 0,
+           cU = pU;
+         for (; cU >= 0 && cU < UU.length; cU += aU) {
+           const pU = UU[cU],
+             XU = 1 === aU ? ")]}" : "([{";
+           if ((1 === aU ? "([{" : ")]}").includes(pU)) EU++;
+           else if (XU.includes(pU)) {
+             if (0 === EU) break;
+             EU--
+           } else if (0 === EU) {
+             const EU = 1 === aU ? UU.slice(cU, cU + 2) : UU.slice(cU - 1, cU + 1),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1122-L1190` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L462-L463) · [Before (L1122-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1122-L1190)

```diff
-       })), nm
-     }
- 
-     function rx(mm, xm) {
-       arguments.length < 2 && (xm = mm.nodes()[0]), dx(mm, {}, 1, xm)
-     }
- 
-     function dx(mm, xm, Qm, am, Xm) {
-       let Om = Qm,
-         nm = mm.node(am);
-       xm[am] = !0;
-       let gm = mm.neighbors(am);
-       return gm && gm.forEach((Xm => {
-         Object.hasOwn(xm, Xm) || (Qm = dx(mm, xm, Qm, Xm, am))
-       })), nm.low = Om, nm.lim = Qm++, Xm ? nm.parent = Xm : delete nm.parent, Qm
-     }
- ... (53 more removed lines; see GitHub link above)
+         const XU = (1 === aU ? UU.slice(pU, cU) : UU.slice(cU + 1, pU + 1)).trim();
+         return "" === XU || XU.includes("\u2026") || 0 !== EU ? null : XU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1192-L1232` → after: `L465-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L465-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L465-L507) · [Before (L1192-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1192-L1232)

```diff
-     };
-     var Nx = Vx;
- 
-     function wx(mm) {
-       kx(mm)
-     }
-     var Ix = function(mm) {
-       let xm = function(mm) {
-           let xm = {},
-             Qm = 0;
- 
-           function am(Xm) {
-             let Om = Qm;
-             mm.children(Xm).forEach(am), xm[Xm] = {
-               low: Om,
-               lim: Qm++
- ... (25 more removed lines; see GitHub link above)
+       const MU = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         KU = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         VU = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         bU = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function CU(UU) {
+         return UU.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1246-L1248` → after: `L510-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L510-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L510-L514) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1246-L1248)

```diff
-           if (!Km) {
-             for (; Ym < nm.length - 1 && mm.node(nm[Ym + 1]).minRank <= am.rank;) Ym++;
-             cm = nm[Ym]
+           const VU = HU.exec(MU);
+           if (null !== VU && hU.test(XU)) {
+             const cU = VU[1],
+               XU = nU(pU, EU.index + UU.length + VU[0].length, 1);
+             if (null !== XU && !DU(XU)) return RU(UU, `${UU} ${cU} ${XU}`, cU.startsWith(">"), !1, XU, aU, TU.test(MU))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1252-L1253` → after: `L517-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L517-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L517-L520) · [Before (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1252-L1253)

```diff
-       }))
-     };
+         return null
+       }
+       const WU = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         qU = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1255-L1258` → after: `L522-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L522-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L522-L525) · [Before (L1255-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1255-L1258)

```diff
-     function Ex(mm) {
-       let xm = lm(mm, "root", {}, "_root"),
-         Qm = function(mm) {
-           let xm = {};
+       function lU(UU) {
+         const pU = CU(UU);
+         return pU.includes("void") || pU.includes("height") || "y" === pU.at(-1) && pU.some((UU => qU.test(UU)))
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1260-L1288` → after: `L527-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L527-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L527-L538) · [Before (L1260-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1260-L1288)

```diff
-           function Qm(am, Xm) {
-             let Om = mm.children(am);
-             Om && Om.length && Om.forEach((mm => Qm(mm, Xm + 1))), xm[am] = Xm
-           }
-           return mm.children(Xx).forEach((mm => Qm(mm, 1))), xm
-         }(mm),
-         am = Object.values(Qm),
-         Xm = zm(Math.max, am) - 1,
-         Om = 2 * Xm + 1;
-       mm.graph().nestingRoot = xm, mm.edges().forEach((xm => mm.edge(xm).minlen *= Om));
-       let nm = function(mm) {
-         return mm.edges().reduce(((xm, Qm) => xm + mm.edge(Qm).weight), 0)
-       }(mm) + 1;
-       mm.children(Xx).forEach((am => {
-         Bx(mm, xm, Om, nm, Xm, Qm, am)
-       })), mm.graph().nodeRankFactor = Om
- ... (13 more removed lines; see GitHub link above)
+       function RU(UU, pU, aU) {
+         let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (pU.length > DU) return null;
+         if (EU) return {
+           hint: `a bigger ${UU} makes \`${pU}\` true later, so it lasts longer`,
+           ...MU
+         };
+         const HU = `a bigger ${UU} makes \`${pU}\` true ${aU?"more":"less"} often`,
+           sU = FU(UU, cU, XU, aU !== dU);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1290-L1459` → after: `L540-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L540-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L540-L547) · [Before (L1290-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1290-L1459)

```diff
-         Bx(mm, xm, Qm, am, Xm, Om, gm);
-         let ym = mm.node(gm),
-           em = ym.borderTop ? ym.borderTop : gm,
-           Fm = ym.borderBottom ? ym.borderBottom : gm,
-           bm = ym.borderTop ? am : 2 * am,
-           Vm = em !== Fm ? 1 : Xm - (null != (Ym = Om[nm]) ? Ym : 0) + 1;
-         mm.setEdge(cm, em, {
-           weight: bm,
-           minlen: Vm,
-           nestingEdge: !0
-         }), mm.setEdge(Fm, Km, {
-           weight: bm,
-           minlen: Vm,
-           nestingEdge: !0
-         })
-       })), mm.parent(nm) || mm.setEdge(xm, cm, {
- ... (154 more removed lines; see GitHub link above)
+         return null === sU ? aU && null !== cU && bU.test(cU) ? {
+           hint: HU,
+           ...VU
+         } : {
+           hint: HU,
+           ...null !== (hU = rU(UU)) && void 0 !== hU ? hU : {
+             bigger: null,
+             smaller: null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1461-L1496` → after: `L549-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L549-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L549-L552) · [Before (L1461-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1461-L1496)

```diff
-           return xm.filter((mm => !mm.merged)).map((mm => Qx(mm, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(Qm).filter((mm => !mm.indegree)))
-     }
- 
-     function Hx(mm, xm, Qm, am, Xm) {
-       let Om = {},
-         nm = null,
-         gm = null,
-         Ym = Xm;
-       "boolean" == typeof xm ? (Ym = xm, Om = {}) : xm && (Om = xm, nm = null != Qm ? Qm : null, gm = null != am ? am : null);
-       let cm = function(mm, xm) {
-           let Qm = {
-             lhs: [],
-             rhs: []
-           };
-           return mm.forEach((mm => {
- ... (20 more removed lines; see GitHub link above)
+         } : {
+           hint: `${HU}: ${sU.bigger}${sU.example}`,
+           bigger: sU.bigger,
+           smaller: sU.smaller
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1503-L1562` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L555-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L555-L563) · [Before (L1503-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1503-L1562)

```diff
-       Vm = mQ(em, ym, Vm), Km.forEach((mm => {
-         Vm += mm.vs.length, em.push(mm.vs), Fm += mm.barycenter * mm.weight, bm += mm.weight, Vm = mQ(em, ym, Vm)
-       }));
-       let Dm = {
-         vs: em.flat(1)
-       };
-       return bm && (Dm.barycenter = Fm / bm, Dm.weight = bm), Dm
-     }
- 
-     function mQ(mm, xm, Qm) {
-       let am;
-       for (; xm.length && (am = xm[xm.length - 1]).i <= Qm;) xm.pop(), mm.push(am.vs), Qm++;
-       return Qm
-     }
- 
-     function xQ(mm, xm, Qm, am, Xm) {
- ... (44 more removed lines; see GitHub link above)
+ 
+       function FU(UU, pU, aU, EU) {
+         var cU, XU;
+         if (null === pU || !lU(UU) || !WU.test(pU)) return null;
+         const [dU, HU] = EU ? ["sooner", "later"] : ["later", "sooner"], sU = null !== aU && /^-?\d+(?:\.\d+)?$/.test(aU.trim()) ? Number(aU) : null, hU = null !== (cU = null === aU || void 0 === aU || null === (XU = aU.trim().split(".")[1]) || void 0 === XU ? void 0 : XU.length) … [truncated]
+         return {
+           bigger: `higher = players are caught ${dU}`,
+           smaller: `lower = players are caught ${HU}`,
+           example: null === sU ? "" : ` (${DU(3)} ${dU} than ${sU}, ${DU(-3)} ${HU})`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1564-L1568` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L565-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L565-L571) · [Before (L1564-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1564-L1568)

```diff
-       }));
-       let om = Rx(km, Qm);
-       ! function(mm, xm) {
-         mm.forEach((mm => {
-           mm.vs = mm.vs.flatMap((mm => xm[mm] ? xm[mm].vs : mm))
+       }
+ 
+       function PU(UU, pU) {
+         const aU = new RegExp(`^\\s*${(0,EU.j)(UU)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+         return [...pU.matchAll(/\bsetTimeout\s*\(/g)].some((UU => {
+           const EU = IU(pU, UU.index + UU[0].length);
+           return null !== EU && aU.test(EU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1598-L1658` → after: `L574-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L574-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L574-L589) · [Before (L1598-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1598-L1658)

```diff
-       return Object.defineProperty(rm, "result", {
-         value: rm,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Object.defineProperty(rm, "usedBias", {
-         value: Tm,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), rm
-     }
- 
-     function QQ(mm, xm, Qm, am) {
-       am || (am = mm.nodes());
-       let Xm = function(mm) {
- ... (45 more removed lines; see GitHub link above)
+ 
+       function IU(UU, pU) {
+         let aU = 0,
+           EU = null,
+           cU = -1;
+         for (let XU = pU; XU < UU.length; XU++) {
+           const pU = UU[XU];
+           if (null !== EU) "\\" === pU ? XU++ : pU === EU && (EU = null);
+           else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
+           else if ("([{".includes(pU)) aU++;
+           else if (")]}".includes(pU)) {
+             if (0 === aU) return -1 === cU ? null : UU.slice(cU + 1, XU);
+             aU--
+           } else "," === pU && 0 === aU && (cU = XU)
+         }
+         return null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1663-L1666` → after: `L592-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L592-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L592-L596) · [Before (L1663-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1663-L1666)

```diff
-     function XQ(mm, xm, Qm) {
-       let am = new Map,
-         Xm = (mm, xm) => {
-           am.has(mm) || am.set(mm, []), am.get(mm).push(xm)
+       function ZU(UU, pU) {
+         const aU = (0, EU.j)(UU);
+         if (PU(UU, pU)) return {
+           hint: `a bigger ${UU} makes the wait before it runs longer`,
+           ...KU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1668-L1671` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L598-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L598-L602) · [Before (L1668-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1668-L1671)

```diff
-       for (let Om of mm.nodes()) {
-         let xm = mm.node(Om);
-         if ("number" == typeof xm.rank && Xm(xm.rank, Om), "number" == typeof xm.minRank && "number" == typeof xm.maxRank)
-           for (let mm = xm.minRank; mm <= xm.maxRank; mm++) mm !== xm.rank && Xm(mm, Om)
+         const cU = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${aU}(?![\\w$])(?!\\s*[/-])`);
+         return AU(UU) && cU.test(pU) ? {
+           hint: `a bigger ${UU} makes it last longer`,
+           ...MU
+         } : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1673-L1709` → after: `L604-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L604-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L604-L607) · [Before (L1673-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1673-L1709)

```diff
-       return xm.map((function(xm) {
-         return QQ(mm, xm, Qm, am.get(xm) || [])
-       }))
-     }
- 
-     function OQ(mm, xm, Qm, am) {
-       let Xm = !0,
-         Om = new pm;
-       mm.forEach((function(mm) {
-         Qm.forEach((mm => Om.setEdge(mm.left, mm.right)));
-         let nm = mm.graph().root,
-           {
-             result: gm,
-             usedBias: Ym
-           } = xQ(mm, nm, Om, am, Xm);
-         xm && Ym && (Xm = !Xm), gm.vs.forEach(((xm, Qm) => mm.node(xm).order = Qm)),
- ... (21 more removed lines; see GitHub link above)
+ 
+       function xU(UU, pU) {
+         var aU;
+         return null !== (aU = fU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== aU ? aU : ZU(UU, pU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1711-L1718` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L609-L612) · [Before (L1711-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1711-L1718)

```diff
-       let am = mm[xm];
-       am || (mm[xm] = am = {}), am[Qm] = !0
-     }
- 
-     function YQ(mm, xm, Qm) {
-       if (xm > Qm) {
-         let mm = xm;
-         xm = Qm, Qm = mm
+ 
+       function zU(UU, pU) {
+         var aU, EU;
+         return null !== (aU = null === (EU = xU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === EU ? void 0 : EU.hint) && void 0 !== aU ? aU : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1720-L1740` → after: `L614-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L614-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L614-L722) · [Before (L1720-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1720-L1740)

```diff
-       let am = mm[xm];
-       return void 0 !== am && Object.hasOwn(am, Qm)
-     }
- 
-     function vQ(mm, xm, Qm, am) {
-       let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Om = {},
-         nm = function(mm, xm, Qm, am) {
-           let Xm = new pm,
-             Om = mm.graph(),
-             nm = function(mm, xm, Qm) {
-               return (am, Xm, Om) => {
-                 let nm, gm = am.node(Xm),
-                   Ym = am.node(Om),
-                   cm = 0;
-                 if (cm += gm.width / 2, Object.hasOwn(gm, "labelpos")) switch (gm.labelpos.toLowerCase()) {
- ... (5 more removed lines; see GitHub link above)
+     },
+     10370: (UU, pU, aU) => {
+         aU.d(pU, {
+           A: () => OU,
+           C: () => YU,
+           G: () => KU,
+           J: () => VU,
+           K: () => tU,
+           O: () => CU,
+           e: () => MU,
+           i: () => DU,
+           l: () => jU,
+           n: () => LU,
+           o: () => sU,
+           s: () => ZU,
+           v: () => zU,
+ ... (93 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1742-L1747` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L724-L725) · [Before (L1742-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1742-L1747)

```diff
-                 if (nm && (cm += Qm ? nm : -nm), nm = void 0, cm += (gm.dummy ? xm : mm) / 2, cm += (Ym.dummy ? xm : mm) / 2, cm += Ym.width / 2, Object.hasOwn(Ym, "labelpos")) switch (Ym.labelpos.toLowerCase()) {
-                   case "l":
-                     nm = Ym.width / 2;
-                     break;
-                   case "r":
-                     nm = -Ym.width / 2
+                 $ {
+                   XU || dU ? "" : ", not in my code yet"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1749` → after: `L727-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L727-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L727-L734) · [Before (L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1749)

```diff
-                 return nm && (cm += Qm ? nm : -nm), cm
+                 $ {
+                   hU
+                 })`})),sU=aU?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
+               Code goes in the callback
+               for what it does, naming its parameters as here: $ {
+                 HU.join(", ")
+               }.$ {
+                 sU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1751-L1761` → after: `L736-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L736-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L736-L806) · [Before (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1751-L1761)

```diff
-             }(Om.nodesep, Om.edgesep, am);
-           return xm.forEach((xm => {
-             let am;
-             xm.forEach((xm => {
-               let Om = Qm[xm];
-               if (void 0 !== Om) {
-                 if (Xm.setNode(Om), void 0 !== am) {
-                   let gm = Qm[am];
-                   if (void 0 !== gm) {
-                     let Qm = Xm.edge(gm, Om);
-                     Xm.setEdge(gm, Om, Math.max(nm(mm, xm, am), Qm || 0))
+               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
+               t parse / ;
+ 
+               function LU(UU) {
+                 return UU.omitted.some((UU => NU.test(UU)))
+               }
+               const GU = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), SU = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, iU = /snapshot|balance|heartbeat|periodic|autosave/i;
+ 
+               function jU(UU, pU, aU) {
+                 var EU;
+                 const cU = (null !== (EU = null === aU || void 0 === aU ? void 0 : aU.events) && void 0 !== EU ? EU : []).filter((pU => pU.isLiteralType && pU.eventType.toLowerCase() === UU.toLowerCase()));
+                 return cU.length > 0 && cU.every((UU => {
+                   let {
+                     where: pU,
+                     guard: aU
+                   } = UU;
+ ... (55 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1764` → after: `L825-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L825-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L825-L839) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1764)

```diff
-                 am = xm
+                 const xU = CU.map((UU => {
+                     let {
+                       text: pU
+                     } = UU;
+                     return pU.toLowerCase()
+                   })),
+                   zU = UU.playerText.filter((UU => {
+                     const pU = UU.toLowerCase().trim();
+                     return !xU.some((UU => UU.includes(pU)))
+                   })).map((UU => `- ${JSON.stringify(DU(UU,fU))}`)),
+                   BU = CU.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
+                 zU.length > 0 && lU > BU.length && dU.push(BU, ...IU(zU, lU, (UU => `- and ${UU} more`)));
+                 const YU = 0 === UU.omitted.length ? null : PU(`Left out of this summary of my code: ${UU.omitted.join("; ")}.`, XU("notes")),
+                   NU = aU - dU.join("\n").length - 1 - (null === YU ? 0 : YU.length + 1);
+                 return dU.push(...JU(UU.constants, Math.max(XU("constants"), Math.min(NU, Math.floor(aU * RU))), XU("constants"))), null !== YU && dU.push(YU), dU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1771-L1852` → after: `L842-L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L842-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L842-L880) · [Before (L1771-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1771-L1852)

```diff
-       function Ym(mm, xm) {
-         let Qm = nm.nodes().slice(),
-           am = {},
-           Xm = Qm.pop();
-         for (; Xm;) {
-           if (am[Xm]) mm(Xm);
-           else {
-             am[Xm] = !0, Qm.push(Xm);
-             for (let mm of xm(Xm)) Qm.push(mm)
-           }
-           Xm = Qm.pop()
-         }
-       }
-       return Ym((function(mm) {
-         let xm = nm.inEdges(mm);
-         Om[mm] = xm ? xm.reduce(((mm, xm) => {
- ... (66 more removed lines; see GitHub link above)
+               function JU(UU, pU) {
+                 let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
+                 const cU = UU.map((UU => {
+                     let {
+                       name: pU,
+                       value: aU,
+                       declaredWith: EU
+                     } = UU;
+                     const cU = (0, XU.k)(pU);
+                     return null !== cU ? `${cU.object} { ${cU.key}: ${aU} }` : `${void 0===EU?"":`${EU} `}${pU} = ${aU}`
+                   })),
+                   dU = UU.map((UU => void 0 === UU.usedIn ? null : (0, EU.i)(UU.name, UU.usedIn, UU.value))),
+                   HU = pU => null !== dU[pU] ? 2 : Number(lU.test(UU[pU].usedIn)),
+                   sU = UU.map(((UU, pU) => ({
+                     index: pU,
+                     usedIn: UU.usedIn
+ ... (23 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1854-L1866` → after: `L882-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L882-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L882-L893) · [Before (L1854-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1854-L1866)

```diff
-             }))
-           }
-           return xm.length && xm.reduce((function(xm, Qm) {
-             let Xm = -1,
-               Om = -1,
-               nm = 0;
-             return Qm.forEach(((gm, Ym) => {
-               if ("border" === mm.node(gm).dummy) {
-                 let xm = mm.predecessors(gm);
-                 if (xm && xm.length) {
-                   let gm = xm[0];
-                   if (void 0 === gm) return;
-                   Om = mm.node(gm).order, am(Qm, nm, Ym, Xm, Om), nm = Ym, Xm = Om
+               const yU = /^(.+?) \{ (.*) \}$/;
+ 
+               function kU(UU) {
+                 const pU = [];
+                 let aU = null;
+                 for (const cU of UU) {
+                   var EU;
+                   const UU = yU.exec(cU);
+                   null === UU || (null === (EU = aU) || void 0 === EU ? void 0 : EU.object) !== UU[1] ? (aU = null === UU ? null : {
+                     object: UU[1],
+                     properties: [UU[2]]
+                   }, pU.push(cU)) : (aU.properties.push(UU[2]), pU[pU.length - 1] = `${aU.object} { ${aU.properties.join(", ")} }`)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1869-L1910` → after: `L897-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L897-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L897-L997) · [Before (L1869-L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1869-L1910)

```diff
-               am(Qm, nm, Qm.length, Om, xm.length)
-             })), Qm
-           })), Qm
-         }(mm, am)),
-         Om = {};
-       ["u", "d"].forEach((nm => {
-         Qm = "u" === nm ? am : Object.values(am).reverse(), ["l", "r"].forEach((am => {
-           "r" === am && (Qm = Qm.map((mm => Object.values(mm).reverse())));
-           let gm = function(mm, xm, Qm, am, Xm) {
-               let Om = {},
-                 nm = {},
-                 gm = {};
-               return xm.forEach((mm => {
-                 mm.forEach(((mm, xm) => {
-                   Om[mm] = mm, nm[mm] = mm, gm[mm] = xm
-                 }))
- ... (26 more removed lines; see GitHub link above)
+               const oU = 8, gU = 4, mU = 4, wU = 60;
+ 
+               function OU(UU, pU) {
+                 var aU, EU, XU;
+                 const dU = [],
+                   HU = pU.slice(0, oU).map((UU => {
+                     let {
+                       eventType: pU,
+                       values: aU
+                     } = UU;
+                     const EU = (null !== aU && void 0 !== aU ? aU : []).filter((UU => "" !== UU)),
+                       cU = EU.slice(0, gU).join(", ");
+                     return 0 === EU.length ? pU : `${pU} (${cU}${EU.length>gU?", \u2026":""})`
+                   })),
+                   sU = new Set(pU.map((UU => {
+                     let {
+ ... (85 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1912-L1915` → after: `L999-L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L999-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L999-L1004) · [Before (L1912-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L1912-L1915)

```diff
-                 }))
-               })), {
-                 root: Om,
-                 align: nm
+                   of UU) {
+                   var aU, EU, cU;
+                   const UU = null !== (aU = null === (EU = HU(XU)) || void 0 === EU ? void 0 : EU.key) && void 0 !== aU ? aU : XU;
+                   pU.set(UU, (null !== (cU = pU.get(UU)) && void 0 !== cU ? cU : 0) + 1)
+                 }
+                 return pU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L2450-L2600` → after: `L1007-L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1007-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L1007-L1212) · [Before (L2450-L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/169.js#L2450-L2600)

```diff
-         function Ym(mm) {
-           let Om = mm.x,
-             nm = mm.y,
-             gm = mm.width,
-             Ym = mm.height;
-           xm = Math.min(xm, Om - gm / 2), Qm = Math.max(Qm, Om + gm / 2), am = Math.min(am, nm - Ym / 2), Xm = Math.max(Xm, nm + Ym / 2)
-         }
-         mm.nodes().forEach((xm => Ym(mm.node(xm)))), mm.edges().forEach((xm => {
-           let Qm = mm.edge(xm);
-           Object.hasOwn(Qm, "x") && Ym(Qm)
-         })), xm -= nm, am -= gm, mm.nodes().forEach((Qm => {
-           let Xm = mm.node(Qm);
-           Xm.x -= xm, Xm.y -= am
-         })), mm.edges().forEach((Qm => {
-           let Xm = mm.edge(Qm);
-           Xm.points.forEach((mm => {
- ... (135 more removed lines; see GitHub link above)
+               function hU(UU, pU) {
+                 var aU;
+                 const EU = null === (aU = HU(UU)) || void 0 === aU ? void 0 : aU.key;
+                 return void 0 !== EU && 1 === pU.get(EU) ? EU : null
+               }
+ 
+               function DU(UU) {
+                 const pU = UU.trim();
+                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(pU) ? Number(pU.replace(/_/g, "")) : null
+               }
+ 
+               function vU(UU) {
+                 const {
+                   name: pU,
+                   value: aU,
+                   declaredWith: EU,
+ ... (190 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L1193` → after: `L4-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L189) · [Before (L4-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L1193)

```diff
-     10209: (mm, xm, Qm) => {
-       Qm.d(xm, {
-         d: () => Nm,
-         e: () => cm,
-         f: () => em,
-         g: () => Tm,
-         k: () => pm,
-         n: () => um,
-         r: () => ym,
-         u: () => Ym,
-         w: () => Vm,
-         y: () => Gm
-       });
-       var am = Qm(10163),
-         Xm = Qm(10216);
-       const Om = {
- ... (1174 more removed lines; see GitHub link above)
+   10368: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU
+     });
+     const EU = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+ ... (170 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L12) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   10187: (mm, xm, Qm) => {
+   10421: (UU, pU, aU) => {
+     function EU(UU) {
+       return new Promise((pU => {
+         let aU = UU.length;
+         for (const EU of UU) EU.then((UU => {
+           aU--, null === UU && 0 !== aU || pU(UU)
+         }))
+       }))
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L14-L22) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       b: () => am
+       d: () => EU
+     })
+   },
+   10419: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => fU,
+       f: () => ZU,
+       i: () => IU,
+       m: () => PU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L47` → after: `L24-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L24-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L24-L196) · [Before (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L47)

```diff
-     const am = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var EU = aU(10437),
+       cU = aU(1690),
+       XU = aU(43),
+       dU = aU(871),
+       HU = aU(10421),
+       sU = aU(1572),
+       hU = aU(2437),
+       DU = aU(10423),
+       vU = aU(10439),
+       AU = aU(10426),
+       nU = aU(2560),
+       MU = aU(1821),
+       KU = aU(1566),
+       VU = aU(8138),
+       bU = aU(10432);
+     const CU = 1728e5,
+ ... (157 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L49-L185` → after: `L198-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L198-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L198-L402) · [Before (L49-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/171.js#L49-L185)

```diff
-       },
-       lobbyTeamColumns: null,
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
- ... (121 more removed lines; see GitHub link above)
+         return null
+       }
+       async checkSlowJoin(UU, pU, aU, EU, cU) {
+         const XU = this.triesDirect(UU);
+         if (!await this.deps.seatLegs.whenSlow(pU)) return null;
+         if (XU && this.triesDirect(UU) && await cU) return null;
+         if (this.triesDirect(UU)) return IU(EU()) !== UU ? null : (this.endDirectTry(UU), "blocked");
+         const dU = this.deps.seatLegs.answered,
+           HU = await this.check(UU);
+         return aU() ? this.settle(UU, HU) ? "blocked" : "reported" : "blocked" !== HU.outcome || pU.aborted || this.deps.seatLegs.answered !== dU ? null : (this.settle(UU, HU), "blocked")
+       }
+       async moveQuickly(UU, pU) {
+         const aU = this.deps.now(),
+           EU = await this.deps.quickMove.silentAddress((() => {
+             const UU = IU(pU());
+             return !this.quickMovesOver && this.checksJoinsTo(UU) ? UU : null
+ ... (189 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   11204: (mm, xm, Qm) => {
+   11373: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L7)

```diff
-       h: () => Ym
+       f: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L10)

```diff
-     var am = Qm(1770),
-       Xm = Qm(89);
+     var EU = aU(1865),
+       cU = aU(106);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L12)

```diff
-       nm = !(0, Xm.isMobileApp)() && !am.b;
+       dU = !(0, cU.isMobileApp)() && !EU.c;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L20)

```diff
-         send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
+         send_to: `${XU}/ipUBCJKWoJUZEJvcqa09`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L24)

```diff
-   42624: (mm, xm, Qm) => {
+   43256: (UU, pU, aU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L27-L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L28)

```diff
-       h: () => gm
+       f: () => dU,
+       g: () => HU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L48)

```diff
-   42602: (mm, xm, Qm) => {
+   43236: (UU, pU, aU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L50-L51) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L50-L51)

```diff
-       c: () => nm,
-       d: () => Om
+       e: () => dU,
+       g: () => XU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L53)

```diff
-     var am = Qm(42609);
+     var EU = aU(43242);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L58)

```diff
-       const xm = (0, am.e)(),
+       const pU = (0, EU.f)(),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L69)

```diff
-   42577: (mm, xm, Qm) => {
+   43218: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L71-L72) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L71-L72)

```diff
-       d: () => nm,
-       f: () => Om
+       e: () => HU,
+       g: () => XU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L78) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L78)

```diff
-       return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
+       return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== pU ? pU : "")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L86-L88` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L90) · [Before (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L86-L88)

```diff
-       return function(mm, xm, Qm) {
-         return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
-       }(navigator.connection, navigator.hardwareConcurrency, mm)
+       return dU(navigator.connection, navigator.hardwareConcurrency, UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L91` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L93) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L91)

```diff
-   42569: (mm, xm, Qm) => {
+   43214: (UU, pU, aU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L100-L144` → after: `L102-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L102-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L102-L156) · [Before (L100-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L100-L144)

```diff
-     var am = Qm(1497),
-       Xm = Qm(433),
-       Om = Qm(16),
-       nm = Qm(7876),
-       gm = Qm(42577),
-       Ym = Qm(978),
-       cm = Qm(2151),
-       Km = Qm(6493),
-       ym = Qm(6476),
-       em = Qm(42585),
-       Fm = Qm(6464),
-       bm = Qm(6511);
-     var Vm = Qm(89),
-       Dm = Qm(32),
-       um = Qm(11097);
-     const Pm = "shaderPackListingCheckedAt",
- ... (29 more removed lines; see GitHub link above)
+     var EU = aU(1584),
+       cU = aU(434),
+       XU = aU(28),
+       dU = aU(8034),
+       HU = aU(43218),
+       sU = aU(1030),
+       hU = aU(2223),
+       DU = aU(6604),
+       vU = aU(6593),
+       AU = aU(43220),
+       nU = aU(6586),
+       MU = aU(6617);
+     var KU = aU(106),
+       VU = aU(43),
+       bU = aU(11270);
+     const CU = "shaderPackListingCheckedAt";
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L167` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L179) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L167)

```diff
-       Rm = new Set([...Im.b, "seat_timeout"]);
+       wU = new Set([...GU.e, "seat_timeout"]);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L175` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L187) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L175)

```diff
-         bQ: Om,
+         Fp: XU,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L182` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L194) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L182)

```diff
-       return !0 === Om || !0 === nm || !0 === gm ? null : Qm === Xm.k.REQUEST_TO_MATCHMAKING ? (0, Lm.f)(Km) && !xm.updateRejoin && !0 !== am.serverWaitEnded ? "matchmake" : null : Qm !== Xm.k.CONNECT_TO_GAME_SERVER || void 0 === cm ? null : "refused" === cm.at ? cm.code === Wm.c … [truncated]
+       return !0 === XU || !0 === dU || !0 === HU ? null : aU === cU.l.REQUEST_TO_MATCHMAKING ? (0, gU.d)(DU) && !pU.updateRejoin && !0 !== EU.serverWaitEnded ? "matchmake" : null : aU !== cU.l.CONNECT_TO_GAME_SERVER || void 0 === hU ? null : "refused" === hU.at ? hU.code === qU.c … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L185` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L197) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L185)

```diff
-       readFlag: () => (0, zm.o)(jm.i, {
+       readFlag: () => (0, oU.v)(yU.g, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L190-L191` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L202-L203) · [Before (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L190-L191)

```diff
-       route: Im.c,
-       reportFailure: qm.h,
+       route: GU.f,
+       reportFailure: kU.g,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L203-L217` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L215-L216) · [Before (L203-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L203-L217)

```diff
-       if (!await async function(mm, xm, Qm, am) {
-           const {
-             route: Xm
-           } = Qm;
-           if (xm.aborted || Qm.pageHidden() || Xm.holdsAlias() || Xm.aliasFailurePending() || !Xm.hasAutoRetry()) return !1;
-           let Om = await Qm.readFlag();
-           if (!1 === Om || xm.aborted) return !1;
-           if (!await Xm.waitToRetry(xm) || Qm.pageHidden()) return !1;
-           if (null === Om) {
-             if (Om = await Qm.readFlag(), xm.aborted) return !1;
-             null === Om && Qm.reportOutcome(Cm[mm].unreadable, Qm.now() - am)
-           }
-           return !0 === Om && !Qm.pageHidden() && Xm.takeAutoRetry()
-         }(nm, Qm, Xm, gm)) return Om;
-       console.log(`Joining again after a ${nm} failure`);
+       if (!await Ep(dU, aU, cU, HU)) return XU;
+       console.log(`Joining again after a ${dU} failure`);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L219-L224` → after: `L218-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L218-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L218-L403) · [Before (L219-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L219-L224)

```diff
-       return Qm.aborted ? Ym.isError() ? Om : Ym : Ym.isError() && !(0, qm.d)(Ym.asError().debugResult) ? Ym : (Xm.reportOutcome(Ym.isError() ? Cm[nm].failed : Cm[nm].ok, Xm.now() - gm), Ym.isError() && function(mm, xm) {
-         return null !== Hm(mm, {
-           ...xm,
-           updateRejoin: !1
-         }) || !0 === mm.asError().debugResult.rematch
-       }(Ym, xm) ? Om : Ym)
+       return aU.aborted ? sU.isError() ? XU : sU : sU.isError() && !(0, kU.d)(sU.asError().debugResult) ? sU : (cU.reportOutcome(sU.isError() ? mU[dU].failed : mU[dU].ok, cU.now() - HU), sU.isError() && ap(sU, pU) ? XU : sU)
+     }
+ 
+     function ap(UU, pU) {
+       return null !== OU(UU, {
+         ...pU,
+         updateRejoin: !1
+       }) || !0 === UU.asError().debugResult.rematch
+     }
+     async function Ep(UU, pU, aU, EU) {
+       const {
+         route: cU
+       } = aU;
+       if (pU.aborted || aU.pageHidden() || cU.holdsAlias() || cU.aliasFailurePending() || !cU.hasAutoRetry()) return !1;
+       let XU = await aU.readFlag();
+       if (!1 === XU || pU.aborted) return !1;
+ ... (170 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L228` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L407) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L228)

```diff
-       null !== mm && Im.c.afterAliasJoinLeft(performance.now() - mm)
+       null !== UU && GU.f.afterAliasJoinLeft(performance.now() - UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L232` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L411) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L232)

```diff
-       return am.b.errorWithCode("Left the game while it loaded", Xm.k.REQUEST_TO_MATCHMAKING, {
+       return EU.c.errorWithCode("Left the game while it loaded", cU.l.REQUEST_TO_MATCHMAKING, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L234` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L413) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L234)

```diff
-         bQ: !0
+         Fp: !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L240-L241` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L437-L438) · [Before (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L240-L241)

```diff
-       !(0, Jm.F)(Om) && (0, pm.g)() && Um.b.getLobbyKnownPlayers(Qm, xm, Om).then((mm => {
-         !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)(mm.knownPlayers, Xm)
+       !(0, TU.I)(XU) && (0, eU.f)() && YU.e.getLobbyKnownPlayers(aU, pU, XU).then((UU => {
+         !0 !== (null === EU || void 0 === EU ? void 0 : EU.aborted) && (0, eU.g)(UU.knownPlayers, cU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L243` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L440) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L243)

```diff
-         console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)([], Xm)
+         console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === EU || void 0 === EU ? void 0 : EU.aborted) && (0, eU.g)([], cU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L248` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L445) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L248)

```diff
-       return mm instanceof Am.f ? mm.getLobbyName() : mm
+       return UU instanceof fU.g ? UU.getLobbyName() : UU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L260` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L457) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L260)

```diff
-       (0, dm.l)();
+       (0, ZU.h)();
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L262-L295` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L459) · [Before (L262-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L262-L295)

```diff
-       return (0, Mm.d)(async function(mm, xm, Qm, Om) {
-         let nm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Ym = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           cm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         if (!(0, Jm.F)(mm) && !(mm instanceof Am.f) && mm.length > km.D) return console.error("Invalid lobby ID:", mm), am.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Xm.k.REQUEST_TO_MATCHMAKING, {
-           severity: "low"
-         });
-         let Km = (0, pm.b)(nm);
-         const ym = () => {
-           (0, pm.e)(Km) && (0, pm.b)(gm)
-         };
-         Ym && Xx(mm, xm, Qm, Om, Km);
-         return await Um.b.matchmakePlayer(Qm, mm, xm, (0, wm.c)(), cm, (0, hm.k)()).then((Xm => {
-           if (!1 === Xm.succeeded) return ym(), (0, im.f)(Xm.failReason, Xm.retryAfterMs);
-           const {
- ... (18 more removed lines; see GitHub link above)
+       return (0, tU.g)(np(UU, pU, aU, EU, XU, cU, dU, HU).then((UU => ({
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L304` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L501) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L304)

```diff
-       return xm.isError() ? am.b.errorWithCode(xm.asError().message, Xm.k.CONNECT_TO_GAME_SERVER, {
+       return pU.isError() ? EU.c.errorWithCode(pU.asError().message, cU.l.CONNECT_TO_GAME_SERVER, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L306` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L503) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L306)

```diff
-       }) : am.b.value(xm.getValue())
+       }) : EU.c.value(pU.getValue())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L309` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L506) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L309)

```diff
-       (0, hm.m)("/")
+       (0, uU.o)("/")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L311-L313` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L508-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L508-L510) · [Before (L311-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L311-L313)

```diff
-     var vx = Qm(2724),
-       cx = Qm(2282),
-       Kx = Qm(6102);
+     var Kp = aU(2791),
+       Vp = aU(2351),
+       bp = aU(6151);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L317` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L514) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L317)

```diff
-       "click" === mm.type && 0 === mm.detail || (0, cx.u)(mm) || "inGame" !== Om.e.get("gameState") || xm instanceof HTMLElement && xm.matches("button, [role=button], [role=switch], [role=checkbox]") && !xm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+       "click" === UU.type && 0 === UU.detail || (0, Vp.r)(UU) || "inGame" !== XU.e.get("gameState") || pU instanceof HTMLElement && pU.matches("button, [role=button], [role=switch], [role=checkbox]") && !pU.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L322` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L519) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L322)

```diff
-         const am = null !== (mm = (0, Kx.i)(xm, "y", Qm)) && void 0 !== mm ? mm : Qm,
+         const EU = null !== (UU = (0, bp.g)(pU, "y", aU)) && void 0 !== UU ? UU : aU,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L339-L343` → after: `L536-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L536-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L536-L550) · [Before (L339-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L339-L343)

```diff
-     var ex = Qm(454),
-       Fx = Qm(42624),
-       bx = Qm(1557),
-       Vx = Qm(2162),
-       Dx = Qm(2662);
+     var rp = aU(467),
+       Tp = aU(43256),
+       fp = aU(1685),
+       Wp = aU(2231),
+       qp = aU(5157),
+       lp = aU(2728);
+ 
+     function Rp(UU, pU) {
+       if (!XU.e.get("isKeydownEnabled") || UU.repeat || (0, fp.c)(UU) || (0, qp.g)(UU)) return;
+       if ("Escape" !== UU.key && (0, fp.h)(UU.target)) return;
+       const aU = UU.code;
+       "Escape" === UU.key ? (0, Wp.n)(UU) : lp.D.OpenSettingsPage.includes(aU) ? (0, Wp.V)(UU, rp.t.SETTINGS) : lp.D.OpenSettings.includes(aU) ? (0, Wp.R)(UU) : lp.D.OpenCharacterCustomization.includes(aU) ? (0, Tp.d)() || (0, Wp.V)(UU, rp.t.CUSTOMISATION, pU()) : lp.D.ShowDebugO … [truncated]
+         showDebugOverlay: !XU.e.get("showDebugOverlay")
+       })
+     }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L346` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L553) · [Before (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L346)

```diff
-       return !1 !== vx.d.get("canCustomiseChar")
+       return !1 !== Kp.e.get("canCustomiseChar")
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L355` → after: `L556-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L556-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L556-L562) · [Before (L349-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L349-L355)

```diff
-     var tx = Qm(7881),
-       Jx = Qm(1501),
-       Ax = Qm(922),
-       Zx = Qm(42633),
-       kx = Qm(1652),
-       ox = Qm(7170),
-       Sx = Qm(13729);
+     var Ip = aU(8041),
+       Zp = aU(1628),
+       xp = aU(979),
+       zp = aU(43260),
+       Bp = aU(1767),
+       Yp = aU(7327),
+       Np = aU(14034);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L360-L361` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L567-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L567-L568) · [Before (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L360-L361)

```diff
-         joinStarted: nm.b,
-         language: Jx.g.get().getCurrentLanguageCode()
+         joinStarted: dU.d,
+         language: Zp.f.get().getCurrentLanguageCode()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L367` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L574) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L367)

```diff
-         (0, tx.u)(mm)
+         (0, Ip.x)(UU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L372` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L595) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L372)

```diff
-       (0, nm.b)() || (0, Sx.loadWasmPlayAhead)().catch((mm => {
+       (0, dU.d)() || (0, Np.loadWasmPlayAhead)().catch((UU => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L601) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L378)

```diff
-       (0, ox.e)(), Tx || (0, Zx.d)({
+       (0, Yp.c)(), Lp || (0, zp.d)({
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L385-L387` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L608-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L608-L610) · [Before (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L385-L387)

```diff
-       (0, nm.b)() ? Gx("join_first"): (0, Sx.importClientLoad)().then((async mm => {
-         if ((0, nm.b)()) return void Gx("join_first");
-         Tx = !0, (0, kx.j)("prefetch");
+       (0, dU.d)() ? ep("join_first"): (0, Np.importClientLoad)().then((async UU => {
+         if ((0, dU.d)()) return void ep("join_first");
+         Lp = !0, (0, Bp.e)("prefetch");
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L389-L391` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L612-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L612-L614) · [Before (L389-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L389-L391)

```diff
-         (0, Ax.d)((() => {
-           (0, nm.b)() || mm.probeWebgl2AheadOfJoin()
-         })), await xm, (0, ox.e)(), (0, Ax.d)(sx)
+         (0, xp.i)((() => {
+           (0, dU.d)() || UU.probeWebgl2AheadOfJoin()
+         })), await pU, (0, Yp.c)(), (0, xp.i)(jp)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L396-L398` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L619-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L619-L621) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L396-L398)

```diff
-     var hx = Qm(1139),
-       Ux = Qm(1246),
-       Nx = Qm(1397);
+     var tp = aU(1203),
+       Jp = aU(1322),
+       yp = aU(1484);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L408` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L631) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L408)

```diff
-       (Ix ??= (0, zm.o)(jm.S).then((mm => !0 === mm), (() => !1)), Ix).then((async Qm => {
+       (op ??= (0, oU.v)(yU.S).then((UU => !0 === UU), (() => !1)), op).then((async aU => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L416` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L639) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L416)

```diff
-       return Promise.all([Qm.e(275), Qm.e(281)]).then((() => Qm(54991)))
+       return Promise.all([aU.e(276), aU.e(282)]).then((() => aU(55616)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L420` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L643) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L420)

```diff
-       return Qm.e(275).then((() => Qm(54996)))
+       return aU.e(276).then((() => aU(55623)))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L423-L438` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L646) · [Before (L423-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L423-L438)

```diff
-       return await async function() {
-         if ((0, tx.f)()) {
-           if ((0, gm.f)()) try {
-             await (0, tx.q)("wasm loads ahead");
-             const mm = await (0, Sx.importClientLoad)();
-             Tx = !0, (0, kx.j)("prefetch"), await Promise.race([mm.startLoadAheadOfJoin(rx()), dx()]), await (0, tx.q)("wasm previews");
-             const {
-               pagePreviews: xm
-             } = await Promise.all([Qm.e(228), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(293), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(114), Qm.e(292), Qm.e(60), Qm.e(206), Qm.e(351), Qm.e(313), Qm.e(85)]).then((() => Qm(55024)));
-             xm().prefetch((0, tx.f)() ? tx.q : void 0)
-           } catch (mm) {
-             console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", mm)
-           }
-           await dx()
-         }
-       }(), (0, Sx.loadWasmPreviews)()
+       return await ip(), (0, Np.loadWasmPreviews)()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L441-L449` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L649-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L649-L650) · [Before (L441-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L441-L449)

```diff
-       ! function(mm, xm) {
-         if (!Om.e.get("isKeydownEnabled") || mm.repeat || (0, bx.c)(mm)) return;
-         if ("Escape" !== mm.key && (0, bx.f)(mm.target)) return;
-         const Qm = mm.code;
-         "Escape" === mm.key ? (0, Vx.m)(mm) : Dx.t.OpenSettingsPage.includes(Qm) ? (0, Vx.M)(mm, ex.r.SETTINGS) : Dx.t.OpenSettings.includes(Qm) ? (0, Vx.L)(mm) : Dx.t.OpenCharacterCustomization.includes(Qm) ? (0, Fx.b)() || (0, Vx.M)(mm, ex.r.CUSTOMISATION, xm()) : Dx.t.ShowDebu … [truncated]
-           showDebugOverlay: !Om.e.get("showDebugOverlay")
-         })
-       }(mm, ux)
-     })), document.addEventListener("pointerup", yx, !0), document.addEventListener("click", yx, !0)), (0, gm.f)() ? (0, cm.f)(fx) : Gx("save_data");
+       Rp(UU, Fp)
+     })), document.addEventListener("pointerup", Cp, !0), document.addEventListener("click", Cp, !0)), (0, HU.g)() ? (0, hU.g)(Qp) : ep("save_data");
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L454` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L655) · [Before (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L454)

```diff
-           (0, Ux.f)(am.location.pathname) && (Qm(), wx(), (0, hx.c)().then((() => {
+           (0, Jp.f)(EU.location.pathname) && (aU(), kp(), (0, tp.f)().then((() => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L464-L474` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L665-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L665-L666) · [Before (L464-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L464-L474)

```diff
-         (0, ym.h)(mm) && !(0, ym.e)(mm) && (xm = Dm.f.getItem(Pm), am = Date.now(), "number" !== typeof xm || am < xm || am - xm >= tm) && (0, cm.f)((() => {
-           (async function() {
-             if ("landingPage" !== Om.e.get("gameState")) return;
-             const mm = await (0, um.d)();
-             if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.listing)) return;
-             Dm.f.setItem(Pm, Date.now());
-             const {
-               followListingUpdates: xm
-             } = await Promise.all([Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(201)]).then((() => Qm(55021)));
-             await xm(mm, mm.listing) || Dm.f.removeItem(Pm)
-           })().catch((mm => {
+         (0, vU.o)(UU) && !(0, vU.l)(UU) && (pU = VU.g.getItem(CU), aU = Date.now(), "number" !== typeof pU || aU < pU || aU - pU >= 36e5) && (0, hU.g)((() => {
+           rU().catch((UU => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L478-L480` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L670-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L670-L672) · [Before (L478-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L478-L480)

```diff
-       }(), em.shaderPackPage.prefetchHint() && (0, gm.f)() && (0, cm.f)((() => {
-         (0, nm.b)() || (0, Km.d)() || (0, Fm.shaderPackPresetTestUndecided)() || (0, bm.shaderPackPresetV2Undecided)() || (0, Fm.shaderPackPresetTestLeftHere)() || (0, Ym.b)() || ((0, ym.c)(!0), em.shaderPackPage.loadAhead().finally((() => {
-           (0, ym.c)(!1)
+       }(), AU.shaderPackPage.prefetchHint() && (0, HU.g)() && (0, hU.g)((() => {
+         (0, dU.d)() || (0, DU.c)() || (0, nU.shaderPackPresetTestUndecided)() || (0, MU.shaderPackPresetV2Undecided)() || (0, nU.shaderPackPresetTestLeftHere)() || (0, sU.d)() || ((0, vU.e)(!0), AU.shaderPackPage.loadAhead().finally((() => {
+           (0, vU.e)(!1)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L484-L629` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L676) · [Before (L484-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L484-L629)

```diff
-       const xm = function(mm) {
-         return async function(xm, Qm, Om, nm, gm, Ym, cm) {
-           let {
-             retrying: Km,
-             state: ym
-           } = xm;
-           const em = Km ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
-           let Fm, bm = performance.now();
-           Ym.addEventListener("abort", (() => {
-             (0, pm.b)()
-           }), {
-             once: !0
-           });
-           const {
-             serverWait: Vm
-           } = ym, Dm = function() {
- ... (130 more removed lines; see GitHub link above)
+       const pU = cp(UU);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L635-L636` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L682-L683) · [Before (L635-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L635-L636)

```diff
-           serverWait: new im.d(nm, (mm => {
-             Sm.k.LK("waitingForServer", mm)
+           serverWait: new JU.b(dU, (UU => {
+             FU.n.Ov("waitingForServer", UU)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L643-L644` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L690-L691) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L643-L644)

```diff
-           direct: !(0, Jm.F)(Om),
-           quickPlay: (0, Jm.F)(Xm),
+           direct: !(0, TU.I)(XU),
+           quickPlay: (0, TU.I)(cU),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L646` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L693) · [Before (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L646)

```diff
-           review: (0, hm.k)(),
+           review: (0, uU.m)(),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L663` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L710) · [Before (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L663)

```diff
-         return console.error("The wasm client did not load:", ym), (0, hm.r)({
+         return console.error("The wasm client did not load:", vU), (0, uU.s)({
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L665` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L712) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L665)

```diff
-         }), am.b.errorWithCode(String(ym), Xm.k.CONNECT_TO_GAME_SERVER, {
+         }), EU.c.errorWithCode(String(vU), cU.l.CONNECT_TO_GAME_SERVER, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L668` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L715) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L668)

```diff
-           bQ: xm.aborted
+           Fp: pU.aborted
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L683-L923` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L730) · [Before (L683-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L683-L923)

```diff
-   10254: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => bm,
-       c: () => Jm,
-       f: () => um,
-       h: () => Pm,
-       l: () => Dm
-     });
-     var am = Qm(10263),
-       Xm = Qm(1567),
-       Om = Qm(32),
-       nm = Qm(822),
-       gm = Qm(1493),
-       Ym = Qm(2365),
-       cm = Qm(10258),
-       Km = Qm(2507),
- ... (225 more removed lines; see GitHub link above)
+   43231: (UU, pU, aU) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L927-L928` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L735) · [Before (L927-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L927-L928)

```diff
-       i: () => Fm,
-       m: () => ym
+       k: () => AU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L930-L933` → after: `L737-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L737-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L737-L740) · [Before (L930-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L930-L933)

```diff
-     var am = Qm(135),
-       Xm = Qm(1108),
-       Om = Qm(1197),
-       nm = Qm(32);
+     var EU = aU(153),
+       cU = aU(1177),
+       XU = aU(1282),
+       dU = aU(43);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L943` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L750) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L943)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L948` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L763) · [Before (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L948)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).setItem(hU, !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L952-L953` → after: `L767-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L767-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L767-L771) · [Before (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L952-L953)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
-       return (0, Om.c)(mm, gm)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).removeItem(hU)
+     }
+ 
+     function MU() {
+       return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).getItem(hU)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L957-L965` → after: `L775-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L775-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L775-L788) · [Before (L957-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L957-L965)

```diff
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
-       const Qm = (0, Om.c)(xm, gm),
-         Km = function(mm) {
-           const xm = mm.getItem(Ym);
-           return "string" !== typeof xm ? null : xm
-         }(xm),
-         ym = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
-         }(xm);
+       const pU = UU.getItem(sU);
+       return "string" !== typeof pU ? null : pU
+     }
+ 
+     function VU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
+       return (0, XU.e)(UU, HU)
+     }
+ 
+     function bU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.j;
+       const aU = (0, XU.e)(pU, HU),
+         EU = KU(pU),
+         hU = MU(pU);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L967-L976` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L790) · [Before (L967-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L967-L976)

```diff
-       return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
-           const Xm = (0, am.qb)(mm),
-             Om = (0, am.qb)(xm),
-             nm = (0, am.ob)(mm),
-             gm = (0, am.ob)(xm);
-           return !(Xm !== Om || !Qm) || Xm === Om && nm === gm
-         }(Km, mm, ym) ? Qm : (0, Xm.g)(), (0, Om.k)(xm, gm, em), xm.setItem(Ym, mm),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).removeItem(cm)
-         }(xm), em
+       return DU = null !== aU && null !== EU && (0, XU.f)(pU, HU) && vU(EU, UU, hU) ? aU : (0, cU.d)(), (0, XU.j)(pU, HU, DU), pU.setItem(sU, UU), nU(pU), DU
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L979` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L793) · [Before (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L979)

```diff
-   42589: (mm, xm, Qm) => {
+   43224: (UU, pU, aU) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L982` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L796) · [Before (L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L982)

```diff
-       e: () => dm
+       f: () => IU
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L984-L990` → after: `L798-L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L798-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L798-L801) · [Before (L984-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L984-L990)

```diff
-     var am = Qm(127),
-       Xm = Qm(123),
-       Om = Qm(1010),
-       nm = Qm(3944),
-       gm = Qm(451),
-       Ym = Qm(2444),
-       cm = Qm(135),
+     var EU = aU(144),
+       cU = aU(139),
+       XU = aU(1064),
+       dU = aU(3977),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L992-L1007` → after: `L803-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L803-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L803-L821) · [Before (L992-L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L992-L1007)

```diff
-       ym = Qm(2552),
-       em = Qm(1603),
-       Fm = Qm(7641),
-       bm = Qm(89),
-       Vm = Qm(822),
-       Dm = Qm(2403),
-       um = Qm(765),
-       Pm = Qm(42596),
-       tm = Qm(32),
-       Jm = Qm(1189),
-       Am = Qm(2181),
-       Zm = Qm(1012),
-       km = Qm(42204),
-       om = Qm(1747),
-       Sm = Qm(7202),
-       Tm = Qm(2263);
+       sU = aU(4793),
+       hU = aU(153),
+       DU = aU(473),
+       vU = aU(2597),
+       AU = aU(1722),
+       nU = aU(7792),
+       MU = aU(106),
+       KU = aU(871),
+       VU = aU(2485),
+       bU = aU(823),
+       CU = aU(43231),
+       rU = aU(43),
+       TU = aU(1274),
+       fU = aU(2252),
+       WU = aU(1068),
+       qU = aU(42784),
+ ... (3 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1011` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L825) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1011)

```diff
-       return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (xm = navigator.language) && void 0 !== xm ? xm : "none"], "en-gb"]
+       return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (pU = navigator.language) && void 0 !== pU ? pU : "none"], "En-Gb"]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1015-L1016` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L829-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L829-L830) · [Before (L1015-L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1015-L1016)

```diff
-       const Gm = (0, am.g)(xm) ? (0, am.p)(xm) : null,
-         fm = mm.isLoggedIn() && void 0 !== (0, Xm.b)(Om.l, Vm.siteUsed) ? (0, Zm.h)() : null,
+       const xU = (0, EU.i)(pU) ? (0, EU.s)(pU) : null,
+         zU = UU.isLoggedIn() && void 0 !== (0, cU.c)(XU.n, KU.siteUsed) ? (0, WU.e)() : null,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1019` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L833) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1019)

```diff
-         } = (0, om.e)(),
+         } = (0, lU.b)(),
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1025-L1027` → after: `L839-L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L839-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L839-L841) · [Before (L1025-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1025-L1027)

```diff
-             joinDiscord: !!tm.f.getItem("DiscordPressed"),
-             newGo: Fm.c,
-             ...(0, Am.f)(mm.getMetricsCookies()),
+             joinDiscord: !!rU.g.getItem("DiscordPressed"),
+             newGo: nU.b,
+             ...(0, fU.e)(UU.getMetricsCookies()),
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1030` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L844) · [Before (L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1030)

```diff
-             [nm.b]: String(!(0, Sm.b)())
+             [dU.c]: String(!(0, RU.c)())
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1043` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L857) · [Before (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1043)

```diff
-           version: gm.c,
+           version: HU.b,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1046-L1048` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L860-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L860-L862) · [Before (L1046-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1046-L1048)

```diff
-           playSessionId: (0, Pm.i)(xm),
-           visitSessionId: (0, Jm.g)(),
-           clientReason: ym.o.reason,
+           playSessionId: (0, CU.g)(pU),
+           visitSessionId: (0, TU.l)(),
+           clientReason: vU.n.reason,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1050` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L864) · [Before (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1050)

```diff
-           utcOffsetMinutes: (0, Ym.i)(),
+           utcOffsetMinutes: (0, sU.h)(),
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1052-L1053` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L866-L867) · [Before (L1052-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1052-L1053)

```diff
-           ...null !== em.h && {
-             diagClaim: em.h.claimId
+           ...null !== AU.u && {
+             diagClaim: AU.u.claimId
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1062-L1063` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L876-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L876-L877) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1062-L1063)

```diff
-       return null !== Gm && (0, cm.hc)(Gm) ? (Um.lobbyName = (0, am.f)(Gm, (0, am.l)(xm), Qm), {
-         roomName: `classic_${Km.e}`,
+       return null !== xU && (0, hU.Ic)(xU) ? (uU.lobbyName = (0, EU.e)(xU, (0, EU.p)(pU), aU), {
+         roomName: `classic_${DU.f}`,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1071` → after: `L885-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L885-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L885-L1075) · [Before (L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1071)

```diff
-   42633: (mm, xm, Qm) => {
+   10423: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => AU,
+       e: () => nU,
+       i: () => VU
+     });
+     var EU = aU(10437),
+       cU = aU(1690),
+       XU = aU(1572),
+       dU = aU(1566),
+       HU = aU(10426),
+       sU = aU(10432),
+       hU = aU(1182);
+     const DU = 1e3,
+       vU = 3e4,
+       AU = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");
+ ... (175 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1075` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1079) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1075)

```diff
-     var am = Qm(1595);
+     var EU = aU(1718);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1093` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1097) · [Before (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1093)

```diff
-   10263: (mm, xm, Qm) => {
+   10437: (UU, pU, aU) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1096-L1099` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1102-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1102-L1103) · [Before (L1096-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1096-L1099)

```diff
-       h: () => Xm,
-       k: () => Om,
-       n: () => nm,
-       p: () => gm
+       f: () => dU,
+       j: () => HU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1104` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1108) · [Before (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1104)

```diff
-       return `${am}${mm}`
+       return `${EU}${UU}`
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1120` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1124) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1120)

```diff
-   42615: (mm, xm, Qm) => {
+   43248: (UU, pU, aU) => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1122` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1126) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1122)

```diff
-       e: () => Xm
+       d: () => cU
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1124` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1128) · [Before (L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1124)

```diff
-     var am = Qm(110);
+     var EU = aU(125);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1128` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1132) · [Before (L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/172.js#L1128)

```diff
-       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
+       return null !== (pU = null === (aU = (0, EU.o)(UU)) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   10258: (mm, xm, Qm) => {
+   10426: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L7-L8` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L12-L19) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L7-L8)

```diff
-       h: () => Xm,
-       i: () => Om
+       g: () => DU,
+       i: () => AU,
+       m: () => HU,
+       n: () => sU,
+       r: () => hU,
+       s: () => cU,
+       w: () => XU,
+       x: () => vU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L10` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L21-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L21-L30) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L10)

```diff
-     var am = Qm(1123);
+     var EU = aU(1182);
+     const cU = 1e3,
+       XU = 500,
+       dU = 2500,
+       HU = 5e3,
+       sU = 2,
+       hU = 16e3,
+       DU = 250,
+       vU = 2e4,
+       AU = 8e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L16` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L36) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L16)

```diff
-     const Om = new class {
+     class MU {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L43` → after: `L66-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L66-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L66-L86) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L43)

```diff
-     };
+     }
+     const KU = new MU,
+       VU = new MU,
+       bU = new MU;
+     class CU {
+       constructor(UU, pU, aU) {
+         this.legs = pU, this.countdown = void 0, this.stopped = !1, this.counted = !1, this.countdown = new EU.b(UU, (() => {
+           void 0 !== aU ? this.countdown = new EU.b(DU, (() => {
+             pU.awaited && aU(), setTimeout((() => {
+               this.count()
+             }), 0)
+           })) : this.count()
+         }))
+       }
+       count() {
+         this.stopped || (this.counted = !0, this.legs.add())
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L46-L51` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L89-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L93) · [Before (L46-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L46-L51)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new am.e(45e3, mm), this.slow = new am.e(8e3, (() => {
-           this.countedSlow = !0, Om.add()
-         }))
-       }
-       restart() {
-         Om.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "socket",
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+         this.readAnswers = aU, this.timeout = void 0, this.slow = new CU(8e3, KU), this.quiet = void 0, this.silentRoom = null, this.stopped = !1, this.timeout = new EU.b(45e3, (() => {
+           this.readAnswers(), UU()
+         })), this.quiet = "seat" === pU ? new CU(cU, VU) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L54` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L96-L100) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L54)

```diff
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+         var UU, pU;
+         this.stopped = !0, this.timeout.stop(), this.slow.stop(), null === (UU = this.quiet) || void 0 === UU || UU.stop(), null === (pU = this.silentRoom) || void 0 === pU || pU.stop()
+       }
+       heard() {
+         VU.answer()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L60-L63` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L106) · [Before (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L60-L63)

```diff
-         this.slow.stop(), this.uncountSlow(), Om.answer()
-       }
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Om.remove())
+         this.slow.stop(), KU.answer(), this.stopped || (this.silentRoom = new CU(8e3, bU, this.readAnswers))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L67` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L110) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L67)

```diff
-   42212: (mm, xm, Qm) => {
+   42790: (UU, pU, aU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L69` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L112) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L69)

```diff
-       e: () => Om,
+       d: () => XU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L74` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L117) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L74)

```diff
-       q: () => Km
+       n: () => DU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L76-L77` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L119-L120) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L76-L77)

```diff
-     var am = Qm(898);
-     const Xm = 32 * Qm(41929).h,
+     var EU = aU(951);
+     const cU = 32 * aU(42514).e,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L82` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L125) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L82)

```diff
-         const mm = em(am.g.maxChunkHorizAddDistance + 1, am.g.maxChunkVertAddDistance + 1);
+         const UU = AU(EU.f.maxChunkHorizAddDistance + 1, EU.f.maxChunkVertAddDistance + 1);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L94-L95` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L137-L138) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L94-L95)

```diff
-       let Qm = am.g.maxChunkHorizAddDistance,
-         Xm = am.g.maxChunkVertAddDistance;
+       let aU = EU.f.maxChunkHorizAddDistance,
+         cU = EU.f.maxChunkVertAddDistance;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L120` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L163) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L120)

```diff
-       return mm === xm ? Om + am * am <= mm * mm : mm > xm ? Math.abs(am) <= xm && Om + am * am <= mm * mm : Om <= mm * mm && Om + am * am <= xm * xm
+       return UU === pU ? XU + EU * EU <= UU * UU : UU > pU ? Math.abs(EU) <= pU && XU + EU * EU <= UU * UU : XU <= UU * UU && XU + EU * EU <= pU * pU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L123` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L166) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L123)

```diff
-   42221: (mm, xm, Qm) => {
+   10439: (UU, pU, aU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L125-L126` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L168-L169) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L125-L126)

```diff
-       b: () => Tm,
-       e: () => Zm,
+       A: () => HU,
+       d: () => hU,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L128-L129` → after: `L171-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L171-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L171-L177) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L128-L129)

```diff
-       j: () => om,
-       l: () => Fm
+       k: () => dU,
+       m: () => cU,
+       q: () => nU,
+       t: () => DU,
+       v: () => sU,
+       w: () => AU,
+       z: () => vU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L131-L139` → after: `L179-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L179-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L179-L244) · [Before (L131-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L131-L139)

```diff
-     var am = Qm(41929),
-       Xm = Qm(42212);
-     const Om = 64 * am.d,
-       nm = 40 * am.h,
-       gm = 36 * am.h,
-       Ym = 20 * am.h,
-       cm = 2 * am.h,
-       Km = 5 * am.h,
-       ym = 3 * am.h;
+     var EU = aU(2618);
+     const cU = new Uint8Array([12]),
+       XU = 2e3,
+       dU = 257;
+ 
+     function HU(UU) {
+       const pU = new Uint8Array(4);
+       return new DataView(pU.buffer).setUint32(0, UU, !0), pU
+     }
+     class sU extends Error {
+       constructor() {
+         super("the game was left while it reconnected"), this.name = "AbortError"
+       }
+     }
+     class hU extends Error {
+       constructor(UU, pU) {
+ ... (50 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L148-L152` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L253-L257) · [Before (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L148-L152)

```diff
-     const bm = 2 * am.h,
-       Vm = 4 * am.h,
-       Dm = 35 * am.h + bm + Vm,
-       um = 6.5 * am.h,
-       Pm = 132.5 * am.d;
+     const MU = 2 * EU.e,
+       KU = 4 * EU.e,
+       VU = 35 * EU.e + MU + KU,
+       bU = 6.5 * EU.e,
+       CU = 132.5 * EU.b;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L158` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L263) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L158)

```diff
-     tm(Xm.e), am.h, am.h, am.h, am.h, am.h;
+     rU(cU.d), EU.e, EU.e, EU.e, EU.e, EU.e;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L169` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L274) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L169)

```diff
-       return mm >= Xm.e ? Jm : Am
+       return UU >= cU.d ? TU : fU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L223` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L328) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L223)

```diff
-         return om(this.memory.memoryBytes(), mm, null !== (Qm = this.ceilingBytes) && void 0 !== Qm ? Qm : xm)
+         return lU(this.memory.memoryBytes(), UU, null !== (aU = this.ceilingBytes) && void 0 !== aU ? aU : pU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L232` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L337) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L232)

```diff
-           Om = Math.max(xm + (this.ballastOn() ? Km : 0), Xm),
+           XU = Math.max(pU + (this.ballastOn() ? DU : 0), cU),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L236-L237` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L341-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L341-L342) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L236-L237)

```diff
-           const mm = "least" === nm ? `took ${Xm} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Om} bytes was refused at ${am} bytes; ${mm}`)
+           const UU = "least" === dU ? `took ${cU} bytes instead` : "frames grow it in steps";
+           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${XU} bytes was refused at ${EU} bytes; ${UU}`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L263` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L368) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L263)

```diff
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (xm = this.shedding.readDistanceInUse()) && void 0 !== xm ? xm : this.distanceInUse);
+           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (pU = this.shedding.readDistanceInUse()) && void 0 !== pU ? pU : this.distanceInUse);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L271` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L376) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L271)

```diff
-         this.noteWorker(`Mesh${mm}`, xm)
+         this.noteWorker(`Mesh${UU}`, pU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L274` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L379) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L274)

```diff
-         this.workerGone(`Mesh${mm}`)
+         this.workerGone(`Mesh${UU}`)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L297-L298` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L402-L403) · [Before (L297-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L297-L298)

```diff
-             wasmMemoryNow: `${(0,am.l)(Qm)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Qm / am.h))
+             wasmMemoryNow: `${(0,EU.i)(aU)} MiB`,
+             wasmMemoryMiB: String(Math.floor(aU / EU.e))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L305-L306` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L410-L411) · [Before (L305-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L305-L306)

```diff
-             xm = 0 === this.peakStoredChunks ? "-" : (mm / this.peakStoredChunks / am.d).toFixed(1);
-           Xm.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${xm} KiB`
+             pU = 0 === this.peakStoredChunks ? "-" : (UU / this.peakStoredChunks / EU.b).toFixed(1);
+           cU.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${pU} KiB`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L311-L312` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L416-L417) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L311-L312)

```diff
-           }] of this.workers) Xm[`wasmMemory${am}`] = rm(gm) + (Ym ? " (gone)" : "");
-         const nm = null !== (mm = null === (xm = this.footprint) || void 0 === xm ? void 0 : xm.describe()) && void 0 !== mm ? mm : null;
+           }] of this.workers) cU[`wasmMemory${EU}`] = PU(HU) + (sU ? " (gone)" : "");
+         const dU = null !== (UU = null === (pU = this.footprint) || void 0 === pU ? void 0 : pU.describe()) && void 0 !== UU ? UU : null;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L317-L318` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L422-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L422-L423) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L317-L318)

```diff
-         let nm = (null !== (mm = null === (xm = this.main) || void 0 === xm ? void 0 : xm.reservesRefused) && void 0 !== mm ? mm : 0) + this.replacedRefusals.reserves,
-           gm = (null !== (Qm = null === (Xm = this.main) || void 0 === Xm ? void 0 : Xm.allocationsRefused) && void 0 !== Qm ? Qm : 0) + this.replacedRefusals.allocations;
+         let dU = (null !== (UU = null === (pU = this.main) || void 0 === pU ? void 0 : pU.reservesRefused) && void 0 !== UU ? UU : 0) + this.replacedRefusals.reserves,
+           HU = (null !== (aU = null === (cU = this.main) || void 0 === cU ? void 0 : cU.allocationsRefused) && void 0 !== aU ? aU : 0) + this.replacedRefusals.allocations;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L324-L325` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L429-L430) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L324-L325)

```diff
-           wasmMainMiB: Number((0, am.l)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, am.l)(this.workersMemoryBytes())),
+           wasmMainMiB: Number((0, EU.i)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, EU.i)(this.workersMemoryBytes())),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L376` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L481) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L376)

```diff
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${mm}: frames grow on demand from here`)
+         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${UU}: frames grow on demand from here`)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L402-L403` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L507-L508) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/173.js#L402-L403)

```diff
-       const xm = (mm, xm) => `${mm}/${(0,am.l)(xm)}`;
-       return `memory ${(0,am.l)(mm.memoryBytes)} live ${(0,am.l)(mm.liveBytes)} peak ${(0,am.l)(mm.peakLiveBytes)} unused ${(0,am.l)(mm.unusedBytes)} ceiling ${(0,am.l)(mm.ceilingBytes)} MiB; grows upFront ${xm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${xm(mm.grows.ahead,mm … [truncated]
+       const pU = (UU, pU) => `${UU}/${(0,EU.i)(pU)}`;
+       return `memory ${(0,EU.i)(UU.memoryBytes)} live ${(0,EU.i)(UU.liveBytes)} peak ${(0,EU.i)(UU.peakLiveBytes)} unused ${(0,EU.i)(UU.unusedBytes)} ceiling ${(0,EU.i)(UU.ceilingBytes)} MiB; grows upFront ${pU(UU.grows.upFront,UU.grownBytes.upFront)} ahead ${pU(UU.grows.ahead,UU … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   43437: (mm, xm, Qm) => {
+   43995: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L8)

```diff
-     var am = Qm(10268);
+     var EU = aU(10447);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L13` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L35) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L13)

```diff
-       const Xm = null !== (Qm = null === (am = /^\/\/ ?(.*)$/m.exec(xm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : "";
+       const cU = null !== (aU = null === (EU = /^\/\/ ?(.*)$/m.exec(pU)) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : "";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L44` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L66) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L44)

```diff
-           Ym = null !== (Xm = xm.get(gm)) && void 0 !== Xm ? Xm : new Map;
+           sU = null !== (EU = pU.get(cU)) && void 0 !== EU ? EU : new Map;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L49-L69` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L71) · [Before (L49-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L49-L69)

```diff
-           return function(mm, xm) {
-             var Qm;
-             const Xm = xm.get("pack.json");
-             return {
-               name: Xm && null !== (Qm = JSON.parse(Xm).name) && void 0 !== Qm ? Qm : mm,
-               fileName: `${mm}.zip`,
-               detail: [...xm.keys()].join(", "),
-               blob: () => {
-                 const Qm = (0, am.c)([...xm].map((xm => {
-                   let [Qm, am] = xm;
-                   return {
-                     name: `${mm}/${Qm}`,
-                     text: am
-                   }
-                 })));
-                 return new Blob([Qm], {
- ... (5 more removed lines; see GitHub link above)
+           return XU(pU, aU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L79` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L81) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L79)

```diff
-     const cm = Qm(43444);
+     const DU = aU(43997);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L85` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L87) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L85)

```diff
-   10268: (mm, xm, Qm) => {
+   10447: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L132` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L134) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L132)

```diff
-   43444: (mm, xm, Qm) => {
+   43997: (UU, pU, aU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L134-L180` → after: `L136-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L136-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L136-L182) · [Before (L134-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L134-L180)

```diff
-       "./bloxd-api.wgsl": 8479,
-       "./clouds/clouds.wgsl": 43448,
-       "./clouds/pack.json": 43456,
-       "./clouds/pack.wgsl": 43463,
-       "./crack/pack.json": 43465,
-       "./crack/pack.wgsl": 43474,
-       "./default/pack.json": 43481,
-       "./default/pack.wgsl": 8485,
-       "./dissolve/pack.json": 43488,
-       "./dissolve/pack.wgsl": 43495,
-       "./invert/pack.json": 43499,
-       "./invert/pack.wgsl": 43501,
-       "./preset_high/clouds.wgsl": 43507,
-       "./preset_high/common.wgsl": 43514,
-       "./preset_high/foam.wgsl": 43519,
-       "./preset_high/ice.wgsl": 43522,
- ... (31 more removed lines; see GitHub link above)
+       "./bloxd-api.wgsl": 8635,
+       "./clouds/clouds.wgsl": 44005,
+       "./clouds/pack.json": 44009,
+       "./clouds/pack.wgsl": 44017,
+       "./crack/pack.json": 44021,
+       "./crack/pack.wgsl": 44029,
+       "./default/pack.json": 44034,
+       "./default/pack.wgsl": 8641,
+       "./dissolve/pack.json": 44043,
+       "./dissolve/pack.wgsl": 44047,
+       "./invert/pack.json": 44050,
+       "./invert/pack.wgsl": 44056,
+       "./preset_high/clouds.wgsl": 44062,
+       "./preset_high/common.wgsl": 44065,
+       "./preset_high/foam.wgsl": 44067,
+       "./preset_high/ice.wgsl": 44075,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L197` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L199) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L197)

```diff
-     }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 43444
+     }, cU.resolve = XU, UU.exports = cU, cU.id = 43997
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L199` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L201) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L199)

```diff
-   43448: mm => {
+   44005: UU => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L202` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L204) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L202)

```diff
-   43456: mm => {
+   44009: UU => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L205` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L207) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L205)

```diff
-   43463: mm => {
+   44017: UU => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L208` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L210) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L208)

```diff
-   43465: mm => {
+   44021: UU => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L211` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L213) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L211)

```diff
-   43474: mm => {
+   44029: UU => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L214` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L216) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L214)

```diff
-   43481: mm => {
+   44034: UU => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L217` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L219) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L217)

```diff
-   43488: mm => {
+   44043: UU => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L220` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L222) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L220)

```diff
-   43495: mm => {
+   44047: UU => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L223` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L225) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L223)

```diff
-   43499: mm => {
+   44050: UU => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L226` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L228) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L226)

```diff
-   43501: mm => {
+   44056: UU => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L229` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L231) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L229)

```diff
-   43507: mm => {
+   44062: UU => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L232` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L234) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L232)

```diff
-   43514: mm => {
+   44065: UU => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L235` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L237) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L235)

```diff
-   43519: mm => {
+   44067: UU => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L238` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L240) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L238)

```diff
-   43522: mm => {
+   44075: UU => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L241` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L243) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L241)

```diff
-   43529: mm => {
+   44083: UU => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L244` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L246) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L244)

```diff
-   43533: mm => {
+   44090: UU => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L247` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L249) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L247)

```diff
-   43537: mm => {
+   44098: UU => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L250` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L252) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L250)

```diff
-   43542: mm => {
+   44106: UU => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L253` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L255) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L253)

```diff
-   43549: mm => {
+   44109: UU => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L256` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L258) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L256)

```diff
-   43556: mm => {
+   44114: UU => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L259` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L261) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L259)

```diff
-   43565: mm => {
+   44122: UU => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L262` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L264) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L262)

```diff
-   43568: mm => {
+   44130: UU => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L265` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L267) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L265)

```diff
-   43570: mm => {
+   44132: UU => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L268` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L270) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L268)

```diff
-   43577: mm => {
+   44135: UU => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L271` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L273) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L271)

```diff
-   43585: mm => {
+   44142: UU => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L274` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L276) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L274)

```diff
-   43588: mm => {
+   44147: UU => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L279) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/174.js#L277)

```diff
-   43596: mm => {
+   44156: UU => {
```
