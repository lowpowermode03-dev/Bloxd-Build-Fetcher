# Changed — Bundle Modifications Report (Part 019 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `19 / 172` (**353** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (2867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1072. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14167-L14168` → after: `L14167-L14168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14167-L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14167-L14168) · [Before (L14167-L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14167-L14168)

```diff
-               reason: qr.some((UU => UU.test(cU))) && 0 === sU ? "filler" : null,
-               names: sU
+               reason: HU.some((CC => CC.test(wC))) && 0 === kC ? "filler" : null,
+               names: kC
```

#### 1073. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14172-L14178` → after: `L14172-L14178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14172-L14178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14172-L14178) · [Before (L14172-L14178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14172-L14178)

```diff
-           function Gr(UU, pU, aU) {
-             let EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-             const cU = UU.split("\n"),
-               XU = [];
-             for (let sU = 0; sU < cU.length;) {
-               if (!kC.test(cU[sU])) {
-                 sU++;
+           function BU(CC, FC, zC) {
+             let IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+             const wC = CC.split("\n"),
+               cC = [];
+             for (let kC = 0; kC < wC.length;) {
+               if (!Yf.test(wC[kC])) {
+                 kC++;
```

#### 1074. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14181-L14196` → after: `L14181-L14196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14181-L14196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14181-L14196) · [Before (L14181-L14196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14181-L14196)

```diff
-               const UU = Er(cU, sU).textEnd,
-                 EU = cU.slice(sU, UU).join("\n").replace(kC, "");
-               XU.push({
-                 start: sU,
-                 end: UU,
-                 verdict: Lr(EU, pU, aU)
-               }), sU = UU
-             }
-             const dU = XU.filter((UU => null !== UU.verdict.reason));
-             if (EU && dU.length > 0 && dU.length === XU.length) {
-               const UU = dU.reduce(((UU, pU) => pU.verdict.names > UU.verdict.names ? pU : UU));
-               dU.splice(dU.indexOf(UU), 1)
-             }
-             const HU = dU.map((UU => ({
-               markdown: cU.slice(UU.start, UU.end).join("\n"),
-               reason: UU.verdict.reason
+               const CC = cU(wC, kC).textEnd,
+                 IC = wC.slice(kC, CC).join("\n").replace(Yf, "");
+               cC.push({
+                 start: kC,
+                 end: CC,
+                 verdict: TU(IC, FC, zC)
+               }), kC = CC
+             }
+             const gC = cC.filter((CC => null !== CC.verdict.reason));
+             if (IC && gC.length > 0 && gC.length === cC.length) {
+               const CC = gC.reduce(((CC, FC) => FC.verdict.names > CC.verdict.names ? FC : CC));
+               gC.splice(gC.indexOf(CC), 1)
+             }
+             const yC = gC.map((CC => ({
+               markdown: wC.slice(CC.start, CC.end).join("\n"),
+               reason: CC.verdict.reason
```

#### 1075. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14199-L14216` → after: `L14199-L14216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14199-L14216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14199-L14216) · [Before (L14199-L14216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14199-L14216)

```diff
-               markdown: cU.filter(((UU, pU) => !dU.some((UU => pU >= UU.start && pU < UU.end)))).join("\n"),
-               hidden: HU
-             }
-           }
- 
-           function Sr(UU, pU, aU) {
-             const EU = eC(UU);
-             if (null === EU.nextChange) return Gr(UU, pU, aU);
-             const cU = UU => UU.replace(/\s+/g, " ").trim(),
-               XU = new Set(EU.rest.flatMap((UU => "list" !== UU.kind || UU.ordered ? [] : UU.items.map((UU => cU(UU.text)))))),
-               dU = UU.split("\n"),
-               HU = [],
-               sU = [];
-             for (let hU = 0; hU < dU.length;) {
-               const UU = /^[-*+]\s+(.*)$/.exec(dU[hU]),
-                 EU = null === UU ? hU + 1 : Er(dU, hU).textEnd;
- ... (2 more removed lines; see GitHub link above)
+               markdown: wC.filter(((CC, FC) => !gC.some((CC => FC >= CC.start && FC < CC.end)))).join("\n"),
+               hidden: yC
+             }
+           }
+ 
+           function XU(CC, FC, zC) {
+             const IC = lf(CC);
+             if (null === IC.nextChange) return BU(CC, FC, zC);
+             const wC = CC => CC.replace(/\s+/g, " ").trim(),
+               cC = new Set(IC.rest.flatMap((CC => "list" !== CC.kind || CC.ordered ? [] : CC.items.map((CC => wC(CC.text)))))),
+               gC = CC.split("\n"),
+               yC = [],
+               kC = [];
+             for (let GC = 0; GC < gC.length;) {
+               const CC = /^[-*+]\s+(.*)$/.exec(gC[GC]),
+                 IC = null === CC ? GC + 1 : cU(gC, GC).textEnd;
+ ... (2 more added lines; see GitHub link above)
```

#### 1076. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14219-L14224` → after: `L14219-L14224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14219-L14224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14219-L14224) · [Before (L14219-L14224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14219-L14224)

```diff
-               const DU = dU.slice(hU, EU).join("\n"),
-                 vU = Lr(DU.replace(kC, ""), pU, aU);
-               null === vU.reason ? sU.push(...dU.slice(hU, EU)) : HU.push({
-                 markdown: DU,
-                 reason: vU.reason
-               }), hU = EU
+               const vC = gC.slice(GC, IC).join("\n"),
+                 pC = TU(vC.replace(Yf, ""), FC, zC);
+               null === pC.reason ? kC.push(...gC.slice(GC, IC)) : yC.push({
+                 markdown: vC,
+                 reason: pC.reason
+               }), GC = IC
```

#### 1077. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14227-L14228` → after: `L14227-L14228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14227-L14228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14227-L14228) · [Before (L14227-L14228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14227-L14228)

```diff
-               markdown: sU.join("\n"),
-               hidden: HU
+               markdown: kC.join("\n"),
+               hidden: yC
```

#### 1078. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14232-L14233` → after: `L14232-L14233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14232-L14233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14232-L14233) · [Before (L14232-L14233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14232-L14233)

```diff
-           function ir(UU, pU, aU) {
-             return ur(UU, pU, aU.places) || Br(UU, pU, aU.codeLines)
+           function mU(CC, FC, zC) {
+             return qU(CC, FC, zC.places) || uU(CC, FC, zC.codeLines)
```

#### 1079. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14235-L14237` → after: `L14235-L14237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14235-L14237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14235-L14237) · [Before (L14235-L14237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14235-L14237)

```diff
-           const jr = .02,
-             er = 5,
-             Qr = 20;
+           const LU = .02,
+             lU = 5,
+             eU = 20;
```

#### 1080. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14239-L14241` → after: `L14239-L14241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14239-L14241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14239-L14241) · [Before (L14239-L14241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14239-L14241)

```diff
-           function tr(UU) {
-             const pU = [],
-               aU = UU => {
+           function sU(CC) {
+             const FC = [],
+               zC = CC => {
```

#### 1081. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14243-L14245` → after: `L14243-L14245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14243-L14245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14243-L14245) · [Before (L14243-L14245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14243-L14245)

```diff
-                   areas: pU,
-                   total: aU
-                 } = aV(UU);
+                   areas: FC,
+                   total: zC
+                 } = Ft(CC);
```

#### 1082. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14247-L14253` → after: `L14247-L14253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14247-L14253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14247-L14253) · [Before (L14247-L14253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14247-L14253)

```diff
-                   spots: aU <= 0 ? [] : pU.filter((UU => UU.count / aU >= jr)).slice(0, er).map((UU => ({
-                     x: UU.x,
-                     z: UU.z,
-                     share: Math.round(UU.count / aU * 1e3) / 10,
-                     centreX: UU.centreX,
-                     centreZ: UU.centreZ,
-                     y: UU.busiestY
+                   spots: zC <= 0 ? [] : FC.filter((CC => CC.count / zC >= LU)).slice(0, lU).map((CC => ({
+                     x: CC.x,
+                     z: CC.z,
+                     share: Math.round(CC.count / zC * 1e3) / 10,
+                     centreX: CC.centreX,
+                     centreZ: CC.centreZ,
+                     y: CC.busiestY
```

#### 1083. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14255` → after: `L14255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14255) · [Before (L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14255)

```diff
-                   total: aU
+                   total: zC
```

#### 1084. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14258-L14261` → after: `L14258-L14261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14258-L14261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14258-L14261) · [Before (L14258-L14261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14258-L14261)

```diff
-             for (const cU of UU.heatmaps) {
-               const XU = aU(cU.players);
-               XU.spots.length > 0 && pU.push({
-                 category: cU.gameCategoryId,
+             for (const wC of CC.heatmaps) {
+               const cC = zC(wC.players);
+               cC.spots.length > 0 && FC.push({
+                 category: wC.gameCategoryId,
```

#### 1085. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14266` → after: `L14266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14266) · [Before (L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14266)

```diff
-                 ...XU
+                 ...cC
```

#### 1086. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14269-L14271` → after: `L14269-L14271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14269-L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14269-L14271) · [Before (L14269-L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14269-L14271)

```diff
-                   eventType: dU,
-                   eventValue: HU,
-                   heatmap: sU
+                   eventType: gC,
+                   eventValue: yC,
+                   heatmap: kC
```

#### 1087. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14273-L14274` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14273-L14274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14273-L14274) · [Before (L14273-L14274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14273-L14274)

```diff
-                 of cU.events) {
-                 var EU;
+                 of wC.events) {
+                 var IC;
```

#### 1088. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14276-L14286` → after: `L14276-L14286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14276-L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14276-L14286) · [Before (L14276-L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14276-L14286)

```diff
-                   spots: XU,
-                   total: hU
-                 } = aU(sU);
-                 0 === XU.length || hU < Qr || pU.push({
-                   category: cU.gameCategoryId,
-                   event: "" === HU ? dU : `${dU}: ${HU}`,
-                   words: [...(0, kd.D)(dU), ...(0, kd.D)(HU)].map(Jr),
-                   isDeath: (0, NA.k)(dU),
-                   isLoggingOnly: null !== (0, AD.l)(dU, HU, null !== (EU = UU.worldCode) && void 0 !== EU ? EU : null),
-                   spots: XU,
-                   total: hU
+                   spots: cC,
+                   total: GC
+                 } = zC(kC);
+                 0 === cC.length || GC < eU || FC.push({
+                   category: wC.gameCategoryId,
+                   event: "" === yC ? gC : `${gC}: ${yC}`,
+                   words: [...(0, eg.C)(gC), ...(0, eg.C)(yC)].map(jU),
+                   isDeath: (0, Dn.j)(gC),
+                   isLoggingOnly: null !== (0, kv.d)(gC, yC, null !== (IC = CC.worldCode) && void 0 !== IC ? IC : null),
+                   spots: cC,
+                   total: GC
```

#### 1089. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14290-L14313` → after: `L14290-L14313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14290-L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14290-L14313) · [Before (L14290-L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14290-L14313)

