# Changed — Bundle Modifications Report (Part 024 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `24 / 199` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L187-L222` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1490) · [Before (L187-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L187-L222)

```diff
-         of II) JI.forEach(((II, aI) => {
-         if (II === pI) return;
-         const KI = vI * hI + aI % hI,
-           SI = cI * hI + Math.floor(aI / hI);
-         LI = Math.min(LI, KI), eI = Math.max(eI, KI), AI = Math.min(AI, SI), XI = Math.max(XI, SI)
-       }));
-       const aI = eI - LI + 1,
-         KI = XI - AI + 1,
-         SI = Math.max(1, Math.ceil(aI / BI), Math.ceil(KI / BI)),
-         fI = Math.ceil(aI / SI),
-         GI = Math.ceil(KI / SI),
-         uI = document.createElement("canvas");
-       uI.width = fI, uI.height = GI;
-       const yI = uI.getContext("2d");
-       if (!yI) throw new Error("Couldn't draw the schematic from above.");
-       const TI = yI.createImageData(fI, GI),
- ... (20 more removed lines; see GitHub link above)
+       }), [GV, FV])
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L225-L228` → after: `L1499-L1505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1499-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1499-L1505) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L225-L228)

```diff
-     function mI() {
-       return new Promise((II => {
-         setTimeout(II, 0)
-       }))
+     function iV(VV, GV, FV) {
+       return (0, kV.i)(VV, GV, function(VV) {
+         return 6e4 * Math.ceil(VV / 6e4)
+       }(FV), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L231` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1508) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L231)

```diff
-   43256: (II, LI, eI) => {
+   10120: (VV, GV, FV) => {
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L233` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1510) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L233)

```diff
-       b: () => XI
+       e: () => iV
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L235-L240` → after: `L1512-L1528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1512-L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1512-L1528) · [Before (L235-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L235-L240)

```diff
-     var AI = eI(43259);
-     async function XI() {
-       const {
-         averageColors: II
-       } = await eI.e(9).then((() => eI(39434)));
-       return new AI.c(II)
+     var kV = FV(1565);
+ 
+     function iV(VV, GV, FV) {
+       const iV = (0, kV.p)(VV, GV),
+         lV = FV.map((VV => {
+           let {
+             membershipName: GV,
+             game: FV
+           } = VV;
+           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
+             membership: GV,
+             game: FV.name
+           })
+         }));
+       return new Intl.ListFormat(iV, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L243` → after: `L1531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1531) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L243)

```diff
-   43259: (II, LI, eI) => {
+   10066: (VV, GV, FV) => {
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L245-L246` → after: `L1533-L1535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1533-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1533-L1535) · [Before (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L245-L246)

```diff
-       c: () => SI,
-       d: () => KI
+       b: () => dV,
+       f: () => MV,
+       j: () => XV
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L248-L257` → after: `L1537-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1537-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1537-L1548) · [Before (L248-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L248-L257)

```diff
-     var AI = eI(9539);
-     const XI = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       aI = [150, 150, 150],
-       KI = -2147483648;
-     class SI {
-       constructor(II) {
-         this.averages = II, this.byId = new Map
+     var kV = FV(76),
+       iV = FV(4722),
+       lV = FV(2019),
+       fV = FV(2223),
+       KV = FV(1472),
+       yV = FV(1475);
+     class IV extends iV.d {
+       constructor() {
+         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
+           retries: GV ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L259-L267` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1550-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1550-L1551) · [Before (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L259-L267)

```diff
-       get(II) {
-         var LI, eI, KI, SI, fI;
-         const GI = this.byId.get(II);
-         if (void 0 !== GI) return GI;
-         const uI = null !== (LI = null === (eI = AI.j[II]) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : "",
-           yI = uI.split("|")[0],
-           TI = null !== (KI = this.averages[uI]) && void 0 !== KI ? KI : this.averages[yI],
-           HI = null !== (SI = null !== (fI = null === TI || void 0 === TI ? void 0 : TI[0]) && void 0 !== fI ? fI : XI[yI]) && void 0 !== SI ? SI : 0 === (null === TI || void 0 === TI ? void 0 : TI.length) ? null : aI;
-         return this.byId.set(II, HI), HI
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L269-L272` → after: `L1553-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1553-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1553-L1558) · [Before (L269-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L269-L272)

```diff
-       getDrawnIds() {
-         const II = new Uint8Array(65536);
-         for (let LI = 1; LI < 65536; LI++) void 0 !== AI.j[LI] && null !== this.get(LI) && (II[LI] = 1);
-         return II
+       async end(VV) {
+         const GV = {
+             delegationId: VV
+           },
+           FV = await this.send("/social/membercores/end", GV);
+         return "ended" === FV.outcome && this.refresh(), FV
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L274-L280` → after: `L1560-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1560-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1560-L1564) · [Before (L274-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L274-L280)

```diff
-       drawPixel(II, LI, eI, AI, XI, aI) {
-         const SI = function(II, LI, eI) {
-             const AI = II - LI + (II - eI);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * AI))
-           }(AI, XI === KI ? AI : XI, aI === KI ? AI : aI),
-           fI = this.get(eI);
-         II[LI] = fI[0] * SI, II[LI + 1] = fI[1] * SI, II[LI + 2] = fI[2] * SI, II[LI + 3] = 255
+       async endLockNow(VV) {
+         const GV = {
+           delegationId: VV
+         };
+         await this.send("/social/membercores/end-lock-now", GV), this.refresh()
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L284` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1591) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L284)

```diff
-   9662: (II, LI, eI) => {
+   10068: (VV, GV, FV) => {
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L287` → after: `L1596-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1596-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1596-L1598) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L287)

```diff
-       g: () => aI
+       h: () => dV,
+       i: () => KV,
+       k: () => lV
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L289-L291` → after: `L1600-L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1600-L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1600-L1642) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L289-L291)

```diff
-     var AI = eI(9580);
-     const XI = "Air",
-       aI = Object.freeze(new AI.g(XI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var kV = FV(2762),
+       iV = FV(10071);
+ 
+     function lV(VV, GV) {
+       var FV;
+       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
+     }
+ 
+     function fV(VV) {
+       return VV.flatMap((VV => {
+         const GV = (0, kV.I)(VV.productId);
+         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
+           cores: GV,
+           pkg: VV
+         }]
+       })).sort(((VV, GV) => VV.cores - GV.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L293-L294` → after: `L1644-L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1644-L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1644-L1660) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L293-L294)

```diff
-   43240: (II, LI, eI) => {
-     var AI = eI(43248);
+   10076: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => RV,
+       g: () => LV,
+       k: () => MV
+     });
+     var kV = FV(76),
+       iV = FV(2762),
+       lV = FV(5104),
+       fV = FV(2727),
+       KV = FV(10066),
+       yV = FV(10068),
+       IV = FV(5334);
+ 
+     function dV(VV) {
+       return null !== VV && VV.info.store === (0, fV.getBillingStore)()
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L297-L299` → after: `L1663-L1675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1663-L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1663-L1675) · [Before (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L297-L299)

```diff
-       for (var LI, eI, XI = 0, aI = II.length, KI = 0; KI < II.length;) {
-         for (LI = II[KI], eI = 0; KI < aI && II[KI] === LI;) ++KI, ++eI;
-         XI += AI.log2(eI) / 7 | 0, XI += AI.log2(LI >>> 0) / 7 | 0, XI += 2
+       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+     }
+ 
+     function MV(VV) {
+       let {
+         subscription: GV,
+         reload: FV
+       } = VV;
+       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
+       return null === GV || 0 === kV.length ? null : {
+         subscription: GV,
+         levels: kV,
+         reload: FV
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L303-L311` → after: `L1678-L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1678-L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1678-L1690) · [Before (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L303-L311)

```diff
-     LI.size = XI, LI.encode = function(II, LI) {
-       LI || (LI = new Uint8Array(XI(II)));
-       for (var eI, AI, aI = 0, KI = LI.length, SI = 0; SI < II.length;) {
-         for (eI = II[SI], AI = 0; SI < II.length && II[SI] === eI;) ++SI, ++AI;
-         for (; aI < KI && AI >= 128;) LI[aI++] = 128 + (127 & AI), AI >>>= 7;
-         if (aI >= KI) throw new Error("RLE buffer overflow");
-         for (LI[aI++] = AI, eI >>>= 0; aI < KI && eI >= 128;) LI[aI++] = 128 + (127 & eI), eI >>>= 7;
-         if (aI >= KI) throw new Error("RLE buffer overflow");
-         LI[aI++] = eI
+ 
+     function LV(VV) {
+       let {
+         subscription: GV
+       } = VV;
+       const FV = dV(GV),
+         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
+         lV = FV ? GV.info.pendingProductId : null,
+         fV = null === lV ? null : (0, iV.I)(lV);
+       return null === GV || 0 === kV.length && null === fV ? null : {
+         subscription: GV,
+         levels: kV,
+         movingTo: fV
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L313-L321` → after: `L1692-L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1692-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1692-L1885) · [Before (L313-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L313-L321)

```diff
-       return LI
-     }, LI.decode = function(II, LI) {
-       for (var eI, AI, XI, aI, KI = LI.length, SI = II.length, fI = 0, GI = 0; GI < SI;) {
-         for (eI = 0, AI = 0; GI < SI && II[GI] >= 128;) eI += (127 & II[GI++]) << AI, AI += 7;
-         if (eI += II[GI++] << AI, GI >= SI) throw new Error("RLE buffer underrun");
-         if (fI + eI > KI) throw new Error("Chunk buffer overflow");
-         for (XI = 0, AI = 0; GI < SI && II[GI] >= 128;) XI += (127 & II[GI++]) << AI, AI += 7;
-         if (GI >= SI) throw new Error("RLE buffer underrun");
-         for (XI += II[GI++] << AI, aI = 0; aI < eI; ++aI) LI[fI++] = XI
+     }
+     const jV = {
+       placementId: iV.J,
+       plan: {
+         item: iV.J
+       },
+       loadPreview: null
+     };
+ 
+     function RV(VV) {
+       let {
+         inPopup: GV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FV = (0, fV.useMemberCorePlansSold)(),
+         {
+           offer: dV,
+ ... (178 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L326-L342` → after: `L2083-L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2083-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L2083-L2122) · [Before (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L326-L342)

```diff
-   43248: (II, LI) => {
-     function eI(II) {
-       var LI = 32;
-       return (II &= -II) && LI--, 65535 & II && (LI -= 16), 16711935 & II && (LI -= 8), 252645135 & II && (LI -= 4), 858993459 & II && (LI -= 2), 1431655765 & II && (LI -= 1), LI
-     }
-     LI.INT_BITS = 32, LI.INT_MAX = 2147483647, LI.INT_MIN = -1 << 31, LI.sign = function(II) {
-       return (II > 0) - (II < 0)
-     }, LI.abs = function(II) {
-       var LI = II >> 31;
-       return (II ^ LI) - LI
-     }, LI.min = function(II, LI) {
-       return LI ^ (II ^ LI) & -(II < LI)
-     }, LI.max = function(II, LI) {
-       return II ^ (II ^ LI) & -(II < LI)
-     }, LI.isPow2 = function(II) {
-       return !(II & II - 1) && !!II
- ... (1 more removed lines; see GitHub link above)
+   9775: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => eV,
+       g: () => gV,
+       i: () => jV,
+       m: () => XV,
+       p: () => MV
+     });
+     var kV = FV(9778),
+       iV = FV(9791),
+       lV = FV(9784),
+       fV = FV(162);
+     const KV = new Set(["Air", "Unloaded", "temp"]),
+       yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       IV = new Set(kV.f);
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L344-L363` → after: `L2124-L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2124-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L2124-L2141) · [Before (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L344-L363)

```diff
-       return LI = (II > 65535) << 4, LI |= eI = ((II >>>= LI) > 255) << 3, LI |= eI = ((II >>>= eI) > 15) << 2, (LI |= eI = ((II >>>= eI) > 3) << 1) | (II >>>= eI) >> 1
-     }, LI.log10 = function(II) {
-       return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
-     }, LI.popCount = function(II) {
-       return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
-     }, LI.countTrailingZeros = eI, LI.nextPow2 = function(II) {
-       return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
-     }, LI.prevPow2 = function(II) {
-       return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
-     }, LI.parity = function(II) {
-       return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
-     };
-     var AI = new Array(256);
-     ! function(II) {
-       for (var LI = 0; LI < 256; ++LI) {
-         var eI = LI,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
+     }
+   },
+   10071: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       let FV = function(VV) {
+         let GV = 0;
+         for (const {
+             cores: FV
+           }
+           of VV) GV += FV;
+         return GV
+       }(VV);
+       const kV = [],
+         iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
+       for (const lV of iV) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L365-L377` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L2143) · [Before (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L365-L377)

```diff
-     }(AI), LI.reverse = function(II) {
-       return AI[255 & II] << 24 | AI[II >>> 8 & 255] << 16 | AI[II >>> 16 & 255] << 8 | AI[II >>> 24 & 255]
-     }, LI.interleave2 = function(II, LI) {
-       return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (LI = 1431655765 & ((LI = 858993459 & ((LI = 252645135 & ((LI = 16711935 & ((LI &= 65535) | LI << 8)) | LI << 4)) | LI << 2)) | … [truncated]
-     }, LI.deinterleave2 = function(II, LI) {
-       return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> LI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
-     }, LI.interleave3 = function(II, LI, eI) {
-       return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (LI = 1227133513 & ((LI = 3272356035 & ((LI = 251719695 & ((LI = 4278190335 & ((LI &= 1023) | LI << 16)) | LI << 8)) | L … [truncated]
-     }, LI.deinterleave3 = function(II, LI) {
-       return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> LI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
-     }, LI.nextCombination = function(II) {
-       var LI = II | II - 1;
-       return LI + 1 | (~LI & -~LI) - 1 >>> eI(II) + 1
+       return kV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   43825: (II, LI, eI) => {
+   43260: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/175.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/175.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => AI,
-       textureAnimationData: () => XI.p,
-       textureNameToIndex: () => XI.r
+       emptyColumnHeight: () => wV,
+       loadHeatmapSchematic: () => oV,
+       readSchematicBlocks: () => OV
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L10-L13` → after: `L10-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L10-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/175.js#L10-L231) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/175.js#L10-L13)

```diff
-     const AI = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((II => [II, `${II}_block`])));
-     var XI = eI(9539)
-   },
-   9662: (II, LI, eI) => {
+     var kV = FV(3449),
+       iV = FV.n(kV),
+       lV = FV(3408),
+       fV = FV(43267),
+       KV = FV(948),
+       yV = FV(9799),
+       IV = FV(43285);
+     const dV = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L16` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/175.js#L233) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/175.js#L15-L16)

```diff
-       e: () => XI,
-       g: () => aI
+       e: () => iV
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L18` → after: `L235-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L235-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/175.js#L235-L289) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/175.js#L18)

```diff
-     var AI = eI(9580);
+     var kV = FV(43292);
+     async function iV() {
+       const {
+         averageColors: VV
+       } = await FV.e(9).then((() => FV(39539)));
+       return new kV.d(VV)
+     }
+   },
+   43292: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => KV,
+       f: () => fV
+     });
+     var kV = FV(9799);
+     const iV = {
+         Water: [63, 118, 228],
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   42986: (II, LI, eI) => {
+   43867: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/176.js#L6-L8) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/176.js#L6-L11)

```diff
-       getBlockFaces: () => TI,
-       getBlockTextureUrl: () => HI,
-       getIngameIconUrl: () => JI,
-       getItemIconUrl: () => cI,
-       getItemTextureUrl: () => vI,
-       getParticleTextureUrl: () => BI
+       FORMER_BLOCK_IMAGE_NAMES: () => kV,
+       textureAnimationData: () => iV.v,
+       textureNameToIndex: () => iV.z
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/176.js#L10-L11) · [Before (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/176.js#L13-L81)

```diff
-     var AI = eI(9623),
-       XI = eI(9537),
-       aI = eI(13306),
-       KI = eI(5989);
-     const SI = new Set,
-       fI = new Set;
-     let GI = null;
- 
-     function uI(II) {
-       SI.has(II) || (SI.add(II), fI.add(II), GI ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${fI.size} names`, [...fI]), fI.clear(), GI = null
-       }), 1e3))
-     }
- 
-     function yI(II, LI) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const kV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));
+     var iV = FV(9799)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/176.js#L13) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/176.js#L83)

```diff
-   9678: (II, LI, eI) => {
+   9924: (VV, GV, FV) => {
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/176.js#L18-L20) · [Before (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/176.js#L87-L245)

```diff
-     const AI = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var kV = FV(9845);
+     const iV = "Air",
+       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/177.js#L4-L11) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/177.js#L4-L6)

```diff
-   65858: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => KI
+   42988: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getBlockFaces: () => MV,
+       getBlockTextureUrl: () => LV,
+       getIngameIconUrl: () => eV,
+       getItemIconUrl: () => RV,
+       getItemTextureUrl: () => jV,
+       getParticleTextureUrl: () => gV
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L37` → after: `L13-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L13-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/177.js#L13-L80) · [Before (L8-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/177.js#L8-L37)

```diff
-     var AI = eI(65867),
-       XI = eI(1336);
-     const aI = 1.5;
- 
-     function KI(II) {
-       let {
-         zoom: LI,
-         zoomInLabel: eI,
-         zoomOutLabel: KI
-       } = II;
-       return (0, XI.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, XI.jsx)("button", {
-           type: "button",
-           "aria-label": eI,
-           disabled: LI.view.zoom >= AI.e,
- ... (14 more removed lines; see GitHub link above)
+     var kV = FV(9874),
+       iV = FV(9791),
+       lV = FV(13530),
+       fV = FV(6152);
+     const KV = new Set,
+       yV = new Set;
+     let IV = null;
+ 
+     function dV(VV) {
+       KV.has(VV) || (KV.add(VV), yV.add(VV), IV ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${yV.size} names`, [...yV]), yV.clear(), IV = null
+       }), 1e3))
+     }
+ 
+     function XV(VV, GV) {
+       try {
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L138` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/177.js#L83) · [Before (L40-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/177.js#L40-L138)

```diff
-   65836: (II, LI, eI) => {
-     function AI(II, LI, eI) {
-       var AI;
-       const {
-         width: XI,
-         height: aI
-       } = eI, KI = null !== (AI = II.text) && void 0 !== AI ? AI : II, SI = (KI.x / 100 - .5) * XI, fI = (KI.y / 100 - .5) * aI, GI = XI / 2 - LI.x;
-       if (null !== II.text && Math.abs(SI) <= GI && fI >= LI.top - aI / 2 && fI <= aI / 2 - LI.bottom) return {
-         x: KI.x,
-         y: KI.y
-       };
-       const uI = Math.min(0 === SI ? 1 / 0 : GI / Math.abs(SI), fI > 0 ? (aI / 2 - LI.bottom) / fI : fI < 0 ? (LI.top - aI / 2) / fI : 1 / 0);
-       return !Number.isFinite(uI) || uI < 0 ? {
-         x: 50,
-         y: 50
-       } : {
- ... (83 more removed lines; see GitHub link above)
+   9951: (VV, GV, FV) => {
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L183-L388` → after: `L88-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L88-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/177.js#L88-L186) · [Before (L183-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/177.js#L183-L388)

```diff
-       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
-       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
-       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
-       carrot: cI,
-       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
-       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
-       combat_1: JI,
-       cow: SI,
-       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
-       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
-       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
-       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
-       farm: eI(30324),
-       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
-       fishing: AI,
-       fishing_1: AI,
- ... (190 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (83 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L390-L395` → after: `L188-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L188-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/177.js#L188-L203) · [Before (L390-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/177.js#L390-L395)

```diff
-       }), [II, LI, eI, SI]);
-       return {
-         view: fI,
-         zoomBy: LI => {
-           const eI = II.current;
-           eI && GI((II => (0, XI.o)(II, LI, .5, .5, (0, XI.i)(eI.clientWidth, eI.clientHeight, SI))))
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   9750: (II, LI, eI) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L6-L7)

```diff
-       c: () => SI,
-       d: () => fI
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L14-L29) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L9-L12)

```diff
-     var AI = eI(4895),
-       XI = eI(3917),
-       aI = eI(5076),
-       KI = eI(1336);
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
+ 
+     function MV() {
+       var VV;
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
+       })
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L34) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L16)

```diff
-         item: LI
+         show: FV
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L36-L44) · [Before (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L18-L42)

```diff
-       if ("giftVoucher" === LI.kind) {
-         const II = (0, AI.d)(LI.pack);
-         return null === II ? null : (0, KI.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: II,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const eI = function(II) {
-         switch (II.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: II.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       return (0, IV.useEffect)((() => {
+         var VV;
+         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+         showing: FV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === yV || void 0 === yV ? void 0 : yV.content
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L49-L51) · [Before (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L46-L66)

```diff
-     function fI(II, LI) {
-       switch (II.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, XI.g)(II.pack), detail: LI("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: LI("metaInventory:xpBoostTitle", {
-               multiplier: II.multiplier
-             }), detail: LI("metaInventory:xpBoostDetail", {
-               minutes: II.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function RV(VV) {
+       let GV = jV.get(VV);
+       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
```

#### 7. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L100-L101` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L56) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L100-L101)

```diff
-         item: LI,
-         close: eI
+         placement: GV = "bottom"
```

#### 8. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L103-L228` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L58-L64) · [Before (L103-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L103-L228)

```diff
-       const {
-         t: XI
-       } = (0, KI.C)(), {
-         userContext: aI
-       } = (0, HI.d)(), {
-         friends: GI
-       } = (0, JI.i)(), uI = (0, AI.useMemo)((() => (0, JI.f)(GI).slice(0, 5)), [GI]), [TI, vI] = (0, AI.useState)(""), [BI, sI] = (0, AI.useState)(null), [WI, FI] = (0, AI.useState)(null), lI = (0, AI.useRef)(null), nI = (0, CI.k)(), {
-         suggestions: DI,
-         loaded: OI
-       } = (0, CI.m)({
-         selfName: aI.getPlayerName(),
-         max: nI ? void 0 : 0
-       }), [MI, NI] = (0, AI.useState)(null), {
-         showPicker: ZI,
-         showChooseFriendLink: jI,
-         typeNameInstead: QI,
- ... (110 more removed lines; see GitHub link above)
+       const FV = (0, IV.useRef)(null);
+       return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
+         ref: FV,
+         id: `clientGameHud-${GV}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L233-L240` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L68-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L68-L91) · [Before (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L233-L240)

```diff
-     function FI(II, LI, eI) {
-       if (null === II.expiresAt) return LI("metaInventory:noExpiry");
-       if (II.expiresAt <= eI) return LI("metaInventory:expired");
-       const AI = (0, WI.d)(Math.ceil((II.expiresAt - eI) / 6e4));
-       return "blockPass" === II.source ? LI("metaInventory:expiresWithSeason", {
-         time: AI
-       }) : LI("metaInventory:expiresIn", {
-         time: AI
+     function gV(VV) {
+       return (0, yV.f)(RV(VV))
+     }
+ 
+     function YV(VV) {
+       let {
+         children: GV,
+         placement: FV = "bottom"
+       } = VV;
+       const kV = gV(FV);
+       return kV ? (0, dV.createPortal)(GV, kV) : null
+     }
+     const wV = new yV.b;
+ 
+     function oV() {
+       const VV = (0, yV.f)(wV);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L243` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L94-L100) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L243)

```diff
-     var lI = eI(9758);
+   },
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 11. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L247-L249` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L104-L109) · [Before (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L247-L249)

```diff
-         item: LI,
-         busy: eI,
-         onAct: AI
+         children: GV,
+         showing: FV,
+         globallyUniqueKey: lV,
+         alwaysMountChildren: fV = !1,
+         doGameplayStartStopOnShow: KV = !0,
+         keepsMovement: yV = !1
```

#### 12. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L251-L272` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L111) · [Before (L251-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L251-L272)

```diff
-       const {
-         t: XI
-       } = (0, KI.C)(), aI = () => {
-         AI(LI)
-       };
-       switch (LI.kind) {
-         case "xpBoost":
-           return (0, UI.jsx)(yI.k, {
-             className: "MetaInventoryItemAction",
-             disabled: eI,
-             onClick: aI,
-             children: XI("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, UI.jsx)(yI.f, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
```

#### 13. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L274` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L113-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L113-L140) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L274)

```diff
-     const DI = new Set;
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
+     });
+     let kV = null;
+     const iV = function(VV) {
+         const GV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kV = GV, () => {
+           kV === GV && (kV = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L278-L281` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L144-L146) · [Before (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L278-L281)

```diff
-         stack: LI,
-         busy: eI,
-         newIds: XI,
-         onAct: aI
+         zoom: GV,
+         zoomInLabel: FV,
+         zoomOutLabel: fV
```

#### 15. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L292-L311` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L149-L155) · [Before (L292-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L292-L311)

```diff
-         className: "MetaInventoryItem",
-         onClick: cI,
-         children: [TI && (0, UI.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: SI("metaInventory:new")
-         }), (0, UI.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, UI.jsx)(wI.c, {
-             item: uI
-           }), LI.items.length > 1 && (0, UI.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", LI.items.length]
-           })]
-         }), (0, UI.jsxs)("div", {
-           ...(0, yI.fb)(),
-           "data-pad-focusable": !0,
- ... (4 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, iV.jsx)("button", {
+           type: "button",
+           "aria-label": FV,
+           disabled: GV.view.zoom >= kV.b,
+           onClick: () => {
+             GV.zoomBy(lV)
```

#### 16. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L313-L326` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L157-L163) · [Before (L313-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L313-L326)

```diff
-           children: [(0, UI.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: HI
-           }), (0, UI.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: vI
-           }), fI && (0, UI.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: FI(uI, SI, Date.now())
-           })]
-         }), (0, UI.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           onClick: II => {
-             II.stopPropagation()
+           children: "+"
+         }), (0, iV.jsx)("button", {
+           type: "button",
+           "aria-label": fV,
+           disabled: GV.view.zoom <= 1,
+           onClick: () => {
+             GV.zoomBy(1 / lV)
```

#### 17. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L328-L332` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L165) · [Before (L328-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L328-L332)

```diff
-           children: (0, UI.jsx)(nI, {
-             item: uI,
-             busy: eI,
-             onAct: aI
-           })
+           children: "\u2212"
```

#### 18. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L339` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L278) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L339)

```diff
-         boost: LI
+         icon: GV
```

#### 19. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L341-L343` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L280-L282) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L341-L343)

```diff
-       const {
-         t: eI
-       } = (0, KI.C)();
+       const FV = (0, kV.useCallback)((VV => {
+         null === VV || void 0 === VV || VV.replaceChildren((0, iV.b)(GV))
+       }), [GV]);
```

#### 20. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L345-L349` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L284-L285) · [Before (L345-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L345-L349)

```diff
-         className: "MetaInventorySectionNote",
-         children: eI("metaInventory:running", {
-           multiplier: LI.multiplier,
-           minutes: Math.max(1, Math.ceil(LI.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: FV
```

#### 21. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L354-L376` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L406) · [Before (L354-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L354-L376)

```diff
-       let {
-         title: LI,
-         stacks: eI,
-         busy: AI,
-         newIds: XI,
-         onAct: aI,
-         note: KI
-       } = II;
-       return 0 === eI.length ? null : (0, UI.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, UI.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [LI, KI]
-         }), (0, UI.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: eI.map((II => (0, UI.jsx)(OI, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(oV, VV) || VV.startsWith("npc_")
```

#### 22. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L379` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L409-L426) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L379)

```diff
-     function ZI() {
+     function qV(VV) {
+       var GV;
+       const FV = null !== (GV = oV[VV]) && void 0 !== GV ? GV : VV.startsWith("npc_") ? fV : jV;
+       if ("portal" !== VV) return OV(FV, "SkyblockMapIcon");
+       const kV = document.createElement("span");
+       kV.className = "SkyblockMapIcon Portal";
+       const iV = document.createElement("span");
+       return iV.className = "SkyblockMapIconTint", iV.style.maskImage = iV.style.webkitMaskImage = `url("${XV}")`, kV.append(OV(FV, "SkyblockMapIconLayer"), iV, OV(XV, "SkyblockMapIconLayer SkyblockMapIconShade")), kV
+     }
+   },
+   65719: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => lV
+     });
+     var kV = FV(5743),
+       iV = FV(1565);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L382-L512` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L429-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L429-L436) · [Before (L382-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L382-L512)

```diff
-       } = (0, KI.C)(), LI = (0, uI.useNavigatePreserveSearch)(), {
-         userContext: eI,
-         isUserContextUpdating: cI
-       } = (0, HI.d)(), JI = (0, mI.y)(eI), hI = (0, mI.k)(), [pI, zI] = (0, AI.useState)(!1), dI = (0, TI.d)(), CI = (0, mI.u)();
-       (0, AI.useEffect)((() => {
-         CI && LI((0, XI.h)({
-           name: eI.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [CI, LI, eI]);
-       const [wI, WI] = (0, AI.useState)(null);
-       (0, AI.useEffect)((() => {
-         WI(null)
-       }), [eI]), (0, AI.useEffect)((() => {
-         if (null === JI || null !== wI) return;
- ... (115 more removed lines; see GitHub link above)
+       } = (0, iV.D)();
+       (0, kV.e)(15e3, FV);
+       const fV = Math.ceil((GV - Date.now()) / 6e4);
+       return fV <= 0 ? lV(VV.rotatesSoon) : fV < 60 ? lV(VV.rotatesMinutes, {
+         minutes: String(fV)
+       }) : lV(VV.rotatesHours, {
+         hours: String(Math.floor(fV / 60)),
+         minutes: String(fV % 60)
```

#### 24. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L516-L526` → after: `L440-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L440-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L440-L444) · [Before (L516-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L516-L526)

```diff
-   9758: (II, LI, eI) => {
-     function AI(II) {
-       switch (II.kind) {
-         case "giftVoucher":
-           return `voucher:${II.pack}`;
-         case "xpBoost":
-           return `boost:${II.multiplier}:${II.minutes}`;
-         case "gameGold":
-           return `gold:${II.currency}:${II.amount}`
-       }
-     }
+   65648: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     var kV = FV(13507);
```

#### 25. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L528-L544` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L446-L447) · [Before (L528-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L528-L544)

```diff
-     function XI(II) {
-       const LI = new Map;
-       for (const XI of II) {
-         var eI;
-         const II = AI(XI);
-         LI.set(II, [...null !== (eI = LI.get(II)) && void 0 !== eI ? eI : [], XI])
-       }
-       return [...LI.entries()].map((II => {
-         let [LI, eI] = II;
-         return {
-           key: LI,
-           items: [...eI].sort(((II, LI) => {
-             var eI, AI;
-             return (null !== (eI = II.expiresAt) && void 0 !== eI ? eI : 1 / 0) - (null !== (AI = LI.expiresAt) && void 0 !== AI ? AI : 1 / 0) || II.createdAt - LI.createdAt
-           }))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function iV(VV, GV) {
+       VV.playSound(GV, (0, kV.h)("rpgHandleSmallLeather"), 1, 1), VV.playSound(GV, "chestOpen", .6, 1)
```

#### 26. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L550` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L450) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L550)

```diff
-   9747: (II, LI, eI) => {
+   65673: (VV, GV, FV) => {
```

#### 27. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L552` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L452) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L552)

```diff
-       e: () => SI
+       c: () => KV
```

#### 28. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L554-L557` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L454-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L454-L457) · [Before (L554-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L554-L557)

```diff
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(2532),
-       KI = eI(1315);
+     var kV = FV(76),
+       iV = FV(65667);
+     const lV = 4,
+       fV = .0015;
```

#### 29. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L559-L560` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L459-L460) · [Before (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L559-L560)

```diff
-     function SI() {
-       const II = (0, XI.r)();
+     function KV(VV, GV, FV, KV) {
+       const [yV, IV] = (0, kV.useState)(iV.c);
```

#### 30. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L562-L567` → after: `L462-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L462-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L462-L527) · [Before (L562-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L562-L567)

```diff
-         aI.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KI.h.close({
-           gameState: "landingPage"
-         })
-       }), [II.key])
+         IV(iV.c)
+       }), [FV]), (0, kV.useEffect)((() => {
+         const FV = VV.current;
+         if (!GV || !FV) return;
+         const kV = () => (0, iV.e)(FV.clientWidth, FV.clientHeight, KV),
+           yV = VV => {
+             const GV = FV.getBoundingClientRect();
+             return {
+               x: (VV.clientX - GV.left) / GV.width,
+               y: (VV.clientY - GV.top) / GV.height
+             }
+           },
+           dV = new Map;
+         let XV = {
+             x: 0,
+             y: 0
+ ... (50 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L570` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L530) · [Before (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L570)

```diff
-   9745: (II, LI, eI) => {
+   9974: (VV, GV, FV) => {
```

#### 32. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L572` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L532-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L532-L533) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L572)

```diff
-       d: () => fI
+       b: () => iV,
+       f: () => fV
```

#### 33. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L574-L578` → after: `L535-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L535-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L535-L715) · [Before (L574-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L574-L578)

```diff
-     var AI = eI(748),
-       XI = eI(1921),
-       aI = eI(6855),
-       KI = eI(9747),
-       SI = eI(1367);
+     const kV = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L580-L593` → after: `L717-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L717-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L717-L775) · [Before (L580-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L580-L593)

```diff
-     function fI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const LI = (0, XI.useNavigatePreserveSearch)(),
-         {
-           userContext: eI
-         } = (0, SI.d)();
-       (0, KI.e)();
-       const fI = () => {
-         const aI = (0, XI.getPreviousLocation)();
-         null !== II ? LI(aI === II ? -1 : II) : null === aI || aI.startsWith("/play") ? LI((0, AI.h)({
-           name: eI.getPlayerName()
-         })) : LI(-1)
-       };
-       return (0, aI.e)(fI), fI
+     function iV(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof VV) {
+         if (!Number.isFinite(VV)) return "0";
+         if (Math.abs(VV) < 100) {
+           const GV = VV < 0 ? "-" : "",
+             FV = Math.abs(VV);
+           return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         GV = BigInt(Math.floor(VV))
+       } else GV = VV;
+       const iV = GV < 0n ? -GV : GV,
+         lV = GV < 0n ? "-" : "",
+         fV = iV.toString();
+       if (fV.length <= FV) return `${lV}${fV}`;
+       const KV = 3 * Math.floor((fV.length - 1) / 3);
+ ... (43 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L596` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/178.js#L778-L807) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/178.js#L596)

```diff
-   9736: () => {}
+   22470: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   24564: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27047: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   28798: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   30511: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   30524: VV => {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   9750: (II, LI, eI) => {
+   10047: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L9-L12)

```diff
-     var AI = eI(4895),
-       XI = eI(3917),
-       aI = eI(5076),
-       KI = eI(1336);
+     var kV = FV(5029),
+       iV = FV(4052),
+       lV = FV(5232),
+       fV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L41)

```diff
-       return null === eI ? null : (0, KI.jsx)(aI.d, {
+       return null === FV ? null : (0, fV.jsx)(lV.e, {
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L50)

```diff
-             title: (0, XI.g)(II.pack), detail: LI("metaInventory:voucherDetail")
+             title: (0, iV.d)(VV.pack), detail: GV("metaInventory:voucherDetail")
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L62)

```diff
-             title: LI(`metaInventory:goldTitle_${II.currency}`, {
+             title: GV(`metaInventory:goldTitle_${VV.currency}`, {
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L64)

```diff
-             }), detail: LI(`metaInventory:goldArrives_${II.currency}`)
+             }), detail: GV(`metaInventory:goldArrives_${VV.currency}`)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L69-L71) · [Before (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L69-L105)

```diff
-   9758: (II, LI, eI) => {
-     function AI(II) {
-       switch (II.kind) {
-         case "giftVoucher":
-           return `voucher:${II.pack}`;
-         case "xpBoost":
-           return `boost:${II.multiplier}:${II.minutes}`;
-         case "gameGold":
-           return `gold:${II.currency}:${II.amount}`
-       }
-     }
- 
-     function XI(II) {
-       const LI = new Map;
-       for (const XI of II) {
-         var eI;
- ... (21 more removed lines; see GitHub link above)
+   10020: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => EV
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L107-L116` → after: `L73-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L73-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L73-L96) · [Before (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L107-L116)

```diff
-     var AI = eI(73),
-       XI = eI(1518),
-       aI = eI(1438),
-       KI = eI(121),
-       SI = eI(38855),
-       fI = eI(1367),
-       GI = eI(1853),
-       uI = eI(2203),
-       yI = eI(1771),
-       TI = eI(1336);
+     FV(10029);
+     var kV = FV(76),
+       iV = FV(797),
+       lV = FV(7623),
+       fV = FV(1565),
+       KV = FV(2235),
+       yV = FV(1897),
+       IV = FV(1988),
+       dV = FV(2043),
+       XV = FV(1979),
+       MV = FV(10036),
+       LV = FV(1472),
+       jV = FV(6681),
+       RV = FV(1634),
+       eV = FV(2223),
+       gV = FV(1863),
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L121-L123` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L100-L101) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L121-L123)

```diff
-         onRenamed: eI,
-         passEscape: HI = !1,
-         autoFocus: vI = !1
+         item: GV,
+         close: FV
```

#### 10. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L127` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L105) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L127)

```diff
-       } = (0, aI.C)(), {
+       } = (0, fV.D)(), {
```

#### 11. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L129-L144` → after: `L107-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L107-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L107-L141) · [Before (L129-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L129-L144)

```diff
-       } = (0, fI.d)(), [BI, hI] = (0, AI.useState)(null !== (LI = JI.getPlayerName()) && void 0 !== LI ? LI : ""), [pI, zI] = (0, AI.useState)(null), [dI, CI] = (0, AI.useState)(!1), wI = (0, AI.useRef)(null), mI = (0, AI.useRef)(eI);
-       mI.current = eI;
-       const UI = (0, AI.useRef)(!0);
- 
-       function sI(II) {
-         II !== BI && ((0, XI.n)(II) ? (II = (0, XI.r)(II), zI(cI("homePage:nameCharacters"))) : zI(null), wI.current && (wI.current.value = II), hI(II))
-       }
-       return (0, AI.useEffect)((() => (UI.current = !0, () => {
-         UI.current = !1
-       })), []), (0, AI.useEffect)((() => {
-         var II;
-         hI(null !== (II = JI.getPlayerName()) && void 0 !== II ? II : "")
-       }), [JI]), (0, AI.useEffect)((() => {
-         const II = wI.current;
-         vI && II && (II.focus(), II.setSelectionRange(II.value.length, II.value.length))
-       }), []), (0, TI.jsxs)(TI.Fragment, {
+       } = (0, LV.e)(), {
+         friends: IV
+       } = (0, eV.j)(), dV = (0, kV.useMemo)((() => (0, eV.g)(IV).slice(0, 5)), [IV]), [MV, jV] = (0, kV.useState)(""), [gV, cV] = (0, kV.useState)(null), [pV, aV] = (0, kV.useState)(null), BV = (0, kV.useRef)(null), mV = (0, tV.f)(), {
+         suggestions: DV,
+         loaded: CV
+       } = (0, tV.g)({
+         selfName: lV.getPlayerName(),
+         max: mV ? void 0 : 0
+       }), [UV, JV] = (0, kV.useState)(null), {
+         showPicker: EV,
+         showChooseFriendLink: uV,
+         typeNameInstead: rV,
+         chooseFriendInstead: ZV
+       } = (0, tV.c)({
+         pickerOn: mV,
+         suggestions: DV,
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L146-L169` → after: `L143-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L143-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L143-L153) · [Before (L146-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L146-L169)

```diff
-           className: "EnterAccNameDivWrapper",
-           "data-pad-initial-area": !0,
-           children: [(0, TI.jsxs)("div", {
-             className: "EnterAccNameInputRow",
-             children: [KI.featureFlags.canChangeName && (0, TI.jsx)(uI.c, {
-               className: "EnterName",
-               placeholderText: cI("homePage:enterName"),
-               maxLength: XI.g,
-               defaultValue: BI,
-               onValueChange: II => {
-                 sI(II)
-               },
-               forcedText: dI || !KI.featureFlags.canChangeName ? BI : null,
-               blurOnEnter: !0,
-               passEscape: HI,
-               domRef: wI
- ... (8 more removed lines; see GitHub link above)
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, TV.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, TV.jsx)(qV.c, {
+               item: GV
+             })
+           }), (0, TV.jsxs)("div", {
+             children: [(0, TV.jsx)("div", {
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: iV("metaInventory:giftTitle", {
+                 name: (0, YV.d)(GV.pack)
```

#### 13. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L171-L173` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L155-L157) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L171-L173)

```diff
-             }), !KI.featureFlags.canChangeName && (0, TI.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, XI.d)(BI, !KI.featureFlags.canSeeRealPlayerNames)
+             }), (0, TV.jsx)("div", {
+               className: "MetaInventoryItemDetail",
+               children: iV("metaInventory:giftFree")
```

#### 14. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L175-L177` → after: `L159-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L159-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L159-L176) · [Before (L175-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L175-L177)

```diff
-           }), (0, TI.jsx)(GI.f, {
-             className: "ChooseNameButton",
-             disabled: dI || BI === JI.getPlayerName(),
+           })]
+         }), EV && (0, TV.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
+           children: [(0, TV.jsx)(OV.e, {
+             className: "MetaInventoryGiftPopupPicker",
+             suggestions: DV,
+             loaded: CV,
+             chosenName: UV,
+             onChoose: VV => {
+               JV(VV.name), aV(null)
+             },
+             onTypeNameInstead: () => {
+               jV(""), aV(null), rV()
+             },
+             disabled: null !== gV
+           }), (0, TV.jsx)(XV.d, {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L179-L187` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L178) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L179-L187)

```diff
-               BI.length < XI.j ? zI(cI("homePage:changeNameMinLengthError", {
-                 length: XI.j
-               })) : BI.length > XI.g ? zI(cI("homePage:changeNameMaxLengthError", {
-                 length: XI.g
-               })) : (CI(!0), zI(null), (0, SI.h)(JI, BI).then((II => {
-                 var LI;
-                 "changed" === II.outcome && (null === (LI = mI.current) || void 0 === LI || LI.call(mI, II.name));
-                 UI.current && (CI(!1), "taken" === II.outcome ? zI(cI("homePage:nameTaken")) : "refused" === II.outcome ? zI(II.message) : "failed" === II.outcome && zI(cI((0, SI.f)(II.failure))))
-               })))
+               null !== UV && WV(UV)
```

#### 16. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L189` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L180) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L189)

```diff
-             children: cI("general:choose")
+             children: iV("metaInventory:gift")
```

#### 17. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L191-L288` → after: `L182-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L182-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L182-L227) · [Before (L191-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L191-L288)

```diff
-         }), pI && (0, TI.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: pI
-         })]
-       })
-     }
-   },
-   38866: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => yI,
-       e: () => uI
-     });
-     var AI = eI(1438),
-       XI = eI(121),
-       aI = eI(7074),
-       KI = eI(1367),
- ... (82 more removed lines; see GitHub link above)
+         }), !mV && dV.map((VV => VV.isError ? null : (0, TV.jsx)(wV.g, {
+           playerSocialPreview: VV,
+           isFriend: !0,
+           hideFriendBadge: !0,
+           opensProfileCard: !1,
+           children: (0, TV.jsx)(XV.d, {
+             disabled: null !== gV,
+             loading: gV === VV.name,
+             onClick: () => {
+               WV(VV.name)
+             },
+             children: iV("metaInventory:gift")
+           })
+         }, VV.name))), !EV && (0, TV.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, TV.jsx)(oV.c, {
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L292-L295` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L231) · [Before (L292-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L292-L295)

```diff
-     var FI = eI(9979),
-       lI = eI(6844),
-       nI = eI(1905),
-       DI = eI(9884);
+     var pV = FV(5171);
```

#### 19. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L298-L344` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L234-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L234-L240) · [Before (L298-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L298-L344)

```diff
-       return nI.b.setProfileVisibility(II, LI, eI)
-     }
-     var MI = eI(9880),
-       NI = eI(2584),
-       ZI = eI(6406),
-       jI = eI(121),
-       QI = eI(6855),
-       iI = eI(38849);
- 
-     function VI(II) {
-       let {
-         player: LI,
-         isEditing: eI,
-         onEdit: AI,
-         onClose: XI,
-         onRenamed: aI
- ... (31 more removed lines; see GitHub link above)
+       if (null === VV.expiresAt) return GV("metaInventory:noExpiry");
+       if (VV.expiresAt <= FV) return GV("metaInventory:expired");
+       const kV = (0, pV.c)(Math.ceil((VV.expiresAt - FV) / 6e4));
+       return "blockPass" === VV.source ? GV("metaInventory:expiresWithSeason", {
+         time: kV
+       }) : GV("metaInventory:expiresIn", {
+         time: kV
```

#### 20. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L347-L350` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L243) · [Before (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L347-L350)

```diff
-     var EI = eI(1315),
-       xI = eI(4014),
-       YI = eI(38864),
-       rI = eI(2120);
+     var BV = FV(10054);
```

#### 21. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L354-L355` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L247-L249) · [Before (L354-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L354-L355)

```diff
-         previewRef: LI,
-         onClosed: eI
+         item: GV,
+         busy: FV,
+         onAct: kV
```

#### 22. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L359-L367` → after: `L253-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L253-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L253-L270) · [Before (L359-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L359-L367)

```diff
-       } = (0, wI.C)(), {
-         userContext: aI
-       } = (0, HI.d)(), KI = (0, EI.k)(), SI = (0, AI.useRef)(null);
-       return (0, AI.useEffect)((() => {
-         var II;
-         const AI = SI.current;
-         !KI && AI && (SI.current = null, null !== (II = LI.current) && void 0 !== II && II.isReady() && LI.current.setAllCosmetics(aI.getPlayerCosmetics()), AI.whenSaved().then((II => {
-           "saved" === II ? eI() : "failed" === II && rI.i.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, fV.D)(), lV = () => {
+         kV(GV)
+       };
+       switch (GV.kind) {
+         case "xpBoost":
+           return (0, TV.jsx)(XV.h, {
+             className: "MetaInventoryItemAction",
+             disabled: FV,
+             onClick: lV,
+             children: iV("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, TV.jsx)(XV.d, {
+             className: "MetaInventoryItemAction",
+             disabled: FV,
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L369-L378` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L272) · [Before (L369-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L369-L378)

```diff
-         })))
-       }), [KI]), (0, sI.jsxs)(UI.f, {
-         className: "PlayerProfileCustomise",
-         onClick: () => {
-           SI.current = (0, YI.i)(), (0, xI.c)("profile")
-         },
-         children: [(0, sI.jsx)(mI.d, {
-           name: "shirt"
-         }), XI("general:customize")]
-       })
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L380-L383` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L274) · [Before (L380-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L380-L383)

```diff
-     var qI = eI(2767),
-       tI = eI(2894),
-       gI = eI(38866),
-       PI = eI(1533);
+     const DV = new Set;
```

#### 25. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L387` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L278-L281) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L387)

```diff
-         mode: LI
+         stack: GV,
+         busy: FV,
+         newIds: iV,
+         onAct: lV
```

#### 26. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L391-L512` → after: `L285-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L285-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L285-L303) · [Before (L391-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L391-L512)

```diff
-       } = (0, wI.C)(), [XI, aI] = (0, AI.useState)(!1);
-       return "prominent" === LI ? (0, sI.jsxs)(PI.b, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, sI.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, sI.jsx)(mI.d, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), eI("socialBar:logInToSaveProgress")]
-         }), (0, sI.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: eI("savePrompt:popupBodyNoMinutes")
-         }), (0, sI.jsx)(tI.b, {
- ... (106 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), [yV, IV] = (0, kV.useState)(!1), [dV] = GV.items, MV = GV.items.some((VV => iV.has(VV.id))), {
+         title: LV,
+         detail: jV
+       } = (0, qV.d)(dV, KV), RV = () => {
+         IV((VV => !VV))
+       };
+       return (0, TV.jsxs)("div", {
+         className: "MetaInventoryItem",
+         onClick: RV,
+         children: [MV && (0, TV.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: KV("metaInventory:new")
+         }), (0, TV.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, TV.jsx)(qV.c, {
+             item: dV
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L532` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L306-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L306-L312) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L532)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, XV.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": yV,
+           className: "MetaInventoryItemText",
+           onClick: VV => {
+             VV.stopPropagation(), RV()
+           },
```

#### 28. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L534` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L314) · [Before (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L534)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 29. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L537` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L317) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L537)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 30. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L548` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L339) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L548)

```diff
-         profile: eI
+         boost: GV
```

#### 31. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L551-L558` → after: `L342-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L342-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L342-L348) · [Before (L551-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L551-L558)

```diff
-         t: AI,
-         selectedLanguage: XI
-       } = (0, wI.C)();
-       let aI = AI("homePage:profileUnknown");
-       if (eI.lastOnline) {
-         const II = (0, wI.o)(XI.code, "homePage:profileTimeAgo");
-         aI = AI("homePage:profileTimeAgo", {
-           time: (0, oI.Y)(II, eI.lastOnline, Date.now())
+         t: FV
+       } = (0, fV.D)();
+       return (0, TV.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: FV("metaInventory:running", {
+           multiplier: GV.multiplier,
+           minutes: Math.max(1, Math.ceil(GV.endsInMs / 6e4))
```

#### 32. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L597` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L355-L360) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L597)

```diff
-         releasedGames: LI
+         title: GV,
+         stacks: FV,
+         busy: kV,
+         newIds: iV,
+         onAct: lV,
+         note: fV
```

#### 33. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L599-L621` → after: `L362-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L362-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L362-L374) · [Before (L599-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L599-L621)

```diff
-       const {
-         t: eI
-       } = (0, wI.C)();
-       return (0, sI.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, sI.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: eI("homePage:profileReleasedGames")
-         }), 0 === LI.length && (0, sI.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: eI("homePage:profileNoReleasedGames")
-         }), LI.length > 0 && (0, sI.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: LI.map((II => (0, sI.jsx)(HL.e, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === FV.length ? null : (0, TV.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, TV.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [GV, fV]
+         }), (0, TV.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: FV.map((VV => (0, TV.jsx)(CV, {
+             stack: VV,
+             busy: kV,
+             newIds: iV,
+             onAct: lV
+           }, VV.key)))
```

#### 34. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L632-L642` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L379-L390) · [Before (L632-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L632-L642)

```diff
-     function dL(II, LI, eI) {
-       const AI = [];
-       for (let XI = eI - (0, JL.p)(eI); XI + JL.c > LI; XI -= JL.c) {
-         const aI = [];
-         for (let AI = XI; AI < XI + JL.c; AI++) aI.push(AI < LI || AI > eI ? null : {
-           day: AI,
-           played: II.has(AI)
-         });
-         AI.push({
-           start: XI,
-           days: aI
+     function EV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), GV = (0, dV.useNavigatePreserveSearch)(), {
+         userContext: FV,
+         isUserContextUpdating: RV
+       } = (0, LV.e)(), eV = (0, AV.E)(FV), YV = (0, AV.m)(), [wV, oV] = (0, kV.useState)(!1), OV = (0, MV.e)(), tV = (0, AV.w)();
+       (0, kV.useEffect)((() => {
+         tV && GV((0, iV.h)({
+           name: FV.getPlayerName()
+         }), {
+           replace: !0
```

#### 35. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L644-L708` → after: `L392-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L392-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L392-L422) · [Before (L644-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L644-L708)

```diff
-       }
-       return AI
-     }
-     const CL = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function wL(II) {
-       return II instanceof HTMLElement && void 0 !== II.dataset.day ? {
-         element: II,
-         day: Number(II.dataset.day)
-       } : null
-     }
-     const mL = (0, AI.memo)((function(II) {
- ... (49 more removed lines; see GitHub link above)
+       }), [tV, GV, FV]);
+       const [qV, pV] = (0, kV.useState)(null);
+       (0, kV.useEffect)((() => {
+         pV(null)
+       }), [FV]), (0, kV.useEffect)((() => {
+         if (null === eV || null !== qV) return;
+         const VV = eV.items.filter((VV => VV.isNew));
+         pV(VV.length < eV.items.length ? new Set(VV.map((VV => VV.id))) : DV), (0, AV.l)(FV, !0)
+       }), [eV, qV, FV]);
+       const aV = async VV => {
+         if ("giftVoucher" !== VV.kind) {
+           if (oV(!0), "xpBoost" === VV.kind) {
+             const GV = await (0, AV.s)(FV, VV.id);
+             KV.i.showMessage("used" === GV ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L710-L714` → after: `L424-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L424-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L424-L429) · [Before (L710-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L710-L714)

```diff
-         }), [VI, jI, cI]);
-         const EI = (0, AI.useCallback)(((II, LI) => {
-             UI(null === II ? null : {
-               refusal: II,
-               day: LI
+           oV(!1)
+         } else ! function(VV) {
+           gV.NotificationProvider.showCustomPopup({
+             body: GV => (0, TV.jsx)(cV, {
+               item: VV,
+               close: GV
```

#### 37. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L716-L734` → after: `L431-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L431-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L431-L446) · [Before (L716-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L716-L734)

```diff
-           }), []),
-           [xI, YI] = (0, AI.useState)(null),
-           rI = null === mI || null === ZI || mI.day !== ZI && "dayChanged" !== mI.refusal || "inGame" === mI.refusal && null === VI ? null : mI.refusal,
-           RI = (0, JL.r)(FI),
-           {
-             weeks: qI,
-             daysPlayed: tI,
-             streak: gI
-           } = (0, AI.useMemo)((() => {
-             const {
-               first: II,
-               last: LI
-             } = (0, JL.j)(hI, FI);
-             let eI = 0;
-             for (const AI of WI) AI >= II && AI <= LI && !DI.has(AI) && eI++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(VV)
+       }, mV = VV => {
+         aV(VV)
+       }, CV = null === eV ? [] : (0, BV.d)(eV.items), EV = function() {
+         for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+         return CV.filter((VV => GV.includes(VV.items[0].kind)))
+       }, uV = null === eV && (!YV || RV), rV = null !== qV && void 0 !== qV ? qV : DV;
+       return (0, TV.jsxs)("div", {
+         className: "MetaInventoryPage",
+         children: [(0, TV.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, TV.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${lV})`
```

#### 38. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L736-L777` → after: `L448-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L448-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L448-L466) · [Before (L736-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L736-L777)

```diff
-           }), [WI, FI, hI, DI]),
-           bI = (0, AI.useMemo)((() => {
-             const II = [{
-               value: "last12Months",
-               label: JI("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let LI = RI; LI >= JL.e; LI--) II.push({
-               value: String(LI),
-               label: String(LI)
-             });
-             return II
-           }), [RI, JI]),
-           kI = (0, AI.useMemo)((() => new Intl.DateTimeFormat(BI.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [BI.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, TV.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, TV.jsx)(XV.c, {
+             onClick: OV,
+             children: VV("general:back")
+           })
+         }), (0, TV.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, TV.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, TV.jsx)(jV.c, {}), VV("metaInventory:title")]
+           }), uV && (0, TV.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, TV.jsx)(IV.c, {})
+           }), null === eV && !uV && (0, TV.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L779-L780` → after: `L468-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L468-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L468-L474) · [Before (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L779-L780)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: JI("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: VV("metaInventory:loadFailed")
+             }), (0, TV.jsx)(XV.d, {
+               onClick: () => {
+                 (0, AV.q)(FV)
+               },
+               children: VV("general:tryAgain")
```

#### 40. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L782-L834` → after: `L476-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L476-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L476-L482) · [Before (L782-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L782-L834)

```diff
-           }), !SI && (0, sI.jsxs)(sI.Fragment, {
-             children: [(0, sI.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, sI.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === tI ? JI("homePage:profileDaysPlayedCountOne") : JI("homePage:profileDaysPlayedCount", {
-                   count: tI.toLocaleString(BI.code)
-                 })
-               }), gI > 0 && (0, sI.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: JI("homePage:profileDaysPlayedStreak", {
-                   count: gI.toLocaleString(BI.code)
-                 })
-               }), (null !== OI || null !== MI) && (0, sI.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== ZI && null !== OI && (0, sI.jsx)(zL.d, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== eV && 0 === CV.length && (0, TV.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, TV.jsx)(jV.c, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, TV.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: VV("metaInventory:empty")
```

#### 41. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L836-L881` → after: `L484-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L484-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L484-L510) · [Before (L836-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L836-L881)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: LL,
-               onPointerLeave: eL,
-               onClick: AL,
-               children: qI.map((II => {
-                 let {
-                   start: LI,
-                   days: eI
-                 } = II;
-                 const AI = function(II) {
-                   for (const LI of II)
-                     if (null !== LI && 1 === new Date(LI.day * oI.f).getUTCDate()) return LI.day;
-                   return null
-                 }(eI);
-                 return (0, sI.jsxs)("div", {
-                   className: "PlayerProfilePlayGraphWeek",
- ... (30 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: VV("metaInventory:emptyDetail")
+             })]
+           }), null !== eV && (0, TV.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, TV.jsx)(JV, {
+               title: VV("metaInventory:boosts"),
+               stacks: EV("xpBoost"),
+               busy: wV,
+               newIds: rV,
+               onAct: mV,
+               note: null !== eV.runningBoost && (0, TV.jsx)(UV, {
+                 boost: eV.runningBoost
+               })
+             }), (0, TV.jsx)(JV, {
+               title: VV("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L883-L939` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L512-L513) · [Before (L883-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L883-L939)

```diff
-         })
-       })),
-       UL = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (41 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L941` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L515-L516) · [Before (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L941)

```diff
- 
+   },
+   10054: (VV, GV, FV) => {
```

#### 44. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L943` → after: `L518-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L518-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L518-L525) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L943)

```diff
-       return UL[WL(II).family]
+       switch (VV.kind) {
+         case "giftVoucher":
+           return `voucher:${VV.pack}`;
+         case "xpBoost":
+           return `boost:${VV.multiplier}:${VV.minutes}`;
+         case "gameGold":
+           return `gold:${VV.currency}:${VV.amount}`
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L947-L948` → after: `L529-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L529-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L529-L544) · [Before (L947-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L947-L948)

```diff
-       const [LI, eI] = II.split("-").map(Number);
-       return Date.UTC(LI, eI - 1, 1)
+       const GV = new Map;
+       for (const iV of VV) {
+         var FV;
+         const VV = kV(iV);
+         GV.set(VV, [...null !== (FV = GV.get(VV)) && void 0 !== FV ? FV : [], iV])
+       }
+       return [...GV.entries()].map((VV => {
+         let [GV, FV] = VV;
+         return {
+           key: GV,
+           items: [...FV].sort(((VV, GV) => {
+             var FV, kV;
+             return (null !== (FV = VV.expiresAt) && void 0 !== FV ? FV : 1 / 0) - (null !== (kV = GV.expiresAt) && void 0 !== kV ? kV : 1 / 0) || VV.createdAt - GV.createdAt
+           }))
+         }
+       }))
```

#### 46. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L950-L956` → after: `L546-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L546-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L546-L557) · [Before (L950-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L950-L956)

```diff
-     var DL = eI(1736),
-       OL = eI(4871);
-     const ML = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
+     FV.d(GV, {
+       d: () => iV
+     })
+   },
+   10038: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => KV
+     });
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(2645),
+       fV = FV(1422);
```

#### 47. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L959-L972` → after: `L560-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L560-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L560-L565) · [Before (L959-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L959-L972)

```diff
-       const {
-         t: II,
-         selectedLanguage: LI
-       } = (0, wI.C)(), eI = (0, AI.useMemo)((() => new Intl.DateTimeFormat(LI.code, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })), [LI.code]);
-       return LI => {
-         const {
-           month: AI
-         } = WL(LI);
-         return II(lL(LI).nameKey, {
-           month: eI.format(nL(AI))
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
```

#### 48. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L974-L2094` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L567) · [Before (L974-L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L974-L2094)

```diff
-       }
-     }
- 
-     function ZL(II) {
-       var LI;
-       let {
-         profileTags: eI
-       } = II;
-       const {
-         t: AI
-       } = (0, wI.C)(), XI = NL(), aI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.tags.filter(FL)) && void 0 !== LI ? LI : [];
-       return eI && 0 !== aI.length ? (0, sI.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, sI.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: AI("homePage:profileTagsTitle")
- ... (1105 more removed lines; see GitHub link above)
+       }), [VV.key])
```

#### 49. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2097` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L570) · [Before (L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2097)

```diff
-   9880: (II, LI, eI) => {
+   10036: (VV, GV, FV) => {
```

#### 50. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2099-L2101` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L572) · [Before (L2099-L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2099-L2101)

```diff
-       d: () => KI,
-       f: () => SI,
-       h: () => GI
+       e: () => yV
```

#### 51. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2103-L2105` → after: `L574-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L574-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L574-L578) · [Before (L2103-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2103-L2105)

```diff
-     var AI = eI(73),
-       XI = eI(1905),
-       aI = eI(9884);
+     var kV = FV(797),
+       iV = FV(2043),
+       lV = FV(7053),
+       fV = FV(10038),
+       KV = FV(1472);
```

#### 52. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2108-L2154` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L581-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L581-L582) · [Before (L2108-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2108-L2154)

```diff
-       return eI.e(184).then((() => eI(43807)))
-     }
-     const SI = "own";
- 
-     function fI(II, LI, eI) {
-       return XI.b.setFriendsFeedPrivacy(II, LI, eI)
-     }
- 
-     function GI(II, LI) {
-       var eI;
-       const [GI, uI] = (0, AI.useState)(null), [yI, TI] = (0, AI.useState)(null), HI = (0, AI.useRef)({
-         userContext: II,
-         target: LI
-       });
-       HI.current = {
-         userContext: II,
- ... (31 more removed lines; see GitHub link above)
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const GV = (0, iV.useNavigatePreserveSearch)(),
```

#### 53. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2156-L2186` → after: `L584-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L584-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L584-L591) · [Before (L2156-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2156-L2186)

```diff
-           picks: hI,
-           setPick: pI
-         } = (0, aI.d)(II, LI, fI, BI, "Failed to set friends feed privacy");
-       (0, AI.useEffect)((() => {
-         if (null !== LI) return KI(), cI(II, LI), JI
-       }), [II, LI, cI, JI]);
-       const zI = (null === GI || void 0 === GI ? void 0 : GI.target) === LI && GI.userContext === II ? GI : null,
-         dI = (0, AI.useMemo)((() => null !== zI && void 0 !== zI && zI.privacy ? {
-           ...zI.privacy,
-           ...hI
-         } : null), [zI, hI]);
-       let CI = "waiting";
-       return zI ? CI = "answered" : (null === yI || void 0 === yI ? void 0 : yI.target) === LI && yI.userContext === II && (CI = "failed"), {
-         feed: null !== (eI = null === zI || void 0 === zI ? void 0 : zI.feed) && void 0 !== eI ? eI : null,
-         privacy: dI,
-         answer: CI,
- ... (15 more removed lines; see GitHub link above)
+           userContext: FV
+         } = (0, KV.e)();
+       (0, fV.d)();
+       const yV = () => {
+         const lV = (0, iV.getPreviousLocation)();
+         null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
+           name: FV.getPlayerName()
+         })) : GV(-1)
```

#### 54. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2188-L2253` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L593) · [Before (L2188-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2188-L2253)

```diff
-       return AI[LI] = eI, AI
-     }
- 
-     function KI(II, LI, eI, KI, SI) {
-       const [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(LI);
-       uI !== LI && (yI(LI), GI(null));
-       const TI = (0, AI.useRef)({}),
-         HI = (0, AI.useRef)(0),
-         vI = (0, AI.useRef)(null),
-         cI = (0, AI.useRef)({}),
-         JI = (0, AI.useRef)(!0);
-       (0, AI.useEffect)((() => (JI.current = !0, () => {
-         JI.current = !1
-       })), []);
-       const BI = (0, AI.useCallback)(((II, LI, eI) => {
-           GI((AI => {
- ... (50 more removed lines; see GitHub link above)
+       return (0, lV.e)(yV), yV
```

#### 55. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2256-L2460` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/179.js#L596) · [Before (L2256-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/179.js#L2256-L2460)

```diff
-   9747: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => SI
-     });
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(2532),
-       KI = eI(1315);
- 
-     function SI() {
-       const II = (0, XI.r)();
-       (0, AI.useEffect)((() => {
-         aI.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KI.h.close({
-           gameState: "landingPage"
- ... (189 more removed lines; see GitHub link above)
+   10029: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L4-L239) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   38954: (II, LI, eI) => {
+   10047: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV,
+       d: () => yV
+     });
+     var kV = FV(5029),
+       iV = FV(4052),
+       lV = FV(5232),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       let {
+         item: GV
+       } = VV;
+       if ("giftVoucher" === GV.kind) {
+         const VV = (0, kV.d)(GV.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L241) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L6)

```diff
-       MetaInventoryTutorial: () => OI
+       default: () => dF
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L24` → after: `L243-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L243-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L243-L471) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L8-L24)

```diff
-     eI(9736);
-     var AI = eI(73),
-       XI = eI(97),
-       aI = eI(1929),
-       KI = eI(26),
-       SI = eI(12596),
-       fI = eI(1438),
-       GI = eI(1853),
-       uI = eI(1745),
-       yI = eI(38957),
-       TI = eI(1367),
-       HI = eI(6493),
-       vI = eI(435),
-       cI = eI(1315),
-       JI = eI(1326),
-       BI = eI(1736),
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(797),
+       fV = FV(2168),
+       KV = FV(4603),
+       yV = FV(4541),
+       IV = FV(1463),
+       dV = FV(2159),
+       XV = FV(4618),
+       MV = FV(10038),
+       LV = FV(1472),
+       jV = FV(2605),
+       RV = FV(786),
+       eV = FV(1988),
+       gV = FV(4544),
+       YV = FV(4987),
+ ... (213 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L27-L29` → after: `L474-L1655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L474-L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L474-L1655) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L27-L29)

```diff
-       const II = (0, cI.l)();
-       if (function() {
-           const [II, LI] = (0, AI.useState)((() => BI.NotificationProvider.hasPopup()));
+       const {
+         t: VV
+       } = (0, qV.D)(), {
+         userContext: GV
+       } = (0, LV.e)(), FV = (0, KG.E)(GV);
+       if (null === FV || 0 === FV.items.length) return null;
+       const kV = (0, lG.d)(FV.items),
+         iV = function(VV) {
+           return VV.items.filter((VV => VV.isNew)).length
+         }(FV) > 0;
+       return (0, cV.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, cV.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, cV.jsx)(kG.c, {}), VV("metaInventory:title")]
+         }), (0, cV.jsxs)(FG.LinkPreserveSearch, {
+ ... (1166 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L32` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1660) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L32)

```diff
-               LI(BI.NotificationProvider.hasPopup())
+               FV || lV() || (GV = setTimeout(kV, 100))
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L34-L100` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1662-L1663) · [Before (L34-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L34-L100)

```diff
-             return II(), BI.NotificationProvider.subscribePopupChanges(II)
-           }), []), II
-         }()) return "other";
-       if (0 === II.length) return null;
-       if ((0, JI.m)(II)) return "hub";
-       const LI = (0, JI.u)(II);
-       return LI === vI.r.SETTINGS ? "settings" : LI === vI.r.SEASON_PASS && (0, hI.B)() ? "blockPass" : "other"
-     }
-     var zI = eI(7429),
-       dI = eI(1336);
-     const CI = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       wI = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (51 more removed lines; see GitHub link above)
+             return kV(), () => {
+               FV = !0, clearTimeout(GV)
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L102-L112` → after: `L1665-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1665-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1665-L1727) · [Before (L102-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L102-L112)

```diff
-             if ("settings" === II) {
-               var LI;
-               const II = DI(sI, !0);
-               if (II) return {
-                 element: II,
-                 step: "viewProfile"
-               };
-               const eI = null !== (LI = DI(WI, !0)) && void 0 !== LI ? LI : DI(FI, !0);
-               return eI && {
-                 element: eI,
-                 step: "accountTab"
+           }), [VV, lV]), lV
+         }(MG, NV, sV, EG),
+         ZG = (0, kV.useMemo)((() => ZV && !HV ? (0, PG.b)(PV, ZV, eG) : null), [vV, PV, HV, eG]);
+       return (0, cV.jsxs)("div", {
+         className: tV()("PlayerProfile", {
+           PlayerProfilePortrait: qV,
+           PlayerProfileContinued: KG
+         }),
+         children: [LG && (0, cV.jsx)(fV.e, {
+           meta: LG
+         }), (0, cV.jsx)(wV.e, {
+           effect: RG && (0, cV.jsx)(RG, {}),
+           children: MG && !HV && !eG && uV.featureFlags.useSocialFeatures && (0, cV.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+             children: (0, cV.jsx)(EV.b, {
+               playerName: MG.player.name,
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L114-L149` → after: `L1729-L1739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1729-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1729-L1739) · [Before (L114-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L114-L149)

```diff
-             }
-             const eI = DI(lI, !0);
-             if (eI) return {
-               element: eI,
-               step: "row"
-             };
-             const AI = DI(wI);
-             return AI && {
-               element: AI,
-               step: "opener"
-             }
-           }(BI);
-           MI((II => null !== II && null !== LI && II.element === LI.element && II.step === LI.step ? II : LI)), II++, null === LI && II >= 6 && ZI(!0)
-         };
-         LI();
-         const eI = setInterval(LI, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, cV.jsx)(yF, {
+             profile: MG,
+             isOwnProfile: eG,
+             userContext: PV,
+             loginMode: TG,
+             ownPrivacy: AG,
+             friendsFeed: OG,
+             ownAchievementsPlayer: dG,
+             refetchProfile: wG,
+             matchHistorySource: ZG
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L179` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1745) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L179)

```diff
-   38957: (II, LI, eI) => {
+   10290: (VV, GV, FV) => {
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L181-L184` → after: `L1747-L1749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1747-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1747-L1749) · [Before (L181-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L181-L184)

```diff
-       e: () => mI,
-       i: () => CI,
-       m: () => wI,
-       o: () => vI
+       d: () => LV,
+       g: () => RV,
+       h: () => jV
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L186-L207` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1751-L1761) · [Before (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L186-L207)

```diff
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(73),
-       KI = eI(97),
-       SI = eI(1750),
-       fI = eI(1853),
-       GI = eI(1745),
-       uI = eI(1543),
-       yI = eI(1438),
-       TI = eI(38961),
-       HI = eI(1336);
- 
-     function vI(II) {
-       const [LI, eI] = (0, aI.useState)((() => (0, TI.m)(II)));
-       return (0, aI.useEffect)((() => (eI((0, TI.m)(II)), (0, TI.F)((() => {
-         eI((0, TI.m)(II))
- ... (6 more removed lines; see GitHub link above)
+     FV(10176);
+     var kV = FV(76),
+       iV = FV(10263),
+       lV = FV(1565),
+       fV = FV(1863),
+       KV = FV(1996),
+       yV = FV(1979),
+       IV = FV(1897),
+       dV = FV(10242),
+       XV = FV(10237),
+       MV = FV(1444);
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L211-L213` → after: `L1765-L1768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1765-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1765-L1768) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L211-L213)

```diff
-         tutorial: LI,
-         step: eI,
-         enabled: AI = !0
+         clips: GV,
+         saver: FV,
+         goTo: fV,
+         openFullList: yV
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L215-L222` → after: `L1770-L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1770-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1770-L1795) · [Before (L215-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L215-L222)

```diff
-       const XI = vI(LI);
-       return AI && XI === eI
-     }
- 
-     function BI(II, LI) {
-       const eI = (0, TI.o)(II),
-         AI = eI.indexOf(LI);
-       return !eI.slice(AI + 1).some((LI => (0, TI.t)(II, LI)))
+       const {
+         t: IV
+       } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
+       if (0 === LV.length) return null;
+       const eV = LV.length > iV.g && !dV;
+       return (0, MV.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, MV.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: IV("matchHistory:savedMatches")
+         }), (0, MV.jsx)(RV, {
+           clips: eV ? LV.slice(0, iV.g) : LV,
+           saver: FV,
+           goTo: fV
+         }), eV && (0, MV.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L225-L240` → after: `L1798-L1802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1798-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1798-L1802) · [Before (L225-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L225-L240)

```diff
-     function hI(II, LI, eI, AI) {
-       let {
-         tutorial: XI,
-         step: aI,
-         waitForClick: KI = !1,
-         onPrevious: SI
-       } = II;
-       const fI = LI && (0, TI.r)(XI, aI),
-         GI = LI && !BI(XI, aI),
-         yI = KI ? AI : eI;
-       let HI = null;
-       fI ? HI = () => {
-         null === SI || void 0 === SI || SI(), (0, TI.p)(XI, aI)
-       } : GI && (HI = () => {
-         (0, TI.l)(XI)
-       }), (0, uI.p)("popup", null !== yI && void 0 !== yI ? yI : eI, HI, LI && null !== yI, null, fI ? void 0 : "controller:menusSkipTutorial")
+     function jV(VV) {
+       const {
+         removed: GV
+       } = (0, dV.n)();
+       return VV.filter((VV => !GV.has(VV.key)))
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L245-L249` → after: `L1807-L1809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1807-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1807-L1809) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L245-L249)

```diff
-         tutorial: LI,
-         step: eI,
-         text: AI,
-         waitForClick: XI = !1,
-         onPrevious: aI
+         clips: GV,
+         saver: FV,
+         goTo: iV
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L252-L280` → after: `L1812-L1886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1812-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1812-L1886) · [Before (L252-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L252-L280)

```diff
-         t: KI
-       } = (0, yI.C)(), SI = BI(LI, eI);
-       return (0, HI.jsxs)(HI.Fragment, {
-         children: [(0, HI.jsx)("div", {
-           className: "TutorialStepText",
-           children: AI
-         }), (0, HI.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, TI.r)(LI, eI) && (0, HI.jsx)(fI.g, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === aI || void 0 === aI || aI(), (0, TI.p)(LI, eI)
-             },
-             children: KI("tutorial:back")
-           }), !XI && (0, HI.jsx)(fI.f, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: LV,
+         selectedLanguage: jV
+       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
+       return (0, MV.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: GV.map((VV => {
+           const GV = (0, XV.y)(VV.game);
+           return (0, MV.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, MV.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 iV((0, XV.F)(VV.key, VV.game))
+               },
+               ...(0, KV.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L283` → after: `L1889-L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1889-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1889-L1931) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L283)

```diff
-     const zI = 6;
+   },
+   38950: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => gV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(7134),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1979),
+       IV = FV(2019),
+       dV = FV(1863),
+       XV = FV(4480),
+       MV = FV(1649),
+       LV = FV(1444);
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L287-L288` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1935) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L287-L288)

```diff
-         rect: LI,
-         margin: eI
+         platform: GV
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L290-L326` → after: `L1937-L1946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1937-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1937-L1946) · [Before (L290-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L290-L326)

```diff
-       const AI = Math.max(0, LI.top - eI),
-         XI = LI.bottom + eI,
-         aI = Math.max(0, LI.left - eI),
-         KI = LI.right + eI;
-       return (0, HI.jsxs)(HI.Fragment, {
-         children: [(0, HI.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: AI
-           }
-         }), (0, HI.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const FV = "youtube" === GV;
+       return (0, LV.jsxs)("span", {
+         className: iV()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: FV
+         }),
+         children: [FV && (0, LV.jsx)(XV.c, {
+           variant: "white"
+         }), !FV && (0, LV.jsx)(KV.e, {
+           name: jV[GV].icon,
+           kit: "brands"
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L333-L339` → after: `L1953-L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1953-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1953-L1957) · [Before (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L333-L339)

```diff
-         target: LI,
-         placement: eI,
-         boxRef: AI,
-         className: fI,
-         spotlight: uI = !0,
-         spotlightMargin: yI = zI,
-         children: TI
+         platform: GV,
+         link: FV,
+         editable: kV,
+         userContext: iV,
+         onLinksUpdated: XV
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L342-L369` → after: `L1960-L1987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1960-L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1960-L1987) · [Before (L342-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L342-L369)

```diff
-         getArrowProps: vI,
-         getTooltipProps: cI,
-         setTooltipRef: JI,
-         setTriggerRef: BI,
-         update: hI
-       } = (0, SI.e)({
-         placement: eI,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, yI]
-       });
-       (0, aI.useLayoutEffect)((() => {
-         BI(LI)
-       }), [LI, BI]);
- ... (12 more removed lines; see GitHub link above)
+         t: eV
+       } = (0, fV.D)(), gV = jV[GV];
+       if (!FV && !kV) return null;
+ 
+       function YV() {
+         var VV;
+         if (!iV || !XV) return;
+         dV.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: gV.name
+             }
+           },
+           prefixText: lV.n[GV],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L388-L403` → after: `L1990-L2032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1990-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L1990-L2032) · [Before (L388-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L388-L403)

```diff
-       }), [LI, uI]);
-       const CI = (0, aI.useCallback)((II => {
-         JI(II), AI && (AI.current = II)
-       }), [JI, AI]);
-       return (0, KI.createPortal)((0, HI.jsxs)(HI.Fragment, {
-         children: [pI && (0, HI.jsx)(dI, {
-           rect: pI,
-           margin: yI
-         }), (0, HI.jsxs)("div", {
-           ref: CI,
-           ...cI({
-             className: XI()("tooltip-container SmallTextLight TutorialStep", fI)
-           }),
-           children: [TI, (0, HI.jsx)("div", {
-             ...vI({
-               className: "tooltip-arrow"
+       }
+       if (FV) {
+         const VV = `@${FV.handle}`;
+         return (0, LV.jsxs)(MV.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": gV.color
+           },
+           href: FV.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, LV.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L406-L430` → after: `L2035-L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2035-L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2035-L2066) · [Before (L406-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L406-L430)

```diff
-         })]
-       }), (0, GI.h)())
-     }
-     const wI = (0, aI.forwardRef)((function(II, LI) {
-       let {
-         placement: eI = "right",
-         children: AI,
-         ...XI
-       } = II;
-       const KI = JI(XI),
-         SI = (0, aI.useRef)(null),
-         fI = (0, aI.useRef)(null);
-       hI(XI, KI, SI, fI);
-       const [GI, uI] = (0, aI.useState)(null), yI = AI.ref, TI = (0, aI.useCallback)((II => {
-         fI.current = II, uI(II), cI(LI, II), cI(yI, II)
-       }), [LI, yI]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, LV.jsxs)(MV.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": gV.color
+         },
+         ...(0, yV.ib)(),
+         onClick: () => {
+           YV()
+         },
+         children: [(0, LV.jsx)(RV, {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L434` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2070) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L434)

```diff
-     }));
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L437-L440` → after: `L2073-L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2073-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2073-L2083) · [Before (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L437-L440)

```diff
-       const LI = JI(II),
-         eI = (0, aI.useRef)(null);
-       return hI(II, LI, eI, null), LI ? (0, KI.createPortal)((0, HI.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: GV,
+         editable: FV = !1,
+         userContext: kV,
+         onLinksUpdated: iV
+       } = VV;
+       if (!FV && 0 === GV.length) return null;
+       const fV = new Map(GV.map((VV => [VV.platform, VV]))),
+         KV = FV ? lV.l : GV.map((VV => VV.platform));
+       return (0, LV.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L442-L446` → after: `L2085-L2092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2085-L2092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2085-L2092) · [Before (L442-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L442-L446)

```diff
-           ref: eI,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, HI.jsx)(pI, {
-             ...II
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: KV.map((VV => (0, LV.jsx)(eV, {
+             platform: VV,
+             link: fV.get(VV),
+             editable: FV,
+             userContext: kV,
+             onLinksUpdated: iV
+           }, VV)))
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L448` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2094) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L448)

```diff
-       }), (0, GI.h)()) : null
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L451` → after: `L2097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2097) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L451)

```diff
-   12596: (II, LI, eI) => {
+   10151: (VV, GV, FV) => {
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L454-L538` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2101) · [Before (L454-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L454-L538)

```diff
-       h: () => TI,
-       k: () => XI.k,
-       n: () => XI.l,
-       p: () => XI.o,
-       r: () => XI.p
-     });
-     var AI = eI(3084),
-       XI = eI(1543);
-     const aI = II => {
-         const LI = [];
-         let eI = II;
-         for (; eI && eI !== document.body;) {
-           const II = getComputedStyle(eI).zIndex;
-           "auto" !== II && LI.push(Number(II) || 0), eI = eI.parentElement
-         }
-         return LI.reverse()
- ... (69 more removed lines; see GitHub link above)
+       e: () => IV
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L540-L565` → after: `L2103-L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2103-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2103-L2105) · [Before (L540-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L540-L565)

```diff
-     var AI = eI(42);
-     const XI = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       aI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       KI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       SI = aI.filter((II => "docsButton" !== II)),
-       fI = KI.filter((II => "aiHelperButton" !== II)),
-       GI = "codeEditorTutorials",
-       uI = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       yI = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2019),
+       lV = FV(10158);
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L568-L570` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2108) · [Before (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L568-L570)

```diff
-       hI.forEach((II => {
-         II()
-       }))
+       return FV.e(185).then((() => FV(43859)))
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L573-L585` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2112-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2112-L2113) · [Before (L573-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L573-L585)

```diff
-     function zI() {
-       if (!TI) {
-         const II = AI.g.getItem(GI);
-         TI = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof II && null !== II ? II : {}
-         }
-       }
-       return TI
+     function yV(VV, GV, FV) {
+       return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L588-L593` → after: `L2116-L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2116-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2116-L2174) · [Before (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L588-L593)

```diff
-     function dI(II) {
-       const LI = zI();
-       LI[II] || (TI = {
-         ...LI,
-         [II]: !0
-       }, AI.g.setItem(GI, TI))
+     function IV(VV, GV) {
+       var FV;
+       const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
+         userContext: VV,
+         target: GV
+       });
+       LV.current = {
+         userContext: VV,
+         target: GV
+       };
+       const jV = (0, kV.useRef)(0),
+         RV = (0, kV.useCallback)(((VV, GV) => {
+           const FV = () => LV.current.userContext === VV && LV.current.target === GV;
+           if (!FV()) return Promise.resolve(!1);
+           const kV = ++jV.current;
+           return MV(null), iV.e.getFriendsFeed(VV, GV === KV ? null : GV).then((iV => {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L596-L597` → after: `L2184-L2188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2184-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2184-L2188) · [Before (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L596-L597)

```diff
-     function CI(II) {
-       return "docsOverview" === II ? aI : "aiHelperOverview" === II ? KI : HI ? XI[HI] : []
+     function lV(VV, GV, FV) {
+       const kV = {
+         ...VV
+       };
+       return kV[GV] = FV, kV
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L600-L601` → after: `L2191-L2253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2191-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2191-L2253) · [Before (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L600-L601)

```diff
-     function wI(II) {
-       return ("worldCodeButton" !== II || !zI().worldCodeIntroShown) && !BI.has(II)
+     function fV(VV, GV, FV, fV, KV) {
+       const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
+       dV !== GV && (XV(GV), IV(null));
+       const MV = (0, kV.useRef)({}),
+         LV = (0, kV.useRef)(0),
+         jV = (0, kV.useRef)(null),
+         RV = (0, kV.useRef)({}),
+         eV = (0, kV.useRef)(!0);
+       (0, kV.useEffect)((() => (eV.current = !0, () => {
+         eV.current = !1
+       })), []);
+       const gV = (0, kV.useCallback)(((VV, GV, FV) => {
+           IV((kV => {
+             const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
+             return {
+               userContext: VV,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L604-L606` → after: `L2265-L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2265-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2265-L2273) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L604-L606)

```diff
-     function mI(II) {
-       var LI;
-       return (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II ? JI.stepsDone : vI
+     function KV() {
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
+         })
+       }), [VV.key])
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L609-L615` → after: `L2345-L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2345-L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2345-L2352) · [Before (L609-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L609-L615)

```diff
-     function UI(II, LI) {
-       if (! function(II) {
-           return JI ? JI.name === II : "welcome" === II
-         }(II) || !wI(LI) || mI(II).has(LI)) return !1;
-       if (JI) return !0;
-       const eI = uI[LI];
-       return eI ? !zI()[eI] || cI.has(LI) : !zI()[yI[II]]
+     function fV() {
+       const VV = lV.sendCount;
+       return {
+         whenSaved: async () => {
+           const GV = await lV.whenSaved();
+           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
+         }
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L618-L620` → after: `L2355-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2355-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2355-L2362) · [Before (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L618-L620)

```diff
-     function sI(II) {
-       var LI;
-       return null !== (LI = CI(II).find((LI => UI(II, LI)))) && void 0 !== LI ? LI : null
+     function KV(VV, GV) {
+       for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
+       if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
+       else
+         for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
+           Ii: FV,
+           di: iV
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L624-L625` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2385) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L624-L625)

```diff
-       var LI;
-       dI(yI[II]), (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II && (JI = null)
+       return yV[VV]
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L629-L645` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2389) · [Before (L629-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L629-L645)

```diff
-       const LI = (JI ? [JI.name] : ["welcome", "docsOverview"]).find((LI => sI(LI) === II));
-       if (!LI) return;
-       mI(LI).add(II);
-       const eI = uI[II];
-       eI && (dI(eI), JI || cI.add(II)), null === sI(LI) && WI(LI), pI()
-     }
- 
-     function lI(II, LI) {
-       const eI = CI(II),
-         AI = mI(II);
-       for (let XI = eI.indexOf(LI) - 1; XI >= 0; XI--)
-         if (AI.has(eI[XI]) && wI(eI[XI])) return eI[XI];
-       return null
-     }
- 
-     function nI(II, LI) {
- ... (1 more removed lines; see GitHub link above)
+       return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L648-L650` → after: `L2392-L2398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2392-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2392-L2398) · [Before (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L648-L650)

```diff
-     function DI(II, LI) {
-       const eI = lI(II, LI);
-       eI && (mI(II).delete(eI), pI())
+     function XV(VV, GV, FV) {
+       return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
+         retries: 3
+       }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
+         outcome: "failed",
+         failure: dV(VV)
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L654-L657` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2402) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L654-L657)

```diff
-       WI(II), "welcome" === II && CI("welcome").forEach((II => {
-         const LI = uI[II];
-         LI && dI(LI)
-       })), pI()
+       return "outcome" in VV && "failed" === VV.outcome
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L661-L664` → after: `L2406-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2406-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2406-L2409) · [Before (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L661-L664)

```diff
-       JI = {
-         name: II,
-         stepsDone: new Set
-       }, pI()
+       return console.error("Error when trying to get with new name from DB", VV), {
+         outcome: "refused",
+         message: VV
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L666-L668` → after: `L2411-L2416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2411-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2411-L2416) · [Before (L666-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L666-L668)

```diff
- 
-     function NI() {
-       (JI || 0 !== vI.size || 0 !== cI.size) && (JI = null, vI.clear(), cI.clear(), pI())
+     async function jV(VV) {
+       const GV = await XV(VV, "/index/name/random", {});
+       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
+         outcome: "changed",
+         name: GV.name
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L670-L673` → after: `L2418-L2427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2418-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2418-L2427) · [Before (L670-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L670-L673)

```diff
- 
-     function ZI(II, LI) {
-       const eI = LI ? II : HI === II ? null : HI;
-       eI !== HI && (HI = eI, pI())
+     async function RV(VV, GV) {
+       const FV = await XV(VV, "/index/name/update", {
+         name: GV
+       });
+       return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
+         outcome: "taken"
+       } : (VV.setPlayerName(GV), {
+         outcome: "changed",
+         name: GV
+       })
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L677` → after: `L2431-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2431-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2431-L2434) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L677)

```diff
-       BI.has(II) === LI && (LI ? BI.delete(II) : BI.add(II), pI())
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const kV = 1 === GV ? 1 : 10 ** (GV - 1),
+         lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
+       return `${VV.slice(0,iV.k-GV)}${lV}`
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L679-L682` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2436-L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2436-L2446) · [Before (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L679-L682)

```diff
- 
-     function QI(II) {
-       return hI.add(II), () => {
-         hI.delete(II)
+     const gV = [1, 2, 3, 4];
+     async function YV(VV, GV) {
+       const FV = await RV(VV, GV);
+       if ("taken" !== FV.outcome) return FV;
+       for (const kV of gV) {
+         const FV = eV(GV, kV),
+           iV = await RV(VV, FV);
+         if ("taken" !== iV.outcome) return iV
+       }
+       return {
+         outcome: "taken"
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L686` → after: `L2450-L2460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2450-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/180.js#L2450-L2460) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/180.js#L686)

```diff
-   9736: () => {}
+   10145: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV,
+       i: () => iV,
+       m: () => lV
+     });
+     const kV = 50,
+       iV = ["gameAndTime", "gameOnly", "hidden"],
+       lV = ["shown", "hidden"]
+   },
+   10029: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L34` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L4-L67) · [Before (L4-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L4-L34)

```diff
-   9824: (II, LI, eI) => {
-     function AI(II, LI) {
-       return II.active.reduce(((II, LI) => II + LI.cores), LI)
-     }
- 
-     function XI(II, LI, eI) {
-       const XI = LI - II.freeCores;
-       if (XI <= 0) return null;
-       const aI = AI(II, LI);
-       if (II.ownedCores < LI) return {
-         shortBy: XI,
-         kind: "ownTooFew",
-         owned: II.ownedCores,
-         delegated: aI - LI,
-         upgradeTo: aI
-       };
- ... (15 more removed lines; see GitHub link above)
+   39018: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       MetaInventoryTutorial: () => CV
+     });
+     FV(10029);
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(2054),
+       fV = FV(21),
+       KV = FV(12823),
+       yV = FV(1565),
+       IV = FV(1979),
+       dV = FV(1878),
+       XV = FV(39026),
+       MV = FV(1472),
+       LV = FV(6681),
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L36-L61` → after: `L69-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L69-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L69-L179) · [Before (L36-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L36-L61)

```diff
-       fI.sort(((II, LI) => LI.cores - II.cores));
-       const yI = [];
-       let TI = 0,
-         HI = 0;
-       for (const [AI, JI] of fI.entries()) {
-         if (TI >= KI) break;
-         yI.push(JI), TI += JI.cores, HI = AI
-       }
-       const vI = yI[yI.length - 1],
-         cI = fI.findLast(((II, LI) => LI > HI && TI - vI.cores + II.cores >= KI));
-       return void 0 !== cI && (yI[yI.length - 1] = cI), {
-         shortBy: XI,
-         kind: "locked",
-         until: uI,
-         toEnd: yI,
-         upgradeTo: aI
- ... (10 more removed lines; see GitHub link above)
+       return null
+     }
+ 
+     function CV() {
+       var VV;
+       const {
+         t: GV
+       } = (0, yV.D)(), {
+         userContext: FV
+       } = (0, MV.e)(), jV = (0, YV.E)(FV), {
+         pathname: RV
+       } = (0, lV.o)(), {
+         gameState: eV
+       } = (0, fV.l)(["gameState"]), gV = wV(), [CV, UV] = (0, kV.useState)(null), [JV, EV] = (0, kV.useState)(!1), uV = (0, kV.useRef)(null), [rV, ZV] = (0, kV.useState)(mV), WV = null !== (VV = null === jV || void 0 === jV ? void 0 : jV.items[jV.items.length - 1]) && void 0 !==  … [truncated]
+       (0, kV.useEffect)((() => {
+         if (UV(null), EV(!1), !vV) return;
+ ... (95 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L66-L71` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L183-L184) · [Before (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L66-L71)

```diff
-       j: () => aI
-     })
-   },
-   9765: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => QI
+       i: () => qV,
+       k: () => jV
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L73-L94` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L186-L207) · [Before (L73-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L73-L94)

```diff
-     var AI = eI(73),
-       XI = eI(9772),
-       aI = eI(9779),
-       KI = eI(9792),
-       SI = eI(9801),
-       fI = eI(7421),
-       GI = eI(1438),
-       uI = eI(1771),
-       yI = eI(1864),
-       TI = eI(9809),
-       HI = eI(1853),
-       vI = eI(9745),
-       cI = eI(1367),
-       JI = eI(4728),
-       BI = eI(9815),
-       hI = eI(9824),
- ... (6 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(89),
+       KV = FV(1880),
+       yV = FV(1979),
+       IV = FV(1878),
+       dV = FV(1664),
+       XV = FV(1565),
+       MV = FV(39031),
+       LV = FV(1444);
+ 
+     function jV(VV) {
+       const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
+       return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
+         FV((0, MV.r)(VV))
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L98-L100` → after: `L211-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L211-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L211-L249) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L98-L100)

```diff
-         noneSold: LI,
-         startOnCores: eI,
-         loadingLevels: AI
+         tutorial: GV,
+         step: FV,
+         enabled: kV = !0
+       } = VV;
+       const iV = jV(GV);
+       return kV && iV === FV
+     }
+ 
+     function gV(VV, GV) {
+       const FV = (0, MV.u)(VV),
+         kV = FV.indexOf(GV);
+       return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
+     }
+ 
+     function YV(VV, GV, FV, kV) {
+       let {
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L119` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L253-L254) · [Before (L104-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L104-L119)

```diff
-       } = (0, GI.C)(), {
-         plans: aI,
-         loadFailed: SI,
-         retry: fI,
-         purchaseUnderWay: uI,
-         subscribeHeld: TI,
-         notice: HI,
-         subscribePlan: vI
-       } = (0, KI.e)(CI.e);
-       return SI ? (0, mI.jsx)(wI.i, {
-         retry: fI
-       }) : 0 === (null === aI || void 0 === aI ? void 0 : aI.length) ? LI : null === aI && 0 === AI.length ? null === LI ? null : (0, mI.jsx)("div", {
-         className: "MemberCoresPageMessage",
-         children: (0, mI.jsx)(yI.e, {})
-       }) : (0, mI.jsxs)("section", {
-         className: "MemberCoresSection",
+       } = (0, XV.D)(), KV = gV(GV, FV);
+       return (0, LV.jsxs)(LV.Fragment, {
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L121-L138` → after: `L256-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L256-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L256-L325) · [Before (L121-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L121-L138)

```diff
-           className: "MemberCoresNote",
-           children: XI("memberCores:getNote")
-         }), (0, mI.jsx)(wI.e, {
-           plans: aI,
-           loadingLevels: AI,
-           actionLabel: II => XI("payments:subscribe", {
-             price: II
-           }),
-           busy: uI,
-           paymentPending: TI,
-           notice: HI,
-           analyticsClick: {
-             id: "store.buy",
-             value: "memberCores"
-           },
-           startOnCores: eI,
- ... (2 more removed lines; see GitHub link above)
+           className: "TutorialStepText",
+           children: kV
+         }), (0, LV.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
+             },
+             children: fV("tutorial:back")
+           }), !iV && (0, LV.jsx)(yV.d, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, MV.i)(FV)
+             },
+             padDefaultFocus: !0,
+ ... (54 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L153-L156` → after: `L333-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L333-L339) · [Before (L153-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L153-L156)

```diff
-         management: LI,
-         renewalMoves: eI,
-         ownedCores: XI,
-         delegations: SI
+         target: GV,
+         placement: FV,
+         boxRef: kV,
+         className: yV,
+         spotlight: dV = !0,
+         spotlightMargin: XV = oV,
+         children: MV
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L159-L195` → after: `L342-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L342-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L342-L404) · [Before (L159-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L159-L195)

```diff
-         t: fI,
-         selectedLanguage: uI
-       } = (0, GI.C)(), [yI, TI] = (0, AI.useState)(!1), {
-         plans: HI,
-         loadFailed: vI,
-         retry: cI
-       } = (0, KI.e)(CI.e), {
-         subscription: JI,
-         levels: BI,
-         movingTo: hI
-       } = eI, {
-         busy: pI,
-         change: zI
-       } = LI, dI = II => (0, DI.d)(uI.code, II, JI.info.currentPeriodEnd), UI = null === HI ? null : (0, aI.d)(HI, BI), MI = BI.every((II => II < XI)), NI = JI.actions.planChangedToday;
-       return (0, mI.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (21 more removed lines; see GitHub link above)
+         getArrowProps: jV,
+         getTooltipProps: RV,
+         setTooltipRef: eV,
+         setTriggerRef: gV,
+         update: YV
+       } = (0, KV.c)({
+         placement: FV,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, XV]
+       });
+       (0, lV.useLayoutEffect)((() => {
+         gV(GV)
+       }), [GV, gV]);
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L197-L204` → after: `L406-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L406-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L406-L430) · [Before (L197-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L197-L204)

```diff
-         }), !yI && BI.length > 0 && 0 !== (null === UI || void 0 === UI ? void 0 : UI.length) && (0, mI.jsx)(nI.b, {
-           className: "MemberCoresRenewalLink",
-           disabled: pI || NI,
-           onClick: () => {
-             TI(!0)
-           },
-           children: MI ? fI("memberCores:moveDown") : fI("memberCores:changeAtRenewal", {
-             date: dI("memberCores:changeAtRenewal")
+         })]
+       }), (0, IV.n)())
+     }
+     const qV = (0, lV.forwardRef)((function(VV, GV) {
+       let {
+         placement: FV = "right",
+         children: kV,
+         ...iV
+       } = VV;
+       const fV = eV(iV),
+         KV = (0, lV.useRef)(null),
+         yV = (0, lV.useRef)(null);
+       YV(iV, fV, KV, yV);
+       const [IV, dV] = (0, lV.useState)(null), XV = kV.ref, MV = (0, lV.useCallback)((VV => {
+         yV.current = VV, dV(VV), RV(GV, VV), RV(XV, VV)
+       }), [GV, XV]);
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L270-L272` → after: `L434-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L434-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L434-L602) · [Before (L270-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L270-L272)

```diff
-     }
-     var NI = eI(9857),
-       ZI = eI(5527);
+     }));
+ 
+     function AV(VV) {
+       const GV = eV(VV),
+         FV = (0, lV.useRef)(null);
+       return YV(VV, GV, FV, null), GV ? (0, fV.createPortal)((0, LV.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, LV.jsx)("div", {
+           ref: FV,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, LV.jsx)(wV, {
+             ...VV
+           })
+         })
+       }), (0, IV.n)()) : null
+     }
+ ... (153 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L276-L297` → after: `L606-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L606-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L606-L664) · [Before (L276-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L276-L297)

```diff
-       let {
-         whereToLook: eI
-       } = II;
-       const {
-         t: AI
-       } = (0, GI.C)(), XI = null !== (LI = (0, pI.f)()) && void 0 !== LI ? LI : [];
-       return 0 !== XI.length || eI ? (0, mI.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === XI.length && (0, mI.jsx)("div", {
-           className: "MemberCoresNote",
-           children: AI("memberCores:emptyNote")
-         }), XI.length > 0 && (0, mI.jsxs)(mI.Fragment, {
-           children: [(0, mI.jsx)("h2", {
-             className: "MemberCoresSectionTitle",
-             children: AI("memberCores:storePitch")
-           }), (0, mI.jsx)(BI.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV ? eV.stepsDone : jV
+     }
+ 
+     function TV(VV, GV) {
+       if (! function(VV) {
+           return eV ? eV.name === VV : "welcome" === VV
+         }(VV) || !qV(GV) || AV(VV).has(GV)) return !1;
+       if (eV) return !0;
+       const FV = dV[GV];
+       return FV ? !oV()[FV] || RV.has(GV) : !oV()[XV[VV]]
+     }
+ 
+     function cV(VV) {
+       var GV;
+       return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L301-L429` → after: `L668-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L668-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L668-L683) · [Before (L301-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L301-L429)

```diff
-       var II, LI, eI, BI, CI;
-       const {
-         t: wI
-       } = (0, GI.C)(), {
-         isUserContextUpdating: sI
-       } = (0, cI.d)(), {
-         data: WI,
-         failed: FI
-       } = (0, XI.h)(), lI = (0, SI.g)(aI.l, !0), nI = (0, KI.j)(lI), DI = (0, KI.g)(lI), OI = (0, ZI.d)(), QI = (0, vI.d)(null !== (II = null === OI || void 0 === OI ? void 0 : OI.gamePath) && void 0 !== II ? II : null), [iI, VI] = (0, AI.useState)(!1), EI = null !== (LI = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, mI.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: wI("memberCores:noCores")
-         })
-       });
-       return (0, mI.jsxs)("div", {
- ... (113 more removed lines; see GitHub link above)
+       (eV || 0 !== jV.size || 0 !== RV.size) && (eV = null, jV.clear(), RV.clear(), wV())
+     }
+ 
+     function EV(VV, GV) {
+       const FV = GV ? VV : LV === VV ? null : LV;
+       FV !== LV && (LV = FV, wV())
+     }
+ 
+     function uV(VV, GV) {
+       gV.has(VV) === GV && (GV ? gV.delete(VV) : gV.add(VV), wV())
+     }
+ 
+     function rV(VV) {
+       return YV.add(VV), () => {
+         YV.delete(VV)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L432-L500` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/181.js#L686) · [Before (L432-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/181.js#L432-L500)

```diff
-   9850: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => XI
-     });
-     var AI = eI(1438);
- 
-     function XI(II, LI, eI) {
-       const XI = (0, AI.o)(II, LI),
-         aI = eI.map((II => {
-           let {
-             membershipName: LI,
-             game: eI
-           } = II;
-           return null === eI ? LI : (0, AI.y)(XI, "memberCores:membershipInGame", {
-             membership: LI,
-             game: eI.name
- ... (53 more removed lines; see GitHub link above)
+   10029: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L21` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L4-L131) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L4-L21)

```diff
-   38806: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       prefetchStoreOffers: () => SI
-     });
-     var AI = eI(26),
-       XI = eI(4638),
-       aI = eI(2309),
-       KI = eI(9826);
- 
-     function SI(II) {
-       let LI = !1;
-       (0, aI.c)((() => {
-         (0, XI.o)();
-         (LI || void 0 === II ? "landingPage" === AI.e.get("gameState") : II) && (0, KI.d)()
-       })), LI = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10104: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => gV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(2762),
+       KV = FV(167),
+       yV = FV(2076),
+       IV = FV(10066),
+       dV = FV(1565),
+       XV = FV(1863),
+       MV = FV(2043),
+       LV = FV(7988),
+       jV = FV(1979),
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L24-L35` → after: `L134-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L134-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L134-L521) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L24-L35)

```diff
-       f: () => BI,
-       i: () => JI
-     });
-     var AI = eI(73),
-       XI = eI(2665),
-       aI = eI(2629),
-       KI = eI(9772),
-       SI = eI(9779),
-       fI = eI(4638),
-       GI = eI(1905),
-       uI = eI(1374),
-       yI = eI(2660);
+       h: () => oV,
+       l: () => gV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(2762),
+       KV = FV(5106),
+       yV = FV(10068),
+       IV = FV(1565),
+       dV = FV(5038),
+       XV = FV(5068),
+       MV = FV(4260),
+       LV = FV(5337),
+       jV = FV(1979),
+       RV = FV(5339),
+ ... (372 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L39` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L525) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L39)

```diff
-       const AI = null !== (eI = II.settledGames) && void 0 !== eI ? eI : null;
+       const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L62` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L548) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L62)

```diff
-         const eI = null !== (LI = this.fresh()) && void 0 !== LI ? LI : this.start();
+         const FV = null !== (GV = this.fresh()) && void 0 !== GV ? GV : this.start();
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L80` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L566) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L80)

```diff
-     }((async () => await GI.b.makeSocialApiRequest("/social/membercore-games", await uI.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await IV.e.makeSocialApiRequest("/social/membercore-games", await dV.userContextManager.getCurrentUserContext(), {}, {
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L83` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L569) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L83)

```diff
-     })), (async () => (0, SI.f)(await (0, fI.k)(XI.Q))));
+     })), (async () => (0, KV.e)(await (0, yV.i)(iV.J))));
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L91-L92` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L577-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L577-L578) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L91-L92)

```diff
-       } = KI.e.getState();
-       null !== II || LI || KI.e.refreshUnlessFetching()
+       } = fV.b.getState();
+       null !== VV || GV || fV.b.refreshUnlessFetching()
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L105` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L591) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L105)

```diff
-       }), [II, LI]), II ? eI : null
+       }), [VV, GV]), VV ? FV : null
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L134` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L615-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L615-L620) · [Before (L129-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L129-L134)

```diff
-       return null !== (II = null === (LI = cI(!0, !1)) || void 0 === LI ? void 0 : LI.games) && void 0 !== II ? II : null
-     }
-   },
-   9772: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => uI,
+       return null !== (VV = null === (GV = RV(!0, !1)) || void 0 === GV ? void 0 : GV.games) && void 0 !== VV ? VV : null
+     }
+   },
+   10066: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L136-L144` → after: `L622-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L622-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L622-L630) · [Before (L136-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L136-L144)

```diff
-       h: () => yI
-     });
-     var AI = eI(73),
-       XI = eI(4563),
-       aI = eI(1905),
-       KI = eI(2102),
-       SI = eI(1367),
-       fI = eI(1374);
-     class GI extends XI.e {
+       j: () => XV
+     });
+     var kV = FV(76),
+       iV = FV(4722),
+       lV = FV(2019),
+       fV = FV(2223),
+       KV = FV(1472),
+       yV = FV(1475);
+     class IV extends iV.d {
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L146` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L632) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L146)

```diff
-         super("MemberCore delegations", ((II, LI) => aI.b.makeSocialApiRequest("/social/membercores/mine", II, {}, {
+         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L152` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L638) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L152)

```diff
-         return this.watchAccount(), this.refreshOnPush(KI.d, "memberships")
+         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L168` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L654) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L168)

```diff
-         return await aI.b.makeSocialApiRequest(II, await fI.userContextManager.getCurrentUserContext(), LI, {
+         return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L179` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L665) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L179)

```diff
-       } = (0, SI.d)();
+       } = (0, KV.e)();
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L182` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L668) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L182)

```diff
-       return LI.accountId === II.whamm ? LI : {
+       return GV.accountId === VV.whamm ? GV : {
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L192-L194` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L678-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L678-L680) · [Before (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L192-L194)

```diff
-   9779: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => fI,
+   10068: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => yV,
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L196` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L682) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L196)

```diff
-       f: () => KI,
+       e: () => fV,
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L198-L202` → after: `L684-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L684-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L684-L688) · [Before (L198-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L198-L202)

```diff
-       l: () => SI,
-       o: () => aI
-     });
-     var AI = eI(2665),
-       XI = eI(9787);
+       i: () => KV,
+       k: () => lV
+     });
+     var kV = FV(2762),
+       iV = FV(10071);
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L206` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L692) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L206)

```diff
-       return null !== (eI = II.find((II => II.cores >= LI))) && void 0 !== eI ? eI : null
+       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L211-L212` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L697-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L697-L698) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L211-L212)

```diff
-         const LI = (0, AI.M)(II.productId);
-         return null === LI ? (console.warn(`Billing: the MemberCores placement sells ${II.productId}, which is no MemberCore plan`), []) : [{
+         const GV = (0, kV.I)(VV.productId);
+         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L219-L220` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L705-L706) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L219-L220)

```diff
-       entitlementId: AI.F,
-       placementId: AI.Q
+       entitlementId: kV.C,
+       placementId: kV.J
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L225-L226` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L711-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L711-L712) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L225-L226)

```diff
-         const LI = (0, AI.M)(II);
-         return null === LI ? (console.warn(`Billing: a MemberCore subscription can change to ${II}, which is no MemberCore plan`), []) : [LI]
+         const GV = (0, kV.I)(VV);
+         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L237` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L723) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L237)

```diff
-       return II.date.renews ? null !== LI && (AI = (0, XI.c)(eI, LI)) : AI = eI, new Map(AI.map((LI => {
+       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L245` → after: `L731-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L731-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L731-L965) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L245)

```diff
-   9787: (II, LI, eI) => {
+   10076: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => RV,
+       g: () => LV,
+       k: () => MV
+     });
+     var kV = FV(76),
+       iV = FV(2762),
+       lV = FV(5104),
+       fV = FV(2727),
+       KV = FV(10066),
+       yV = FV(10068),
+       IV = FV(5334);
+ 
+     function dV(VV) {
+       return null !== VV && VV.info.store === (0, fV.getBillingStore)()
+ ... (219 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L264` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/182.js#L984) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/182.js#L264)

```diff
-       c: () => AI
+       d: () => kV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   9865: (II, LI, eI) => {
+   38892: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6-L35` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L6-L11) · [Before (L6-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L6-L35)

```diff
-       default: () => lI
-     });
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(748),
-       KI = eI(2532),
-       SI = eI(1315),
-       fI = eI(7421),
-       GI = eI(1438),
-       uI = eI(1771),
-       yI = eI(1864),
-       TI = eI(1921),
-       HI = eI(1853),
-       vI = eI(6855),
-       cI = eI(1367),
-       JI = eI(1309),
- ... (14 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => KV
+     });
+     var kV = FV(21),
+       iV = FV(4801),
+       lV = FV(2444),
+       fV = FV(10102);
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L38-L41` → after: `L14-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L14-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L14-L87) · [Before (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L38-L41)

```diff
-       let {
-         hidden: LI,
-         setHidden: eI
-       } = II;
+       let GV = !1;
+       (0, lV.d)((() => {
+         (0, iV.l)();
+         (GV || void 0 === VV ? "landingPage" === kV.e.get("gameState") : VV) && (0, fV.d)()
+       })), GV = !0
+     }
+   },
+   10102: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => jV,
+       e: () => gV,
+       h: () => eV
+     });
+     var kV = FV(76),
+       iV = FV(2762),
+       lV = FV(2727),
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L43-L47` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L89-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L89-L97) · [Before (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L43-L47)

```diff
-         t: XI
-       } = (0, GI.C)(), [aI, KI] = (0, AI.useState)(!1), SI = (0, AI.useRef)(null), fI = (0, AI.useRef)(null), yI = (0, AI.useCallback)((() => {
-         KI(!1)
-       }), []);
-       (0, zI.b)(SI, yI), (0, hI.p)("popup", fI, yI, aI), (0, AI.useEffect)((() => {
+         data: VV,
+         failed: GV
+       } = fV.b.getState();
+       null !== VV || GV || fV.b.refreshUnlessFetching()
+     }
+ 
+     function RV(VV, GV) {
+       const [FV, iV] = (0, kV.useState)((() => VV ? LV.peek(GV) : null));
+       return (0, kV.useEffect)((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L49-L50` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L99-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L99-L163) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L49-L50)

```diff
-         const II = II => {
-           "Escape" === II.key && (II.stopPropagation(), yI())
+         let FV = !1;
+         return LV.load(GV).then((VV => {
+           FV || iV(VV)
+         })), () => {
+           FV = !0
+         }
+       }), [VV, GV]), VV ? FV : null
+     }
+ 
+     function eV() {
+       let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const GV = (0, lV.useMemberCorePlansSold)(),
+         FV = RV(VV && GV, !0);
+       return (0, kV.useMemo)((() => null === FV ? null : function(VV, GV) {
+         const [FV] = GV;
+         return void 0 === FV ? null : {
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L52-L112` → after: `L165-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L165-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L165-L174) · [Before (L52-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L52-L112)

```diff
-         return window.addEventListener("keydown", II, !0), () => {
-           window.removeEventListener("keydown", II, !0)
-         }
-       }), [aI, yI]);
-       return (0, CI.jsxs)("div", {
-         ref: SI,
-         className: "FriendsFeedFilter",
-         onClick: II => {
-           II.target === II.currentTarget && KI(!aI)
-         },
-         children: [(0, CI.jsxs)(HI.f, {
-           className: "FriendsFeedFilterButton",
-           ariaExpanded: aI,
-           onClick: () => {
-             KI(!aI)
-           },
- ... (45 more removed lines; see GitHub link above)
+         await this.send("/social/membercores/end-lock-now", GV), this.refresh()
+       }
+       async send(VV, GV) {
+         return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
+           retries: 0,
+           minTimeout: 3e3
+         })
+       }
+     }
+     const dV = new IV;
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L116-L217` → after: `L178-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L178-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L178-L194) · [Before (L116-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L116-L217)

```diff
-         t: II
-       } = (0, GI.C)(), LI = (0, TI.useNavigatePreserveSearch)(), eI = (0, XI.r)(), {
-         userContext: JI,
-         isUserContextUpdating: BI
-       } = (0, cI.d)(), {
-         feed: hI,
-         answer: pI,
-         refetch: zI
-       } = (0, sI.h)(JI, BI ? null : sI.f), [dI, wI] = (0, AI.useState)(WI);
-       (0, AI.useEffect)((() => {
-         KI.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), SI.h.close({
-           gameState: "landingPage"
-         })
-       }), [eI.key]);
- ... (86 more removed lines; see GitHub link above)
+         userContext: VV
+       } = (0, KV.e)();
+       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
+       const GV = (0, iV.i)(dV, !0);
+       return GV.accountId === VV.whamm ? GV : {
+         ...GV,
+         data: null
+       }
+     }
+ 
+     function MV(VV, GV) {
+       return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
+     }
+   },
+   10068: (VV, GV, FV) => {
+     FV.d(GV, {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L221-L228` → after: `L199-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L199-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L199-L217) · [Before (L221-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L221-L228)

```diff
-       k: () => fI,
-       m: () => SI,
-       n: () => pI,
-       q: () => hI,
-       s: () => TI
-     });
-     var AI = eI(9876),
-       XI = eI(441);
+       k: () => lV
+     });
+     var kV = FV(2762),
+       iV = FV(10071);
+ 
+     function lV(VV, GV) {
+       var FV;
+       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
+     }
+ 
+     function fV(VV) {
+       return VV.flatMap((VV => {
+         const GV = (0, kV.I)(VV.productId);
+         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
+           cores: GV,
+           pkg: VV
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L230-L261` → after: `L219-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L219-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L219-L250) · [Before (L230-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L230-L261)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
-       },
-       KI = 3;
- 
-     function SI(II, LI, eI, AI) {
-       const XI = eI ? II : II.slice(0, AI);
-       return {
-         listed: XI,
-         more: Math.max(0, LI - XI.length),
-         canOpen: XI.length < II.length
-       }
-     }
- ... (16 more removed lines; see GitHub link above)
+       entitlementId: kV.C,
+       placementId: kV.J
+     };
+ 
+     function yV(VV) {
+       return VV.flatMap((VV => {
+         const GV = (0, kV.I)(VV);
+         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
+       }))
+     }
+ 
+     function IV(VV, GV) {
+       return VV.filter((VV => GV.includes(VV.cores)))
+     }
+ 
+     function dV(VV, GV, FV) {
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L263-L482` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L252-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L252-L259) · [Before (L263-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L263-L482)

```diff
-         }
-         case "achievements": {
-           const II = LI.ffKeys.map(AI.achievementTitle).find((II => null !== II));
-           if (II) {
-             const eI = LI.ffCount - 1;
-             return eI > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: II,
-                 count: eI
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: II
- ... (204 more removed lines; see GitHub link above)
+           of VV) GV += FV;
+         return GV
+       }(VV);
+       const kV = [],
+         iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
+       for (const lV of iV) {
+         if (FV <= GV) break;
+         kV.push(lV), FV -= lV.cores
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L615-L699` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/183.js#L265) · [Before (L615-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/183.js#L615-L699)

```diff
-     });
-     var AI = eI(73),
-       XI = eI(1736);
- 
-     function aI(II, LI, eI) {
-       const AI = {
-         ...II
-       };
-       return AI[LI] = eI, AI
-     }
- 
-     function KI(II, LI, eI, KI, SI) {
-       const [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(LI);
-       uI !== LI && (yI(LI), GI(null));
-       const TI = (0, AI.useRef)({}),
-         HI = (0, AI.useRef)(0),
- ... (69 more removed lines; see GitHub link above)
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L4)

```diff
-   43807: (II, LI, eI) => {
+   10131: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L10-L11` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L8-L21) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L10-L11)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(797),
+       fV = FV(2645),
+       KV = FV(1422),
+       yV = FV(7623),
+       IV = FV(1565),
+       dV = FV(1897),
+       XV = FV(1988),
+       MV = FV(2043),
+       LV = FV(1979),
+       jV = FV(7053),
+       RV = FV(1472),
+       eV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L13-L35` → after: `L23-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L23-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L23-L35) · [Before (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L13-L35)

```diff
-       KI = eI(441),
-       SI = eI(748),
-       fI = eI(4340),
-       GI = eI(1957),
-       uI = eI(1438),
-       yI = eI(5036),
-       TI = eI(1533),
-       HI = eI(4081),
-       vI = eI(2896),
-       cI = eI(1921),
-       JI = eI(1771),
-       BI = eI(1360),
-       hI = eI(9871),
-       pI = eI(3030);
-     var zI = eI(7437),
-       dI = eI(1336);
- ... (7 more removed lines; see GitHub link above)
+       YV = FV(1664),
+       wV = FV(1649),
+       oV = FV(2941),
+       OV = FV(10137),
+       tV = FV(1444);
+     const qV = {
+         played: "friendsFeed:filterPlayed",
+         achievements: "friendsFeed:filterAchievements",
+         published: "friendsFeed:filterPublished",
+         streakMilestone: "friendsFeed:filterStreakMilestone",
+         streakLost: "friendsFeed:filterStreakLost"
+       },
+       AV = Object.keys(qV);
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L39-L64` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L39-L40) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L39-L64)

```diff
-         entry: LI,
-         achievements: eI,
-         listed: AI
-       } = II;
-       const XI = AI ? void 0 : UI(LI, eI)[0],
-         aI = void 0 !== XI && !0 === (null === eI || void 0 === eI ? void 0 : eI.hasFriendsFeedAchievementIcon(XI)) ? XI : void 0;
-       if (void 0 !== aI && eI) return (0, dI.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, dI.jsx)(eI.FriendsFeedAchievementIcon, {
-           achievementKey: aI
-         })
-       });
-       const KI = "played" === LI.ffKind && null !== LI.ffMinutes ? "stopwatch" : hI.h[LI.ffKind];
-       return (0, dI.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${LI.ffKind}`,
-         children: (0, dI.jsx)(JI.d, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: GV,
+         setHidden: FV
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L68-L98` → after: `L44-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L44-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L44-L98) · [Before (L68-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L68-L98)

```diff
-       } = (0, uI.C)(), [KI, SI] = (0, AI.useState)(!1), fI = (0, AI.useRef)(null), GI = UI(LI, eI);
-       if ((0, AI.useEffect)((() => {
-           var II;
-           KI && (null === (II = fI.current) || void 0 === II || II.focus())
-         }), [KI]), "achievements" !== LI.ffKind || !eI || 0 === GI.length) return null;
-       if (1 === GI.length) return (0, dI.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: eI.getFriendsFeedAchievementDescription(GI[0])
-       });
-       const yI = XI ? GI.slice(1) : GI,
-         TI = GI.length - yI.length,
-         HI = XI ? 1 / 0 : hI.d,
-         {
-           listed: vI,
-           more: cI,
-           canOpen: BI
- ... (15 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), [lV, fV] = (0, kV.useState)(!1), KV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null), XV = (0, kV.useCallback)((() => {
+         fV(!1)
+       }), []);
+       (0, oV.e)(KV, XV), (0, YV.v)("popup", yV, XV, lV), (0, kV.useEffect)((() => {
+         if (!lV) return;
+         const VV = VV => {
+           "Escape" === VV.key && (VV.stopPropagation(), XV())
+         };
+         return window.addEventListener("keydown", VV, !0), () => {
+           window.removeEventListener("keydown", VV, !0)
+         }
+       }), [lV, XV]);
+       return (0, tV.jsxs)("div", {
+         ref: KV,
+         className: "FriendsFeedFilter",
+         onClick: VV => {
+ ... (39 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L100-L108` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L100-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L100-L102) · [Before (L100-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L100-L108)

```diff
-             }), (0, dI.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, dI.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: eI.getFriendsFeedAchievementTitle(II)
-               }), (0, dI.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: eI.getFriendsFeedAchievementDescription(II)
-               })]
+             }), (0, tV.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: iV(qV[VV])
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L110-L124` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L104) · [Before (L110-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L110-L124)

```diff
-           }, II)
-         })), cI > 0 && (0, dI.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: BI ? (0, dI.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               SI(!0)
-             },
-             children: aI("friendsFeed:andMore", {
-               count: cI
-             })
-           }) : aI("friendsFeed:andMore", {
-             count: cI
-           })
+           }, VV)))
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L128-L137` → after: `L108-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L108-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L108-L114) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L128-L137)

```diff
-     const FI = (0, AI.memo)((function(II) {
-       let {
-         entry: LI,
-         player: eI,
-         isYou: XI,
-         names: aI,
-         nowMs: SI,
-         achievements: fI,
-         expanded: GI
-       } = II;
+     var cV = FV(10151);
+     const pV = new Set,
+       aV = (0, kV.lazy)((() => (0, cV.c)().then((VV => ({
+         default: VV.FriendsFeedList
+       })))));
+ 
+     function BV() {
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L139-L181` → after: `L116-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L116-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L116-L152) · [Before (L139-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L139-L181)

```diff
-         t: yI,
-         selectedLanguage: TI
-       } = (0, uI.C)(), HI = UI(LI, fI).length, vI = GI && HI >= 2, [cI, JI] = (0, AI.useState)(!1), BI = !vI && HI >= 2, pI = (0, hI.k)(yI, LI, XI, vI ? function(II) {
-         return {
-           ...II,
-           achievementTitle: () => null
-         }
-       }(aI) : aI), zI = "homePage:profileTimeAgo", CI = "streakMilestone" === LI.ffKind || "streakLost" === LI.ffKind ? null : yI(zI, {
-         time: (0, KI.Y)((0, uI.o)(TI.code, zI), LI.ffAt, SI)
-       });
-       return (0, dI.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, dI.jsx)(lI, {
-           player: eI,
-           isYou: XI
-         }), (0, dI.jsx)(sI, {
- ... (27 more removed lines; see GitHub link above)
+         t: VV
+       } = (0, IV.D)(), GV = (0, MV.useNavigatePreserveSearch)(), FV = (0, iV.o)(), {
+         userContext: eV,
+         isUserContextUpdating: gV
+       } = (0, RV.e)(), {
+         feed: YV,
+         answer: wV,
+         refetch: oV
+       } = (0, cV.e)(eV, gV ? null : cV.d), [OV, qV] = (0, kV.useState)(pV);
+       (0, kV.useEffect)((() => {
+         fV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), KV.f.close({
+           gameState: "landingPage"
+         })
+       }), [FV.key]);
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L183-L196` → after: `L154-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L154-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L154-L190) · [Before (L183-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L183-L196)

```diff
-             return "player" === II.ffSlot ? (0, dI.jsx)(nI, {
-               player: eI,
-               isYou: XI
-             }, LI) : (0, dI.jsx)(DI, {
-               game: pI.game
-             }, LI)
-           }))
-         }), null !== CI && (0, dI.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: CI
-         }), (GI || BI && cI) && (0, dI.jsx)(WI, {
-           entry: LI,
-           achievements: fI,
-           beyondNamed: !GI
+           })
+         }), (0, tV.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, tV.jsx)(LV.c, {
+             onClick: aV,
+             children: VV("general:back")
+           })
+         }), (0, tV.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, tV.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, tV.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: VV("friendsFeed:title")
+             }), YV && YV.entries.length > 0 && (0, tV.jsx)(TV, {
+               hidden: OV,
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L227-L228` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L197-L198) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L227-L228)