```diff
-             return pU
-           }
- 
-           function Jr(UU) {
-             const pU = UU.toLowerCase();
-             return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(pU) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(pU) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(pU) ? "explosion" : pU.length > 3 && pU.endsWith("s") && !pU.e … [truncated]
-           }
-           const yr = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
-             kr = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
-             or = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
-             gr = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
-             mr = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
-             wr = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${Zr}`, "gi"),
-             Or = /^\s*\((?:Place\s+)?P\d+\)/,
-             UT = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|p … [truncated]
- 
- ... (8 more removed lines; see GitHub link above)
+             return FC
+           }
+ 
+           function jU(CC) {
+             const FC = CC.toLowerCase();
+             return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(FC) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(FC) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(FC) ? "explosion" : FC.length > 3 && FC.endsWith("s") && !FC.e … [truncated]
+           }
+           const KU = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
+             YU = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
+             rU = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
+             AU = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
+             oU = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
+             CS = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${EU}`, "gi"),
+             FS = /^\s*\((?:Place\s+)?P\d+\)/,
+             zS = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|p … [truncated]
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 1090. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14315-L14324` → after: `L14315-L14324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14315-L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14315-L14324) · [Before (L14315-L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14315-L14324)

```diff
-             for (const cU of UU.matchAll(wr)) {
-               var aU, EU;
-               const UU = null !== (aU = cU[1]) && void 0 !== aU ? aU : cU[3],
-                 XU = null !== (EU = cU[2]) && void 0 !== EU ? EU : cU[4],
-                 dU = cU.index + cU[0].search(/[(\-\d]/);
-               pU.some((UU => dU < UU.end && cU.index + cU[0].length > UU.start)) || pU.push({
-                 x: Number(UU),
-                 z: Number(XU),
-                 start: dU,
-                 end: cU.index + cU[0].length,
+             for (const wC of CC.matchAll(CS)) {
+               var zC, IC;
+               const CC = null !== (zC = wC[1]) && void 0 !== zC ? zC : wC[3],
+                 cC = null !== (IC = wC[2]) && void 0 !== IC ? IC : wC[4],
+                 gC = wC.index + wC[0].search(/[(\-\d]/);
+               FC.some((CC => gC < CC.end && wC.index + wC[0].length > CC.start)) || FC.push({
+                 x: Number(CC),
+                 z: Number(cC),
+                 start: gC,
+                 end: wC.index + wC[0].length,
```

#### 1091. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14328` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14328) · [Before (L14328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14328)

```diff
-             return pU.sort(((UU, pU) => UU.start - pU.start))
+             return FC.sort(((CC, FC) => CC.start - FC.start))
```

#### 1092. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14331-L14332` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14331-L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14331-L14332) · [Before (L14331-L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14331-L14332)

```diff
-           function aT(UU, pU, aU) {
-             return UU >= aU.x && UU < aU.x + wK && pU >= aU.z && pU < aU.z + wK
+           function wS(CC, FC, zC) {
+             return CC >= zC.x && CC < zC.x + ri && FC >= zC.z && FC < zC.z + ri
```

#### 1093. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14335-L14340` → after: `L14335-L14340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14335-L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14335-L14340) · [Before (L14335-L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14335-L14340)

```diff
-           function ET(UU, pU, aU) {
-             return aU.flatMap((aU => {
-               const EU = aU.spots.find((aU => aT(UU, pU, aU)));
-               return void 0 === EU ? [] : [{
-                 layer: aU,
-                 share: EU.share
+           function cS(CC, FC, zC) {
+             return zC.flatMap((zC => {
+               const IC = zC.spots.find((zC => wS(CC, FC, zC)));
+               return void 0 === IC ? [] : [{
+                 layer: zC,
+                 share: IC.share
```

#### 1094. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14342` → after: `L14342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14342) · [Before (L14342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14342)

```diff
-             })).sort(((UU, pU) => pU.share - UU.share))
+             })).sort(((CC, FC) => FC.share - CC.share))
```

#### 1095. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14345-L14346` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14345-L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14345-L14346) · [Before (L14345-L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14345-L14346)

```diff
-           function cT(UU) {
-             return new Set(UU.toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU)).map(Jr))
+           function gS(CC) {
+             return new Set(CC.toLowerCase().split(/[^a-z\d]+/).filter((CC => "" !== CC)).map(jU))
```

#### 1096. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14349-L14350` → after: `L14349-L14350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14349-L14350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14349-L14350) · [Before (L14349-L14350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14349-L14350)

```diff
-           function XT(UU, pU) {
-             return pU.words.some((pU => pU.length >= 3 && !or.has(pU) && UU.has(pU)))
+           function yS(CC, FC) {
+             return FC.words.some((FC => FC.length >= 3 && !rU.has(FC) && CC.has(FC)))
```

#### 1097. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14353-L14355` → after: `L14353-L14355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14353-L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14353-L14355) · [Before (L14353-L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14353-L14355)

```diff
-           function dT(UU, pU) {
-             const aU = new Set(pU.flatMap((pU => "" !== pU.category && UU.has(Jr(pU.category)) ? [pU.category] : [])));
-             return 1 === aU.size ? [...aU][0] : null
+           function kS(CC, FC) {
+             const zC = new Set(FC.flatMap((FC => "" !== FC.category && CC.has(jU(FC.category)) ? [FC.category] : [])));
+             return 1 === zC.size ? [...zC][0] : null
```

#### 1098. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14358-L14360` → after: `L14358-L14360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14358-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14358-L14360) · [Before (L14358-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14358-L14360)

```diff
-           function HT(UU) {
-             const pU = "" === UU.category ? "" : ` in ${UU.category}`;
-             return null === UU.event ? `players spend time${pU}` : `\`${UU.event}\` events${pU} happen`
+           function GS(CC) {
+             const FC = "" === CC.category ? "" : ` in ${CC.category}`;
+             return null === CC.event ? `players spend time${FC}` : `\`${CC.event}\` events${FC} happen`
```

#### 1099. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14363-L14364` → after: `L14363-L14364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14363-L14364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14363-L14364) · [Before (L14363-L14364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14363-L14364)

```diff
-           function sT(UU) {
-             return `x ${UU.x} to ${UU.x+wK-1}, z ${UU.z} to ${UU.z+wK-1}`
+           function vS(CC) {
+             return `x ${CC.x} to ${CC.x+ri-1}, z ${CC.z} to ${CC.z+ri-1}`
```

#### 1100. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14366` → after: `L14366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14366) · [Before (L14366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14366)

```diff
-           const hT = 4e3;
+           const pS = 4e3;
```

#### 1101. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14368-L14376` → after: `L14368-L14376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14368-L14376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14368-L14376) · [Before (L14368-L14376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14368-L14376)

```diff
-           function DT(UU) {
-             const pU = [];
-             let aU = 0;
-             for (const EU of UU.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
-               const cU = EU.index + 1;
-               pU.push({
-                 sentence: UU.slice(aU, cU),
-                 start: aU
-               }), aU = cU
+           function nS(CC) {
+             const FC = [];
+             let zC = 0;
+             for (const IC of CC.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
+               const wC = IC.index + 1;
+               FC.push({
+                 sentence: CC.slice(zC, wC),
+                 start: zC
+               }), zC = wC
```

#### 1102. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14378-L14381` → after: `L14378-L14381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14378-L14381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14378-L14381) · [Before (L14378-L14381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14378-L14381)

```diff
-             return aU < UU.length && pU.push({
-               sentence: UU.slice(aU),
-               start: aU
-             }), pU
+             return zC < CC.length && FC.push({
+               sentence: CC.slice(zC),
+               start: zC
+             }), FC
```

#### 1103. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14384-L14387` → after: `L14384-L14387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14384-L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14384-L14387) · [Before (L14384-L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14384-L14387)

```diff
-           function vT(UU, pU, aU) {
-             if (UU.length > hT || 0 === pU.length) return [];
-             const EU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => [UU.index, UU.index + UU[0].length])),
-               cU = [];
+           function MS(CC, FC, zC) {
+             if (CC.length > pS || 0 === FC.length) return [];
+             const IC = [...CC.matchAll(/`[^`\n]*`/g)].map((CC => [CC.index, CC.index + CC[0].length])),
+               wC = [];
```

#### 1104. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14389-L14390` → after: `L14389-L14390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14389-L14390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14389-L14390) · [Before (L14389-L14390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14389-L14390)

```diff
-                 sentence: XU,
-                 start: dU
+                 sentence: cC,
+                 start: gC
```

#### 1105. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14392-L14403` → after: `L14392-L14403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14392-L14403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14392-L14403) · [Before (L14392-L14403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14392-L14403)

```diff
-               of DT(UU)) {
-               const UU = pT(XU);
-               if (0 === UU.length) continue;
-               const HU = cT(XU.replace(/\[\[[^\]\n]*\]\]/g, " ")),
-                 sU = yr.test(XU),
-                 hU = dT(HU, pU),
-                 DU = dU + XU.replace(/[\s*_]+$/, "").length;
-               for (const vU of UU) {
-                 const UU = dU + vU.start;
-                 if (EU.some((pU => {
-                     let [aU, EU] = pU;
-                     return UU >= aU && UU < EU
+               of nS(CC)) {
+               const CC = IS(cC);
+               if (0 === CC.length) continue;
+               const yC = gS(cC.replace(/\[\[[^\]\n]*\]\]/g, " ")),
+                 kC = KU.test(cC),
+                 GC = kS(yC, FC),
+                 vC = gC + cC.replace(/[\s*_]+$/, "").length;
+               for (const pC of CC) {
+                 const CC = gC + pC.start;
+                 if (IC.some((FC => {
+                     let [zC, IC] = FC;
+                     return CC >= zC && CC < IC
```

#### 1106. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14405-L14410` → after: `L14405-L14410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14405-L14410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14405-L14410) · [Before (L14405-L14410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14405-L14410)

```diff
-                 const AU = nT(vU, HU, sU && !AT(XU.slice(0, vU.start)), hU, pU, aU);
-                 null !== AU && cU.push({
-                   claim: AU,
-                   start: UU,
-                   end: dU + vU.end,
-                   at: DU
+                 const nC = iS(pC, yC, kC && !NS(cC.slice(0, pC.start)), GC, FC, zC);
+                 null !== nC && wC.push({
+                   claim: nC,
+                   start: CC,
+                   end: gC + pC.end,
+                   at: vC
```

#### 1107. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14414` → after: `L14414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14414) · [Before (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14414)

```diff
-             return cU
+             return wC
```

#### 1108. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14417-L14419` → after: `L14417-L14419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14417-L14419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14417-L14419) · [Before (L14417-L14419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14417-L14419)

```diff
-           function AT(UU) {
-             const pU = kr.exec(UU);
-             return null !== pU && !yr.test(pU[0].replace(/^\S+/, ""))
+           function NS(CC) {
+             const FC = YU.exec(CC);
+             return null !== FC && !KU.test(FC[0].replace(/^\S+/, ""))
```

#### 1109. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14422` → after: `L14422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14422) · [Before (L14422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14422)

```diff
-           function nT(UU, pU, aU, EU, cU, XU) {
+           function iS(CC, FC, zC, IC, wC, cC) {
```

#### 1110. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14424-L14427` → after: `L14424-L14427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14424-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14424-L14427) · [Before (L14424-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14424-L14427)

```diff
-               x: dU,
-               z: HU
-             } = UU, sU = ET(dU, HU, cU);
-             if (0 === sU.length) return null === XU || ir(dU, HU, XU) ? null : {
+               x: gC,
+               z: yC
+             } = CC, kC = cS(gC, yC, wC);
+             if (0 === kC.length) return null === cC || mU(gC, yC, cC) ? null : {
```

#### 1111. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14430` → after: `L14430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14430) · [Before (L14430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14430)

```diff
-             const hU = sU.filter((UU => {
+             const GC = kC.filter((CC => {
```

#### 1112. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14432-L14434` → after: `L14432-L14434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14432-L14434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14432-L14434) · [Before (L14432-L14434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14432-L14434)

```diff
-                 layer: pU
-               } = UU;
-               return !pU.isLoggingOnly
+                 layer: FC
+               } = CC;
+               return !FC.isLoggingOnly
```

#### 1113. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14436` → after: `L14436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14436) · [Before (L14436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14436)

```diff
-             if (0 === hU.length) return {
+             if (0 === GC.length) return {
```

#### 1114. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14438` → after: `L14438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14438) · [Before (L14438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14438)

```diff
-               event: sU[0].layer.event
+               event: kC[0].layer.event
```

#### 1115. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14440-L14441` → after: `L14440-L14441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14440-L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14440-L14441) · [Before (L14440-L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14440-L14441)

```diff
-             if (!aU) return null;
-             if (hU.some((UU => {
+             if (!zC) return null;
+             if (GC.some((CC => {
```

#### 1116. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14443-L14445` → after: `L14443-L14445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14443-L14445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14443-L14445) · [Before (L14443-L14445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14443-L14445)

```diff
-                   layer: aU
-                 } = UU;
-                 return null !== aU.event && XT(pU, aU)
+                   layer: zC
+                 } = CC;
+                 return null !== zC.event && yS(FC, zC)
```

#### 1117. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14447-L14450` → after: `L14447-L14450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14447-L14450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14447-L14450) · [Before (L14447-L14450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14447-L14450)

```diff
-             const DU = cU.filter((UU => UU.isDeath && !UU.isLoggingOnly)),
-               vU = DU.filter((UU => XT(pU, UU))),
-               AU = vU.length > 0 ? vU : DU;
-             if (hU.some((UU => {
+             const vC = wC.filter((CC => CC.isDeath && !CC.isLoggingOnly)),
+               pC = vC.filter((CC => yS(FC, CC))),
+               nC = pC.length > 0 ? pC : vC;
+             if (GC.some((CC => {
```

#### 1118. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14452-L14454` → after: `L14452-L14454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14452-L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14452-L14454) · [Before (L14452-L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14452-L14454)

```diff
-                   layer: pU
-                 } = UU;
-                 return AU.includes(pU)
+                   layer: FC
+                 } = CC;
+                 return nC.includes(FC)
```

#### 1119. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14456-L14459` → after: `L14456-L14459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14456-L14459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14456-L14459) · [Before (L14456-L14459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14456-L14459)

```diff
-             const nU = hU[0].layer,
-               MU = (UU, pU) => null === pU ? [] : UU.filter((UU => UU.category === pU)),
-               KU = [MU(AU, EU), MU(AU, nU.category), AU].find((UU => UU.length > 0)),
-               VU = void 0 === KU ? null : KU.reduce(((UU, pU) => pU.total > UU.total ? pU : UU));
+             const MC = GC[0].layer,
+               NC = (CC, FC) => null === FC ? [] : CC.filter((CC => CC.category === FC)),
+               iC = [NC(nC, IC), NC(nC, MC.category), nC].find((CC => CC.length > 0)),
+               tC = void 0 === iC ? null : iC.reduce(((CC, FC) => FC.total > CC.total ? FC : CC));
```

#### 1120. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14462-L14466` → after: `L14462-L14466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14462-L14466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14462-L14466) · [Before (L14462-L14466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14462-L14466)

```diff
-               other: HT(nU),
-               subject: null === VU ? null : {
-                 event: VU.event,
-                 category: VU.category,
-                 text: (bU = VU.spots[0], CU = UU.isRange, CU ? sT(bU) : `x ${bU.x}, z ${bU.z}`),
+               other: GS(MC),
+               subject: null === tC ? null : {
+                 event: tC.event,
+                 category: tC.category,
+                 text: (JC = tC.spots[0], fC = CC.isRange, fC ? vS(JC) : `x ${JC.x}, z ${JC.z}`),
```

#### 1121. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14468-L14469` → after: `L14468-L14469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14468-L14469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14468-L14469) · [Before (L14468-L14469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14468-L14469)

```diff
-                   x: VU.spots[0].x,
-                   z: VU.spots[0].z
+                   x: tC.spots[0].x,
+                   z: tC.spots[0].z
```

#### 1122. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14473` → after: `L14473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14473) · [Before (L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14473)

```diff
-             var bU, CU
+             var JC, fC
```

#### 1123. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14476-L14479` → after: `L14476-L14479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14476-L14479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14476-L14479) · [Before (L14476-L14479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14476-L14479)

```diff
-           function MT(UU) {
-             var pU, aU, EU;
-             const cU = null === (pU = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(UU)) || void 0 === pU ? void 0 : pU[1];
-             return null !== (aU = null !== cU && void 0 !== cU ? cU : null === (EU = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(UU)) || void 0 === EU ? void 0 : EU[0]) && void 0 !== aU ? aU : n … [truncated]
+           function tS(CC) {
+             var FC, zC, IC;
+             const wC = null === (FC = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(CC)) || void 0 === FC ? void 0 : FC[1];
+             return null !== (zC = null !== wC && void 0 !== wC ? wC : null === (IC = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(CC)) || void 0 === IC ? void 0 : IC[0]) && void 0 !== zC ? zC : n … [truncated]
```

#### 1124. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14482-L14484` → after: `L14482-L14484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14482-L14484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14482-L14484) · [Before (L14482-L14484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14482-L14484)

```diff
-           function KT(UU, pU, aU, EU) {
-             if (0 === pU.length) return {
-               markdown: UU,
+           function JS(CC, FC, zC, IC) {
+             if (0 === FC.length) return {
+               markdown: CC,
```

#### 1125. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14487-L14488` → after: `L14487-L14488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14487-L14488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14487-L14488) · [Before (L14487-L14488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14487-L14488)

```diff
-             const cU = [],
-               XU = ar(UU, (UU => VT(UU, pU, aU, EU, cU)));
+             const wC = [],
+               cC = wU(CC, (CC => fS(CC, FC, zC, IC, wC)));
```

#### 1126. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14490-L14491` → after: `L14490-L14491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14490-L14491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14490-L14491) · [Before (L14490-L14491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14490-L14491)

```diff
-               markdown: 0 === cU.length ? UU : XU,
-               repairs: cU
+               markdown: 0 === wC.length ? CC : cC,
+               repairs: wC
```

#### 1127. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14495-L14504` → after: `L14495-L14504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14495-L14504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14495-L14504) · [Before (L14495-L14504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14495-L14504)

```diff
-           function VT(UU, pU, aU, EU, cU) {
-             const XU = vT(UU, pU, aU);
-             if (0 === XU.length) return UU;
-             let dU = UU;
-             const HU = [],
-               sU = (UU, pU, aU) => {
-                 HU.push({
-                   start: UU,
-                   shift: aU.length - (pU - UU)
-                 }), dU = dU.slice(0, UU) + aU + dU.slice(pU)
+           function fS(CC, FC, zC, IC, wC) {
+             const cC = MS(CC, FC, zC);
+             if (0 === cC.length) return CC;
+             let gC = CC;
+             const yC = [],
+               kC = (CC, FC, zC) => {
+                 yC.push({
+                   start: CC,
+                   shift: zC.length - (FC - CC)
+                 }), gC = gC.slice(0, CC) + zC + gC.slice(FC)
```

#### 1128. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14506-L14507` → after: `L14506-L14507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14506-L14507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14506-L14507) · [Before (L14506-L14507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14506-L14507)

```diff
-             for (const nU of [...XU].reverse()) {
-               var hU, DU, vU;
+             for (const MC of [...cC].reverse()) {
+               var GC, vC, pC;
```

#### 1129. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14509-L14514` → after: `L14509-L14514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14509-L14514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14509-L14514) · [Before (L14509-L14514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14509-L14514)

```diff
-                 claim: UU
-               } = nU, pU = dU.slice(nU.end), aU = null !== (hU = null === (DU = Or.exec(pU)) || void 0 === DU ? void 0 : DU[0]) && void 0 !== hU ? hU : "", XU = UT.exec(pU.slice(aU.length)), MU = null !== (vU = null === XU || void 0 === XU ? void 0 : XU[0]) && void 0 !== vU ? vU  … [truncated]
-               if ("otherLayer" === UU.kind) {
-                 var AU;
-                 if (null === UU.subject) continue;
-                 const pU = HU.reduce(((UU, pU) => {
+                 claim: CC
+               } = MC, FC = gC.slice(MC.end), zC = null !== (GC = null === (vC = FS.exec(FC)) || void 0 === vC ? void 0 : vC[0]) && void 0 !== GC ? GC : "", cC = zS.exec(FC.slice(zC.length)), NC = null !== (pC = null === cC || void 0 === cC ? void 0 : cC[0]) && void 0 !== pC ? pC  … [truncated]
+               if ("otherLayer" === CC.kind) {
+                 var nC;
+                 if (null === CC.subject) continue;
+                 const FC = yC.reduce(((CC, FC) => {
```

#### 1130. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14516-L14540` → after: `L14516-L14540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14516-L14540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14516-L14540) · [Before (L14516-L14540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14516-L14540)

```diff
-                       start: aU,
-                       shift: EU
-                     } = pU;
-                     return aU < nU.at ? UU + EU : UU
-                   }), nU.at),
-                   aU = dU.slice(0, pU),
-                   EU = aU.slice(0, nU.start) + aU.slice(nU.end + KU);
-                 if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(EU) || gr.test(EU)) continue;
-                 const hU = "" === UU.subject.category ? "" : ` in ${UU.subject.category}`,
-                   DU = void 0 !== (null === XU || void 0 === XU ? void 0 : XU[3]),
-                   vU = null === XU ? "" : `${null!==(AU=XU[1])&&void 0!==AU?AU:""}${DU?" (":", "}where the most \`${UU.subject.event}\` events${hU} happen${DU&&XU[0].endsWith(")")?")":""}`,
-                   MU = null !== XU && !DU && /^\s+[a-z]/i.test(dU.slice(nU.end + KU)),
-                   VU = UU.subject.text + vU + (MU ? "," : "");
-                 cU.push({
-                   from: dU.slice(nU.start, nU.end + KU),
-                   to: VU,
- ... (9 more removed lines; see GitHub link above)
+                       start: zC,
+                       shift: IC
+                     } = FC;
+                     return zC < MC.at ? CC + IC : CC
+                   }), MC.at),
+                   zC = gC.slice(0, FC),
+                   IC = zC.slice(0, MC.start) + zC.slice(MC.end + iC);
+                 if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(IC) || AU.test(IC)) continue;
+                 const GC = "" === CC.subject.category ? "" : ` in ${CC.subject.category}`,
+                   vC = void 0 !== (null === cC || void 0 === cC ? void 0 : cC[3]),
+                   pC = null === cC ? "" : `${null!==(nC=cC[1])&&void 0!==nC?nC:""}${vC?" (":", "}where the most \`${CC.subject.event}\` events${GC} happen${vC&&cC[0].endsWith(")")?")":""}`,
+                   NC = null !== cC && !vC && /^\s+[a-z]/i.test(gC.slice(MC.end + iC)),
+                   tC = CC.subject.text + pC + (NC ? "," : "");
+                 wC.push({
+                   from: gC.slice(MC.start, MC.end + iC),
+                   to: tC,
+ ... (9 more added lines; see GitHub link above)
```

#### 1131. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14543` → after: `L14543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14543) · [Before (L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14543)

```diff
-                 }), sU(pU, nU.end + KU + aU, "")
+                 }), kC(FC, MC.end + iC + zC, "")
```

#### 1132. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14546` → after: `L14546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14546) · [Before (L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14546)

```diff
-             return dU
+             return gC
```

#### 1133. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14549-L14550` → after: `L14549-L14550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14549-L14550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14549-L14550) · [Before (L14549-L14550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14549-L14550)

```diff
-           function bT(UU, pU) {
-             const aU = pU.flatMap((UU => {
+           function US(CC, FC) {
+             const zC = FC.flatMap((CC => {
```

#### 1134. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14552-L14558` → after: `L14552-L14558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14552-L14558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14552-L14558) · [Before (L14552-L14558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14552-L14558)

```diff
-                 spot: pU
-               } = UU;
-               return null === pU ? [] : [{
-                 xMin: pU.x,
-                 xMax: pU.x + wK - 1,
-                 zMin: pU.z,
-                 zMax: pU.z + wK - 1
+                 spot: FC
+               } = CC;
+               return null === FC ? [] : [{
+                 xMin: FC.x,
+                 xMax: FC.x + ri - 1,
+                 zMin: FC.z,
+                 zMax: FC.z + ri - 1
```

#### 1135. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14561-L14563` → after: `L14561-L14563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14561-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14561-L14563) · [Before (L14561-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14561-L14563)

```diff
-             return null === UU || 0 === aU.length ? UU : {
-               ...UU,
-               places: [...UU.places, ...aU]
+             return null === CC || 0 === zC.length ? CC : {
+               ...CC,
+               places: [...CC.places, ...zC]
```

#### 1136. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14566-L14571` → after: `L14566-L14571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14566-L14571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14566-L14571) · [Before (L14566-L14571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14566-L14571)

```diff
-           const CT = "\\d{1,3}(?:,\\d{3})+|\\d+",
-             rT = new RegExp(`\\bof (${CT}) players(?: \\([^)]*\\))? at (.+?), (${CT}) reached (.+?)(?: or a later one)? \\(`, "g"),
-             TT = new RegExp(`^- (.+?) \u2192 (.+?): (${CT}) of (${CT}) players\\b`),
-             fT = /\bsince logging began\b|\ball[- ]time\b/i,
-             WT = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${CT})(?= players\\b| \\(|\\s*$)`, "g"),
-             qT = /(\d+(?:\.\d+)?) times the median\b/g;
+           const SS = "\\d{1,3}(?:,\\d{3})+|\\d+",
+             PS = new RegExp(`\\bof (${SS}) players(?: \\([^)]*\\))? at (.+?), (${SS}) reached (.+?)(?: or a later one)? \\(`, "g"),
+             WS = new RegExp(`^- (.+?) \u2192 (.+?): (${SS}) of (${SS}) players\\b`),
+             VS = /\bsince logging began\b|\ball[- ]time\b/i,
+             aS = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${SS})(?= players\\b| \\(|\\s*$)`, "g"),
+             HS = /(\d+(?:\.\d+)?) times the median\b/g;
```

#### 1137. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14573-L14574` → after: `L14573-L14574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14573-L14574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14573-L14574) · [Before (L14573-L14574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14573-L14574)

```diff
-           function lT(UU) {
-             return Number(UU.replace(/,/g, ""))
+           function RS(CC) {
+             return Number(CC.replace(/,/g, ""))
```

#### 1138. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14577-L14578` → after: `L14577-L14578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14577-L14578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14577-L14578) · [Before (L14577-L14578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14577-L14578)

```diff
-           function RT(UU) {
-             return (0, nD.p)(UU).trim().toLowerCase()
+           function OS(CC) {
+             return (0, Gv.g)(CC).trim().toLowerCase()
```

#### 1139. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14581-L14586` → after: `L14581-L14586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14581-L14586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14581-L14586) · [Before (L14581-L14586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14581-L14586)

```diff
-           function FT(UU, pU) {
-             var aU, EU, cU, XU, dU;
-             const HU = null === (aU = UU[pU.event]) || void 0 === aU ? void 0 : aU.trim(),
-               sU = -1 === pU.value ? "" : null !== (EU = null === (cU = UU[pU.value]) || void 0 === cU ? void 0 : cU.trim()) && void 0 !== EU ? EU : "",
-               hU = new RegExp(`^(${CT})\\b`).exec(null !== (XU = null === (dU = UU[pU.players]) || void 0 === dU ? void 0 : dU.trim()) && void 0 !== XU ? XU : "");
-             return void 0 === HU || "" === HU || null === hU ? null : [lT(hU[1]), "" === sU ? HU : `${HU}: ${sU}`]
+           function bS(CC, FC) {
+             var zC, IC, wC, cC, gC;
+             const yC = null === (zC = CC[FC.event]) || void 0 === zC ? void 0 : zC.trim(),
+               kC = -1 === FC.value ? "" : null !== (IC = null === (wC = CC[FC.value]) || void 0 === wC ? void 0 : wC.trim()) && void 0 !== IC ? IC : "",
+               GC = new RegExp(`^(${SS})\\b`).exec(null !== (cC = null === (gC = CC[FC.players]) || void 0 === gC ? void 0 : gC.trim()) && void 0 !== cC ? cC : "");
+             return void 0 === yC || "" === yC || null === GC ? null : [RS(GC[1]), "" === kC ? yC : `${yC}: ${kC}`]
```

#### 1140. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14589-L14596` → after: `L14589-L14596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14589-L14596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14589-L14596) · [Before (L14589-L14596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14589-L14596)

```diff
-           function PT(UU) {
-             const pU = new Map,
-               aU = new Map,
-               EU = new Set,
-               cU = (UU, pU) => {
-                 var EU;
-                 const cU = null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [];
-                 cU.includes(pU) || aU.set(UU, [...cU, pU])
+           function xS(CC) {
+             const FC = new Map,
+               zC = new Map,
+               IC = new Set,
+               wC = (CC, FC) => {
+                 var IC;
+                 const wC = null !== (IC = zC.get(CC)) && void 0 !== IC ? IC : [];
+                 wC.includes(FC) || zC.set(CC, [...wC, FC])
```

#### 1141. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14598-L14599` → after: `L14598-L14599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14598-L14599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14598-L14599) · [Before (L14598-L14599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14598-L14599)

```diff
-               XU = UU => {
-                 pU.set(`${RT(UU.from)} > ${RT(UU.to)}`, UU)
+               cC = CC => {
+                 FC.set(`${OS(CC.from)} > ${OS(CC.to)}`, CC)
```

#### 1142. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14601-L14612` → after: `L14601-L14612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14601-L14612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14601-L14612) · [Before (L14601-L14612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14601-L14612)

```diff
-             let dU = null;
-             for (const HU of UU.split(/\r?\n/)) {
-               for (const pU of (0, od.e)(HU, qT, od.r)) EU.add(Number(pU[1]));
-               if (HU.startsWith("|")) {
-                 const UU = HU.split("|"),
-                   pU = UU.findIndex((UU => fT.test(UU))),
-                   aU = UU.findIndex((UU => /^\s*event\s*$/i.test(UU)));
-                 if (-1 !== pU && -1 !== aU) {
-                   dU = {
-                     event: aU,
-                     value: UU.findIndex((UU => /^\s*value\s*$/i.test(UU))),
-                     players: pU
+             let gC = null;
+             for (const yC of CC.split(/\r?\n/)) {
+               for (const FC of (0, sg.g)(yC, HS, sg.q)) IC.add(Number(FC[1]));
+               if (yC.startsWith("|")) {
+                 const CC = yC.split("|"),
+                   FC = CC.findIndex((CC => VS.test(CC))),
+                   zC = CC.findIndex((CC => /^\s*event\s*$/i.test(CC)));
+                 if (-1 !== FC && -1 !== zC) {
+                   gC = {
+                     event: zC,
+                     value: CC.findIndex((CC => /^\s*value\s*$/i.test(CC))),
+                     players: FC
```

#### 1143. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14616-L14617` → after: `L14616-L14617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14616-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14616-L14617) · [Before (L14616-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14616-L14617)

```diff
-                 const EU = null === dU ? null : FT(UU, dU);
-                 null !== EU && cU(...EU);
+                 const IC = null === gC ? null : bS(CC, gC);
+                 null !== IC && wC(...IC);
```

#### 1144. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14620-L14626` → after: `L14620-L14626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14620-L14626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14620-L14626) · [Before (L14620-L14626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14620-L14626)

```diff
-               dU = null;
-               const UU = TT.exec(HU);
-               null !== UU && XU({
-                 from: UU[1],
-                 to: UU[2],
-                 fromPlayers: lT(UU[4]),
-                 toPlayers: lT(UU[3])
+               gC = null;
+               const CC = WS.exec(yC);
+               null !== CC && cC({
+                 from: CC[1],
+                 to: CC[2],
+                 fromPlayers: RS(CC[4]),
+                 toPlayers: RS(CC[3])
```

#### 1145. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14628-L14632` → after: `L14628-L14632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14628-L14632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14628-L14632) · [Before (L14628-L14632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14628-L14632)

```diff
-               for (const pU of HU.matchAll(rT)) XU({
-                 from: pU[2],
-                 to: pU[4],
-                 fromPlayers: lT(pU[1]),
-                 toPlayers: lT(pU[3])
+               for (const FC of yC.matchAll(PS)) cC({
+                 from: FC[2],
+                 to: FC[4],
+                 fromPlayers: RS(FC[1]),
+                 toPlayers: RS(FC[3])
```

#### 1146. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14634-L14636` → after: `L14634-L14636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14634-L14636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14634-L14636) · [Before (L14634-L14636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14634-L14636)

```diff
-               for (const pU of (0, od.z)(HU, /\s+(?=[A-Z])/g, (0, od.v)(".;")))
-                 if (fT.test(pU))
-                   for (const UU of pU.matchAll(WT)) cU(lT(UU[2]), UU[1].trim())
+               for (const FC of (0, sg.A)(yC, /\s+(?=[A-Z])/g, (0, sg.s)(".;")))
+                 if (VS.test(FC))
+                   for (const CC of FC.matchAll(aS)) wC(RS(CC[2]), CC[1].trim())
```

#### 1147. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14639-L14641` → after: `L14639-L14641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14639-L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14639-L14641) · [Before (L14639-L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14639-L14641)

```diff
-               steps: [...pU.values()],
-               allTimeEvents: aU,
-               ratios: EU
+               steps: [...FC.values()],
+               allTimeEvents: zC,
+               ratios: IC
```

#### 1148. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14645-L14651` → after: `L14645-L14651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14645-L14651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14645-L14651) · [Before (L14645-L14651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14645-L14651)

```diff
-           function IT(UU) {
-             const pU = (0, nD.p)(UU).trim(),
-               aU = pU.lastIndexOf(": ");
-             if (aU <= 0) return [pU];
-             const EU = pU.slice(0, aU),
-               cU = pU.slice(aU + 2);
-             return /^-?\d+$/.test(cU) ? [pU, ...(0, kd.J)(EU, cU)] : /[a-z]{3}/i.test(cU) ? [pU, cU] : [pU]
+           function ZS(CC) {
+             const FC = (0, Gv.g)(CC).trim(),
+               zC = FC.lastIndexOf(": ");
+             if (zC <= 0) return [FC];
+             const IC = FC.slice(0, zC),
+               wC = FC.slice(zC + 2);
+             return /^-?\d+$/.test(wC) ? [FC, ...(0, eg.I)(IC, wC)] : /[a-z]{3}/i.test(wC) ? [FC, wC] : [FC]
```

#### 1149. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14654-L14655` → after: `L14654-L14655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14654-L14655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14654-L14655) · [Before (L14654-L14655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14654-L14655)

```diff
-           function ZT(UU, pU) {
-             return IT(pU).some((pU => (0, od.e)(UU, new RegExp(`\`?${(0,kd.E)(pU)}(?![\\w]|\\.\\d)`, "i"), (0, od.l)("\\w")).length > 0))
+           function ES(CC, FC) {
+             return ZS(FC).some((FC => (0, sg.g)(CC, new RegExp(`\`?${(0,eg.E)(FC)}(?![\\w]|\\.\\d)`, "i"), (0, sg.l)("\\w")).length > 0))
```

#### 1150. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14658-L14659` → after: `L14658-L14659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14658-L14659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14658-L14659) · [Before (L14658-L14659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14658-L14659)

```diff
-           function xT(UU, pU) {
-             return IT(pU).some((pU => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,kd.E)(pU)}(?![\\w]|\\.\\d)`, "i").test(UU)))
+           function QS(CC, FC) {
+             return ZS(FC).some((FC => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,eg.E)(FC)}(?![\\w]|\\.\\d)`, "i").test(CC)))
```

#### 1151. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14661-L14665` → after: `L14661-L14665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14661-L14665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14661-L14665) · [Before (L14661-L14665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14661-L14665)

```diff
-           const zT = new RegExp(`(${CT})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"),
-             BT = (0, od.l)("\\w.,:%$#-"),
-             uT = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${CT})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"),
-             YT = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|people|kids|deaths?|kills?|events?)\b/i,
-             NT = /\b(?:only|just|about|around|over|nearly|almost|roughly|some)\s+$/i;
+           const DS = new RegExp(`(${SS})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"),
+             uS = (0, sg.l)("\\w.,:%$#-"),
+             qS = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${SS})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"),
+             dS = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|people|kids|deaths?|kills?|events?)\b/i,
+             hS = /\b(?:only|just|about|around|over|nearly|almost|roughly|some)\s+$/i;
```

#### 1152. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14667-L14674` → after: `L14667-L14674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14667-L14674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14667-L14674) · [Before (L14667-L14674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14667-L14674)

```diff
-           function LT(UU, pU, aU) {
-             const EU = UU.lastIndexOf("(", pU),
-               cU = UU.indexOf(")", aU);
-             if (-1 !== EU && -1 !== cU && !UU.slice(EU, cU).includes(")")) {
-               const pU = uT.exec(UU.slice(0, cU + 1));
-               if (null !== pU && pU.index <= EU && pU.index + pU[0].length === cU + 1) return {
-                 start: pU.index,
-                 end: cU + 1,
+           function TS(CC, FC, zC) {
+             const IC = CC.lastIndexOf("(", FC),
+               wC = CC.indexOf(")", zC);
+             if (-1 !== IC && -1 !== wC && !CC.slice(IC, wC).includes(")")) {
+               const FC = qS.exec(CC.slice(0, wC + 1));
+               if (null !== FC && FC.index <= IC && FC.index + FC[0].length === wC + 1) return {
+                 start: FC.index,
+                 end: wC + 1,
```

#### 1153. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14678-L14687` → after: `L14678-L14687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14678-L14687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14678-L14687) · [Before (L14678-L14687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14678-L14687)

```diff
-             if (!YT.test(UU.slice(aU))) return null;
-             const XU = NT.exec(UU.slice(0, pU)),
-               dU = null === XU ? pU : XU.index,
-               HU = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(UU.slice(0, dU)),
-               sU = UU.slice(aU).replace(/^\s+(?:of\s+)?/i, ""),
-               hU = UU.length - sU.length;
-             return HU ? {
-               start: dU,
-               end: hU + 1,
-               text: sU.charAt(0).toUpperCase()
+             if (!dS.test(CC.slice(zC))) return null;
+             const cC = hS.exec(CC.slice(0, FC)),
+               gC = null === cC ? FC : cC.index,
+               yC = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(CC.slice(0, gC)),
+               kC = CC.slice(zC).replace(/^\s+(?:of\s+)?/i, ""),
+               GC = CC.length - kC.length;
+             return yC ? {
+               start: gC,
+               end: GC + 1,
+               text: kC.charAt(0).toUpperCase()
```

#### 1154. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14689-L14690` → after: `L14689-L14690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14689-L14690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14689-L14690) · [Before (L14689-L14690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14689-L14690)

```diff
-               start: dU,
-               end: hU,
+               start: gC,
+               end: GC,
```

#### 1155. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14695-L14702` → after: `L14695-L14702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14695-L14702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14695-L14702) · [Before (L14695-L14702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14695-L14702)

```diff
-           function GT(UU, pU, aU, EU) {
-             return 0 === pU.size || 0 === aU.steps.length ? [] : (0, od.e)(UU, zT, BT).flatMap((cU => {
-               const XU = cU.index,
-                 dU = XU + cU[0].length,
-                 HU = lT(cU[1]),
-                 sU = EU.every((UU => {
-                   let [pU, aU] = UU;
-                   return aU <= XU || pU >= dU
+           function BS(CC, FC, zC, IC) {
+             return 0 === FC.size || 0 === zC.steps.length ? [] : (0, sg.g)(CC, DS, uS).flatMap((wC => {
+               const cC = wC.index,
+                 gC = cC + wC[0].length,
+                 yC = RS(wC[1]),
+                 kC = IC.every((CC => {
+                   let [FC, zC] = CC;
+                   return zC <= cC || FC >= gC
```

#### 1156. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14704-L14710` → after: `L14704-L14710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14704-L14710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14704-L14710) · [Before (L14704-L14710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14704-L14710)

```diff
-                 hU = aU.allTimeEvents.get(HU);
-               if (!sU || !pU.has(HU) || void 0 === hU) return [];
-               const DU = UU.slice(...(0, kd.K)(UU, XU)),
-                 vU = new Set((0, od.e)(DU, zT, BT).flatMap((UU => {
-                   var EU;
-                   const cU = lT(UU[1]);
-                   return pU.has(cU) ? (null !== (EU = aU.allTimeEvents.get(cU)) && void 0 !== EU ? EU : []).map(RT) : []
+                 GC = zC.allTimeEvents.get(yC);
+               if (!kC || !FC.has(yC) || void 0 === GC) return [];
+               const vC = CC.slice(...(0, eg.M)(CC, cC)),
+                 pC = new Set((0, sg.g)(vC, DS, uS).flatMap((CC => {
+                   var IC;
+                   const wC = RS(CC[1]);
+                   return FC.has(wC) ? (null !== (IC = zC.allTimeEvents.get(wC)) && void 0 !== IC ? IC : []).map(OS) : []
```

#### 1157. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14712-L14715` → after: `L14712-L14715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14712-L14715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14712-L14715) · [Before (L14712-L14715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14712-L14715)

```diff
-                 AU = new Set(hU.map(RT)),
-                 nU = aU.steps.find((UU => {
-                   const pU = ZT(DU, UU.to) && !vU.has(RT(UU.to));
-                   return AU.has(RT(UU.from)) && (pU || (0, od.e)(DU, new RegExp(`${UU.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, od.l)("\\d,")).length > 0)
+                 nC = new Set(GC.map(OS)),
+                 MC = zC.steps.find((CC => {
+                   const FC = ES(vC, CC.to) && !pC.has(OS(CC.to));
+                   return nC.has(OS(CC.from)) && (FC || (0, sg.g)(vC, new RegExp(`${CC.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, sg.l)("\\d,")).length > 0)
```

#### 1158. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14717-L14720` → after: `L14717-L14720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14717-L14720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14717-L14720) · [Before (L14717-L14720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14717-L14720)

```diff
-               if (void 0 !== nU) return nU.fromPlayers === HU ? [] : [{
-                 start: XU,
-                 end: dU,
-                 text: nU.fromPlayers.toLocaleString("en-US")
+               if (void 0 !== MC) return MC.fromPlayers === yC ? [] : [{
+                 start: cC,
+                 end: gC,
+                 text: MC.fromPlayers.toLocaleString("en-US")
```

#### 1159. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14722-L14726` → after: `L14722-L14726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14722-L14726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14722-L14726) · [Before (L14722-L14726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14722-L14726)

```diff
-               const MU = aU.steps.some((UU => [UU.from, UU.to].some((UU => xT(DU, UU))))),
-                 KU = aU.steps.some((UU => [UU.from, UU.to].some((UU => vU.has(RT(UU)) && ZT(DU, UU)))));
-               if (!MU || KU || /\bthan\b/i.test(DU)) return [];
-               const VU = LT(UU, XU, dU);
-               return null === VU ? [] : [VU]
+               const NC = zC.steps.some((CC => [CC.from, CC.to].some((CC => QS(vC, CC))))),
+                 iC = zC.steps.some((CC => [CC.from, CC.to].some((CC => pC.has(OS(CC)) && ES(vC, CC)))));
+               if (!NC || iC || /\bthan\b/i.test(vC)) return [];
+               const tC = TS(CC, cC, gC);
+               return null === tC ? [] : [tC]
```

#### 1160. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14729-L14739` → after: `L14729-L14739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14729-L14739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14729-L14739) · [Before (L14729-L14739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14729-L14739)

```diff
-           const ST = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-             iT = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-           function jT(UU, pU, aU) {
-             return 0 === pU.ratios.size ? [] : (0, od.e)(UU, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, od.r).flatMap((EU => {
-               var cU;
-               const XU = EU.index + EU[0].length,
-                 dU = ST.exec(UU.slice(XU)),
-                 HU = aU.every((UU => {
-                   let [pU, aU] = UU;
-                   return aU <= EU.index || pU >= XU
+           const XS = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+             mS = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+           function LS(CC, FC, zC) {
+             return 0 === FC.ratios.size ? [] : (0, sg.g)(CC, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, sg.q).flatMap((IC => {
+               var wC;
+               const cC = IC.index + IC[0].length,
+                 gC = XS.exec(CC.slice(cC)),
+                 yC = zC.every((CC => {
+                   let [FC, zC] = CC;
+                   return zC <= IC.index || FC >= cC
```

#### 1161. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14741-L14746` → after: `L14741-L14746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14741-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14741-L14746) · [Before (L14741-L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14741-L14746)

```diff
-               if (null === dU || !HU || !pU.ratios.has(Number(EU[1]))) return [];
-               const sU = null !== (cU = dU[2]) && void 0 !== cU ? cU : "";
-               return ("" === sU || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(sU)) && ("" !== sU || iT.test(UU.slice(Math.max(0, EU.index - 80), EU.index))) ? [{
-                 start: XU,
-                 end: XU + dU[0].length,
-                 text: `${dU[1]}as many${sU} as`
+               if (null === gC || !yC || !FC.ratios.has(Number(IC[1]))) return [];
+               const kC = null !== (wC = gC[2]) && void 0 !== wC ? wC : "";
+               return ("" === kC || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(kC)) && ("" !== kC || mS.test(CC.slice(Math.max(0, IC.index - 80), IC.index))) ? [{
+                 start: cC,
+                 end: cC + gC[0].length,
+                 text: `${gC[1]}as many${kC} as`
```

#### 1162. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14751-L14754` → after: `L14751-L14754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14751-L14754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14751-L14754) · [Before (L14751-L14754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14751-L14754)

```diff
-           function eT(UU, pU, aU) {
-             const EU = Math.max(pU.fromPlayers, ...UU.filter((UU => UU.group === pU.group)).map((UU => UU.fromPlayers)));
-             return null === aU || aU <= 0 || EU <= aU ? {
-               players: pU.fromPlayers,
+           function lS(CC, FC, zC) {
+             const IC = Math.max(FC.fromPlayers, ...CC.filter((CC => CC.group === FC.group)).map((CC => CC.fromPlayers)));
+             return null === zC || zC <= 0 || IC <= zC ? {
+               players: FC.fromPlayers,
```

#### 1163. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14757` → after: `L14757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14757) · [Before (L14757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14757)

```diff
-               players: pU.fromPlayers * aU / EU,
+               players: FC.fromPlayers * zC / IC,
```

#### 1164. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14761-L14794` → after: `L14761-L14794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14761-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14761-L14794) · [Before (L14761-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14761-L14794)

```diff
-           const QT = 50,
-             tT = MD,
-             JT = 3,
-             yT = .1,
-             kT = .05,
-             oT = 2,
-             gT = 7,
-             mT = 7,
-             wT = 14,
-             OT = 7,
-             Uf = 2;
- 
-           function pf(UU) {
-             if (0 === UU.length) return null;
-             const pU = [...UU].sort(((UU, pU) => UU - pU)),
-               aU = Math.floor(pU.length / 2);
- ... (18 more removed lines; see GitHub link above)
+           const eS = 50,
+             sS = vv,
+             jS = 3,
+             KS = .1,
+             YS = .05,
+             rS = 2,
+             AS = 7,
+             oS = 7,
+             CP = 14,
+             FP = 7,
+             zP = 2;
+ 
+           function IP(CC) {
+             if (0 === CC.length) return null;
+             const FC = [...CC].sort(((CC, FC) => CC - FC)),
+               zC = Math.floor(FC.length / 2);
+ ... (18 more added lines; see GitHub link above)
```

#### 1165. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14796-L14797` → after: `L14796-L14797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14796-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14796-L14797) · [Before (L14796-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14796-L14797)

```diff
-                 isBranch: !UU.isChain,
-                 isOrLater: UU.isOrLater,
+                 isBranch: !CC.isChain,
+                 isOrLater: CC.isOrLater,
```

#### 1166. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14800-L14808` → after: `L14800-L14808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14800-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14800-L14808) · [Before (L14800-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14800-L14808)

```diff
-               WU = MU.progressions.flatMap((UU => {
-                 const pU = pU => (0, nD.m)(UU.eventType, pU);
-                 return UU.steps.flatMap((aU => aU.reached !== aU.to.players ? [] : [{
-                   from: pU(aU.from.value),
-                   to: pU(aU.to.value),
-                   fromPlayers: aU.from.players,
-                   toPlayers: aU.to.players,
-                   share: 100 * aU.share,
-                   group: `${UU.gameCategory}/${UU.eventType}`,
+               WC = NC.progressions.flatMap((CC => {
+                 const FC = FC => (0, Gv.e)(CC.eventType, FC);
+                 return CC.steps.flatMap((zC => zC.reached !== zC.to.players ? [] : [{
+                   from: FC(zC.from.value),
+                   to: FC(zC.to.value),
+                   fromPlayers: zC.from.players,
+                   toPlayers: zC.to.players,
+                   share: 100 * zC.share,
+                   group: `${CC.gameCategory}/${CC.eventType}`,
```

#### 1167. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14812-L14813` → after: `L14812-L14813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14812-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14812-L14813) · [Before (L14812-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14812-L14813)

```diff
-                     gameCategory: UU.gameCategory,
-                     eventType: UU.eventType,
+                     gameCategory: CC.gameCategory,
+                     eventType: CC.eventType,
```

#### 1168. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14818-L14819` → after: `L14818-L14819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14818-L14819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14818-L14819) · [Before (L14818-L14819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14818-L14819)

```diff
-             let qU = null;
-             if ("dropoff" === (null === TU || void 0 === TU ? void 0 : TU.kind)) qU = {
+             let VC = null;
+             if ("dropoff" === (null === SC || void 0 === SC ? void 0 : SC.kind)) VC = {
```

#### 1169. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14821` → after: `L14821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14821) · [Before (L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14821)

```diff
-               minute: TU.minute.minute
+               minute: SC.minute.minute
```

#### 1170. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14823` → after: `L14823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14823) · [Before (L14823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14823)

```diff
-             else if ("flowStep" === (null === TU || void 0 === TU ? void 0 : TU.kind)) qU = {
+             else if ("flowStep" === (null === SC || void 0 === SC ? void 0 : SC.kind)) VC = {
```

#### 1171. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14825-L14826` → after: `L14825-L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14825-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14825-L14826) · [Before (L14825-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14825-L14826)

```diff
-               from: (0, nD.p)(TU.step.from),
-               to: (0, nD.p)(TU.step.to)
+               from: (0, Gv.g)(SC.step.from),
+               to: (0, Gv.g)(SC.step.to)
```

#### 1172. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14828` → after: `L14828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14828) · [Before (L14828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14828)

```diff
-             else if ("progressStep" === (null === TU || void 0 === TU ? void 0 : TU.kind)) {
+             else if ("progressStep" === (null === SC || void 0 === SC ? void 0 : SC.kind)) {
```

#### 1173. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14830-L14832` → after: `L14830-L14832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14830-L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14830-L14832) · [Before (L14830-L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14830-L14832)

```diff
-                 eventType: UU
-               } = TU.progression;
-               qU = {
+                 eventType: CC
+               } = SC.progression;
+               VC = {
```

#### 1174. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14834-L14835` → after: `L14834-L14835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14834-L14835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14834-L14835) · [Before (L14834-L14835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14834-L14835)

```diff
-                 from: (0, nD.m)(UU, TU.step.from.value),
-                 to: (0, nD.m)(UU, TU.step.to.value)
+                 from: (0, Gv.e)(CC, SC.step.from.value),
+                 to: (0, Gv.e)(CC, SC.step.to.value)
```

#### 1175. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14837` → after: `L14837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14837) · [Before (L14837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14837)

```diff
-             } else "playsFalling" === (null === TU || void 0 === TU ? void 0 : TU.kind) && (qU = {
+             } else "playsFalling" === (null === SC || void 0 === SC ? void 0 : SC.kind) && (VC = {
```

#### 1176. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14840-L14843` → after: `L14840-L14843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14840-L14843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14840-L14843) · [Before (L14840-L14843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14840-L14843)

```diff
-             const lU = null === KU ? [] : (0, dp.Y)(KU).slice(-wT),
-               RU = null !== (dU = null === VU || void 0 === VU ? void 0 : VU.avgSessionMs) && void 0 !== dU ? dU : null,
-               FU = null !== (HU = null === VU || void 0 === VU ? void 0 : VU.sessionsPerPlayer) && void 0 !== HU ? HU : null,
-               PU = null !== (sU = null === VU || void 0 === VU ? void 0 : VU.avgDailyPlays) && void 0 !== sU ? sU : null;
+             const aC = null === iC ? [] : (0, gF.R)(iC).slice(-CP),
+               HC = null !== (gC = null === tC || void 0 === tC ? void 0 : tC.avgSessionMs) && void 0 !== gC ? gC : null,
+               RC = null !== (yC = null === tC || void 0 === tC ? void 0 : tC.sessionsPerPlayer) && void 0 !== yC ? yC : null,
+               OC = null !== (kC = null === tC || void 0 === tC ? void 0 : tC.avgDailyPlays) && void 0 !== kC ? kC : null;
```

#### 1177. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14845-L14850` → after: `L14845-L14850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14845-L14850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14845-L14850) · [Before (L14845-L14850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14845-L14850)

```diff
-               dailyPlays: PU,
-               weeklyPlayers: null === KU || KU.rankingWindow.days !== mT ? null : KU.rankingWindow.uniquePlayers,
-               sessions: null === CU || null === rU ? null : {
-                 days: CU.days,
-                 percents: rU.points.map((UU => UU.percent)),
-                 typicalPercents: null !== (hU = null === (DU = UU.baseline) || void 0 === DU || null === (vU = DU.dropoffCurve) || void 0 === vU ? void 0 : vU.survivalPercents.map((UU => UU.p50))) && void 0 !== hU ? hU : []
+               dailyPlays: OC,
+               weeklyPlayers: null === iC || iC.rankingWindow.days !== oS ? null : iC.rankingWindow.uniquePlayers,
+               sessions: null === fC || null === UC ? null : {
+                 days: fC.days,
+                 percents: UC.points.map((CC => CC.percent)),
+                 typicalPercents: null !== (GC = null === (vC = CC.baseline) || void 0 === vC || null === (pC = vC.dropoffCurve) || void 0 === pC ? void 0 : pC.survivalPercents.map((CC => CC.p50))) && void 0 !== GC ? GC : []
```

#### 1178. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14852-L14854` → after: `L14852-L14854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14852-L14854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14852-L14854) · [Before (L14852-L14854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14852-L14854)

```diff
-               averageSessionMinutes: null === RU ? null : {
-                 now: RU / 6e4,
-                 typical: null === bU ? null : bU.sessionMs.p50 / 6e4
+               averageSessionMinutes: null === HC ? null : {
+                 now: HC / 6e4,
+                 typical: null === JC ? null : JC.sessionMs.p50 / 6e4
```

#### 1179. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14856-L14859` → after: `L14856-L14859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14856-L14859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14856-L14859) · [Before (L14856-L14859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14856-L14859)

```diff
-               sessionsPerPlayer: null === FU || null === KU ? null : {
-                 now: FU,
-                 typical: null !== (AU = null === bU || void 0 === bU ? void 0 : bU.sessionsPerPlayer.p50) && void 0 !== AU ? AU : null,
-                 days: KU.sessionsPerPlayerWindowDays
+               sessionsPerPlayer: null === RC || null === iC ? null : {
+                 now: RC,
+                 typical: null !== (nC = null === JC || void 0 === JC ? void 0 : JC.sessionsPerPlayer.p50) && void 0 !== nC ? nC : null,
+                 days: iC.sessionsPerPlayerWindowDays
```

#### 1180. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14861-L14863` → after: `L14861-L14863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14861-L14863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14861-L14863) · [Before (L14861-L14863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14861-L14863)

```diff
-               playsPerDay: null === PU ? null : {
-                 now: PU,
-                 typical: "playsFalling" === (null === TU || void 0 === TU ? void 0 : TU.kind) ? TU.previous : null !== (nU = null === bU || void 0 === bU ? void 0 : bU.dailyPlays.p50) && void 0 !== nU ? nU : null
+               playsPerDay: null === OC ? null : {
+                 now: OC,
+                 typical: "playsFalling" === (null === SC || void 0 === SC ? void 0 : SC.kind) ? SC.previous : null !== (MC = null === JC || void 0 === JC ? void 0 : JC.dailyPlays.p50) && void 0 !== MC ? MC : null
```

#### 1181. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14866-L14867` → after: `L14866-L14867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14866-L14867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14866-L14867) · [Before (L14866-L14867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14866-L14867)

```diff
-                 plays: lU.flatMap((UU => null === UU.plays ? [] : [UU.plays])),
-                 sessionMinutes: lU.flatMap((UU => null === UU.avgSessionMs ? [] : [UU.avgSessionMs / 6e4]))
+                 plays: aC.flatMap((CC => null === CC.plays ? [] : [CC.plays])),
+                 sessionMinutes: aC.flatMap((CC => null === CC.avgSessionMs ? [] : [CC.avgSessionMs / 6e4]))
```

#### 1182. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14869-L14875` → after: `L14869-L14875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14869-L14875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14869-L14875) · [Before (L14869-L14875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14869-L14875)

```diff
-               flowSteps: fU,
-               progressSteps: WU,
-               problem: qU,
-               deaths: tM(UU),
-               heatmapEvents: UU.heatmaps.map((UU => ({
-                 gameCategory: UU.gameCategoryId,
-                 eventTypes: [...new Set(UU.events.map((UU => UU.eventType)))]
+               flowSteps: PC,
+               progressSteps: WC,
+               problem: VC,
+               deaths: XN(CC),
+               heatmapEvents: CC.heatmaps.map((CC => ({
+                 gameCategory: CC.gameCategoryId,
+                 eventTypes: [...new Set(CC.events.map((CC => CC.eventType)))]
```

#### 1183. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14877-L14878` → after: `L14877-L14878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14877-L14878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14877-L14878) · [Before (L14877-L14878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14877-L14878)

```diff
-               places: tr(UU),
-               loggedValues: md(UU)
+               places: sU(CC),
+               loggedValues: Kg(CC)
```

#### 1184. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14882-L14885` → after: `L14882-L14885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14882-L14885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14882-L14885) · [Before (L14882-L14885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14882-L14885)

```diff
-           function Ef(UU) {
-             return [...UU.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((UU => {
-               const pU = ka(UU[1]);
-               return null === pU ? [] : [pU.key]
+           function cP(CC) {
+             return [...CC.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((CC => {
+               const FC = sz(CC[1]);
+               return null === FC ? [] : [FC.key]
```

#### 1185. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14889-L14891` → after: `L14889-L14891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14889-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14889-L14891) · [Before (L14889-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14889-L14891)

```diff
-           function Xf(UU) {
-             const pU = UU => UU.flatMap((UU => [UU.text, ...pU(UU.children)]));
-             return UU.blocks.flatMap((UU => "paragraph" === UU.kind ? [UU.text] : "list" === UU.kind ? pU(UU.items) : []))
+           function gP(CC) {
+             const FC = CC => CC.flatMap((CC => [CC.text, ...FC(CC.children)]));
+             return CC.blocks.flatMap((CC => "paragraph" === CC.kind ? [CC.text] : "list" === CC.kind ? FC(CC.items) : []))
```

#### 1186. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14894-L14899` → after: `L14894-L14899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14894-L14899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14894-L14899) · [Before (L14894-L14899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14894-L14899)

```diff
-           function df(UU, pU) {
-             const aU = null === UU.target ? void 0 : Ef(UU.target)[0];
-             if (void 0 !== aU) return aU;
-             if (null !== pU) return pU.statKey;
-             const EU = Xf(UU).find((UU => /\b(check|target|aim)\b/i.test(UU) && Ef(UU).length > 0));
-             return void 0 === EU ? null : Ef(EU)[0]
+           function yP(CC, FC) {
+             const zC = null === CC.target ? void 0 : cP(CC.target)[0];
+             if (void 0 !== zC) return zC;
+             if (null !== FC) return FC.statKey;
+             const IC = gP(CC).find((CC => /\b(check|target|aim)\b/i.test(CC) && cP(CC).length > 0));
+             return void 0 === IC ? null : cP(IC)[0]
```

#### 1187. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14902-L14904` → after: `L14902-L14904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14902-L14904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14902-L14904) · [Before (L14902-L14904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14902-L14904)

```diff
-           function Hf(UU, pU) {
-             const aU = (0, kd.j)(pU.toLowerCase());
-             return (0, od.e)(UU.toLowerCase(), new RegExp(`${aU}(?![\\w])`), (0, od.l)("\\w")).length > 0
+           function kP(CC, FC) {
+             const zC = (0, eg.i)(FC.toLowerCase());
+             return (0, sg.g)(CC.toLowerCase(), new RegExp(`${zC}(?![\\w])`), (0, sg.l)("\\w")).length > 0
```

#### 1188. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14907-L14911` → after: `L14907-L14911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14907-L14911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14907-L14911) · [Before (L14907-L14911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14907-L14911)

```diff
-           function sf(UU, pU, aU) {
-             var EU;
-             const cU = UU.filter((UU => Hf(pU, UU.from) && Hf(pU, UU.to))).sort(((UU, pU) => pU.fromPlayers - UU.fromPlayers)),
-               XU = null === aU || "flowStep" !== aU.kind && "progressStep" !== aU.kind ? void 0 : UU.find((UU => UU.from === aU.from && UU.to === aU.to));
-             return void 0 === XU || 0 !== cU.length && !cU.includes(XU) ? null !== (EU = cU[0]) && void 0 !== EU ? EU : null : XU
+           function GP(CC, FC, zC) {
+             var IC;
+             const wC = CC.filter((CC => kP(FC, CC.from) && kP(FC, CC.to))).sort(((CC, FC) => FC.fromPlayers - CC.fromPlayers)),
+               cC = null === zC || "flowStep" !== zC.kind && "progressStep" !== zC.kind ? void 0 : CC.find((CC => CC.from === zC.from && CC.to === zC.to));
+             return void 0 === cC || 0 !== wC.length && !wC.includes(cC) ? null !== (IC = wC[0]) && void 0 !== IC ? IC : null : cC
```

#### 1189. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14914-L14915` → after: `L14914-L14915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14914-L14915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14914-L14915) · [Before (L14914-L14915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14914-L14915)

```diff
-           function hf(UU) {
-             return UU < 100 ? Math.max(10, 10 * Math.round(UU / 10)) : Number(UU.toPrecision(2))
+           function vP(CC) {
+             return CC < 100 ? Math.max(10, 10 * Math.round(CC / 10)) : Number(CC.toPrecision(2))
```

#### 1190. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14918-L14919` → after: `L14918-L14919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14918-L14919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14918-L14919) · [Before (L14918-L14919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14918-L14919)

```diff
-           function Df(UU) {
-             return UU < 1e3 ? Math.round(UU) : Number(UU.toPrecision(2))
+           function pP(CC) {
+             return CC < 1e3 ? Math.round(CC) : Number(CC.toPrecision(2))
```

#### 1191. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14922-L14924` → after: `L14922-L14924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14922-L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14922-L14924) · [Before (L14922-L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14922-L14924)

```diff
-           function vf(UU, pU) {
-             const aU = Math.max(JT, null === pU ? 0 : (pU - UU) * yT);
-             return Math.min(99, Math.round(UU + aU))
+           function nP(CC, FC) {
+             const zC = Math.max(jS, null === FC ? 0 : (FC - CC) * KS);
+             return Math.min(99, Math.round(CC + zC))
```

#### 1192. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14927-L14928` → after: `L14927-L14928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14927-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14927-L14928) · [Before (L14927-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14927-L14928)

```diff
-           function Af(UU, pU, aU) {
-             return UU + Math.max(UU * kT, null === pU ? 0 : (pU - UU) * yT, aU)
+           function MP(CC, FC, zC) {
+             return CC + Math.max(CC * YS, null === FC ? 0 : (FC - CC) * KS, zC)
```

#### 1193. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14931-L14937` → after: `L14931-L14937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14931-L14937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14931-L14937) · [Before (L14931-L14937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14931-L14937)

```diff
-           function nf(UU) {
-             var pU;
-             if (null === UU) return null;
-             if (/\bfirst minute\b/i.test(UU)) return 1;
-             const aU = UU.replace(/\[\[[^\]]*\]\]/g, ""),
-               EU = null !== (pU = (0, od.e)(aU, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, od.l)("\\w."))[0]) && void 0 !== pU ? pU : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(aU);
-             return null === EU ? null : Number(EU[1])
+           function NP(CC) {
+             var FC;
+             if (null === CC) return null;
+             if (/\bfirst minute\b/i.test(CC)) return 1;
+             const zC = CC.replace(/\[\[[^\]]*\]\]/g, ""),
+               IC = null !== (FC = (0, sg.g)(zC, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, sg.l)("\\w."))[0]) && void 0 !== FC ? FC : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(zC);
+             return null === IC ? null : Number(IC[1])
```

#### 1194. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14939` → after: `L14939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14939) · [Before (L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14939)

```diff
-           const Mf = {
+           const iP = {
```

#### 1195. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14950-L14969` → after: `L14950-L14969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14950-L14969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14950-L14969) · [Before (L14950-L14969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14950-L14969)

```diff
-             Kf = `(\\d{1,2}|${Object.keys(Mf).join("|")})`,
-             Vf = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Kf}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Kf}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-             bf = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${Kf}[\\s-]*min(?:ute)?s?\\b|\\b${Kf}[\\s-]*minute mark\\b`, "i"),
-             Cf = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${Kf}[\\s-]*min(?:ute)?s?\\b`, "i"),
-             rf = [2, 5, 10, 20, 30];
- 
-           function Tf(UU) {
-             var pU;
-             return null !== (pU = Mf[UU.toLowerCase()]) && void 0 !== pU ? pU : Number(UU)
-           }
- 
-           function ff(UU, pU) {
-             var aU;
-             if (null === UU) return null;
-             const EU = UU => UU >= 1 && void 0 !== pU[UU],
-               cU = Cf.exec(UU);
- ... (4 more removed lines; see GitHub link above)
+             tP = `(\\d{1,2}|${Object.keys(iP).join("|")})`,
+             JP = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${tP}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${tP}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+             fP = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${tP}[\\s-]*min(?:ute)?s?\\b|\\b${tP}[\\s-]*minute mark\\b`, "i"),
+             UP = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${tP}[\\s-]*min(?:ute)?s?\\b`, "i"),
+             SP = [2, 5, 10, 20, 30];
+ 
+           function PP(CC) {
+             var FC;
+             return null !== (FC = iP[CC.toLowerCase()]) && void 0 !== FC ? FC : Number(CC)
+           }
+ 
+           function WP(CC, FC) {
+             var zC;
+             if (null === CC) return null;
+             const IC = CC => CC >= 1 && void 0 !== FC[CC],
+               wC = UP.exec(CC);
+ ... (4 more added lines; see GitHub link above)
```

#### 1196. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14973-L14980` → after: `L14973-L14980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14973-L14980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14973-L14980) · [Before (L14973-L14980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14973-L14980)

```diff
-             for (const HU of Vf) {
-               const pU = HU.exec(UU);
-               if (null !== pU) {
-                 const UU = Tf(pU[1]),
-                   aU = rf.find((pU => pU > UU && EU(pU)));
-                 return void 0 === aU ? null : {
-                   minutes: aU,
-                   after: UU
+             for (const yC of JP) {
+               const FC = yC.exec(CC);
+               if (null !== FC) {
+                 const CC = PP(FC[1]),
+                   zC = SP.find((FC => FC > CC && IC(FC)));
+                 return void 0 === zC ? null : {
+                   minutes: zC,
+                   after: CC
```

#### 1197. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14984-L14987` → after: `L14984-L14987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14984-L14987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14984-L14987) · [Before (L14984-L14987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14984-L14987)

```diff
-             const XU = bf.exec(UU),
-               dU = null === XU ? null : Tf(null !== (aU = XU[1]) && void 0 !== aU ? aU : XU[2]);
-             return null !== dU && EU(dU) ? {
-               minutes: dU,
+             const cC = fP.exec(CC),
+               gC = null === cC ? null : PP(null !== (zC = cC[1]) && void 0 !== zC ? zC : cC[2]);
+             return null !== gC && IC(gC) ? {
+               minutes: gC,
```

#### 1198. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14992-L14993` → after: `L14992-L14993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14992-L14993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14992-L14993) · [Before (L14992-L14993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14992-L14993)

```diff
-           function Wf(UU, pU) {
-             return null === pU || pU * UU < QT ? null : {
+           function VP(CC, FC) {
+             return null === FC || FC * CC < eS ? null : {
```

#### 1199. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14995-L14996` → after: `L14995-L14996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14995-L14996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L14995-L14996) · [Before (L14995-L14996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L14995-L14996)

```diff
-               days: UU,
-               count: hf(pU * UU),
+               days: CC,
+               count: vP(FC * CC),
```

#### 1200. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15001-L15004` → after: `L15001-L15004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15001-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15001-L15004) · [Before (L15001-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15001-L15004)

```diff
-           function qf(UU) {
-             if (UU.length < OT) return null;
-             const pU = UU.slice(1).reduce(((pU, aU, EU) => pU + (aU - UU[EU]) ** 2), 0) / (2 * (UU.length - 1)),
-               aU = UU.slice(-gT);
+           function aP(CC) {
+             if (CC.length < FP) return null;
+             const FC = CC.slice(1).reduce(((FC, zC, IC) => FC + (zC - CC[IC]) ** 2), 0) / (2 * (CC.length - 1)),
+               zC = CC.slice(-AS);
```

#### 1201. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15006-L15008` → after: `L15006-L15008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15006-L15008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15006-L15008) · [Before (L15006-L15008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15006-L15008)

```diff
-               low: Math.min(...aU),
-               high: Math.max(...aU),
-               averageMargin: Uf * Math.sqrt(pU / gT)
+               low: Math.min(...zC),
+               high: Math.max(...zC),
+               averageMargin: zP * Math.sqrt(FC / AS)
```

#### 1202. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15012-L15013` → after: `L15012-L15013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15012-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15012-L15013) · [Before (L15012-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15012-L15013)

```diff
-           function lf(UU, pU) {
-             return null === UU || UU <= 0 || UU * gT < QT ? null : null !== pU ? {
+           function HP(CC, FC) {
+             return null === CC || CC <= 0 || CC * AS < eS ? null : null !== FC ? {
```

#### 1203. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15015` → after: `L15015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15015) · [Before (L15015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15015)

```diff
-               days: gT,
+               days: AS,
```

#### 1204. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15017-L15018` → after: `L15017-L15018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15017-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15017-L15018) · [Before (L15017-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15017-L15018)

```diff
-                 low: pU.low,
-                 high: pU.high
+                 low: FC.low,
+                 high: FC.high
```

#### 1205. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15022` → after: `L15022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15022) · [Before (L15022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15022)

```diff
-               days: Math.min(gT, Math.max(oT, Math.ceil(QT / UU))),
+               days: Math.min(AS, Math.max(rS, Math.ceil(eS / CC))),
```

#### 1206. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15027-L15037` → after: `L15027-L15037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15027-L15037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15027-L15037) · [Before (L15027-L15037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15027-L15037)

```diff
-           function Rf(UU, pU) {
-             var aU, EU;
-             const cU = (null !== UU && void 0 !== UU ? UU : "").split("\n").filter((UU => "" !== UU.trim())),
-               XU = 1 === cU.length ? (0, Tv.g)(cU[0]) : null;
-             if (null === XU || null === pU) return null;
-             let dU = XU.path,
-               HU = null !== (aU = pU.get(dU)) && void 0 !== aU ? aU : null;
-             if (null === HU && !dU.includes(".")) {
-               const UU = [...pU].filter((UU => {
-                 let [pU] = UU;
-                 return pU.endsWith(`.${XU.path}`)
+           function RP(CC, FC) {
+             var zC, IC;
+             const wC = (null !== CC && void 0 !== CC ? CC : "").split("\n").filter((CC => "" !== CC.trim())),
+               cC = 1 === wC.length ? (0, tp.e)(wC[0]) : null;
+             if (null === cC || null === FC) return null;
+             let gC = cC.path,
+               yC = null !== (zC = FC.get(gC)) && void 0 !== zC ? zC : null;
+             if (null === yC && !gC.includes(".")) {
+               const CC = [...FC].filter((CC => {
+                 let [FC] = CC;
+                 return FC.endsWith(`.${cC.path}`)
```

#### 1207. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15039` → after: `L15039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15039) · [Before (L15039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15039)

```diff
-               dU = 1 === UU.length ? UU[0][0] : dU, HU = 1 === UU.length ? UU[0][1] : null
+               gC = 1 === CC.length ? CC[0][0] : gC, yC = 1 === CC.length ? CC[0][1] : null
```

#### 1208. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15041-L15044` → after: `L15041-L15044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15041-L15044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15041-L15044) · [Before (L15041-L15044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15041-L15044)

```diff
-             const sU = null === HU ? null : null === (EU = (0, Tv.g)(HU)) || void 0 === EU ? void 0 : EU.value,
-               hU = UU => UU.replace(/\s+/g, "");
-             if (null === HU || void 0 === sU || null === sU || hU(sU) === hU(XU.value)) return null;
-             const DU = dU.lastIndexOf(".");
+             const kC = null === yC ? null : null === (IC = (0, tp.e)(yC)) || void 0 === IC ? void 0 : IC.value,
+               GC = CC => CC.replace(/\s+/g, "");
+             if (null === yC || void 0 === kC || null === kC || GC(kC) === GC(cC.value)) return null;
+             const vC = gC.lastIndexOf(".");
```

#### 1209. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15046-L15047` → after: `L15046-L15047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15046-L15047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15046-L15047) · [Before (L15046-L15047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15046-L15047)

```diff
-               line: HU,
-               inside: -1 === DU ? null : dU.slice(0, DU)
+               line: yC,
+               inside: -1 === vC ? null : gC.slice(0, vC)
```

#### 1210. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15051-L15056` → after: `L15051-L15056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15051-L15056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15051-L15056) · [Before (L15051-L15056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15051-L15056)

```diff
-           function Ff(UU) {
-             var pU, aU;
-             const EU = null === UU ? null : null !== (pU = null !== (aU = (0, od.e)(UU, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, od.l)("\\w.,"))[0]) && void 0 !== aU ? aU : (0, od.e)(UU, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/ … [truncated]
-             return null === EU ? null : {
-               now: Number(EU[1].replace(/,/g, "")),
-               target: Number(EU[2].replace(/,/g, ""))
+           function OP(CC) {
+             var FC, zC;
+             const IC = null === CC ? null : null !== (FC = null !== (zC = (0, sg.g)(CC, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, sg.l)("\\w.,"))[0]) && void 0 !== zC ? zC : (0, sg.g)(CC, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/ … [truncated]
+             return null === IC ? null : {
+               now: Number(IC[1].replace(/,/g, "")),
+               target: Number(IC[2].replace(/,/g, ""))
```

#### 1211. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15060-L15061` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15060-L15061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15060-L15061) · [Before (L15060-L15061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15060-L15061)

```diff
-           function Pf(UU) {
-             return "playersStillPlaying" === UU ? "sessionDropoff" : UU
+           function bP(CC) {
+             return "playersStillPlaying" === CC ? "sessionDropoff" : CC
```

#### 1212. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15064-L15065` → after: `L15064-L15065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15064-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15064-L15065) · [Before (L15064-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15064-L15065)

```diff
-           function If(UU, pU) {
-             return Math.abs(UU - pU) <= (pU >= 10 ? Math.max(.5, .01 * pU) : .05) + 1e-9
+           function xP(CC, FC) {
+             return Math.abs(CC - FC) <= (FC >= 10 ? Math.max(.5, .01 * FC) : .05) + 1e-9
```

#### 1213. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15068-L15070` → after: `L15068-L15070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15068-L15070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15068-L15070) · [Before (L15068-L15070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15068-L15070)

```diff
-           function Zf(UU, pU, aU, EU) {
-             let cU = null;
-             if (null !== pU) cU = Pf(pU.statKey) === Pf(aU) ? Ff(pU.change) : null;
+           function ZP(CC, FC, zC, IC) {
+             let wC = null;
+             if (null !== FC) wC = bP(FC.statKey) === bP(zC) ? OP(FC.change) : null;
```

#### 1214. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15072-L15087` → after: `L15072-L15087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15072-L15087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15072-L15087) · [Before (L15072-L15087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15072-L15087)

```diff
-               var XU;
-               const pU = Xf(UU).find((UU => /\b(check|target|aim)\b/i.test(UU) && null !== Ff(UU)));
-               cU = null !== (XU = Ff(UU.target)) && void 0 !== XU ? XU : Ff(null !== pU && void 0 !== pU ? pU : null)
-             }
-             return null === cU || !If(cU.now, EU) || cU.target <= EU ? null : cU.target
-           }
- 
-           function xf(UU, pU, aU, EU) {
-             var cU, XU, dU;
-             const HU = df(UU, aU);
-             if (null === HU) return null;
-             const sU = zf(HU, UU, [null !== (cU = UU.title) && void 0 !== cU ? cU : "", ...Xf(UU), null !== (XU = UU.target) && void 0 !== XU ? XU : ""].join("\n"), pU);
-             if (null === sU) return null;
-             const hU = Zf(UU, aU, HU, sU.now);
-             let DU = null === hU ? sU.helped : Math.min(sU.helped, hU);
-             if (null !== hU && hU - DU < (DU - sU.now) / 2 && (DU = hU), DU <= sU.now) return null;
+               var cC;
+               const FC = gP(CC).find((CC => /\b(check|target|aim)\b/i.test(CC) && null !== OP(CC)));
+               wC = null !== (cC = OP(CC.target)) && void 0 !== cC ? cC : OP(null !== FC && void 0 !== FC ? FC : null)
+             }
+             return null === wC || !xP(wC.now, IC) || wC.target <= IC ? null : wC.target
+           }
+ 
+           function EP(CC, FC, zC, IC) {
+             var wC, cC, gC;
+             const yC = yP(CC, zC);
+             if (null === yC) return null;
+             const kC = QP(yC, CC, [null !== (wC = CC.title) && void 0 !== wC ? wC : "", ...gP(CC), null !== (cC = CC.target) && void 0 !== cC ? cC : ""].join("\n"), FC);
+             if (null === kC) return null;
+             const GC = ZP(CC, zC, yC, kC.now);
+             let vC = null === GC ? kC.helped : Math.min(kC.helped, GC);
+             if (null !== GC && GC - vC < (vC - kC.now) / 2 && (vC = GC), vC <= kC.now) return null;
```

#### 1215. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15089-L15093` → after: `L15089-L15093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15089-L15093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15089-L15093) · [Before (L15089-L15093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15089-L15093)

```diff
-               measure: vU
-             } = sU, AU = "players" === sU.wait.kind && "progressStep" === vU.kind ? {
-               ...sU.wait,
-               helpedPlayers: Bf(vU.toPlayers, DU, sU.wait.more)
-             } : sU.wait;
+               measure: pC
+             } = kC, nC = "players" === kC.wait.kind && "progressStep" === pC.kind ? {
+               ...kC.wait,
+               helpedPlayers: DP(pC.toPlayers, vC, kC.wait.more)
+             } : kC.wait;
```

#### 1216. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15095-L15101` → after: `L15095-L15101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15095-L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15095-L15101) · [Before (L15095-L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15095-L15101)

```diff
-               statKey: HU,
-               ...sU,
-               selection: null !== (dU = sU.selection) && void 0 !== dU ? dU : null,
-               helped: DU,
-               goal: hU,
-               wait: AU,
-               undo: Rf(UU.code, EU)
+               statKey: yC,
+               ...kC,
+               selection: null !== (gC = kC.selection) && void 0 !== gC ? gC : null,
+               helped: vC,
+               goal: GC,
+               wait: nC,
+               undo: RP(CC.code, IC)
```

#### 1217. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15105-L15106` → after: `L15105-L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15105-L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15105-L15106) · [Before (L15105-L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15105-L15106)

```diff
-           function zf(UU, pU, aU, EU) {
-             switch (UU) {
+           function QP(CC, FC, zC, IC) {
+             switch (CC) {
```

#### 1218. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15109-L15118` → after: `L15109-L15118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15109-L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15109-L15118) · [Before (L15109-L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15109-L15118)

```diff
-                 var cU, XU, dU;
-                 const UU = EU.sessions;
-                 if (null === UU) return null;
-                 const aU = nf(pU.target),
-                   HU = null === aU ? ff(pU.title, UU.percents) : null,
-                   sU = null !== (cU = null !== aU && void 0 !== aU ? aU : null === HU || void 0 === HU ? void 0 : HU.minutes) && void 0 !== cU ? cU : "dropoff" === (null === (XU = EU.problem) || void 0 === XU ? void 0 : XU.kind) ? EU.problem.minute : dp.n,
-                   hU = UU.percents[sU],
-                   DU = Wf(UU.days, EU.dailyPlays);
-                 return void 0 === hU || sU < 1 || null === DU ? null : {
-                   measure: null === HU || null === HU.after ? {
+                 var wC, cC, gC;
+                 const CC = IC.sessions;
+                 if (null === CC) return null;
+                 const zC = NP(FC.target),
+                   yC = null === zC ? WP(FC.title, CC.percents) : null,
+                   kC = null !== (wC = null !== zC && void 0 !== zC ? zC : null === yC || void 0 === yC ? void 0 : yC.minutes) && void 0 !== wC ? wC : "dropoff" === (null === (cC = IC.problem) || void 0 === cC ? void 0 : cC.kind) ? IC.problem.minute : gF.j,
+                   GC = CC.percents[kC],
+                   vC = VP(CC.days, IC.dailyPlays);
+                 return void 0 === GC || kC < 1 || null === vC ? null : {
+                   measure: null === yC || null === yC.after ? {
```

#### 1219. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15120` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15120) · [Before (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15120)

```diff
-                     minutes: sU
+                     minutes: kC
```

#### 1220. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15123-L15124` → after: `L15123-L15124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15123-L15124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15123-L15124) · [Before (L15123-L15124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15123-L15124)

```diff
-                     minutes: sU,
-                     after: HU.after
+                     minutes: kC,
+                     after: yC.after
```

#### 1221. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15126-L15128` → after: `L15126-L15128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15126-L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15126-L15128) · [Before (L15126-L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15126-L15128)

```diff
-                   now: Math.round(hU),
-                   helped: vf(hU, null !== (dU = UU.typicalPercents[sU]) && void 0 !== dU ? dU : null),
-                   wait: DU
+                   now: Math.round(GC),
+                   helped: nP(GC, null !== (gC = CC.typicalPercents[kC]) && void 0 !== gC ? gC : null),
+                   wait: vC
```

#### 1222. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15132-L15136` → after: `L15132-L15136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15132-L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15132-L15136) · [Before (L15132-L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15132-L15136)

```diff
-                 const UU = sf(EU.flowSteps, aU, EU.problem);
-                 if (null === UU || UU.fromPlayers < tT) return null;
-                 const pU = eT(EU.flowSteps, UU, EU.weeklyPlayers),
-                   cU = pU.isScaled && pU.players < 100 ? Math.round(pU.players) : hf(pU.players),
-                   XU = {
+                 const CC = GP(IC.flowSteps, zC, IC.problem);
+                 if (null === CC || CC.fromPlayers < sS) return null;
+                 const FC = lS(IC.flowSteps, CC, IC.weeklyPlayers),
+                   wC = FC.isScaled && FC.players < 100 ? Math.round(FC.players) : vP(FC.players),
+                   cC = {
```

#### 1223. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15138-L15139` → after: `L15138-L15139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15138-L15139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15138-L15139) · [Before (L15138-L15139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15138-L15139)

```diff
-                     days: mT,
-                     count: cU,
+                     days: oS,
+                     count: wC,
```

#### 1224. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15145-L15147` → after: `L15145-L15147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15145-L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15145-L15147) · [Before (L15145-L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15145-L15147)

```diff
-                     from: UU.from,
-                     to: UU.to,
-                     isOrLater: UU.isOrLater
+                     from: CC.from,
+                     to: CC.to,
+                     isOrLater: CC.isOrLater
```

#### 1225. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15149-L15151` → after: `L15149-L15151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15149-L15151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15149-L15151) · [Before (L15149-L15151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15149-L15151)

```diff
-                   now: Math.round(UU.share),
-                   helped: vf(UU.share, uf(EU.flowSteps, UU)),
-                   wait: XU
+                   now: Math.round(CC.share),
+                   helped: nP(CC.share, uP(IC.flowSteps, CC)),
+                   wait: cC
```

#### 1226. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15155-L15159` → after: `L15155-L15159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15155-L15159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15155-L15159) · [Before (L15155-L15159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15155-L15159)

```diff
-                 const UU = sf(EU.progressSteps, aU, EU.problem);
-                 if (null === UU || UU.fromPlayers < tT) return null;
-                 const pU = vf(UU.share, uf(EU.progressSteps, UU)),
-                   cU = null !== EU.weeklyPlayers ? 2 * EU.weeklyPlayers / mT : null === EU.dailyPlays ? 1 / 0 : 2 * EU.dailyPlays,
-                   XU = hf(Math.max(QT, Math.min(.1 * UU.fromPlayers, cU)));
+                 const CC = GP(IC.progressSteps, zC, IC.problem);
+                 if (null === CC || CC.fromPlayers < sS) return null;
+                 const FC = nP(CC.share, uP(IC.progressSteps, CC)),
+                   wC = null !== IC.weeklyPlayers ? 2 * IC.weeklyPlayers / oS : null === IC.dailyPlays ? 1 / 0 : 2 * IC.dailyPlays,
+                   cC = vP(Math.max(eS, Math.min(.1 * CC.fromPlayers, wC)));
```

#### 1227. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15163-L15166` → after: `L15163-L15166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15163-L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15163-L15166) · [Before (L15163-L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15163-L15166)

```diff
-                     from: UU.from,
-                     to: UU.to,
-                     fromPlayers: UU.fromPlayers,
-                     toPlayers: UU.toPlayers
+                     from: CC.from,
+                     to: CC.to,
+                     fromPlayers: CC.fromPlayers,
+                     toPlayers: CC.toPlayers
```

#### 1228. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15168-L15170` → after: `L15168-L15170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15168-L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15168-L15170) · [Before (L15168-L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15168-L15170)

```diff
-                   selection: UU.selection,
-                   now: Math.round(UU.share),
-                   helped: pU,
+                   selection: CC.selection,
+                   now: Math.round(CC.share),
+                   helped: FC,
```

#### 1229. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15173-L15177` → after: `L15173-L15177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15173-L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15173-L15177) · [Before (L15173-L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15173-L15177)

```diff
-                     at: UU.from,
-                     players: UU.fromPlayers + XU,
-                     more: XU,
-                     helpedAt: UU.to,
-                     helpedPlayers: Bf(UU.toPlayers, pU, XU)
+                     at: CC.from,
+                     players: CC.fromPlayers + cC,
+                     more: cC,
+                     helpedAt: CC.to,
+                     helpedPlayers: DP(CC.toPlayers, FC, cC)
```

#### 1230. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15182-L15187` → after: `L15182-L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15182-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15182-L15187) · [Before (L15182-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15182-L15187)

```diff
-                 var HU;
-                 const UU = EU.playsPerDay,
-                   pU = qf(EU.dailySeries.plays),
-                   aU = lf(EU.dailyPlays, pU);
-                 if (null === UU || null === aU) return null;
-                 const cU = Math.max(Af(UU.now, UU.typical, 1), UU.now + (null !== (HU = null === pU || void 0 === pU ? void 0 : pU.averageMargin) && void 0 !== HU ? HU : 0));
+                 var yC;
+                 const CC = IC.playsPerDay,
+                   FC = aP(IC.dailySeries.plays),
+                   zC = HP(IC.dailyPlays, FC);
+                 if (null === CC || null === zC) return null;
+                 const wC = Math.max(MP(CC.now, CC.typical, 1), CC.now + (null !== (yC = null === FC || void 0 === FC ? void 0 : FC.averageMargin) && void 0 !== yC ? yC : 0));
```

#### 1231. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15192-L15195` → after: `L15192-L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15192-L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15192-L15195) · [Before (L15192-L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15192-L15195)

```diff
-                   now: Math.round(UU.now),
-                   helped: cU < 1e3 ? Math.round(cU) : Number(cU.toPrecision(3)),
-                   wait: "days" === aU.kind && null !== aU.swing ? {
-                     ...aU,
+                   now: Math.round(CC.now),
+                   helped: wC < 1e3 ? Math.round(wC) : Number(wC.toPrecision(3)),
+                   wait: "days" === zC.kind && null !== zC.swing ? {
+                     ...zC,
```

#### 1232. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15197-L15198` → after: `L15197-L15198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15197-L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15197-L15198) · [Before (L15197-L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15197-L15198)

```diff
-                       low: Df(aU.swing.low),
-                       high: Df(aU.swing.high)
+                       low: pP(zC.swing.low),
+                       high: pP(zC.swing.high)
```

#### 1233. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15200) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15200)

```diff
-                   } : aU
+                   } : zC
```

#### 1234. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15204-L15209` → after: `L15204-L15209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15204-L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15204-L15209) · [Before (L15204-L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15204-L15209)

```diff
-                 var sU;
-                 const UU = EU.averageSessionMinutes,
-                   pU = qf(EU.dailySeries.sessionMinutes),
-                   aU = lf(EU.dailyPlays, pU);
-                 if (null === UU || null === aU) return null;
-                 const cU = UU => Math.round(10 * UU) / 10;
+                 var kC;
+                 const CC = IC.averageSessionMinutes,
+                   FC = aP(IC.dailySeries.sessionMinutes),
+                   zC = HP(IC.dailyPlays, FC);
+                 if (null === CC || null === zC) return null;
+                 const wC = CC => Math.round(10 * CC) / 10;
```

#### 1235. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15214-L15217` → after: `L15214-L15217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15214-L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15214-L15217) · [Before (L15214-L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15214-L15217)

```diff
-                   now: cU(UU.now),
-                   helped: cU(Math.max(Af(UU.now, UU.typical, .1), UU.now + (null !== (sU = null === pU || void 0 === pU ? void 0 : pU.averageMargin) && void 0 !== sU ? sU : 0))),
-                   wait: "days" === aU.kind && null !== aU.swing ? {
-                     ...aU,
+                   now: wC(CC.now),
+                   helped: wC(Math.max(MP(CC.now, CC.typical, .1), CC.now + (null !== (kC = null === FC || void 0 === FC ? void 0 : FC.averageMargin) && void 0 !== kC ? kC : 0))),
+                   wait: "days" === zC.kind && null !== zC.swing ? {
+                     ...zC,
```

#### 1236. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15219-L15220` → after: `L15219-L15220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15219-L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15219-L15220) · [Before (L15219-L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15219-L15220)

```diff
-                       low: cU(aU.swing.low),
-                       high: cU(aU.swing.high)
+                       low: wC(zC.swing.low),
+                       high: wC(zC.swing.high)
```

#### 1237. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15222` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15222) · [Before (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15222)

```diff
-                   } : aU
+                   } : zC
```

#### 1238. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15226-L15229` → after: `L15226-L15229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15226-L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15226-L15229) · [Before (L15226-L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15226-L15229)

```diff
-                 const UU = EU.sessionsPerPlayer,
-                   pU = null === UU ? null : Wf(UU.days, EU.dailyPlays);
-                 if (null === UU || null === pU) return null;
-                 const aU = UU => Math.round(100 * UU) / 100;
+                 const CC = IC.sessionsPerPlayer,
+                   FC = null === CC ? null : VP(CC.days, IC.dailyPlays);
+                 if (null === CC || null === FC) return null;
+                 const zC = CC => Math.round(100 * CC) / 100;
```

#### 1239. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15233) · [Before (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15233)

```diff
-                     days: UU.days
+                     days: CC.days
```

#### 1240. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15235-L15237` → after: `L15235-L15237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15235-L15237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15235-L15237) · [Before (L15235-L15237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15235-L15237)

```diff
-                   now: aU(UU.now),
-                   helped: aU(UU.now + Math.max(.05, null === UU.typical ? 0 : (UU.typical - UU.now) * yT)),
-                   wait: pU
+                   now: zC(CC.now),
+                   helped: zC(CC.now + Math.max(.05, null === CC.typical ? 0 : (CC.typical - CC.now) * KS)),
+                   wait: FC
```

#### 1241. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15245-L15246` → after: `L15245-L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15245-L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15245-L15246) · [Before (L15245-L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15245-L15246)

```diff
-           function Bf(UU, pU, aU) {
-             return Math.round(UU + pU / 100 * aU)
+           function DP(CC, FC, zC) {
+             return Math.round(CC + FC / 100 * zC)
```

#### 1242. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15249-L15250` → after: `L15249-L15250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15249-L15250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15249-L15250) · [Before (L15249-L15250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15249-L15250)

```diff
-           function uf(UU, pU) {
-             return pf(UU.filter((UU => UU !== pU && UU.group === pU.group && !UU.isBranch && UU.fromPlayers >= tT)).map((UU => UU.share)))
+           function uP(CC, FC) {
+             return IP(CC.filter((CC => CC !== FC && CC.group === FC.group && !CC.isBranch && CC.fromPlayers >= sS)).map((CC => CC.share)))
```

#### 1243. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15253-L15254` → after: `L15253-L15254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15253-L15254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15253-L15254) · [Before (L15253-L15254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15253-L15254)

```diff
-           function Yf(UU) {
-             return UU.toLocaleString("en-US", {
+           function qP(CC) {
+             return CC.toLocaleString("en-US", {
```

#### 1244. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15259-L15260` → after: `L15259-L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15259-L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15259-L15260) · [Before (L15259-L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15259-L15260)

```diff
-           function Nf(UU, pU) {
-             return 1 === UU ? pU("last 1 minute or more") : `${pU("last")} ${UU} ${pU("minutes or more")}`
+           function dP(CC, FC) {
+             return 1 === CC ? FC("last 1 minute or more") : `${FC("last")} ${CC} ${FC("minutes or more")}`
```

#### 1245. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15263` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15263) · [Before (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15263)

```diff
-           function Lf(UU) {
+           function hP(CC) {
```

#### 1246. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15265-L15266` → after: `L15265-L15266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15265-L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15265-L15266) · [Before (L15265-L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15265-L15266)

```diff
-               stat: UU.statKey,
-               selection: UU.selection
+               stat: CC.statKey,
+               selection: CC.selection
```

#### 1247. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15270) · [Before (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15270)

```diff
-           function Gf(UU, pU) {
+           function TP(CC, FC) {
```

#### 1248. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15272-L15277` → after: `L15272-L15277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15272-L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15272-L15277) · [Before (L15272-L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15272-L15277)

```diff
-               measure: aU,
-               now: EU,
-               wait: cU
-             } = UU, XU = "players" === cU.kind || 7 === cU.days ? pU("in a week") : `${pU("in")} ${cU.days} ${pU("days")}`;
-             let dU;
-             switch (aU.kind) {
+               measure: zC,
+               now: IC,
+               wait: wC
+             } = CC, cC = "players" === wC.kind || 7 === wC.days ? FC("in a week") : `${FC("in")} ${wC.days} ${FC("days")}`;
+             let gC;
+             switch (zC.kind) {
```

#### 1249. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15279` → after: `L15279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15279) · [Before (L15279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15279)

```diff
-                 dU = [`${pU("if more than")} ${EU} ${pU("in 100")} ${pU("sessions")} ${Nf(aU.minutes,pU)}`];
+                 gC = [`${FC("if more than")} ${IC} ${FC("in 100")} ${FC("sessions")} ${dP(zC.minutes,FC)}`];
```

#### 1250. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15282-L15286` → after: `L15282-L15286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15282-L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15282-L15286) · [Before (L15282-L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15282-L15286)

```diff
-                 dU = [`${pU("if more players at")} `, {
-                   code: aU.from
-                 }, ` ${pU("reach")} `, {
-                   code: aU.to
-                 }, aU.isOrLater ? ` ${pU("or a later one")}` : "", ` ${pU("than now")} (${EU} ${pU("in 100")})`];
+                 gC = [`${FC("if more players at")} `, {
+                   code: zC.from
+                 }, ` ${FC("reach")} `, {
+                   code: zC.to
+                 }, zC.isOrLater ? ` ${FC("or a later one")}` : "", ` ${FC("than now")} (${IC} ${FC("in 100")})`];
```

#### 1251. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15289) · [Before (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15289)

```diff
-                 dU = [`${pU("if more players at")} ${aU.from} ${pU("reach")} ${aU.to} ${pU("than now")} (${EU} ${pU("in 100")})`];
+                 gC = [`${FC("if more players at")} ${zC.from} ${FC("reach")} ${zC.to} ${FC("than now")} (${IC} ${FC("in 100")})`];
```

#### 1252. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15292) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15292)

```diff
-                 dU = [pU("if most days have more plays than now")];
+                 gC = [FC("if most days have more plays than now")];
```

#### 1253. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15295` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15295) · [Before (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15295)

```diff
-                 dU = [`${pU("if sessions last longer than now")} (${Yf(EU)} ${pU("minutes")})`];
+                 gC = [`${FC("if sessions last longer than now")} (${qP(IC)} ${FC("minutes")})`];
```

#### 1254. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15298` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15298) · [Before (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15298)

```diff
-                 dU = [pU("if players come back more often than now")]
+                 gC = [FC("if players come back more often than now")]
```

#### 1255. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15300` → after: `L15300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15300) · [Before (L15300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15300)

```diff
-             return [`${pU("Check")} `, Lf(UU), ` ${XU}: `, ...dU, `, ${pU("it helped")}.`]
+             return [`${FC("Check")} `, hP(CC), ` ${cC}: `, ...gC, `, ${FC("it helped")}.`]
```

#### 1256. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15303-L15304` → after: `L15303-L15304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15303-L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15303-L15304) · [Before (L15303-L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15303-L15304)

```diff
-           function Sf(UU, pU, aU) {
-             if ("young" === pU) return {
+           function BP(CC, FC, zC) {
+             if ("young" === FC) return {
```

#### 1257. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15306) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15306)

```diff
-               check: Gf(UU, aU),
+               check: TP(CC, zC),
```

#### 1258. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15309) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15309)

```diff
-             const EU = "medium" === pU,
+             const IC = "medium" === FC,
```

#### 1259. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15311-L15321` → after: `L15311-L15321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15311-L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15311-L15321) · [Before (L15311-L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15311-L15321)

```diff
-                 measure: cU,
-                 now: XU,
-                 helped: dU,
-                 goal: HU,
-                 wait: sU
-               } = UU,
-               hU = UU => `${UU}%`,
-               DU = null !== HU && HU === dU,
-               vU = aU("means it helped");
-             let AU, nU;
-             switch (cU.kind) {
+                 measure: wC,
+                 now: cC,
+                 helped: gC,
+                 goal: yC,
+                 wait: kC
+               } = CC,
+               GC = CC => `${CC}%`,
+               vC = null !== yC && yC === gC,
+               pC = zC("means it helped");
+             let nC, MC;
+             switch (wC.kind) {
```

#### 1260. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15323) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15323)

```diff
-                 AU = [`${hU(XU)} ${aU("of sessions")} ${Nf(cU.minutes,aU)}`], nU = hU;
+                 nC = [`${GC(cC)} ${zC("of sessions")} ${dP(wC.minutes,zC)}`], MC = GC;
```

#### 1261. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15326-L15330` → after: `L15326-L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15326-L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15326-L15330) · [Before (L15326-L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15326-L15330)

```diff
-                 AU = [`${hU(XU)} ${aU("of players at")} `, {
-                   code: cU.from
-                 }, ` ${aU("reach")} `, {
-                   code: cU.to
-                 }, cU.isOrLater ? ` ${aU("or a later one")}` : ""], nU = hU;
+                 nC = [`${GC(cC)} ${zC("of players at")} `, {
+                   code: wC.from
+                 }, ` ${zC("reach")} `, {
+                   code: wC.to
+                 }, wC.isOrLater ? ` ${zC("or a later one")}` : ""], MC = GC;
```

#### 1262. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15333) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15333)

```diff
-                 AU = [`${Yf(cU.toPlayers)} ${aU("of the")} ${Yf(cU.fromPlayers)} ${aU("players who reached")} ${cU.from} ${aU("also reached")} ${cU.to} (${hU(XU)})`], nU = hU;
+                 nC = [`${qP(wC.toPlayers)} ${zC("of the")} ${qP(wC.fromPlayers)} ${zC("players who reached")} ${wC.from} ${zC("also reached")} ${wC.to} (${GC(cC)})`], MC = GC;
```

#### 1263. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15336` → after: `L15336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15336) · [Before (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15336)

```diff
-                 AU = [`${Yf(XU)} ${aU("plays a day")}`], nU = UU => `${Yf(UU)} ${aU("plays a day")}`;
+                 nC = [`${qP(cC)} ${zC("plays a day")}`], MC = CC => `${qP(CC)} ${zC("plays a day")}`;
```

#### 1264. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15339` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15339) · [Before (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15339)

```diff
-                 AU = [`${aU("an average session lasts")} ${Yf(XU)} ${aU("minutes")}`], nU = UU => `${Yf(UU)} ${aU("minutes")}`;
+                 nC = [`${zC("an average session lasts")} ${qP(cC)} ${zC("minutes")}`], MC = CC => `${qP(CC)} ${zC("minutes")}`;
```

#### 1265. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15342-L15350` → after: `L15342-L15350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15342-L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15342-L15350) · [Before (L15342-L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15342-L15350)

```diff
-                 AU = [`${aU("each player plays")} ${Yf(XU)} ${aU("times in")} ${cU.days} ${aU("days")}`], nU = UU => `${Yf(UU)} ${aU("times")}`
-             }
-             const MU = "days" === sU.kind && null !== sU.swing,
-               KU = EU ? "" : `${aU("now")} ${nU(XU)}`;
-             let VU;
-             if ("players" === sU.kind) {
-               const UU = EU ? "" : `, ${KU}`,
-                 pU = DU ? `, ${aU("the goal")}` : null === HU ? "" : `; ${aU("the goal is")} ${hU(HU)}`;
-               VU = `${sU.helpedAt} ${aU("above")} ${Yf(sU.helpedPlayers)} (${hU(dU)} ${aU("of the new players")}${UU}${pU}) ${vU}.`
+                 nC = [`${zC("each player plays")} ${qP(cC)} ${zC("times in")} ${wC.days} ${zC("days")}`], MC = CC => `${qP(CC)} ${zC("times")}`
+             }
+             const NC = "days" === kC.kind && null !== kC.swing,
+               iC = IC ? "" : `${zC("now")} ${MC(cC)}`;
+             let tC;
+             if ("players" === kC.kind) {
+               const CC = IC ? "" : `, ${iC}`,
+                 FC = vC ? `, ${zC("the goal")}` : null === yC ? "" : `; ${zC("the goal is")} ${GC(yC)}`;
+               tC = `${kC.helpedAt} ${zC("above")} ${qP(kC.helpedPlayers)} (${GC(gC)} ${zC("of the new players")}${CC}${FC}) ${pC}.`
```

#### 1266. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15352-L15353` → after: `L15352-L15353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15352-L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15352-L15353) · [Before (L15352-L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15352-L15353)

```diff
-               const UU = MU ? ` ${aU("over those")} ${sU.days} ${aU("days")}` : "";
-               VU = `${DU?`${aU(MU?"an average of":"reaching")} ${nU(dU)}${UU} (${aU("the goal")}${EU?"":`; ${KU}`})`:`${aU(MU?"an average above":"above")} ${nU(dU)}${UU}${EU?"":` (${KU})`}`} ${vU}${DU||null===HU?"":` (${aU("the goal is")} ${nU(HU)})`}.`
+               const CC = NC ? ` ${zC("over those")} ${kC.days} ${zC("days")}` : "";
+               tC = `${vC?`${zC(NC?"an average of":"reaching")} ${MC(gC)}${CC} (${zC("the goal")}${IC?"":`; ${iC}`})`:`${zC(NC?"an average above":"above")} ${MC(gC)}${CC}${IC?"":` (${iC})`}`} ${pC}${vC||null===yC?"":` (${zC("the goal is")} ${MC(yC)})`}.`
```

#### 1267. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15355-L15358` → after: `L15355-L15358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15355-L15358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15355-L15358) · [Before (L15355-L15358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15355-L15358)

```diff
-             const bU = "days" === sU.kind ? sU.swing : null,
-               CU = null !== bU && bU.high >= dU ? ` ${aU("In the last")} ${gT} ${aU("days, single days went from")} ${Yf(bU.low)} ${aU("to")} ${nU(bU.high)}, ${aU("so go by the average")}.` : "";
-             let rU;
-             if (EU) switch (sU.kind) {
+             const JC = "days" === kC.kind ? kC.swing : null,
+               fC = null !== JC && JC.high >= gC ? ` ${zC("In the last")} ${AS} ${zC("days, single days went from")} ${qP(JC.low)} ${zC("to")} ${MC(JC.high)}, ${zC("so go by the average")}.` : "";
+             let UC;
+             if (IC) switch (kC.kind) {
```

#### 1268. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15361` → after: `L15361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15361) · [Before (L15361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15361)

```diff
-                 rU = [`${aU("In")} ${sU.days} ${aU("days")}, ${aU("check")} `, Lf(UU), "days" !== sU.kind || MU ? "" : ` ${aU("over those days")}`, `: ${aU("now")} `, ...AU, `, ${aU("and")} ${VU}`];
+                 UC = [`${zC("In")} ${kC.days} ${zC("days")}, ${zC("check")} `, hP(CC), "days" !== kC.kind || NC ? "" : ` ${zC("over those days")}`, `: ${zC("now")} `, ...nC, `, ${zC("and")} ${tC}`];
```

#### 1269. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15364` → after: `L15364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15364) · [Before (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15364)

```diff
-                 rU = [`${aU("When")} ${sU.at} ${aU("has about")} ${Yf(sU.players)} ${aU("players")}, ${aU("check")} `, Lf(UU), `: ${VU}`]
+                 UC = [`${zC("When")} ${kC.at} ${zC("has about")} ${qP(kC.players)} ${zC("players")}, ${zC("check")} `, hP(CC), `: ${tC}`]
```

#### 1270. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15366-L15367` → after: `L15366-L15367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15366-L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15366-L15367) · [Before (L15366-L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15366-L15367)

```diff
-               let pU;
-               switch (sU.kind) {
+               let FC;
+               switch (kC.kind) {
```

#### 1271. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15369` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15369) · [Before (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15369)

```diff
-                   pU = [`${aU("After your change, wait")} ${sU.days} ${aU("days")} (${aU("about")} ${Yf(sU.count)} `, "plays" === sU.counts ? aU("new plays") : aU("new players at that step"), `), ${aU("for the chart to count only those, then check")} `, Lf(UU), ": "];
+                   FC = [`${zC("After your change, wait")} ${kC.days} ${zC("days")} (${zC("about")} ${qP(kC.count)} `, "plays" === kC.counts ? zC("new plays") : zC("new players at that step"), `), ${zC("for the chart to count only those, then check")} `, hP(CC), ": "];
```

#### 1272. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15372` → after: `L15372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15372) · [Before (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15372)

```diff
-                   pU = [`${aU("After your change, wait")} ${sU.days} ${aU("days, then check")} `, Lf(UU), MU ? ": " : ` ${aU("over those days")}: `];
+                   FC = [`${zC("After your change, wait")} ${kC.days} ${zC("days, then check")} `, hP(CC), NC ? ": " : ` ${zC("over those days")}: `];
```

#### 1273. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15375` → after: `L15375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15375) · [Before (L15375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15375)

```diff
-                   pU = [`${aU("After your change, wait until")} ${sU.at} ${aU("has about")} ${Yf(sU.players)} ${aU("players")} (${Yf(sU.more)} ${aU("more")}), ${aU("then check")} `, Lf(UU), ": "]
+                   FC = [`${zC("After your change, wait until")} ${kC.at} ${zC("has about")} ${qP(kC.players)} ${zC("players")} (${qP(kC.more)} ${zC("more")}), ${zC("then check")} `, hP(CC), ": "]
```

#### 1274. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15377) · [Before (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15377)

```diff
-               rU = [`${"sessionsLasting"===cU.kind&&void 0!==cU.after?`${aU("Your change starts at")} ${cU.after} ${aU("minutes, so this checks the")} ${cU.minutes}${aU("-minute mark")}. `:""}${aU("Now")}: `, ...AU, ". ", ...pU, VU, CU]
+               UC = [`${"sessionsLasting"===wC.kind&&void 0!==wC.after?`${zC("Your change starts at")} ${wC.after} ${zC("minutes, so this checks the")} ${wC.minutes}${zC("-minute mark")}. `:""}${zC("Now")}: `, ...nC, ". ", ...FC, tC, fC]
```

#### 1275. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15381-L15385` → after: `L15381-L15385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15381-L15385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15381-L15385) · [Before (L15381-L15385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15381-L15385)

```diff
-               check: rU,
-               undo: null === UU.undo ? null : [`${aU("If it got worse, put back")} `, {
-                 code: UU.undo.line
-               }, ...null === UU.undo.inside ? [] : [` ${aU("inside")} `, {
-                 code: UU.undo.inside
+               check: UC,
+               undo: null === CC.undo ? null : [`${zC("If it got worse, put back")} `, {
+                 code: CC.undo.line
+               }, ...null === CC.undo.inside ? [] : [` ${zC("inside")} `, {
+                 code: CC.undo.inside
```

#### 1276. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15389-L15391` → after: `L15389-L15391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15389-L15391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15389-L15391) · [Before (L15389-L15391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15389-L15391)

```diff
-           const jf = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-             ef = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-             Qf = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+           const XP = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+             mP = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+             LP = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
```

#### 1277. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15393-L15394` → after: `L15393-L15394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15393-L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15393-L15394) · [Before (L15393-L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15393-L15394)

```diff
-           function tf(UU) {
-             return jf.test(UU) || ef.test(UU) && !Qf.test(UU)
+           function lP(CC) {
+             return XP.test(CC) || mP.test(CC) && !LP.test(CC)
```

#### 1278. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15397-L15408` → after: `L15397-L15408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15397-L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15397-L15408) · [Before (L15397-L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15397-L15408)

```diff
-           function Jf(UU) {
-             let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             const aU = UU.steps.filter((UU => tf(UU.text))),
-               EU = new Set(pU ? aU.slice(1) : aU);
-             if (0 === EU.size) return UU;
-             const cU = UU => !EU.has(UU),
-               XU = UU.blocks.flatMap((UU => {
-                 if ("list" !== UU.kind) return [UU];
-                 const pU = UU.items.filter(cU);
-                 return 0 === pU.length ? [] : [{
-                   ...UU,
-                   items: pU
+           function eP(CC) {
+             let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             const zC = CC.steps.filter((CC => lP(CC.text))),
+               IC = new Set(FC ? zC.slice(1) : zC);
+             if (0 === IC.size) return CC;
+             const wC = CC => !IC.has(CC),
+               cC = CC.blocks.flatMap((CC => {
+                 if ("list" !== CC.kind) return [CC];
+                 const FC = CC.items.filter(wC);
+                 return 0 === FC.length ? [] : [{
+                   ...CC,
+                   items: FC
```

#### 1279. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15412-L15466` → after: `L15412-L15466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15412-L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15412-L15466) · [Before (L15412-L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15412-L15466)

```diff
-               ...UU,
-               blocks: XU,
-               steps: UU.steps.filter(cU)
-             }
-           }
-           const yf = QD,
-             kf = 10,
-             of = 3,
-             gf = 8,
-             mf = /tutorial|onboarding/i,
-             wf = /event|flow|heatmap|order players/i,
-             Of = .15,
-             UW = .1,
-             pW = 3,
-             aW = .25,
-             EW = .1,
- ... (39 more removed lines; see GitHub link above)
+               ...CC,
+               blocks: cC,
+               steps: CC.steps.filter(wC)
+             }
+           }
+           const sP = Tv,
+             jP = 10,
+             KP = 3,
+             YP = 8,
+             rP = /tutorial|onboarding/i,
+             AP = /event|flow|heatmap|order players/i,
+             oP = .15,
+             CW = .1,
+             FW = 3,
+             zW = .25,
+             IW = .1,
+ ... (39 more added lines; see GitHub link above)
```

#### 1280. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15468` → after: `L15468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15468) · [Before (L15468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15468)

```diff
-                 cU = (UU, pU) => {
+                 wC = (CC, FC) => {
```

#### 1281. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15470-L15474` → after: `L15470-L15474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15470-L15474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15470-L15474) · [Before (L15470-L15474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15470-L15474)

```diff
-                     from: DW(UU.from),
-                     to: DW(UU.to),
-                     isOrLater: UU.isOrLater,
-                     fromPlayers: UU.fromPlayers,
-                     lost: UU.lost,
+                     from: vW(CC.from),
+                     to: vW(CC.to),
+                     isOrLater: CC.isOrLater,
+                     fromPlayers: CC.fromPlayers,
+                     lost: CC.lost,
```

#### 1282. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15478-L15480` → after: `L15478-L15480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15478-L15480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15478-L15480) · [Before (L15478-L15480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15478-L15480)

```diff
-                     share: UU.share,
-                     players: (aU = UU.fromPlayers, dU > 0 ? Math.min(aU, dU) : aU),
-                     later: pU
+                     share: CC.share,
+                     players: (zC = CC.fromPlayers, gC > 0 ? Math.min(zC, gC) : zC),
+                     later: FC
```

#### 1283. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15482` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15482) · [Before (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15482)

```diff
-                   var aU
+                   var zC
```

#### 1284. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15484-L15488` → after: `L15484-L15488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15484-L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15484-L15488) · [Before (L15484-L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15484-L15488)

```diff
-                 HU = [XU.step, XU.mostLost, UU.lowestShare].filter((UU => null !== UU && EU.includes(UU)));
-               return [...new Set(HU)].map((pU => {
-                 const aU = vW(UU.steps, pU.to),
-                   XU = EU.filter((UU => UU !== pU && aU.has(UU.from)));
-                 return cU(pU, XU.map((UU => cU(UU, []))))
+                 yC = [cC.step, cC.mostLost, CC.lowestShare].filter((CC => null !== CC && IC.includes(CC)));
+               return [...new Set(yC)].map((FC => {
+                 const zC = pW(CC.steps, FC.to),
+                   cC = IC.filter((CC => CC !== FC && zC.has(CC.from)));
+                 return wC(FC, cC.map((CC => wC(CC, []))))
```

#### 1285. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15491` → after: `L15491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15491) · [Before (L15491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15491)

```diff
-             if ("progressStep" === (null === XU || void 0 === XU ? void 0 : XU.kind)) {
+             if ("progressStep" === (null === cC || void 0 === cC ? void 0 : cC.kind)) {
```

#### 1286. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15493-L15499` → after: `L15493-L15499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15493-L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15493-L15499) · [Before (L15493-L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15493-L15499)

```diff
-                 progression: UU
-               } = XU, pU = UU.values[0].players, aU = UU.steps.filter((UU => UU.from.players >= pU * UW)), EU = (aU, EU) => ({
-                 from: hW(UU.eventType, aU.from.value),
-                 to: hW(UU.eventType, aU.to.value),
-                 isOrLater: aU.reached > aU.to.players,
-                 fromPlayers: aU.from.players,
-                 lost: aU.lost,
+                 progression: CC
+               } = cC, FC = CC.values[0].players, zC = CC.steps.filter((CC => CC.from.players >= FC * CW)), IC = (zC, IC) => ({
+                 from: GW(CC.eventType, zC.from.value),
+                 to: GW(CC.eventType, zC.to.value),
+                 isOrLater: zC.reached > zC.to.players,
+                 fromPlayers: zC.from.players,
+                 lost: zC.lost,
```

#### 1287. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15503-L15504` → after: `L15503-L15504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15503-L15504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15503-L15504) · [Before (L15503-L15504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15503-L15504)

```diff
-                   gameCategory: UU.gameCategory,
-                   eventType: UU.eventType,
+                   gameCategory: CC.gameCategory,
+                   eventType: CC.eventType,
```

#### 1288. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15507-L15511` → after: `L15507-L15511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15507-L15511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15507-L15511) · [Before (L15507-L15511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15507-L15511)

```diff
-                 share: aU.share,
-                 players: aU.from.players * Math.min(1, pU > 0 && dU > 0 ? dU / pU : 1),
-                 later: EU
-               }), cU = [XU.step, XU.mostLost, UU.lowestShare].filter((UU => null !== UU && aU.includes(UU)));
-               return [...new Set(cU)].map((UU => EU(UU, aU.slice(aU.indexOf(UU) + 1).map((UU => EU(UU, []))))))
+                 share: zC.share,
+                 players: zC.from.players * Math.min(1, FC > 0 && gC > 0 ? gC / FC : 1),
+                 later: IC
+               }), wC = [cC.step, cC.mostLost, CC.lowestShare].filter((CC => null !== CC && zC.includes(CC)));
+               return [...new Set(wC)].map((CC => IC(CC, zC.slice(zC.indexOf(CC) + 1).map((CC => IC(CC, []))))))
```

#### 1289. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15516-L15518` → after: `L15516-L15518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15516-L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15516-L15518) · [Before (L15516-L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15516-L15518)

```diff
-           function nW(UU, pU) {
-             const aU = (0, nD.p)(UU);
-             return aU.startsWith(`${pU}: `) ? aU.slice(pU.length + 2) : null
+           function MW(CC, FC) {
+             const zC = (0, Gv.g)(CC);
+             return zC.startsWith(`${FC}: `) ? zC.slice(FC.length + 2) : null
```

#### 1290. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15521-L15531` → after: `L15521-L15531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15521-L15531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15521-L15531) · [Before (L15521-L15531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15521-L15531)

```diff
-           function MW(UU) {
-             var pU, aU, EU, cU;
-             const XU = null !== (pU = null === (aU = UU.playerTotals) || void 0 === aU ? void 0 : aU.playerTotals) && void 0 !== pU ? pU : {},
-               dU = null !== (EU = null === (cU = UU.flow) || void 0 === cU ? void 0 : cU.edges) && void 0 !== EU ? EU : [];
-             let HU = null;
-             return (0, nD.e)(XU, ((pU, aU, EU) => {
-               var cU;
-               const XU = null === (cU = UU.worldCode) || void 0 === cU ? void 0 : cU.events.find((UU => UU.isLiteralType && UU.eventType === aU));
-               if (!mf.test(aU) || void 0 === XU || null !== XU.valueExpression) return;
-               const sU = Object.entries(EU).map((UU => {
-                   let [pU, aU] = UU;
+           function NW(CC) {
+             var FC, zC, IC, wC;
+             const cC = null !== (FC = null === (zC = CC.playerTotals) || void 0 === zC ? void 0 : zC.playerTotals) && void 0 !== FC ? FC : {},
+               gC = null !== (IC = null === (wC = CC.flow) || void 0 === wC ? void 0 : wC.edges) && void 0 !== IC ? IC : [];
+             let yC = null;
+             return (0, Gv.c)(cC, ((FC, zC, IC) => {
+               var wC;
+               const cC = null === (wC = CC.worldCode) || void 0 === wC ? void 0 : wC.events.find((CC => CC.isLiteralType && CC.eventType === zC));
+               if (!rP.test(zC) || void 0 === cC || null !== cC.valueExpression) return;
+               const kC = Object.entries(IC).map((CC => {
+                   let [FC, zC] = CC;
```

#### 1291. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15533-L15534` → after: `L15533-L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15533-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15533-L15534) · [Before (L15533-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15533-L15534)

```diff
-                     value: pU,
-                     players: aU
+                     value: FC,
+                     players: zC
```

#### 1292. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15536-L15537` → after: `L15536-L15537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15536-L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15536-L15537) · [Before (L15536-L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15536-L15537)

```diff
-                 })).sort(((UU, pU) => pU.players - UU.players)),
-                 hU = new Map(sU.map(((UU, pU) => {
+                 })).sort(((CC, FC) => FC.players - CC.players)),
+                 GC = new Map(kC.map(((CC, FC) => {
```

#### 1293. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15539-L15541` → after: `L15539-L15541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15539-L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15539-L15541) · [Before (L15539-L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15539-L15541)

```diff
-                     value: aU
-                   } = UU;
-                   return [aU, pU]
+                     value: zC
+                   } = CC;
+                   return [zC, FC]
```

#### 1294. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15543) · [Before (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15543)

```diff
-                 DU = sU.every((UU => {
+                 vC = kC.every((CC => {
```

#### 1295. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15545-L15547` → after: `L15545-L15547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15545-L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15545-L15547) · [Before (L15545-L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15545-L15547)

```diff
-                     value: pU
-                   } = UU;
-                   return XU.values.includes(pU)
+                     value: FC
+                   } = CC;
+                   return cC.values.includes(FC)
```

#### 1296. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15549` → after: `L15549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15549) · [Before (L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15549)

```diff
-                 vU = sU.slice(1).every(((UU, pU) => {
+                 pC = kC.slice(1).every(((CC, FC) => {
```

#### 1297. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15551-L15553` → after: `L15551-L15553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15551-L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15551-L15553) · [Before (L15551-L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15551-L15553)

```diff
-                     players: aU
-                   } = UU;
-                   return aU < sU[pU].players
+                     players: zC
+                   } = CC;
+                   return zC < kC[FC].players
```

#### 1298. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15555-L15559` → after: `L15555-L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15555-L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15555-L15559) · [Before (L15555-L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15555-L15559)

```diff
-                 AU = dU.some((UU => {
-                   var pU, EU;
-                   const cU = hU.get(null !== (pU = nW(UU.from, aU)) && void 0 !== pU ? pU : ""),
-                     XU = hU.get(null !== (EU = nW(UU.to, aU)) && void 0 !== EU ? EU : "");
-                   return void 0 !== cU && void 0 !== XU && cU > XU
+                 nC = gC.some((CC => {
+                   var FC, IC;
+                   const wC = GC.get(null !== (FC = MW(CC.from, zC)) && void 0 !== FC ? FC : ""),
+                     cC = GC.get(null !== (IC = MW(CC.to, zC)) && void 0 !== IC ? IC : "");
+                   return void 0 !== wC && void 0 !== cC && wC > cC
```

#### 1299. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15561-L15565` → after: `L15561-L15565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15561-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15561-L15565) · [Before (L15561-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15561-L15565)

```diff
-                 nU = null === HU || sU[0].players > HU.values[0].players;
-               sU.length >= of && DU && vU && !AU && nU && (HU = {
-                 gameCategory: pU,
-                 eventType: aU,
-                 values: sU
+                 MC = null === yC || kC[0].players > yC.values[0].players;
+               kC.length >= KP && vC && pC && !nC && MC && (yC = {
+                 gameCategory: FC,
+                 eventType: zC,
+                 values: kC
```

#### 1300. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15567) · [Before (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15567)

```diff
-             })), HU
+             })), yC
```

#### 1301. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15570-L15574` → after: `L15570-L15574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15570-L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15570-L15574) · [Before (L15570-L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15570-L15574)

```diff
-           function KW(UU, pU) {
-             var aU, EU;
-             const cU = MW(UU);
-             if (null === cU) return [];
-             const XU = null !== (aU = null === (EU = UU.stats) || void 0 === EU ? void 0 : EU.rankingWindow.uniquePlayers) && void 0 !== aU ? aU : 0,
+           function iW(CC, FC) {
+             var zC, IC;
+             const wC = NW(CC);
+             if (null === wC) return [];
+             const cC = null !== (zC = null === (IC = CC.stats) || void 0 === IC ? void 0 : IC.rankingWindow.uniquePlayers) && void 0 !== zC ? zC : 0,
```

#### 1302. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15576-L15582` → after: `L15576-L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15576-L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15576-L15582) · [Before (L15576-L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15576-L15582)

```diff
-                 values: dU,
-                 eventType: HU
-               } = cU,
-               sU = dU[0].players,
-               hU = {
-                 gameCategory: cU.gameCategory,
-                 eventType: HU,
+                 values: gC,
+                 eventType: yC
+               } = wC,
+               kC = gC[0].players,
+               GC = {
+                 gameCategory: wC.gameCategory,
+                 eventType: yC,
```

#### 1303. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15585-L15590` → after: `L15585-L15590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15585-L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15585-L15590) · [Before (L15585-L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15585-L15590)

```diff
-               DU = dU.slice(1).flatMap(((UU, aU) => {
-                 const EU = dU[aU];
-                 return EU.players >= pU && EU.players >= sU * UW ? [{
-                   from: EU,
-                   to: UU,
-                   lost: EU.players - UU.players
+               vC = gC.slice(1).flatMap(((CC, zC) => {
+                 const IC = gC[zC];
+                 return IC.players >= FC && IC.players >= kC * CW ? [{
+                   from: IC,
+                   to: CC,
+                   lost: IC.players - CC.players
```

#### 1304. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15593-L15595` → after: `L15593-L15595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15593-L15595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15593-L15595) · [Before (L15593-L15595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15593-L15595)

```diff
-               vU = (UU, pU) => ({
-                 from: UU.from.value,
-                 to: UU.to.value,
+               pC = (CC, FC) => ({
+                 from: CC.from.value,
+                 to: CC.to.value,
```

#### 1305. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15597-L15598` → after: `L15597-L15598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15597-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15597-L15598) · [Before (L15597-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15597-L15598)

```diff
-                 fromPlayers: UU.from.players,
-                 lost: UU.lost,
+                 fromPlayers: CC.from.players,
+                 lost: CC.lost,
```

#### 1306. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15601-L15605` → after: `L15601-L15605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15601-L15605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15601-L15605) · [Before (L15601-L15605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15601-L15605)

```diff
-                 selection: hU,
-                 group: HU,
-                 share: UU.to.players / UU.from.players,
-                 players: UU.from.players * Math.min(1, sU > 0 && XU > 0 ? XU / sU : 1),
-                 later: pU
+                 selection: GC,
+                 group: yC,
+                 share: CC.to.players / CC.from.players,
+                 players: CC.from.players * Math.min(1, kC > 0 && cC > 0 ? cC / kC : 1),
+                 later: FC
```

#### 1307. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15607-L15612` → after: `L15607-L15612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15607-L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15607-L15612) · [Before (L15607-L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15607-L15612)

```diff
-               AU = [...DU].sort(((UU, pU) => pU.lost - UU.lost))[0],
-               nU = [...DU].sort(((UU, pU) => UU.to.players / UU.from.players - pU.to.players / pU.from.players))[0];
-             return [...new Set([AU, nU])].flatMap((UU => {
-               if (void 0 === UU) return [];
-               const pU = DU.slice(DU.indexOf(UU) + 1).map((UU => vU(UU, [])));
-               return [vU(UU, pU)]
+               nC = [...vC].sort(((CC, FC) => FC.lost - CC.lost))[0],
+               MC = [...vC].sort(((CC, FC) => CC.to.players / CC.from.players - FC.to.players / FC.from.players))[0];
+             return [...new Set([nC, MC])].flatMap((CC => {
+               if (void 0 === CC) return [];
+               const FC = vC.slice(vC.indexOf(CC) + 1).map((CC => pC(CC, [])));
+               return [pC(CC, FC)]
```

#### 1308. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15616` → after: `L15616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15616) · [Before (L15616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15616)

```diff
-           function VW(UU, pU) {
+           function tW(CC, FC) {
```

#### 1309. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15618-L15624` → after: `L15618-L15624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15618-L15624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15618-L15624) · [Before (L15618-L15624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15618-L15624)

```diff
-               share: aU,
-               players: EU,
-               later: cU,
-               ...XU
-             } = UU, dU = 1 - aU - Of;
-             return dU > 0 && EU >= pU && XU.fromPlayers >= pU ? {
-               ...XU,
+               share: zC,
+               players: IC,
+               later: wC,
+               ...cC
+             } = CC, gC = 1 - zC - oP;
+             return gC > 0 && IC >= FC && cC.fromPlayers >= FC ? {
+               ...cC,
```

#### 1310. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15626` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15626) · [Before (L15626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15626)

```diff
-               score: dU * EU
+               score: gC * IC
```

#### 1311. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15630-L15637` → after: `L15630-L15637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15630-L15637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15630-L15637) · [Before (L15630-L15637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15630-L15637)

```diff
-           function bW(UU, pU) {
-             return UU.flatMap((UU => {
-               const aU = VW(UU, pU);
-               if (null === aU) return [];
-               const EU = UU.later.map((UU => VW(UU, pU))).filter((UU => null !== UU && UU.lost >= aU.lost * dW)).sort(((UU, pU) => pU.lost - UU.lost))[0];
-               return [void 0 === EU ? aU : {
-                 ...aU,
-                 next: EU
+           function JW(CC, FC) {
+             return CC.flatMap((CC => {
+               const zC = tW(CC, FC);
+               if (null === zC) return [];
+               const IC = CC.later.map((CC => tW(CC, FC))).filter((CC => null !== CC && CC.lost >= zC.lost * gW)).sort(((CC, FC) => FC.lost - CC.lost))[0];
+               return [void 0 === IC ? zC : {
+                 ...zC,
+                 next: IC
```

#### 1312. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15639` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15639) · [Before (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15639)

```diff
-             })).sort(((UU, pU) => pU.score - UU.score)).slice(0, XW)
+             })).sort(((CC, FC) => FC.score - CC.score)).slice(0, cW)
```

#### 1313. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15642-L15647` → after: `L15642-L15647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15642-L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15642-L15647) · [Before (L15642-L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15642-L15647)

```diff
-           function CW(UU, pU, aU, EU, cU, XU) {
-             if (aU.length < of || aU[0].players < EU) return null;
-             const dU = aU.slice(1).flatMap(((UU, pU) => {
-               const XU = aU[pU],
-                 dU = cU > 0 ? Math.min(XU.players, cU) : XU.players;
-               return XU.players >= EU ? [(1 - Math.min(1, UU.players / XU.players) - Of) * dU] : []
+           function fW(CC, FC, zC, IC, wC, cC) {
+             if (zC.length < KP || zC[0].players < IC) return null;
+             const gC = zC.slice(1).flatMap(((CC, FC) => {
+               const cC = zC[FC],
+                 gC = wC > 0 ? Math.min(cC.players, wC) : cC.players;
+               return cC.players >= IC ? [(1 - Math.min(1, CC.players / cC.players) - oP) * gC] : []
```

#### 1314. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15651-L15656` → after: `L15651-L15656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15651-L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15651-L15656) · [Before (L15651-L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15651-L15656)

```diff
-               eventType: UU,
-               order: pU,
-               values: aU.slice(0, gf),
-               hasMore: aU.length > gf,
-               selection: XU,
-               score: (0, hU.N)(dU, 0)
+               eventType: CC,
+               order: FC,
+               values: zC.slice(0, YP),
+               hasMore: zC.length > YP,
+               selection: cC,
+               score: (0, GC.O)(gC, 0)
```

#### 1315. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15660-L15663` → after: `L15660-L15663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15660-L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15660-L15663) · [Before (L15660-L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15660-L15663)

```diff
-           function rW(UU, pU, aU) {
-             var EU, cU;
-             const XU = lM(null !== (EU = null === (cU = UU.playerTotals) || void 0 === cU ? void 0 : cU.playerTotals) && void 0 !== EU ? EU : {}, pU)[0];
-             if (void 0 === XU) return null;
+           function UW(CC, FC, zC) {
+             var IC, wC;
+             const cC = PN(null !== (IC = null === (wC = CC.playerTotals) || void 0 === wC ? void 0 : wC.playerTotals) && void 0 !== IC ? IC : {}, FC)[0];
+             if (void 0 === cC) return null;
```

#### 1316. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15665-L15666` → after: `L15665-L15666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15665-L15666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15665-L15666) · [Before (L15665-L15666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15665-L15666)

```diff
-               eventType: dU
-             } = XU, HU = XU.values.map((UU => {
+               eventType: gC
+             } = cC, yC = cC.values.map((CC => {
```

#### 1317. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15668-L15670` → after: `L15668-L15670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15668-L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15668-L15670) · [Before (L15668-L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15668-L15670)

```diff
-                 value: pU,
-                 players: aU
-               } = UU;
+                 value: FC,
+                 players: zC
+               } = CC;
```

#### 1318. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15672-L15673` → after: `L15672-L15673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15672-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15672-L15673) · [Before (L15672-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15672-L15673)

```diff
-                 name: hW(dU, pU),
-                 players: aU
+                 name: GW(gC, FC),
+                 players: zC
```

#### 1319. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15675-L15677` → after: `L15675-L15677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15675-L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15675-L15677) · [Before (L15675-L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15675-L15677)

```diff
-             })), sU = {
-               gameCategory: XU.gameCategory,
-               eventType: dU,
+             })), kC = {
+               gameCategory: cC.gameCategory,
+               eventType: gC,
```

#### 1320. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15679-L15681` → after: `L15679-L15681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15679-L15681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15679-L15681) · [Before (L15679-L15681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15679-L15681)

```diff
-             }, hU = CW(dU, "number", HU, pU, aU, sU), DU = XU.steps.filter((UU => UU.from.players >= HW && 1 - UU.share > Of)).sort(((UU, pU) => UU.share - pU.share || pU.lost - UU.lost))[0];
-             return "ladder" !== (null === hU || void 0 === hU ? void 0 : hU.kind) || void 0 === DU ? hU : {
-               ...hU,
+             }, GC = fW(gC, "number", yC, FC, zC, kC), vC = cC.steps.filter((CC => CC.from.players >= yW && 1 - CC.share > oP)).sort(((CC, FC) => CC.share - FC.share || FC.lost - CC.lost))[0];
+             return "ladder" !== (null === GC || void 0 === GC ? void 0 : GC.kind) || void 0 === vC ? GC : {
+               ...GC,
```

#### 1321. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15683-L15687` → after: `L15683-L15687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15683-L15687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15683-L15687) · [Before (L15683-L15687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15683-L15687)

```diff
-                 from: hW(dU, DU.from.value),
-                 to: hW(dU, DU.to.value),
-                 fromPlayers: DU.from.players,
-                 reached: DU.reached,
-                 isOrLater: DU.reached > DU.to.players
+                 from: GW(gC, vC.from.value),
+                 to: GW(gC, vC.to.value),
+                 fromPlayers: vC.from.players,
+                 reached: vC.reached,
+                 isOrLater: vC.reached > vC.to.players
```

#### 1322. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15692-L15699` → after: `L15692-L15699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15692-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15692-L15699) · [Before (L15692-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15692-L15699)

```diff
-           function TW(UU, pU, aU) {
-             var EU, cU;
-             let XU = null;
-             const dU = null !== (EU = null === (cU = UU.playerTotals) || void 0 === cU ? void 0 : cU.playerTotals) && void 0 !== EU ? EU : {};
-             return (0, nD.e)(dU, ((UU, EU, cU) => {
-               if (!mf.test(EU)) return;
-               const dU = CW(EU, "players", Object.entries(cU).map((UU => {
-                 let [pU, aU] = UU;
+           function SW(CC, FC, zC) {
+             var IC, wC;
+             let cC = null;
+             const gC = null !== (IC = null === (wC = CC.playerTotals) || void 0 === wC ? void 0 : wC.playerTotals) && void 0 !== IC ? IC : {};
+             return (0, Gv.c)(gC, ((CC, IC, wC) => {
+               if (!rP.test(IC)) return;
+               const gC = fW(IC, "players", Object.entries(wC).map((CC => {
+                 let [FC, zC] = CC;
```

#### 1323. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15701-L15702` → after: `L15701-L15702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15701-L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15701-L15702) · [Before (L15701-L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15701-L15702)

```diff
-                   name: pU,
-                   players: aU
+                   name: FC,
+                   players: zC
```

#### 1324. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15704-L15706` → after: `L15704-L15706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15704-L15706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15704-L15706) · [Before (L15704-L15706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15704-L15706)

```diff
-               })).sort(((UU, pU) => pU.players - UU.players)), pU, aU, {
-                 gameCategory: UU,
-                 eventType: EU,
+               })).sort(((CC, FC) => FC.players - CC.players)), FC, zC, {
+                 gameCategory: CC,
+                 eventType: IC,
```

#### 1325. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15709-L15721` → after: `L15709-L15721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15709-L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15709-L15721) · [Before (L15709-L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15709-L15721)

```diff
-               "ladder" === (null === dU || void 0 === dU ? void 0 : dU.kind) && (null === XU || dU.values[0].players > XU.values[0].players) && (XU = dU)
-             })), XU
-           }
- 
-           function fW(UU, pU, aU) {
-             var EU, cU, XU, dU;
-             const HU = null !== (EU = null === (cU = UU.stats) || void 0 === cU ? void 0 : cU.rankingWindow.uniquePlayers) && void 0 !== EU ? EU : 0,
-               sU = null !== (XU = null === (dU = pU.dropoff) || void 0 === dU ? void 0 : dU.mostAboveMedian) && void 0 !== XU ? XU : null;
-             if (null === sU || HU < aU) return null;
-             const hU = RM(sU);
-             if (null === hU.medianEndedPercent) return null;
-             const DU = hU.endedPercent - hU.medianEndedPercent;
-             return DU < pW ? null : {
+               "ladder" === (null === gC || void 0 === gC ? void 0 : gC.kind) && (null === cC || gC.values[0].players > cC.values[0].players) && (cC = gC)
+             })), cC
+           }
+ 
+           function PW(CC, FC, zC) {
+             var IC, wC, cC, gC;
+             const yC = null !== (IC = null === (wC = CC.stats) || void 0 === wC ? void 0 : wC.rankingWindow.uniquePlayers) && void 0 !== IC ? IC : 0,
+               kC = null !== (cC = null === (gC = FC.dropoff) || void 0 === gC ? void 0 : gC.mostAboveMedian) && void 0 !== cC ? cC : null;
+             if (null === kC || yC < zC) return null;
+             const GC = WN(kC);
+             if (null === GC.medianEndedPercent) return null;
+             const vC = GC.endedPercent - GC.medianEndedPercent;
+             return vC < FW ? null : {
```

#### 1326. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15723-L15726` → after: `L15723-L15726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15723-L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15723-L15726) · [Before (L15723-L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15723-L15726)

```diff
-               minute: hU.minute,
-               ended: hU.endedPercent,
-               typicalEnded: hU.medianEndedPercent,
-               score: DU / 100 * HU
+               minute: GC.minute,
+               ended: GC.endedPercent,
+               typicalEnded: GC.medianEndedPercent,
+               score: vC / 100 * yC
```

#### 1327. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15730-L15731` → after: `L15730-L15731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15730-L15731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15730-L15731) · [Before (L15730-L15731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15730-L15731)

```diff
-           function WW(UU, pU) {
-             const aU = 1 === UU.events.filter((UU => UU.eventType === pU.eventType)).length;
+           function WW(CC, FC) {
+             const zC = 1 === CC.events.filter((CC => CC.eventType === FC.eventType)).length;
```

#### 1328. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15733-L15735` → after: `L15733-L15735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15733-L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15733-L15735) · [Before (L15733-L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15733-L15735)

```diff
-               gameCategory: UU.gameCategoryId,
-               eventType: pU.eventType,
-               eventValue: aU ? null : pU.eventValue
+               gameCategory: CC.gameCategoryId,
+               eventType: FC.eventType,
+               eventValue: zC ? null : FC.eventValue
```

#### 1329. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15739-L15746` → after: `L15739-L15746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15739-L15746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15739-L15746) · [Before (L15739-L15746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15739-L15746)

```diff
-           function qW(UU, pU) {
-             var aU, EU;
-             const cU = null !== (aU = null === (EU = UU.stats) || void 0 === EU ? void 0 : EU.rankingWindow.uniquePlayers) && void 0 !== aU ? aU : 0;
-             if (cU < pU) return null;
-             let XU = null;
-             for (const dU of UU.heatmaps)
-               for (const aU of dU.events) {
-                 if (!(0, NA.k)(aU.eventType) || null !== (0, AD.l)(aU.eventType, aU.eventValue, UU.worldCode)) continue;
+           function VW(CC, FC) {
+             var zC, IC;
+             const wC = null !== (zC = null === (IC = CC.stats) || void 0 === IC ? void 0 : IC.rankingWindow.uniquePlayers) && void 0 !== zC ? zC : 0;
+             if (wC < FC) return null;
+             let cC = null;
+             for (const gC of CC.heatmaps)
+               for (const zC of gC.events) {
+                 if (!(0, Dn.j)(zC.eventType) || null !== (0, kv.d)(zC.eventType, zC.eventValue, CC.worldCode)) continue;
```

#### 1330. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15748-L15751` → after: `L15748-L15751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15748-L15751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15748-L15751) · [Before (L15748-L15751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15748-L15751)

```diff
-                   areas: EU,
-                   total: cU
-                 } = aV(aU.heatmap), HU = EU[0];
-                 void 0 === HU || cU < pU || HU.count / cU < aW || null !== XU && HU.count <= XU.count || (XU = {
+                   areas: IC,
+                   total: wC
+                 } = Ft(zC.heatmap), yC = IC[0];
+                 void 0 === yC || wC < FC || yC.count / wC < zW || null !== cC && yC.count <= cC.count || (cC = {
```

#### 1331. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15753` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15753) · [Before (L15753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15753)

```diff
-                   category: dU.gameCategoryId,
+                   category: gC.gameCategoryId,
```

#### 1332. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15755-L15757` → after: `L15755-L15757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15755-L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15755-L15757) · [Before (L15755-L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15755-L15757)

```diff
-                     x: HU.x,
-                     z: HU.z,
-                     y: HU.busiestY
+                     x: yC.x,
+                     z: yC.z,
+                     y: yC.busiestY
```

#### 1333. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15759-L15762` → after: `L15759-L15762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15759-L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15759-L15762) · [Before (L15759-L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15759-L15762)

```diff
-                   count: HU.count,
-                   total: cU,
-                   death: "" === aU.eventValue ? null : `${aU.eventType}: ${aU.eventValue}`,
-                   selection: WW(dU, aU)
+                   count: yC.count,
+                   total: wC,
+                   death: "" === zC.eventValue ? null : `${zC.eventType}: ${zC.eventValue}`,
+                   selection: WW(gC, zC)
```

#### 1334. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15765-L15767` → after: `L15765-L15767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15765-L15767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15765-L15767) · [Before (L15765-L15767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15765-L15767)

```diff
-             return null === XU ? null : {
-               ...XU,
-               score: (XU.count / XU.total - aW) * cU
+             return null === cC ? null : {
+               ...cC,
+               score: (cC.count / cC.total - zW) * wC
```

#### 1335. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15771-L15775` → after: `L15771-L15775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15771-L15775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15771-L15775) · [Before (L15771-L15775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15771-L15775)

```diff
-           function lW(UU, pU) {
-             var aU, EU;
-             const cU = null !== (aU = null === (EU = UU.stats) || void 0 === EU ? void 0 : EU.rankingWindow.uniquePlayers) && void 0 !== aU ? aU : 0,
-               XU = [...UU.heatmaps].sort(((UU, pU) => pU.players.totalCount - UU.players.totalCount))[0];
-             if (void 0 === XU || cU < pU) return null;
+           function aW(CC, FC) {
+             var zC, IC;
+             const wC = null !== (zC = null === (IC = CC.stats) || void 0 === IC ? void 0 : IC.rankingWindow.uniquePlayers) && void 0 !== zC ? zC : 0,
+               cC = [...CC.heatmaps].sort(((CC, FC) => FC.players.totalCount - CC.players.totalCount))[0];
+             if (void 0 === cC || wC < FC) return null;
```

#### 1336. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15777-L15784` → after: `L15777-L15784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15777-L15784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15777-L15784) · [Before (L15777-L15784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15777-L15784)

```diff
-               areas: dU,
-               total: HU
-             } = aV(XU.players), sU = dU[0];
-             if (void 0 === sU || HU <= 0 || sU.count / HU < aW) return null;
-             const hU = UU => ({
-                 x: UU.x,
-                 z: UU.z,
-                 y: UU.busiestY
+               areas: gC,
+               total: yC
+             } = Ft(cC.players), kC = gC[0];
+             if (void 0 === kC || yC <= 0 || kC.count / yC < zW) return null;
+             const GC = CC => ({
+                 x: CC.x,
+                 z: CC.z,
+                 y: CC.busiestY
```

#### 1337. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15786) · [Before (L15786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15786)

```diff
-               DU = sU.count / HU;
+               vC = kC.count / yC;
```

#### 1338. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15789-L15794` → after: `L15789-L15794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15789-L15794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15789-L15794) · [Before (L15789-L15794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15789-L15794)

```diff
-               category: XU.gameCategoryId,
-               square: hU(sU),
-               share: DU,
-               next: dU.slice(1, 1 + cW).filter((UU => UU.count / HU >= EW)).map((UU => ({
-                 square: hU(UU),
-                 share: UU.count / HU
+               category: cC.gameCategoryId,
+               square: GC(kC),
+               share: vC,
+               next: gC.slice(1, 1 + wW).filter((CC => CC.count / yC >= IW)).map((CC => ({
+                 square: GC(CC),
+                 share: CC.count / yC
```

#### 1339. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15797) · [Before (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15797)

```diff
-                 gameCategory: XU.gameCategoryId,
+                 gameCategory: cC.gameCategoryId,
```

#### 1340. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15801` → after: `L15801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15801) · [Before (L15801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15801)

```diff
-               score: (DU - aW) * cU
+               score: (vC - zW) * wC
```

#### 1341. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15804-L15805` → after: `L15804-L15805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15804-L15805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15804-L15805) · [Before (L15804-L15805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15804-L15805)

```diff
-           const RW = /^(?:checkpoint|wave|island|zone|level)s?$/,
-             FW = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+           const HW = /^(?:checkpoint|wave|island|zone|level)s?$/,
+             RW = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
```

#### 1342. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15807-L15810` → after: `L15807-L15810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15807-L15810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15807-L15810) · [Before (L15807-L15810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15807-L15810)

```diff
-           function PW(UU) {
-             var pU, aU, EU, cU;
-             const XU = UU.worldCode;
-             return [...(null !== (pU = null === XU || void 0 === XU ? void 0 : XU.functions) && void 0 !== pU ? pU : []).map((UU => UU.name)), ...(null !== (aU = null === XU || void 0 === XU ? void 0 : XU.constants) && void 0 !== aU ? aU : []).map((UU => UU.name)), ...(null !== ( … [truncated]
+           function OW(CC) {
+             var FC, zC, IC, wC;
+             const cC = CC.worldCode;
+             return [...(null !== (FC = null === cC || void 0 === cC ? void 0 : cC.functions) && void 0 !== FC ? FC : []).map((CC => CC.name)), ...(null !== (zC = null === cC || void 0 === cC ? void 0 : cC.constants) && void 0 !== zC ? zC : []).map((CC => CC.name)), ...(null !== ( … [truncated]
```

#### 1343. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15813-L15819` → after: `L15813-L15819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15813-L15819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15813-L15819) · [Before (L15813-L15819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15813-L15819)

```diff
-           function IW(UU, pU) {
-             var aU, EU, cU, XU;
-             if (!PW(UU)) return null;
-             const dU = UU.heatmaps.some((UU => UU.players.totalCount > 0 || UU.events.some((UU => UU.heatmap.totalCount > 0)))),
-               HU = UU.missing.some((UU => wf.test(UU)));
-             if ((null !== (aU = null === (EU = UU.flow) || void 0 === EU ? void 0 : EU.edges.length) && void 0 !== aU ? aU : 0) > 0 || pU.progressions.length > 0 || dU || HU) return null;
-             const sU = Object.values(null !== (cU = null === (XU = UU.playerTotals) || void 0 === XU ? void 0 : XU.playerTotals) && void 0 !== cU ? cU : {}).flatMap((UU => Object.keys(UU)));
+           function bW(CC, FC) {
+             var zC, IC, wC, cC;
+             if (!OW(CC)) return null;
+             const gC = CC.heatmaps.some((CC => CC.players.totalCount > 0 || CC.events.some((CC => CC.heatmap.totalCount > 0)))),
+               yC = CC.missing.some((CC => AP.test(CC)));
+             if ((null !== (zC = null === (IC = CC.flow) || void 0 === IC ? void 0 : IC.edges.length) && void 0 !== zC ? zC : 0) > 0 || FC.progressions.length > 0 || gC || yC) return null;
+             const kC = Object.values(null !== (wC = null === (cC = CC.playerTotals) || void 0 === cC ? void 0 : cC.playerTotals) && void 0 !== wC ? wC : {}).flatMap((CC => Object.keys(CC)));
```

#### 1344. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15822` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15822) · [Before (L15822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15822)

```diff
-               line: XM(UU.worldCode, sU),
+               line: zN(CC.worldCode, kC),
```

#### 1345. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15827-L15848` → after: `L15827-L15848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15827-L15848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15827-L15848) · [Before (L15827-L15848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15827-L15848)

```diff
-           function ZW(UU) {
-             var pU, aU, EU, cU;
-             const XU = QK(UU),
-               dU = null !== (pU = null === (aU = UU.stats) || void 0 === aU ? void 0 : aU.rankingWindow.uniquePlayers) && void 0 !== pU ? pU : 0,
-               HU = dU >= kf && dU < yf,
-               sU = HU ? kf : yf,
-               hU = bW([...AW(UU, XU, sU), ...KW(UU, sU)], sU),
-               DU = null !== (EU = HU ? rW(UU, sU, dU) : null) && void 0 !== EU ? EU : 0 === hU.length ? TW(UU, sU, dU) : null,
-               vU = null === DU ? hU : [DU],
-               AU = fW(UU, XU, sU),
-               nU = null !== (cU = qW(UU, sU)) && void 0 !== cU ? cU : lW(UU, sU),
-               MU = null !== AU && (0 === vU.length || AU.score > vU[0].score) ? [AU, ...vU] : vU,
-               KU = (null === nU ? MU : [...MU, nU]).map((UU => HU ? {
-                 ...UU,
-                 fewPlayers: dU
-               } : UU)),
- ... (6 more removed lines; see GitHub link above)
+           function xW(CC) {
+             var FC, zC, IC, wC;
+             const cC = mi(CC),
+               gC = null !== (FC = null === (zC = CC.stats) || void 0 === zC ? void 0 : zC.rankingWindow.uniquePlayers) && void 0 !== FC ? FC : 0,
+               yC = gC >= jP && gC < sP,
+               kC = yC ? jP : sP,
+               GC = JW([...nW(CC, cC, kC), ...iW(CC, kC)], kC),
+               vC = null !== (IC = yC ? UW(CC, kC, gC) : null) && void 0 !== IC ? IC : 0 === GC.length ? SW(CC, kC, gC) : null,
+               pC = null === vC ? GC : [vC],
+               nC = PW(CC, cC, kC),
+               MC = null !== (wC = VW(CC, kC)) && void 0 !== wC ? wC : aW(CC, kC),
+               NC = null !== nC && (0 === pC.length || nC.score > pC[0].score) ? [nC, ...pC] : pC,
+               iC = (null === MC ? NC : [...NC, MC]).map((CC => yC ? {
+                 ...CC,
+                 fewPlayers: gC
+               } : CC)),
+ ... (6 more added lines; see GitHub link above)
```

#### 1346. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15850` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15850) · [Before (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15850)

```diff
-               aU
+               zC
```

#### 1347. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15852` → after: `L15852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15852) · [Before (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15852)

```diff
-             `)}function BW(UU){var pU,aU;return null!==(pU=null===(aU=/(-?\d+)\D*$/.exec(UU))||void 0===aU?void 0:aU[1])&&void 0!==pU?pU:null}function uW(UU){const pU=/^([a-z]+)_[a-z_]+ (-?\d+)$/i.exec(UU);return null===pU?[UU]:[UU,`
+             `)}function QW(CC){var FC,zC;return null!==(FC=null===(zC=/(-?\d+)\D*$/.exec(CC))||void 0===zC?void 0:zC[1])&&void 0!==FC?FC:null}function DW(CC){const FC=/^([a-z]+)_[a-z_]+ (-?\d+)$/i.exec(CC);return null===FC?[CC]:[CC,`
```

#### 1348. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15854` → after: `L15854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15854) · [Before (L15854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15854)

```diff
-               pU[1]
+               FC[1]
```

#### 1349. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15857) · [Before (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15857)

```diff
-               pU[2]
+               FC[2]
```

#### 1350. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15859` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15859) · [Before (L15859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15859)

```diff
-             `]}function YW(UU){return[...UU.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((UU=>({x:Number(UU[1]),z:Number(UU[2])})))}function NW(UU,pU){return UU.x>=pU.x&&UU.x<pU.x+wK&&UU.z>=pU.z&&UU.z<pU.z+wK}const LW=/\[\[\s*(session dropoff|players  … [truncated]
+             `]}function uW(CC){return[...CC.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((CC=>({x:Number(CC[1]),z:Number(CC[2])})))}function qW(CC,FC){return CC.x>=FC.x&&CC.x<FC.x+ri&&CC.z>=FC.z&&CC.z<FC.z+ri}const dW=/\[\[\s*(session dropoff|players  … [truncated]
```

#### 1351. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15861) · [Before (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15861)

```diff
-               pU
+               FC
```

#### 1352. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15863` → after: `L15863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15863) · [Before (L15863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15863)

```diff
-             `)}case"deaths":case"place":{const{square:aU}=UU;return YW(pU).some((UU=>NW(UU,aU)))}case"ladder":return!1;case"unseen":return null===UU.line&&/\bcan(?:'|\u2019|no)?t see\b/i.test(pU);case"dropoff":{const{minute:EU}=UU,cU=[`
+             `)}case"deaths":case"place":{const{square:zC}=CC;return uW(FC).some((CC=>qW(CC,zC)))}case"ladder":return!1;case"unseen":return null===CC.line&&/\bcan(?:'|\u2019|no)?t see\b/i.test(FC);case"dropoff":{const{minute:IC}=CC,wC=[`
```

#### 1353. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15865` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15865) · [Before (L15865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15865)

```diff
-               EU
+               IC
```

#### 1354. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15869` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15869) · [Before (L15869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15869)

```diff
-               EU
+               IC
```

#### 1355. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15873` → after: `L15873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15873) · [Before (L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15873)

```diff
-               EU
+               IC
```

#### 1356. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15877` → after: `L15877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15877) · [Before (L15877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15877)

```diff
-               EU
+               IC
```

#### 1357. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15881` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15881) · [Before (L15881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15881)

```diff
-               UU
+               CC
```

#### 1358. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15883` → after: `L15883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15883) · [Before (L15883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15883)

```diff
-             `)))}}}function SW(UU,pU,aU){if("young"===aU){var EU;const aU=[UU.reduce(((UU,pU)=>"unseen"!==pU.kind&&(null===UU||pU.score>UU.score)?pU:UU),null),null!==(EU=UU.find((UU=>"unseen"===UU.kind)))&&void 0!==EU?EU:null].find((UU=>null!==UU&&!GW(UU,pU)));return void 0===aU| … [truncated]
+             `)))}}}function TW(CC,FC,zC){if("young"===zC){var IC;const zC=[CC.reduce(((CC,FC)=>"unseen"!==FC.kind&&(null===CC||FC.score>CC.score)?FC:CC),null),null!==(IC=CC.find((CC=>"unseen"===CC.kind)))&&void 0!==IC?IC:null].find((CC=>null!==CC&&!hW(CC,FC)));return void 0===zC| … [truncated]
```

#### 1359. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15885` → after: `L15885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15885) · [Before (L15885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15885)

```diff
-               UU
+               CC
```

#### 1360. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15888` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15888) · [Before (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15888)

```diff
-               EU[2]
+               IC[2]
```

#### 1361. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15892` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15892) · [Before (L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15892)

```diff
-               UU
+               CC
```

#### 1362. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15895) · [Before (L15895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15895)

```diff
-               pU
+               FC
```

#### 1363. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15899` → after: `L15899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15899) · [Before (L15899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15899)

```diff
-               UU.x
+               CC.x
```

#### 1364. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15902` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15902) · [Before (L15902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15902)

```diff
-               UU.x + aU
+               CC.x + zC
```

#### 1365. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15904` → after: `L15904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15904) · [Before (L15904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15904)

```diff
-               UU.z
+               CC.z
```

#### 1366. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15907` → after: `L15907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15907) · [Before (L15907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15907)

```diff
-               UU.z + aU
+               CC.z + zC
```

#### 1367. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15910` → after: `L15910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15910) · [Before (L15910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15910)

```diff
-               pU ? ` (height y ${UU.y})` : ""
+               FC ? ` (height y ${CC.y})` : ""
```

#### 1368. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15914` → after: `L15914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15914) · [Before (L15914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15914)

```diff
-               UU.x + pU
+               CC.x + FC
```

#### 1369. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15916` → after: `L15916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15916) · [Before (L15916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15916)

```diff
-               UU.z + pU
+               CC.z + FC
```

#### 1370. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15918` → after: `L15918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15918) · [Before (L15918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15918)

```diff
-             `}const tW=/^(?:by|of|from|to|in|at|on|the|a|an|with|and|or|death|deaths|die|died|dies|dead|fell|slain|burnt|froze|frozen|wave|level|round|stage|checkpoint|zone|island)$/;function JW(UU){const pU=UU.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((UU=>""!== … [truncated]
+             `}const lW=/^(?:by|of|from|to|in|at|on|the|a|an|with|and|or|death|deaths|die|died|dies|dead|fell|slain|burnt|froze|frozen|wave|level|round|stage|checkpoint|zone|island)$/;function eW(CC){const FC=CC.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((CC=>""!== … [truncated]
```

#### 1371. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15920` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15920) · [Before (L15920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15920)

```diff
-               pU("deaths")
+               FC("deaths")
```

#### 1372. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15924) · [Before (L15924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15924)

```diff
-               pU("deaths logged as")
+               FC("deaths logged as")
```

#### 1373. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15928) · [Before (L15928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15928)

```diff
-               EU
+               IC
```

#### 1374. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15931) · [Before (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15931)

```diff
-               pU("deaths")
+               FC("deaths")
```

#### 1375. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15935` → after: `L15935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15935) · [Before (L15935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15935)

```diff
-               aU("Only")
+               zC("Only")
```

#### 1376. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15938` → after: `L15938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15938) · [Before (L15938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15938)

```diff
-               (0, kd.n)(UU.fewPlayers)
+               (0, eg.m)(CC.fewPlayers)
```

#### 1377. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15941` → after: `L15941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15941) · [Before (L15941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15941)

```diff
-               aU("players this week, so this is a hint.")
+               zC("players this week, so this is a hint.")
```

#### 1378. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15945) · [Before (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15945)

```diff
-               aU("Only")
+               zC("Only")
```

#### 1379. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15948` → after: `L15948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15948) · [Before (L15948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15948)

```diff
-               (0, kd.n)(UU.fewPlayers)
+               (0, eg.m)(CC.fewPlayers)
```

#### 1380. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15951` → after: `L15951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15951) · [Before (L15951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15951)

```diff
-               aU("players this week, so this is a hint:")
+               zC("players this week, so this is a hint:")
```

#### 1381. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15955` → after: `L15955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15955) · [Before (L15955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15955)

```diff
-               dU
+               gC
```

#### 1382. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15958` → after: `L15958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15958) · [Before (L15958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15958)

```diff
-               cU
+               wC
```

#### 1383. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15962` → after: `L15962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15962) · [Before (L15962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15962)

```diff
-               UU.to
+               CC.to
```

#### 1384. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15965` → after: `L15965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15965) · [Before (L15965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15965)

```diff
-               aU("or later")
+               zC("or later")
```

#### 1385. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15969) · [Before (L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15969)

```diff
-               (0, kd.e)(UU.group)
+               (0, eg.e)(CC.group)
```

#### 1386. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15971) · [Before (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15971)

```diff
-               UU.from
+               CC.from
```

#### 1387. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15974` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15974) · [Before (L15974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15974)

```diff
-               UU.to
+               CC.to
```

#### 1388. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15978) · [Before (L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15978)

```diff
-               (0, kd.n)(UU.lost)
+               (0, eg.m)(CC.lost)
```

#### 1389. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15981` → after: `L15981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15981) · [Before (L15981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15981)

```diff
-               aU("of the")
+               zC("of the")
```

#### 1390. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15984` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15984) · [Before (L15984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15984)

```diff
-               (0, kd.n)(UU.fromPlayers)
+               (0, eg.m)(CC.fromPlayers)
```

#### 1391. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15987` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15987) · [Before (L15987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15987)

```diff
-               aU("players who reached")
+               zC("players who reached")
```

#### 1392. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15990) · [Before (L15990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15990)

```diff
-               UU.from
+               CC.from
```

#### 1393. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15993` → after: `L15993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15993) · [Before (L15993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15993)

```diff
-               aU("didn't reach")
+               zC("didn't reach")
```

#### 1394. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15996` → after: `L15996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15996) · [Before (L15996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15996)

```diff
-               cU
+               wC
```

#### 1395. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15998` → after: `L15998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L15998) · [Before (L15998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L15998)

```diff
-               sU
+               kC
```

#### 1396. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16001` → after: `L16001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16001) · [Before (L16001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16001)

```diff
-               XU
+               cC
```

#### 1397. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16004` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16004) · [Before (L16004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16004)

```diff
-               aU("in 100 players who get to")
+               zC("in 100 players who get to")
```

#### 1398. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16007` → after: `L16007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16007) · [Before (L16007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16007)

```diff
-               UU.from
+               CC.from
```

#### 1399. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16010` → after: `L16010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16010) · [Before (L16010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16010)

```diff
-               aU("don't get to")
+               zC("don't get to")
```

#### 1400. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16013` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16013) · [Before (L16013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16013)

```diff
-               cU
+               wC
```

#### 1401. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16017` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16017) · [Before (L16017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16017)

```diff
-               XU
+               cC
```

#### 1402. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16020` → after: `L16020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16020) · [Before (L16020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16020)

```diff
-               aU("of every 100 players who reach")
+               zC("of every 100 players who reach")
```

#### 1403. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16023` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16023) · [Before (L16023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16023)

```diff
-               UU.from
+               CC.from
```

#### 1404. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16025` → after: `L16025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16025) · [Before (L16025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16025)

```diff
-               (0, kd.n)(UU.fromPlayers)
+               (0, eg.m)(CC.fromPlayers)
```

#### 1405. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16027` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16027) · [Before (L16027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16027)

```diff
-               aU("don't reach")
+               zC("don't reach")
```

#### 1406. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16030` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16030) · [Before (L16030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16030)

```diff
-               cU
+               wC
```

#### 1407. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16032` → after: `L16032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16032) · [Before (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16032)

```diff
-               (0, kd.n)(UU.fromPlayers - UU.lost)
+               (0, eg.m)(CC.fromPlayers - CC.lost)
```

#### 1408. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16034` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16034) · [Before (L16034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16034)

```diff
-               sU
+               kC
```

#### 1409. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16038) · [Before (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16038)

```diff
-               XU
+               cC
```

#### 1410. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16041` → after: `L16041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16041) · [Before (L16041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16041)

```diff
-               aU("of every 100 players who reach")
+               zC("of every 100 players who reach")
```

#### 1411. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16044` → after: `L16044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16044) · [Before (L16044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16044)

```diff
-               UU.from
+               CC.from
```

#### 1412. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16047` → after: `L16047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16047) · [Before (L16047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16047)

```diff
-               aU("don't reach")
+               zC("don't reach")
```

#### 1413. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16050` → after: `L16050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16050) · [Before (L16050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16050)

```diff
-               cU
+               wC
```

#### 1414. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16052` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16052) · [Before (L16052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16052)

```diff
-                 (0, kd.n)(UU.lost)
+                 (0, eg.m)(CC.lost)
```

#### 1415. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16055` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16055) · [Before (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16055)

```diff
-                 aU("of")
+                 zC("of")
```

#### 1416. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16058` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16058) · [Before (L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16058)

```diff
-                 (0, kd.n)(UU.fromPlayers)
+                 (0, eg.m)(CC.fromPlayers)
```

#### 1417. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16060` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16060) · [Before (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16060)

```diff
-                 sU
+                 kC
```

#### 1418. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16063` → after: `L16063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16063) · [Before (L16063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16063)

```diff
-               aU("in")
+               zC("in")
```

#### 1419. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16066` → after: `L16066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16066) · [Before (L16066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16066)

```diff
-               UU.category
+               CC.category
```

#### 1420. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16070` → after: `L16070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16070) · [Before (L16070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16070)

```diff
-               (0, kd.n)(UU.count)
+               (0, eg.m)(CC.count)
```

#### 1421. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16073` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16073) · [Before (L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16073)

```diff
-               aU("of")
+               zC("of")
```

#### 1422. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16076` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16076) · [Before (L16076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16076)

```diff
-               (0, kd.n)(UU.total)
+               (0, eg.m)(CC.total)
```

#### 1423. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16078` → after: `L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16078) · [Before (L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16078)

```diff
-             `:null,dU=iW(UU.count,UU.total),HU=yW(UU.death,aU);return pU?{label:2*UU.count>UU.total?aU("Most deaths"):aU("Many deaths"),parts:[null!==XU&&void 0!==XU?XU:`
+             `:null,gC=BW(CC.count,CC.total),yC=sW(CC.death,zC);return FC?{label:2*CC.count>CC.total?zC("Most deaths"):zC("Many deaths"),parts:[null!==cC&&void 0!==cC?cC:`
```

#### 1424. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16080` → after: `L16080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/120.js#L16080) · [Before (L16080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/120.js#L16080)

```diff
-               dU
+               gC
```