```diff
-         player: LI,
-         isYou: eI
+         feed: GV,
+         hiddenKinds: FV
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L232-L242` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L202-L212) · [Before (L232-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L232-L242)

```diff
-       } = (0, uI.C)();
-       return eI || !LI ? (0, dI.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: eI ? AI("friendsFeed:you") : "?"
-       }) : (0, dI.jsx)(cI.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, SI.h)({
-           urlId: LI.ffUrlId,
-           name: LI.ffName
-         }),
-         children: LI.ffName
+       } = (0, IV.D)(), lV = (0, kV.useMemo)((() => (0, OV.u)(GV.entries)), [GV]), fV = (0, kV.useMemo)((() => lV.filter((VV => !FV.has(VV.ffKind)))), [lV, FV]);
+       return 0 === fV.length ? (0, tV.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: iV("friendsFeed:filteredEmpty")
+       }) : (0, tV.jsx)(kV.Suspense, {
+         fallback: (0, tV.jsx)(XV.c, {}),
+         children: (0, tV.jsx)(aV, {
+           feed: GV,
+           entries: fV,
+           expanded: !0
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L366` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L216) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L366)

```diff
-   9871: (II, LI, eI) => {
+   10137: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L368-L372` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L218-L220) · [Before (L368-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L368-L372)

```diff
-       d: () => KI,
-       h: () => aI,
-       i: () => zI,
-       k: () => fI,
-       m: () => SI,
+       b: () => fV,
+       f: () => lV,
+       j: () => oV,
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L374-L375` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L222-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L222-L225) · [Before (L374-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L374-L375)

```diff
-       q: () => hI,
-       s: () => TI
+       p: () => KV,
+       r: () => wV,
+       u: () => YV,
+       y: () => MV
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L377-L378` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L227-L228) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L377-L378)

```diff
-     var AI = eI(9876),
-       XI = eI(441);
+     var kV = FV(10145),
+       iV = FV(169);
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L389` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L239) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L389)

```diff
-       const XI = eI ? II : II.slice(0, AI);
+       const iV = FV ? VV : VV.slice(0, kV);
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L457` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L307) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L457)

```diff
-               return (null !== (eI = LI.minutes) && void 0 !== eI ? eI : -1) - (null !== (AI = II.minutes) && void 0 !== AI ? AI : -1)
+               return (null !== (FV = GV.minutes) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.minutes) && void 0 !== kV ? kV : -1)
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L459` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L309) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L459)

```diff
-           }((null !== (XI = LI.ffPlays) && void 0 !== XI ? XI : [LI]).map((LI => ({
+           }((null !== (iV = GV.ffPlays) && void 0 !== iV ? iV : [GV]).map((GV => ({
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L515` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L365) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L515)

```diff
-       return "ffGame" in AI ? null !== (XI = eI.bloxdGame(AI.ffGame)) && void 0 !== XI ? XI : {
+       return "ffGame" in kV ? null !== (iV = FV.bloxdGame(kV.ffGame)) && void 0 !== iV ? iV : {
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L543-L546` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L393-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L393-L396) · [Before (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L543-L546)

```diff
-         player: `${uI}player${uI}`,
-         game: `${uI}game${uI}`,
-         games: `${uI}games${uI}`,
-         more: `${uI}more${uI}`
+         player: `${dV}player${dV}`,
+         game: `${dV}game${dV}`,
+         games: `${dV}games${dV}`,
+         more: `${dV}more${dV}`
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L557` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L407) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L557)

```diff
-               game: `${uI}game${uI}`,
+               game: `${dV}game${dV}`,
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L559` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L409) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L559)

```diff
-             })).map((II => "ffText" in II ? II : {
+             })).map((VV => "ffText" in VV ? VV : {
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L564` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L414) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L564)

```diff
-         }(II, null !== (AI = LI.games) && void 0 !== AI ? AI : []) : [{
+         }(VV, null !== (kV = GV.games) && void 0 !== kV ? kV : []) : [{
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L578` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L428) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L578)

```diff
-       return "ffGame" in LI || null !== LI.ffSchematicId ? "ffGame" in LI ? `g${LI.ffGame}` : `c${LI.ffSchematicId}` : null
+       return "ffGame" in GV || null !== GV.ffSchematicId ? "ffGame" in GV ? `g${GV.ffGame}` : `c${GV.ffSchematicId}` : null
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L584` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L434) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L584)

```diff
-           return `${II.ffPlayer}|played|${HI(II.ffAt)}`;
+           return `${VV.ffPlayer}|played|${LV(VV.ffAt)}`;
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L586` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L436) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L586)

```diff
-           return `${II.ffPlayer}|achievements|${HI(II.ffAt)}`;
+           return `${VV.ffPlayer}|achievements|${LV(VV.ffAt)}`;
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L594` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L444) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L594)

```diff
-       return (null !== (eI = LI.ffMinutes) && void 0 !== eI ? eI : -1) - (null !== (AI = II.ffMinutes) && void 0 !== AI ? AI : -1) || LI.ffAt - II.ffAt
+       return (null !== (FV = GV.ffMinutes) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.ffMinutes) && void 0 !== kV ? kV : -1) || GV.ffAt - VV.ffAt
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L613` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L463) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L613)

```diff
-         }(null !== eI && void 0 !== eI ? eI : [AI], LI), aI = Math.max(II.ffAt, LI.ffAt);
+         }(null !== FV && void 0 !== FV ? FV : [kV], GV), lV = Math.max(VV.ffAt, GV.ffAt);
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L626` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/184.js#L476) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/184.js#L626)

```diff
-         const eI = Array.from(new Set([...II.ffKeys, ...LI.ffKeys])).slice(0, AI.d);
+         const FV = Array.from(new Set([...VV.ffKeys, ...GV.ffKeys])).slice(0, kV.e);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   9890: (II, LI, eI) => {
+   43859: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L27` → after: `L10-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L10-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L10-L65) · [Before (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L8-L27)

```diff
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(2532),
-       KI = eI(1315),
-       SI = eI(1438),
-       fI = eI(1771),
-       GI = eI(1864),
-       uI = eI(1921),
-       yI = eI(1853),
-       TI = eI(1367),
-       HI = eI(4826),
-       vI = eI(9892),
-       cI = eI(10004),
-       JI = eI(7446),
-       BI = eI(10009),
-       hI = eI(9994),
- ... (4 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(169),
+       KV = FV(797),
+       yV = FV(4503),
+       IV = FV(2076),
+       dV = FV(1565),
+       XV = FV(5171),
+       MV = FV(1649),
+       LV = FV(4254),
+       jV = FV(2991),
+       RV = FV(2043),
+       eV = FV(1897),
+       gV = FV(1463),
+       YV = FV(10137),
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L30-L54` → after: `L68-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L68-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L68-L123) · [Before (L30-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L30-L54)

```diff
-       } = (0, SI.C)(), eI = (0, uI.useNavigatePreserveSearch)(), zI = (0, XI.r)(), {
-         urlId: dI = ""
-       } = (0, XI.z)(), {
-         userContext: CI,
-         isUserContextUpdating: wI
-       } = (0, TI.d)(), [mI, UI] = (0, AI.useState)({
-         status: "loading"
-       }), [sI, WI] = (0, AI.useState)(0), [FI] = (0, AI.useState)(Date.now);
-       (0, AI.useEffect)((() => {
-         aI.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KI.h.close({
-           gameState: "landingPage"
-         })
-       }), [zI.key]), (0, AI.useEffect)((() => {
-         if (wI) return;
- ... (9 more removed lines; see GitHub link above)
+       } = (0, dV.D)(), [fV, KV] = (0, kV.useState)(!1), yV = (0, kV.useRef)(null), IV = TV(GV, FV);
+       if ((0, kV.useEffect)((() => {
+           var VV;
+           fV && (null === (VV = yV.current) || void 0 === VV || VV.focus())
+         }), [fV]), "achievements" !== GV.ffKind || !FV || 0 === IV.length) return null;
+       if (1 === IV.length) return (0, OV.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: FV.getFriendsFeedAchievementDescription(IV[0])
+       });
+       const XV = iV ? IV.slice(1) : IV,
+         MV = IV.length - XV.length,
+         LV = iV ? 1 / 0 : YV.b,
+         {
+           listed: jV,
+           more: RV,
+           canOpen: gV
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L56-L61` → after: `L125-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L125-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L125-L144) · [Before (L56-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L56-L61)

```diff
-         }), (LI => {
-           console.warn("Failed to load the profile of a Match history page", LI), II || UI({
-             status: "failed"
-           })
-         })), () => {
-           II = !0
+         })]
+       })
+     }
+     const aV = (0, kV.memo)((function(VV) {
+       let {
+         entry: GV,
+         player: FV,
+         isYou: iV,
+         names: lV,
+         nowMs: KV,
+         achievements: yV,
+         expanded: IV
+       } = VV;
+       const {
+         t: XV,
+         selectedLanguage: MV
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L63-L126` → after: `L146-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L146-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L146-L211) · [Before (L63-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L63-L126)

```diff
-       }), [dI, CI, wI, sI]);
-       const lI = "loaded" !== mI.status || wI ? null : mI.profile,
-         nI = null !== (II = null === lI || void 0 === lI ? void 0 : lI.player.name) && void 0 !== II ? II : null,
-         DI = null !== nI && CI.getPlayerName().toLowerCase() === nI.toLowerCase(),
-         OI = (0, AI.useMemo)((() => null === nI ? null : (0, BI.d)(CI, {
-           urlId: dI
-         }, DI)), [nI, dI, CI, DI]),
-         MI = (0, JI.e)(zI.pathname);
-       return (0, pI.jsxs)(cI.h, {
-         title: LI("matchHistory:title"),
-         owner: null === nI || DI ? null : nI,
-         goBack: () => {
-           const II = (0, uI.getPreviousLocation)();
-           wI ? (0, uI.navigateToHomePage)() : null === II || II.startsWith("/play") ? eI(MI) : eI(-1)
-         },
-         children: ["failed" === mI.status && (0, pI.jsxs)(cI.e, {
- ... (48 more removed lines; see GitHub link above)
+       }(lV) : lV), oV = "homePage:profileTimeAgo", tV = "streakMilestone" === GV.ffKind || "streakLost" === GV.ffKind ? null : XV(oV, {
+         time: (0, fV.R)((0, dV.p)(MV.code, oV), GV.ffAt, KV)
+       });
+       return (0, OV.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, OV.jsx)(BV, {
+           player: FV,
+           isYou: iV
+         }), (0, OV.jsx)(cV, {
+           entry: GV,
+           achievements: yV,
+           listed: jV
+         }), (0, OV.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, YV.y)(XV, wV).map(((VV, GV) => {
+             if ("ffText" in VV) return (0, OV.jsx)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L131-L139` → after: `L232-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L232-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L232-L410) · [Before (L131-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L131-L139)

```diff
-       } = (0, XI.C)();
-       return (0, KI.e)(fI), (0, SI.jsxs)("div", {
-         className: "MatchListPage",
-         children: [(0, SI.jsx)("div", {
-           className: "MatchListPageBackground",
-           children: (0, SI.jsx)("div", {
-             className: "MatchListPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${AI})`
+       } = (0, dV.D)();
+       return FV || !GV ? (0, OV.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: FV ? kV("friendsFeed:you") : "?"
+       }) : (0, OV.jsx)(RV.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, KV.h)({
+           urlId: GV.ffUrlId,
+           name: GV.ffName
+         }),
+         children: GV.ffName
+       })
+     }
+ 
+     function DV(VV) {
+       let {
+ ... (163 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L141-L167` → after: `L412-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L412-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/185.js#L412-L678) · [Before (L141-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/185.js#L141-L167)

```diff
-           })
-         }), (0, SI.jsx)("div", {
-           className: "MatchListPageHeader",
-           children: (0, SI.jsx)(aI.e, {
-             onClick: fI,
-             children: uI("general:back")
-           })
-         }), (0, SI.jsxs)("div", {
-           className: "MatchListPageBody",
-           children: [(0, SI.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [LI, null !== eI && (0, SI.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: eI
-             })]
-           }), GI]
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+         case "achievements": {
+           const VV = GV.ffKeys.map(kV.achievementTitle).find((VV => null !== VV));
+           if (VV) {
+             const FV = GV.ffCount - 1;
+             return FV > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: VV,
+                 count: FV
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (251 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L4-L7)

```diff
-   9892: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => WI,
-       d: () => FI
+   10165: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => oV
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L9-L24` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L8-L24) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L9-L24)

```diff
-     eI(9900);
-     var AI = eI(73),
-       XI = eI(1438),
-       aI = eI(1736),
-       KI = eI(1559),
-       SI = eI(1309),
-       fI = eI.n(SI),
-       GI = eI(1853),
-       uI = eI(1771),
-       yI = eI(1864),
-       TI = eI(9903),
-       HI = eI(9928),
-       vI = eI(9974),
-       cI = eI(9979),
-       JI = eI(1745),
-       BI = eI(1336);
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(2645),
+       fV = FV(1422),
+       KV = FV(1565),
+       yV = FV(1897),
+       IV = FV(1988),
+       dV = FV(2043),
+       XV = FV(1979),
+       MV = FV(1472),
+       LV = FV(4987),
+       jV = FV(10169),
+       RV = FV(10269),
+       eV = FV(7641),
+       gV = FV(10278),
+       YV = FV(10254),
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L26-L29` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L26-L27) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L26-L29)

```diff
-     function hI(II) {
-       let {
-         className: LI
-       } = II;
+     function oV() {
+       var VV;
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L32-L44` → after: `L30-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L30-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L30-L42) · [Before (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L32-L44)

```diff
-       } = (0, XI.C)();
-       return (0, BI.jsx)(JI.c, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, BI.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: eI("matchHistory:potgMeaning")
-         }),
-         children: (0, BI.jsx)("button", {
-           type: "button",
-           className: fI()("PotgTerm", LI),
-           "aria-label": eI("matchHistory:potgMeaning"),
-           children: eI("matchHistory:potg")
+       } = (0, KV.D)(), FV = (0, dV.useNavigatePreserveSearch)(), oV = (0, iV.o)(), {
+         urlId: OV = ""
+       } = (0, iV.r)(), {
+         userContext: tV,
+         isUserContextUpdating: qV
+       } = (0, MV.e)(), [AV, TV] = (0, kV.useState)({
+         status: "loading"
+       }), [cV, pV] = (0, kV.useState)(0), [aV] = (0, kV.useState)(Date.now);
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L46-L91` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L44-L45) · [Before (L46-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L46-L91)

```diff
-       })
-     }
-     var pI = eI(9985);
- 
-     function zI(II) {
-       let {
-         save: LI,
-         game: eI,
-         className: AI
-       } = II;
-       const {
-         t: aI
-       } = (0, XI.C)(), {
-         view: KI
-       } = LI;
-       return (0, BI.jsxs)(GI.g, {
- ... (30 more removed lines; see GitHub link above)
+       }), [oV.key]), (0, kV.useEffect)((() => {
+         if (qV) return;
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L95` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L49-L51) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L95)

```diff
-         }), LI.getReport(eI).then((LI => {
+         }), LV.e.get(tV, {
+           urlId: OV
+         }).then((GV => {
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L98` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L54) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L98)

```diff
-             view: LI
+             profile: GV
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L101-L102` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L57-L58) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L101-L102)

```diff
-           II || TI({
-             status: (0, vI.p)(LI) ? "gone" : "failed"
+           console.warn("Failed to load the profile of a Match history page", GV), VV || TV({
+             status: "failed"
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L107-L117` → after: `L63-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L63-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L63-L83) · [Before (L107-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L107-L117)

```diff
-       }), [LI, eI, HI]), (0, BI.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === uI.status && (0, BI.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, BI.jsx)(yI.e, {})
-         }), "gone" === uI.status && (0, BI.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: fI("matchHistory:matchGone")
-         }), "failed" === uI.status && (0, BI.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [fI("matchHistory:reportFailed"), (0, BI.jsx)(GI.g, {
+       }), [OV, tV, qV, cV]);
+       const BV = "loaded" !== AV.status || qV ? null : AV.profile,
+         mV = null !== (VV = null === BV || void 0 === BV ? void 0 : BV.player.name) && void 0 !== VV ? VV : null,
+         DV = null !== mV && tV.getPlayerName().toLowerCase() === mV.toLowerCase(),
+         CV = (0, kV.useMemo)((() => null === mV ? null : (0, gV.b)(tV, {
+           urlId: OV
+         }, DV)), [mV, OV, tV, DV]),
+         UV = (0, eV.j)(oV.pathname);
+       return (0, wV.jsxs)(RV.e, {
+         title: GV("matchHistory:title"),
+         owner: null === mV || DV ? null : mV,
+         goBack: () => {
+           const VV = (0, dV.getPreviousLocation)();
+           qV ? (0, dV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? FV(UV) : FV(-1)
+         },
+         children: ["failed" === AV.status && (0, wV.jsxs)(RV.b, {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L121` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L87) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L121)

```diff
-             children: fI("matchHistory:tryAgain")
+             children: GV("general:tryAgain")
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L123-L125` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L89-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L89-L93) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L123-L125)

```diff
-         }), "loaded" === uI.status && (0, BI.jsx)(CI, {
-           view: uI.view,
-           entry: aI,
+         }), "failed" !== AV.status && (null === mV || null === CV) && (0, wV.jsx)(RV.b, {
+           children: (0, wV.jsx)(IV.c, {})
+         }), null !== mV && null !== CV && (0, wV.jsx)(YV.c, {
+           texts: (0, jV.d)(GV, mV, DV),
+           source: CV,
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L127-L129` → after: `L95-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L95-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L95-L107) · [Before (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L127-L129)

```diff
-           goTo: SI,
-           saver: LI.saver
-         })]
+           onOpen: VV => {
+             null !== mV && null !== CV && (0, jV.h)({
+               name: mV,
+               isOwnProfile: DV,
+               source: CV,
+               start: {
+                 kind: "match",
+                 entry: VV
+               },
+               goTo: FV
+             })
+           }
+         }, `${OV}:${String(DV)}`)]
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L136-L140` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L124-L127) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L136-L140)

```diff
-         view: eI,
-         entry: aI,
-         now: KI,
-         goTo: SI,
-         saver: yI
+         title: GV,
+         owner: FV,
+         goBack: yV,
+         children: IV
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L143-L160` → after: `L130-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L130-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L130-L153) · [Before (L143-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L143-L160)

```diff
-         t: JI,
-         selectedLanguage: pI
-       } = (0, XI.C)(), zI = (0, AI.useMemo)((() => (0, vI.j)(eI)), [eI]), [dI, CI] = (0, AI.useState)(!1), [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(null), FI = (0, vI.C)(eI.key, null !== (LI = null === aI || void 0 === aI ? void 0 : aI.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, vI.c)(eI.lengthMs)].join(" \xb7 "), NI = zI.advanced.length > 0, ZI = (0, vI.v)(eI), jI = (0, vI.s)(eI) ? GI.k : GI.g, QI = II => {
-         nI ? UI(!0) : SI((0, vI.x)(lI, eI.game, II))
-       };
-       return (0, BI.jsxs)(BI.Fragment, {
-         children: [(0, BI.jsxs)("div", {
-           className: fI()("MatchReportHeader", `Result-${zI.result}`),
-           children: [(0, BI.jsxs)("div", {
-             className: "MatchReportTitle",
-             children: [(0, BI.jsx)("div", {
-               className: "MatchReportResult FullyFancyText",
-               children: JI(TI.e[zI.result])
- ... (2 more removed lines; see GitHub link above)
+         t: dV
+       } = (0, iV.D)();
+       return (0, fV.e)(yV), (0, KV.jsxs)("div", {
+         className: "MatchListPage",
+         children: [(0, KV.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, KV.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${kV})`
+             }
+           })
+         }), (0, KV.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, KV.jsx)(lV.c, {
+             onClick: yV,
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L172-L237` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L156) · [Before (L172-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L172-L237)

```diff
-           }), (0, BI.jsxs)("div", {
-             className: "MatchReportActions",
-             children: [(0, BI.jsxs)(GI.g, {
-               className: fI()("MatchReportAction", {
-                 Expired: nI
-               }),
-               onClick: () => {
-                 QI(null)
-               },
-               title: nI ? JI(DI) : void 0,
-               analyticsClick: {
-                 id: "match_history.watch",
-                 value: nI ? "expired" : eI.game
-               },
-               children: [(0, BI.jsx)(uI.d, {
-                 name: "play"
- ... (50 more removed lines; see GitHub link above)
+           }), IV]
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L244-L248` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L163) · [Before (L244-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L244-L248)

```diff
-         saver: LI,
-         matchKey: eI,
-         game: aI,
-         saved: KI,
-         onNote: SI
+         children: GV
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L250-L637` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/186.js#L165-L167) · [Before (L250-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/186.js#L250-L637)

```diff
-       const fI = function(II, LI, eI) {
-         const {
-           t: aI
-         } = (0, XI.C)(), [KI, SI] = (0, AI.useState)(eI ? "saved" : "idle");
-         (0, AI.useEffect)((() => {
-           SI(eI ? "saved" : "idle")
-         }), [eI]);
-         const fI = (0, pI.d)(KI);
-         return {
-           view: fI,
-           note: null === fI.note ? null : aI(fI.note.key),
-           save: () => {
-             SI("saving"), II.save(LI).then((II => {
-               "ok" in II ? (SI("saved"), (0, cI.b)(LI, II.clip.key)) : "notPlayed" === II.error ? SI("failed") : SI(II.error)
-             }))
-           }
- ... (372 more removed lines; see GitHub link above)
+       return (0, KV.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: GV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   10009: (II, LI, eI) => {
+   10169: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L9-L16` → after: `L9-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L9-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/187.js#L9-L322) · [Before (L9-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/187.js#L9-L16)

```diff
-     var AI = eI(1905),
-       XI = eI(9974),
-       aI = eI(9985),
-       KI = eI(9979);
-     const SI = {
-       save: KI.m,
-       remove: KI.j
-     };
+     FV(10176);
+     var kV = FV(76),
+       iV = FV(1565),
+       lV = FV(1863),
+       fV = FV(1683),
+       KV = FV(1414),
+       yV = FV.n(KV),
+       IV = FV(1979),
+       dV = FV(1897),
+       XV = FV(1988),
+       MV = FV(10184),
+       LV = FV(10200),
+       jV = FV(10237),
+       RV = FV(10242),
+       eV = FV(1878),
+       gV = FV(1444);
+ ... (298 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L20-L30` → after: `L326-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L326-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/187.js#L326-L329) · [Before (L20-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/187.js#L20-L30)

```diff
-         async getPage(eI, aI) {
-           const KI = await AI.b.getMatchHistory(II, LI, eI, aI);
-           if (!(0, XI.k)(KI)) throw new Error("Social answered with no match history page");
-           return KI
-         },
-         async getReport(aI) {
-           const KI = await AI.b.getMatchReport(II, aI, eI ? null : LI);
-           if (!(0, XI.r)(KI)) throw new Error("Social answered with no match report");
-           return KI
-         },
-         saver: eI && (0, aI.c)(II.type) ? SI : null
+         hidden: VV("matchHistory:hidden", {
+           name: GV
+         }),
+         empty: VV(FV ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L34-L205` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/187.js#L353) · [Before (L34-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/187.js#L34-L205)

```diff
-   9974: (II, LI, eI) => {
-     eI.d(LI, {
-       C: () => wI,
-       D: () => nI,
-       H: () => mI,
-       c: () => hI,
-       g: () => vI,
-       j: () => UI,
-       k: () => cI,
-       n: () => dI,
-       p: () => BI,
-       r: () => JI,
-       s: () => sI,
-       t: () => zI,
-       u: () => FI,
-       v: () => WI,
- ... (156 more removed lines; see GitHub link above)
+   10254: (VV, GV, FV) => {
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L210-L274` → after: `L358-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L358-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/187.js#L358-L506) · [Before (L210-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/187.js#L210-L274)

```diff
-     var AI = eI(1160);
- 
-     function XI(II) {
-       return null !== II && II !== AI.b.ANONYMOUS
-     }
- 
-     function aI(II) {
-       switch (II) {
-         case "saved":
-           return {
-             saved: !0, disabled: !0, loading: !1, note: null
-           };
-         case "saving":
-           return {
-             saved: !1, disabled: !1, loading: !0, note: null
-           };
- ... (49 more removed lines; see GitHub link above)
+     FV(10176);
+     var kV = FV(76),
+       iV = FV(10263),
+       lV = FV(1565),
+       fV = FV(1996),
+       KV = FV(1979),
+       yV = FV(1414),
+       IV = FV.n(yV),
+       dV = FV(1897),
+       XV = FV(10237),
+       MV = FV(10242),
+       LV = FV(1444);
+ 
+     function jV(VV) {
+       var GV, FV, kV;
+       let {
+ ... (133 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L276-L352` → after: `L508-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L508-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/187.js#L508-L640) · [Before (L276-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/187.js#L276-L352)

```diff
-       }
-     }
-     async function fI(II) {
-       try {
-         return await AI.b.removeMatchHighlight(await XI.userContextManager.getCurrentUserContext(), II), !0
-       } catch (LI) {
-         return console.warn("Couldn't remove the saved match", LI), !1
-       }
-     }
-     const GI = new class {
-       constructor(II) {
-         this.value = II, this.listeners = new KI.d
-       }
-       get() {
-         return this.value
-       }
- ... (61 more removed lines; see GitHub link above)
+       }), [IV, wV, FV]);
+       const qV = "loaded" === eV.status ? eV.page : null;
+       return (0, LV.jsxs)("div", {
+         className: `ProfileMatchList ${GV}`,
+         children: [(0, LV.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: FV
+         }), !0 === (null === qV || void 0 === qV ? void 0 : qV.hidden) && (0, LV.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: yV.hidden
+         }), null !== qV && !qV.hidden && 0 === qV.entries.length && (0, LV.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: yV.empty
+         }), "failed" === eV.status && (0, LV.jsxs)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: [RV("matchHistory:loadFailed"), (0, LV.jsx)(KV.e, {
+ ... (117 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L5` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L4-L6) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L4-L5)

```diff
-   9964: (II, LI, eI) => {
-     eI.d(LI, {
+   10278: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => IV,
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L17` → after: `L9-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L9-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L9-L266) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L8-L17)

```diff
-     var AI = eI(9968);
- 
-     function XI() {
-       return (0, AI.g)("Leave current game and play recording?")
-     }
-   },
-   9956: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => TI,
-       f: () => vI,
+     var kV = FV(2019),
+       iV = FV(10237),
+       lV = FV(10247),
+       fV = FV(10242);
+     const KV = {
+       save: fV.j,
+       remove: fV.h
+     };
+ 
+     function yV(VV) {
+       const GV = new Error(`Social answered with no ${VV}`);
+       return console.error(GV), GV
+     }
+ 
+     function IV(VV, GV, FV) {
+       return {
+ ... (242 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L19-L47` → after: `L268-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L268-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L268-L279) · [Before (L19-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L19-L47)

```diff
-       l: () => cI
-     });
-     var AI = eI(73),
-       XI = eI(2532),
-       aI = eI(9960),
-       KI = eI(441);
-     const SI = "Someone";
-     class fI {
-       constructor(II, LI) {
-         this.found = II, this.scope = LI, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = II.me, this.myTeam = null === II.me ? void 0 : II.teams.get(II.me), this.subject = II.ownRecording || "me" === LI ? II.me : null
-       }
-       shows(II) {
-         const {
-           me: LI,
-           myTeam: eI
-         } = this, AI = "me" === this.scope;
- ... (13 more removed lines; see GitHub link above)
+       n: () => MV
+     });
+     var kV = FV(2019),
+       iV = FV(1475),
+       lV = FV(76),
+       fV = FV(1692);
+     async function KV(VV) {
+       try {
+         return await kV.e.saveMatchHighlight(await iV.userContextManager.getCurrentUserContext(), VV)
+       } catch (GV) {
+         return console.warn("Couldn't save the match", GV), {
+           error: "failed"
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L50-L119` → after: `L282-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L282-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L282-L289) · [Before (L50-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L50-L119)

```diff
-       marker(II) {
-         const {
-           subject: LI
-         } = this, eI = null === LI ? void 0 : this.myTeam;
-         switch (II.kind) {
-           case "kill": {
-             const eI = II.streak > 0 ? ` \xb7 ${II.streak} kill streak` : "",
-               AI = `${II.finalKill?"Final kill: ":""}${this.name(II.killer)} eliminated ${this.name(II.victim,"you")}${eI}`;
-             if (II.victim === LI) return {
-               gy: II.gy,
-               icon: "skull",
-               tone: "bad",
-               label: AI
-             };
-             const XI = II.finalKill ? "star" : II.streak > 0 ? "fire" : "swords";
-             return {
- ... (54 more removed lines; see GitHub link above)
+     }
+     async function yV(VV) {
+       try {
+         return await kV.e.removeMatchHighlight(await iV.userContextManager.getCurrentUserContext(), VV), !0
+       } catch (GV) {
+         return console.warn("Couldn't remove the saved match", GV), !1
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L121-L174` → after: `L291-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L291-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L291-L300) · [Before (L121-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L121-L174)

```diff
-       constructor(II, LI, eI) {
-         this.scan = II, this.replayId = LI, this.playbackMark = eI, this.listeners = new GI.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(II, LI) {
-         var eI, AI;
-         const XI = ++this.opens;
-         this.opening.add(XI), this.crop = null;
-         const aI = this.startScan(II, XI);
-         try {
-           await LI()
-         } catch (GI) {
-           var KI;
-           throw this.opening.delete(XI), null === (KI = this.scanning.get(XI)) || void 0 === KI || KI.abort(), this.showSettled(), GI
-         }
-         this.opening.delete(XI);
-         const SI = this.replayId(),
- ... (38 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.value = VV, this.listeners = new fV.b
+       }
+       get() {
+         return this.value
+       }
+       set(VV) {
+         this.value = VV, this.listeners.forEach((VV => {
+           VV()
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L179-L250` → after: `L305-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L305-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L305-L335) · [Before (L179-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L179-L250)

```diff
-       startScan(II, LI) {
-         const eI = {
-             found: null,
-             scope: null
-           },
-           AI = new AbortController;
-         return this.scanning.set(LI, AI), this.scan(II, AI.signal).then((II => {
-           var LI;
-           eI.found = II, (null === (LI = this.shown) || void 0 === LI ? void 0 : LI.scan) === eI && this.show(this.shown.replayId, eI, this.shown.crops, this.shown.openedMark)
-         }), (II => {
-           console.error(II)
-         })).finally((() => {
-           this.scanning.delete(LI)
-         })), eI
-       }
-       showSettled() {
- ... (56 more removed lines; see GitHub link above)
+     }({
+       saved: new Map,
+       removed: new Set,
+       version: 0
+     });
+ 
+     function dV(VV, GV) {
+       const {
+         saved: FV,
+         removed: kV,
+         version: iV
+       } = IV.get(), lV = new Set(kV);
+       lV.delete(GV), IV.set({
+         saved: new Map(FV).set(VV, GV),
+         removed: lV,
+         version: iV + 1
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L253-L418` → after: `L338-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L338-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L338-L349) · [Before (L253-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L253-L418)

```diff
-       return yI
-     }
-     async function HI(II, LI) {
-       const eI = yI;
-       yI = void 0 !== LI.matchKey;
-       try {
-         await uI.open(II, (() => (0, aI.b)().open(II, LI)))
-       } catch (AI) {
-         throw yI = eI, AI
-       }
-     }
- 
-     function vI(II, LI, eI) {
-       uI.noteCrop(II, LI, eI)
-     }
- 
- ... (150 more removed lines; see GitHub link above)
+       return function(VV) {
+         const [GV, FV] = (0, lV.useState)((() => VV.get()));
+         return (0, lV.useEffect)((() => {
+           const GV = () => {
+             FV((() => VV.get()))
+           };
+           return GV(), VV.subscribe(GV)
+         }), [VV]), GV
+       }(IV)
+     }
+   },
+   10263: (VV, GV, FV) => {
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L536-L580` → after: `L354-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L354-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/188.js#L354-L357) · [Before (L536-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/188.js#L536-L580)

```diff
-     var AI = eI(2532),
-       XI = eI(1736);
-     async function aI(II) {
-       return !0 === await XI.NotificationProvider.showPromptPopup({
-         title: II,
-         confirmText: "general:yes",
-         cancelText: "general:no"
-       }).getResult()
-     }
-     async function KI(II) {
-       return null === AI.gameBridge.latest("connectedGame").websocketUrl || aI(II)
-     }
-   },
-   9947: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => uI,
- ... (29 more removed lines; see GitHub link above)
+     const kV = 3,
+       iV = 20
+   },
+   10176: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L4-L6)

```diff
-   12903: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => ZL
+   10224: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => iV
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L8-L32` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L8) · [Before (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L8-L32)

```diff
-     var AI = eI(1929),
-       XI = eI(26),
-       aI = eI(7078),
-       KI = eI(73),
-       SI = eI(1840);
-     var fI = eI(2532),
-       GI = eI(1921),
-       uI = eI(1736),
-       yI = eI(1438),
-       TI = eI(12907),
-       HI = eI(12913),
-       vI = eI(12915),
-       cI = eI(3015),
-       JI = eI(707),
-       BI = eI(1374),
-       hI = eI(1433),
- ... (9 more removed lines; see GitHub link above)
+     var kV = FV(10231);
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L35-L46` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L11) · [Before (L35-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L35-L46)

```diff
-       (0, sI.f)();
-       const II = () => {
-           setTimeout(sI.w, 0)
-         },
-         LI = LI => {
-           (function(II) {
-             return !/^F\d+$/.test(II.key) && (0, WI.d)(II)
-           })(LI) && II()
-         };
-       return window.addEventListener("click", II), window.addEventListener("keydown", LI), () => {
-         window.removeEventListener("click", II), window.removeEventListener("keydown", LI)
-       }
+       return (0, kV.i)("Leave current game and play recording?")
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L48-L100` → after: `L13-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L13-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L13-L47) · [Before (L48-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L48-L100)

```diff
-     var lI = eI(6287),
-       nI = eI(6823),
-       DI = eI(6629),
-       OI = eI(6531),
-       MI = eI(6086),
-       NI = eI(3030),
-       ZI = eI(139),
-       jI = eI(9930),
-       QI = eI(146),
-       iI = eI(426),
-       VI = eI(733),
-       EI = eI(6562),
-       xI = eI(424),
-       YI = eI(1905),
-       rI = eI(1743),
-       RI = eI(12922),
- ... (37 more removed lines; see GitHub link above)
+   },
+   10215: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => MV,
+       c: () => jV,
+       g: () => LV,
+       k: () => RV
+     });
+     var kV = FV(76),
+       iV = FV(2645),
+       lV = FV(10221),
+       fV = FV(169);
+     const KV = "Someone";
+     class yV {
+       constructor(VV, GV) {
+         this.found = VV, this.scope = GV, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = VV.me, this.myTeam = null === VV.me ? void 0 : VV.teams.get(VV.me), this.subject = VV.ownRecording || "me" === GV ? VV.me : null
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L102-L120` → after: `L49-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L49-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L49-L111) · [Before (L102-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L102-L120)

```diff
-       })
-     }
- 
-     function bI(II) {
-       let {
-         onRetry: LI,
-         onSkip: eI
-       } = II;
-       return gI(), (0, tI.jsx)(rI.m, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: LI
-         },
- ... (3 more removed lines; see GitHub link above)
+       }
+       marker(VV) {
+         const {
+           subject: GV
+         } = this, FV = null === GV ? void 0 : this.myTeam;
+         switch (VV.kind) {
+           case "kill": {
+             const FV = VV.streak > 0 ? ` \xb7 ${VV.streak} kill streak` : "",
+               kV = `${VV.finalKill?"Final kill: ":""}${this.name(VV.killer)} eliminated ${this.name(VV.victim,"you")}${FV}`;
+             if (VV.victim === GV) return {
+               PX: VV.PX,
+               icon: "skull",
+               tone: "bad",
+               label: kV
+             };
+             const iV = VV.finalKill ? "star" : VV.streak > 0 ? "fire" : "swords";
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L122-L138` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L113-L117) · [Before (L122-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L122-L138)

```diff
-       })
-     }
-     async function kI(II, LI) {
-       let eI = !1;
-       const AI = uI.NotificationProvider.showCustomPopup({
-           body: LI => II((() => {
-             eI = !0, LI()
-           }), LI),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         XI = () => {
-           AI.tearDownNotification()
-         };
-       return null === LI || void 0 === LI || LI.addEventListener("abort", XI, {
-         once: !0
- ... (1 more removed lines; see GitHub link above)
+       }
+       name(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
+         return VV === this.me && this.found.ownRecording ? GV : this.found.names.get(VV) || KV
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L142-L160` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L253) · [Before (L142-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L142-L160)

```diff
-       return kI(((II, LI) => (0, tI.jsx)(PI, {
-         onApply: II,
-         onSkip: LI
-       })))
-     }
-     oI.failed = (II, LI) => {
-       return (0, YI.c)(LI) ? Promise.resolve(!1) : kI(((II, LI) => (0, tI.jsx)(bI, {
-         onRetry: II,
-         onSkip: LI
-       })), eI);
-       var eI
-     };
-     let IL = {
-       wanted: !1
-     };
-     let LL = null;
- ... (3 more removed lines; see GitHub link above)
+       return XV
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L162-L174` → after: `L255-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L255-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L255-L261) · [Before (L162-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L162-L174)

```diff
-     var AL = eI(1167),
-       XL = eI(6548),
-       aL = eI(6518),
-       KL = eI(2360),
-       SL = eI(12928),
-       fL = eI(2337),
-       GL = eI(12935),
-       uL = eI(2951),
-       yL = eI(12939),
-       TL = eI(6316);
-     class HL extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
+     async function LV(VV, GV) {
+       const FV = XV;
+       XV = void 0 !== GV.matchKey;
+       try {
+         await dV.open(VV, (() => (0, lV.d)().open(VV, GV)))
+       } catch (kV) {
+         throw XV = FV, kV
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L195-L211` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L266) · [Before (L195-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L195-L211)

```diff
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jI.g)();
-       const XI = (0, jI.f)((0, ZI.d)(II, LI), AI);
-       return void 0 === eI ? XI : (0, ZI.p)(XI, eI)
-     }
- 
-     function FL() {
-       fI.gameBridge.send("setLookSensitivity", (0, zL.d)())
-     }
-     const lL = 45e3;
- 
-     function nL(II) {
-       return cI.e.setupDiscordLobby(II, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: II
-       }))).catch((II => (console.error("Failed to setup discord lobby", II), {
-         next: "back"
- ... (1 more removed lines; see GitHub link above)
+       dV.noteCrop(VV, GV, FV)
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L215-L226` → after: `L270-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L270-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L270-L296) · [Before (L215-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L215-L226)

```diff
-       switch (II.next) {
-         case "joinWithContext":
-           return nL(II.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
+       const [, GV] = (0, kV.useReducer)((VV => VV + 1), 0);
+       (0, kV.useEffect)((() => (GV(), dV.subscribe(GV))), []), (0, kV.useEffect)((() => {
+         dV.noteReplayId(VV)
+       }), [VV]);
+       const FV = dV.momentsFor(VV),
+         iV = dV.openedMarkFor(VV),
+         lV = dV.scopeFor(VV),
+         fV = null === FV || null === FV.me ? "all" : null !== lV && void 0 !== lV ? lV : FV.ownRecording ? "me" : "all",
+         IV = (0, kV.useMemo)((() => null === FV ? [] : function(VV, GV) {
+           const FV = new yV(VV, null === VV.me ? "all" : GV);
+           return VV.moments.filter((VV => FV.shows(VV))).map((VV => FV.marker(VV)))
+         }(FV, fV)), [FV, fV]),
+         XV = (0, kV.useCallback)((GV => {
+           null !== VV && dV.chooseScope(VV, GV)
+         }), [VV]);
+       return (0, kV.useMemo)((() => {
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L230-L232` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L319) · [Before (L230-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L230-L232)

```diff
-       if (null === II || void 0 === II || !II.isError()) return !1;
-       const LI = II.asError();
-       return LI.code === JI.o.REQUEST_TO_MATCHMAKING && !(0, BL.d)(LI.debugResult.error)
+       return LV.has(VV)
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L234-L236` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L321-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L321-L337) · [Before (L234-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L234-L236)

```diff
- 
-     function ML(II) {
-       return !0 === (null === II || void 0 === II ? void 0 : II.isError()) && !0 === II.asError().debugResult.serverWaitEnded
+     async function RV(VV, GV) {
+       const FV = await (0, lV.e)(VV).catch((GV => {
+         throw GV instanceof Error && GV.message === fV.b.matchNotKept.text && LV.add(VV), GV
+       }));
+       if ("start" === GV.from) return void await wV(FV, {
+         fromStart: !0
+       });
+       const kV = GV.followEntityId;
+       await wV(null === kV ? FV : {
+         bytes: FV.bytes,
+         source: {
+           ...FV.source,
+           followEntityId: kV
+         }
+       }, {
+         fromStart: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L238-L252` → after: `L339-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L339-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L339-L357) · [Before (L238-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L238-L252)

```diff
-     async function NL(II, LI, eI, AI) {
-       const KI = (0, vL.J)(LI);
-       async function SI(II, LI, eI, SI) {
-         if (SI.aborted) return null;
-         null === XI.e.get("gameEntrySource") && (0, XI.m)("directPlayUrl"), (0, RI.loadWasmPlay)().catch((() => {})), XI.e.set({
-           gameState: "findingLobby"
-         }), pI.i.zy("loadingScreenState", "loadingPage:findingLobby");
-         const GI = await BI.userContextManager.getCurrentUserContext();
-         GI.markTrafficCodeWanted(), GI.playerHasRank("admin") || fI.gameBridge.send("setRequestedReview", null), fI.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: LI,
-           discordContext: II instanceof iI.g ? II.getSerialisableParams() : null
-         });
-         const uI = qI.d.playInputAt();
-         (0, KL.h)(null !== uI && void 0 !== uI ? uI : performance.now()), AI.fromTap = null !== uI, AI.mark("phase_join_started");
-         const yI = await async function(II, LI, eI, AI, XI, KI, SI) {
+     async function eV(VV, GV) {
+       if (!MV && gV(VV)) {
+         MV = !0;
+         try {
+           if (!await (0, IV.b)() || !gV(VV)) return;
+           const kV = await (0, lV.e)(VV).catch((GV => {
+             var FV;
+             GV instanceof Error && GV.message === fV.b.matchNotKept.text && (LV.add(VV), (null === (FV = iV.b.values.matchReplay) || void 0 === FV ? void 0 : FV.key) === VV && iV.b.apply({
+               matchReplay: null
+             }));
+             throw GV
+           }));
+           if (!gV(VV)) return;
+           (0, XV.g)();
+           const {
+             pathname: KV,
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L254-L259` → after: `L359-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L359-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L359-L366) · [Before (L254-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L254-L259)

```diff
-             await (0, sL.i)(aI.reqLibsLoadedPromise, lL, "Required libraries timed out")
-           } catch (fI) {
-             const II = fI instanceof sL.d ? `Required libraries still loading after ${lL/1e3} s: ${(0,aI.requiredLibsPending)().join(", ")}` : fI.toString();
-             return zI.c.errorWithCode(II, JI.o.LOAD_REQUIRED_LIBS, {
-               error: fI,
-               severity: "medium"
+             await wV({
+               bytes: kV.bytes,
+               source: {
+                 ...kV.source,
+                 followEntityId: GV
+               }
+             }, {
+               fromStart: !1
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L300` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L372) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L300)

```diff
-           aI()
+           MV = !1
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L302-L665` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L374) · [Before (L302-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L302-L665)

```diff
-       }), (async II => {
-         var eI;
-         if (KI) return;
-         const AI = (0, UI.J)();
-         null !== AI && (await AI, II.aborted) || (null !== (eI = QI.d[LI]) && void 0 !== eI && eI.playAdBeforeMatchmaking ? (qI.d.skipPlayWait(), await new Promise((II => {
-           (0, UI.qb)((() => {
-             II(!0)
-           }), "video_start")
-         }))) : (0, UI.qb)((() => {}), "video_start"))
-       }))
-     }
- 
-     function ZL() {
-       const {
-         t: II
-       } = (0, yI.C)(), LI = (0, GI.useNavigatePreserveSearch)(), eI = (0, AI.r)(), cI = (0, AI.z)(), hI = (0, KI.useRef)({
- ... (348 more removed lines; see GitHub link above)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L668-L671` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L377-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L377-L379) · [Before (L668-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L668-L671)

```diff
-     function BI(II, LI) {
-       !0 !== (null === LI || void 0 === LI ? void 0 : LI.takenDown) ? dI(II, II("general:cantJoinThisGame"), XI.e.customGameTakenDown.text) : pI(II, "lock", II("studio:gameTakenDownTitle", {
-         game: LI.name
-       }), II("studio:viewInStudio"), LI.schematicId)
+     function gV(VV) {
+       var GV;
+       return (null === (GV = iV.b.values.matchReplay) || void 0 === GV ? void 0 : GV.key) === VV && YV() && !(0, KV.g)()
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L675` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L383-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L383-L387) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L675)

```diff
-       return (0, aI.y)(fI.gameBridge.latest("connectedGame").gameNameWithVariation)
+       const {
+         websocketUrl: VV,
+         replay: GV
+       } = kV.gameBridge.latest("connectedGame");
+       return null !== VV && !GV
```
