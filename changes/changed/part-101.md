# Changed — Bundle Modifications Report (Part 101 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `101 / 210` (**249** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 100](part-100.md) · [Part 102 →](part-102.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L22234-L22240` → after: `L83808-L83813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83808-L83813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83808-L83813) · [Before (L22234-L22240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22234-L22240)

```diff
-           function mD() {
-             return 148 === (0, cD.d)(navigator.userAgent)
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             return DD.includes("Firefox/")
-           }
+                 function EU(...UU) {
+                   UU[Xp[12]] = Xp[2];
+                   const pU = {};
+                   for (let aU of UU[Xp[1]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + Xp[2] || Xp[2];
+                   return pU
+                 }
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L22242-L22267` → after: `L83815-L83822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83815-L83822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83815-L83822) · [Before (L22242-L22267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22242-L22267)

```diff
-           function mD(DD) {
-             const ED = /(?:^|[\s(;])Firefox\/(\d{1,4})(?!\d)/.exec(DD);
-             return null === ED ? null : Number(ED[1])
-           }
-           aD.d(ED, {
-             d: () => mD,
-             f: () => cD
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => VD,
-             f: () => CD,
-             i: () => FD,
-             j: () => eD
-           });
-           var cD = aD(802),
- ... (10 more removed lines; see GitHub link above)
+                 function cU(...UU) {
+                   UU[Xp[12]] = Xp[14];
+                   const pU = buildCharMap(UU[Xp[1]]),
+                     aU = buildCharMap(UU[Xp[2]]);
+                   for (let EU in pU)
+                     if (pU[EU] !== aU[EU]) return Xp[42];
+                   return Object.keys(pU).length !== Object.keys(aU).length ? Xp[42] : Xp[145]
+                 }
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L22269-L22289` → after: `L83824-L83826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83824-L83826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83824-L83826) · [Before (L22269-L22289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22269-L22289)

```diff
-           function CD() {
-             ID ??= function() {
-               if ("chrome_os" !== (0, mD.getOperatingSystem)() || "undefined" === typeof Worker || "undefined" === typeof WebAssembly) return Promise.resolve();
-               let DD, ED = null;
-               try {
-                 ED = URL.createObjectURL(new Blob([sD], {
-                   type: "text/javascript"
-                 })), DD = new Worker(ED)
-               } catch {
-                 return null !== ED && URL.revokeObjectURL(ED), Promise.resolve()
-               }
-               const aD = ED;
-               return new Promise((ED => {
-                 uD = cD => {
-                   uD = null, DD.terminate(), URL.revokeObjectURL(aD), yD = cD, cD > 0 && (SD = jD(), kD.h.setItem(nD, [cD, ...SD].slice(0, 2))), ED()
-                 }, DD.onmessage = DD => {
- ... (5 more removed lines; see GitHub link above)
+                 function XU(...UU) {
+                   UU[Xp[12]] = Xp[2];
+                   return dU(UU[Xp[1]]) !== 1 / 0
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L22295-L22297` → after: `L83829-L83856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83829-L83856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83829-L83856) · [Before (L22295-L22297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22295-L22297)

```diff
-           function FD() {
-             return yD
-           }
+                 function dU(...UU) {
+                   if (UU[Xp[12]] = Xp[2], !UU[Xp[1]]) return -Xp[2];
+                   const pU = dU(UU[Xp[1]].left),
+                     aU = dU(UU[Xp[1]].right),
+                     EU = Math.abs(pU - aU);
+                   if (pU === 1 / 0 || aU === 1 / 0 || EU > Xp[2]) return 1 / 0;
+                   return Math.max(pU, aU) + Xp[2]
+                 }
+                 UU[Xp[12]] = Xp[1], window[aU(193) + aU(194) + aU(195) + "_"] = {
+                   buildCharacterMap: EU,
+                   isAnagrams: cU,
+                   isBalanced: XU,
+                   getHeightBalanced: dU
+                 }
+               }(), UU
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L22299-L22301` → after: `L83858-L83868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83858-L83868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83858-L83868) · [Before (L22299-L22301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22299-L22301)

```diff
-           function jD() {
-             const DD = kD.h.getItem(nD);
-             return Array.isArray(DD) ? DD.filter((DD => "number" === typeof DD && DD > 0)).slice(0, 2) : []
+           function EU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[148]] = 's7JW<wgA:K(DPa|=5j6U]cfQ0?2ndZv9iEOotz1p*r_y^kLx/R{B`.%Y3Gm,uVHT+4e#8hbFI[CMS~NX}&)!>@"ql$;', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[14]].length, UU[Xp[10]] = [], UU[-Xp[150]] = Xp[1], UU[Xp[22]] = Xp[1], UU[ … [truncated]
+               if (UU[Xp[39]] = UU[Xp[148]].indexOf(UU[Xp[14]][UU[-Xp[147]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[-Xp[149]] < Xp[1]) UU[-Xp[149]] = UU[Xp[39]];
+                 else {
+                   np(UU[-Xp[149]] += UU[Xp[39]] * Xp[29], UU[-Xp[150]] |= UU[-Xp[149]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[149]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[10]].push(UU[-Xp[150]] & Xp[11]), UU[-Xp[150]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[-Xp[149]] = -Xp[2]
+                 } return UU[-Xp[149]] > -Xp[2] && UU[Xp[10]].push((UU[-Xp[150]] | UU[-Xp[149]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L22304-L22307` → after: `L83899-L83918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83899-L83918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83899-L83918) · [Before (L22304-L22307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22304-L22307)

```diff
-           function VD() {
-             const DD = yD > 0 ? [yD, ...SD.slice(0, 1)] : jD(),
-               ED = Math.max(0, ...DD);
-             return ED > 0 && ED <= vD
+         function fa() {
+           const UU = ["mtKXnJmZnu1crMPvra", "nfP0wMzVDa", "mtfhDNL6tLG", "ndLQyLnsAMG", "mZK1mJi2mZzzCMXLEw8", "mtbeCvbIsMO", "mJiZnJa1mNLKDuHrsq", "ntKWnJG1meftr3LbDq", "nZC4ntyWs2DUuxfJ", "ndq5nZrqCKfICem", "odu3nteXowzbEuHUwq", "oeznr1LPzW"];
+           return (fa = function() {
+             return UU
+           })()
+         }(function(UU) {
+           const pU = 289,
+             aU = 295,
+             EU = 293,
+             cU = 297,
+             XU = 296,
+             dU = 288,
+             HU = 290,
+             sU = Ta,
+             hU = UU();
+           for (;;) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L22309` → after: `L83920-L83923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83920-L83923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83920-L83923) · [Before (L22309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22309)

```diff
-           async function eD() {
+         })(fa), (() => {
+           let UU = navigator.productSub,
+             pU = !1;
+           setInterval((() => {
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L22311-L22322` → after: `L83925-L84139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83925-L84139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83925-L84139) · [Before (L22311-L22322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22311-L22322)

```diff
-             let ED;
-             ID ??= Promise.resolve(), await Promise.race([ID, new Promise((DD => {
-               ED = setTimeout(DD, TD)
-             }))]), clearTimeout(ED), null === (DD = uD) || void 0 === DD || DD(0)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD,
-             d: () => kD
-           });
-           var cD = aD(44);
-           const mD = "antiAliasing";
+             (null === (aU = window) || void 0 === aU ? void 0 : aU[(0, hU.caesarCipher)(":apju8e6m>h", -5)]) !== uU.o && !pU && (Mp(XU.Ib, {
+               wd: 0,
+               Od: !0,
+               UH: 7
+             }), pU = !0), navigator.productSub !== UU && !pU && (Mp(XU.Ib, {
+               wd: 0,
+               Od: !0,
+               UH: 12
+             }), pU = !0)
+           }), 13532)
+         })()
+       }
+       let Mp, Kp, Vp, bp = 0;
+       const Cp = new class {
+         constructor(UU) {
+           this.deps = UU, this.enabled = !1, this.sent = [], this.sentStart = 0, this.agedOutThrough = -1, this.held = [], this.holdingUntilMs = 0, this.awaitingReceivedCount = !1, this.historyLost = !1, this.abandonedBefore = -1, this.replay = null, this.replayEnded = !1, this.d … [truncated]
+ ... (199 more added lines; see GitHub link above)
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L22324-L22355` → after: `L84141-L84158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84141-L84158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84141-L84158) · [Before (L22324-L22355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22324-L22355)

```diff
-           function kD() {
-             return null === cD.h.getItem(mD) || null === cD.h.getItem("pixelScale")
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             C: () => RD,
-             E: () => qD,
-             I: () => AD,
-             J: () => tD,
-             K: () => JD,
-             N: () => rD,
-             e: () => GD,
-             i: () => yD,
-             k: () => FD,
-             l: () => XD,
-             p: () => PD,
- ... (16 more removed lines; see GitHub link above)
+               function aU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
+               return aU(xp[59]) + "U" in Lp && (module.exports = async (UU = () => {
+                 throw new Error(aU(xp[33]))
+               }) => {
+                 function pU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'u7_"*v%.y|><$ERlHc=}:NhnfKoWT@3wz`^)b5CxX1JM,d!]mQa&6sIpkPYegFtZBrD{2+(U4i~j0AG?/SL8;O[q9V#', UU[-xp[47]] = "" + (UU[xp[2]] || ""), UU[xp[48]] = UU[-xp[47]].length, UU[-xp[51]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], … [truncated]
+                     if (UU[-xp[49]] = UU[xp[0]].indexOf(UU[-xp[47]][UU[xp[10]]]), UU[-xp[49]] !== -xp[0])
+                       if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[-xp[49]];
+                       else {
+                         ip(UU[xp[32]] += UU[-xp[49]] * xp[33], UU[xp[7]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[-xp[51]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                         } while (UU[xp[50]] > xp[6]);
+                         UU[xp[32]] = -xp[0]
+ ... (2 more added lines; see GitHub link above)
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L22357-L22359` → after: `L84160-L84180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84160-L84180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84160-L84180) · [Before (L22357-L22359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22357-L22359)

```diff
-           function FD() {
-             return `${(0,vD.getBrowserName)()} ${String((0,vD.getBrowserVersion)()).split(".")[0]}`
-           }
+                 function EU(UU) {
+                   return typeof rp[UU] === xp[17] ? rp[UU] = pU(Tp[UU]) : rp[UU]
+                 }
+                 const cU = new Set(process.argv.slice(xp[14]));
+                 if (!cU.has(EU(92))) {
+                   if (cU.size !== xp[0]) return xp[52];
+                   if (!cU.has(xp[104])) return xp[52]
+                 }
+                 return await (async (pU, aU) => {
+                   function EU(...UU) {
+                     for (ip(UU[xp[12]] = xp[0], UU[xp[54]] = 'rDgx}F,b]A^u$Ztyvj*9iYJ"d!M1z)/K{8`7;wf#&3W@5mE4P_:[?pB~U+>N<2I(s|%n6.=0CoHQaSkhXOVlTGLRcqe', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[53]] = UU[xp[14]].length, UU[xp[40]] = [], UU[xp[56]] = xp[2], UU[xp[57]] = xp[2] … [truncated]
+                       if (UU[xp[55]] = UU[xp[54]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[55]] !== -xp[0])
+                         if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[55]];
+                         else {
+                           ip(UU[xp[6]] += UU[xp[55]] * xp[33], UU[xp[56]] |= UU[xp[6]] << UU[xp[57]], UU[xp[57]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                           do {
+ ... (5 more added lines; see GitHub link above)
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L22361-L22369` → after: `L84182-L84189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84182-L84189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84182-L84189) · [Before (L22361-L22369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22361-L22369)

```diff
-           function jD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD.h.getItem(mD.Gc);
-             if (null === DD) return null;
-             if ("object" === typeof DD && DD.browser === FD()) {
-               let ED = DD;
-               if (void 0 === ED.at && (ED = {
-                   ...ED,
-                   at: Date.now()
-                 }, sD.h.setItem(mD.Gc, ED)), Date.now() - ED.at < kD.f) return ED
+                   function cU(...UU) {
+                     return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                   }
+                   return aU === await UU() ? cU(xp[105]) + xp[107] : ""
+                 })(), xp[64]
+               }), ip([
+                 [UU[xp[4]], UU[-xp[58]]], UU[xp[14]]
+               ] = Zp, UU[-xp[58]] = (xp[2], DU.Y)(UU[-xp[58]])), (xp[2], XU.C)(UU[xp[4]]) ? (xp[2], XU[xp[76]])(UU[xp[4]], UU[-xp[58]]) : UU[-xp[58]]
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L22371-L22388` → after: `L84191-L84202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84191-L84202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84191-L84202) · [Before (L22371-L22388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22371-L22388)

```diff
-             return sD.h.removeItem(mD.Gc), eD(["hidden", "visible"]), null
-           }
- 
-           function VD(DD, ED) {
-             var aD, cD;
-             const mD = null !== (aD = sD.h.getItem(SD)) && void 0 !== aD ? aD : {};
-             sD.h.setItem(SD, {
-               ...mD,
-               [DD]: (null !== (cD = mD[DD]) && void 0 !== cD ? cD : 0) + ED
-             })
-           }
- 
-           function eD(DD) {
-             var ED;
-             const aD = null !== (ED = sD.h.getItem(SD)) && void 0 !== ED ? ED : {},
-               cD = {};
- ... (2 more removed lines; see GitHub link above)
+           }), pU === dU(96) + dU(xp[21])) {
+           function vU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 'q(fyCmDl|LFzO<}T,rNAu?ke!JK5hdP*g>ipo8H[&vtS=RQ%~]b2;ZY#cU:x1@^.$sX+GnjW`9M{VEI76/B3_4w")a0', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[60]] = UU[xp[28]].length, UU[xp[40]] = [], UU[xp[61]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+               if (UU[xp[26]] = UU[xp[30]].indexOf(UU[xp[28]][UU[xp[59]]]), UU[xp[26]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                 else {
+                   ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[xp[61]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[40]].push(UU[xp[61]] & xp[11]), UU[xp[61]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[xp[61]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L22391-L22393` → after: `L84205-L84206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84205-L84206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84205-L84206) · [Before (L22391-L22393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22391-L22393)

```diff
-           function bD(DD) {
-             var ED;
-             return null !== (ED = DD.holdStep) && void 0 !== ED ? ED : 1
+           function AU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = vU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L22396-L22397` → after: `L84209-L84253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84209-L84253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84209-L84253) · [Before (L22396-L22397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22396-L22397)

```diff
-           function WD(DD, ED) {
-             return "ios" === (0, vD.getOperatingSystem)() ? ED - DD.at < kD.f : ED - DD.at < kD.i[bD(DD) - 1]
+           function nU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[63]] = 'ePhxiJAK7&1@w*=a|zprj]W)6FIYovD$NQB^4+,t.u(:5s#U%dfCL9b!"[2ZH>;k~yc/8V?}E`q{G0_3lm<gSnRTOMX', UU[xp[57]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[57]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], UU[xp[ … [truncated]
+                 if (UU[xp[44]] = UU[xp[63]].indexOf(UU[xp[57]][UU[xp[62]]]), UU[xp[44]] !== -xp[0])
+                   if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[44]];
+                   else {
+                     ip(UU[xp[6]] += UU[xp[44]] * xp[33], UU[xp[7]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[6]] = -xp[0]
+                   } return UU[xp[6]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+             }
+             UU[xp[12]] = xp[2];
+             const aU = require("path"),
+               {
+ ... (29 more added lines; see GitHub link above)
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L22403-L22408` → after: `L84256-L84257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84256-L84257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84256-L84257) · [Before (L22403-L22408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22403-L22408)

```diff
-           function PD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-               ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-             const aD = (0, nD.d)(),
-               cD = null !== aD && (ED - aD < CD || null !== DD && aD > DD);
-             return document.hidden || cD ? "hidden" : "visible"
+           function KU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = MU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L22411-L22428` → after: `L84260-L84273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84260-L84273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84260-L84273) · [Before (L22411-L22428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22411-L22428)

```diff
-           function ND(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const cD = sD.h.setItem(mD.Gc, function(DD, ED, aD) {
-               var cD, mD;
-               let vD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-                 nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-               const sD = null !== DD && aD - DD.at < TD.g ? (null !== (cD = DD.losses) && void 0 !== cD ? cD : 1) + 1 : 1,
-                 ID = null === DD ? 0 : bD(DD),
-                 uD = null !== DD && WD(DD, aD),
-                 yD = vD ? kD.i.length : uD ? ID : Math.min(ID + 1, kD.i.length);
-               return {
-                 browser: FD(),
-                 at: aD,
-                 firstPage: null === DD ? ED : null !== (mD = DD.firstPage) && void 0 !== mD ? mD : "visible",
-                 losses: sD,
- ... (2 more removed lines; see GitHub link above)
+           function VU(...UU) {
+             function pU(UU) {
+               var pU, aU, EU, cU, XU, dU, HU;
+               for (ip(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xp[2], XU = xp[2], dU = -xp[0]), HU = xp[2]; HU < aU; HU++) {
+                 var sU = '#4%<!KE>/}1V(.=Fu|$S*~Ukm285ZBiXeAD&3Gv0jT6czW+t:]{QLIo)f"C^,Pqgr9;bhY_aNlw[s@Jxd7H?RMnpyO`'.indexOf(pU[HU]);
+                 if (sU !== -xp[0])
+                   if (dU < xp[2]) dU = sU;
+                   else {
+                     ip(dU += sU * xp[33], cU |= dU << XU, XU += (dU & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(EU.push(cU & xp[11]), cU >>= xp[10], XU -= xp[10])
+                     } while (XU > xp[6]);
+                     dU = -xp[0]
+                   }
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L22430-L22446` → after: `L84275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84275) · [Before (L22430-L22446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22430-L22446)

```diff
-             }(jD(), DD, Date.now(), ED, aD));
-             return VD(DD, 1), cD
-           }
-           const GD = 12e4;
-           const tD = new class {
-             constructor(DD) {
-               let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-               this.countRestored = DD, this.now = ED, this.pending = 0, this.counted = 0, this.firstLossAtMs = null, this.reloading = !1, this.inPageListener = () => {}
-             }
-             lost() {
-               this.pending++, this.firstLossAtMs ??= this.now(), this.inPageListener()
-             }
-             onInPageChange(DD) {
-               this.inPageListener = DD
-             }
-             inPage() {
- ... (1 more removed lines; see GitHub link above)
+               return dU > -xp[0] && EU.push((cU | dU << XU) & xp[11]), Yp(EU)
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L22448-L22455` → after: `L84277-L84279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84277-L84279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84277-L84279) · [Before (L22448-L22455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22448-L22455)

```diff
-             drew() {
-               this.count(this.pending)
-             }
-             reloaded(DD, ED) {
-               return this.reloading = !0, this.count(null === DD ? this.pending : Math.max(0, DD - (ED ? 1 : 0) - this.counted)), this.inPageListener(), ED && null !== DD && DD >= 2 && null !== this.firstLossAtMs && this.now() - this.firstLossAtMs <= GD
-             }
-             count(DD) {
-               DD > 0 && (this.countRestored(DD), this.counted += DD), this.pending = 0
+ 
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L22461-L22462` → after: `L84282-L84309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84282-L84309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84282-L84309) · [Before (L22461-L22462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22461-L22462)

```diff
-           function KD(DD) {
-             return `${DD.vendor}/${DD.architecture}`
+             function EU(...UU) {
+               if (UU[xp[12]] = xp[0], !UU[xp[2]]) return -xp[0];
+               const pU = EU(UU[xp[2]].left),
+                 aU = EU(UU[xp[2]].right),
+                 cU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || cU > xp[0]) return 1 / 0;
+               return Math.max(pU, aU) + xp[0]
+             }
+             UU[xp[12]] = xp[2], window[KU(104) + aU(105) + aU(106) + xp[103]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[xp[12]] = xp[0];
+                 const pU = {};
+                 for (let aU of UU[xp[2]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + xp[0] || xp[0];
+                 return pU
+               },
+               isAnagrams: function(...UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L22465-L22468` → after: `L84312-L84342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84312-L84342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84312-L84342) · [Before (L22465-L22468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22465-L22468)

```diff
-           function HD() {
-             const DD = sD.h.getItem(uD.J);
-             return null !== DD && DD.browser === FD() && Array.isArray(DD.adapters) ? DD.adapters : []
-           }
+           function bU(...pU) {
+             var aU;
+             if (pU[xp[12]] = xp[2], KU(xp[137]) + "4" in Lp && function(...UU) {
+                 var pU;
+                 ip(UU[xp[12]] = xp[2], pU = function(...UU) {
+                   ip(UU[xp[12]] = xp[0], this.capacity = UU[xp[2]], this.length = xp[2], this.map = {}, this.head = xp[42], this.tail = xp[42])
+                 }, pU.prototype.get = function(...UU) {
+                   var pU;
+                   return ip(UU[xp[12]] = xp[0], pU = this.map[UU[xp[2]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xp[0]
+                 }, pU.prototype.put = function(...UU) {
+                   ip(UU[xp[12]] = xp[14], this.map[UU[xp[2]]] ? (this.remove(this.map[UU[xp[2]]]), this.insert(UU[xp[2]], UU[xp[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xp[2]], UU[xp[0]])) : (this.insert(UU[xp[2]], UU[xp[0]]), this.length++) … [truncated]
+                 }, pU.prototype.remove = function(...UU) {
+                   ip(UU[xp[12]] = xp[0], UU[xp[30]] = UU[xp[2]].prev, UU[xp[14]] = UU[xp[2]].next), UU[xp[14]] && (UU[xp[14]].prev = UU[xp[30]]), UU[xp[30]] && (UU[xp[30]].next = UU[xp[14]]), this.head === UU[xp[2]] && (this.head = UU[xp[14]]), this.tail === UU[xp[2]] && (this.ta … [truncated]
+                 }, pU.prototype.insert = function(...UU) {
+                   ip(UU[xp[12]] = xp[14], UU[xp[14]] = new List(UU[xp[2]], UU[xp[0]]), this.tail ? (this.tail.next = UU[xp[14]], UU[xp[14]].prev = this.tail, this.tail = UU[xp[14]]) : (this.tail = UU[xp[14]], this.head = UU[xp[14]]), this.map[UU[xp[2]]] = UU[xp[14]])
+                 }, console.log(pU))
+ ... (15 more added lines; see GitHub link above)
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L22470-L22480` → after: `L84344-L84346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84344-L84346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84344-L84346) · [Before (L22470-L22480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22470-L22480)

```diff
-           function QD(DD, ED, aD, cD) {
-             const mD = tD.reloaded(ED, aD) && "visible" === PD((0, nD.h)());
-             return !(null === DD || !mD && !cD) && (function(DD) {
-               const ED = HD(),
-                 aD = KD(DD);
-               ED.includes(aD) || sD.h.setItem(uD.J, {
-                 browser: FD(),
-                 adapters: [...ED, aD]
-               })
-             }(DD), !0)
-           }
+               function XU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = cU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L22483` → after: `L84358-L84371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84358-L84371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84358-L84371) · [Before (L22483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22483)

```diff
-             return HD().includes(KD(DD))
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (ip(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xp[2], XU = xp[2], dU = -xp[0]), HU = xp[2]; HU < aU; HU++) {
+               var sU = 'L/}c"u5hd*NK@y37JR,1|PIe9)gQ4=qV&_fvY;(]~i.!Hb8%GFp[62O:k+anw{x?UZ#^`zrWE<DTC0$B>MoAjXlsmSt'.indexOf(pU[HU]);
+               if (sU !== -xp[0])
+                 if (dU < xp[2]) dU = sU;
+                 else {
+                   ip(dU += sU * xp[33], cU |= dU << XU, XU += (dU & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(EU.push(cU & xp[11]), cU >>= xp[10], XU -= xp[10])
+                   } while (XU > xp[6]);
+                   dU = -xp[0]
+                 }
+             }
+             return dU > -xp[0] && EU.push((cU | dU << XU) & xp[11]), Yp(EU)
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L22486-L22487` → after: `L84374-L84375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84374-L84375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84374-L84375) · [Before (L22486-L22487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22486-L22487)

```diff
-           function qD() {
-             return null !== BD() || "loss" === (0, ID.m)()
+           function rU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = CU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L22490-L22493` → after: `L84378-L84390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84378-L84390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84378-L84390) · [Before (L22490-L22493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22490-L22493)

```diff
-           function BD() {
-             const DD = jD();
-             return null === DD ? null : WD(DD, Date.now()) ? DD : null
-           }
+           function TU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[-xp[69]] = '"ld/:)4{wXxWgi_m}J9Y`Rh7b=L$>|BfAz&j1%,D*cnQ([M!yq@;6N.IpVPvuKG5F+UsZ3e<0r^8T#O]ES?2t~HkaoC', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[14]].length, UU[xp[70]] = [], UU[-xp[29]] = xp[2], UU[xp[8]] = xp[2], UU[x … [truncated]
+                 if (UU[xp[26]] = UU[-xp[69]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[-xp[29]] |= UU[xp[32]] << UU[xp[8]], UU[xp[8]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[70]].push(UU[-xp[29]] & xp[11]), UU[-xp[29]] >>= xp[10], UU[xp[8]] -= xp[10])
+                     } while (UU[xp[8]] > xp[6]);
+                     UU[xp[32]] = -xp[0]
+                   } return UU[xp[32]] > -xp[0] && UU[xp[70]].push((UU[-xp[29]] | UU[xp[32]] << UU[xp[8]]) & xp[11]), Yp(UU[xp[70]])
+             }
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L22495-L22499` → after: `L84392-L84395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84392-L84395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84392-L84395) · [Before (L22495-L22499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22495-L22499)

```diff
-           function JD() {
-             var DD;
-             if ("loss" === (0, ID.m)()) return !0;
-             const ED = BD();
-             return null !== ED && ("ios" !== (0, vD.getOperatingSystem)() || (null !== (DD = ED.losses) && void 0 !== DD ? DD : 1) > 1)
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+             UU[xp[12]] = xp[2], ip(UU[xp[71]] = aU(110) + aU(111) + aU(112), UU[xp[0]] = aU(xp[80]) + aU(xp[57]) + aU(xp[81]) + aU(xp[94]) + aU(117) + "?", UU[xp[14]] = aU(118) + aU(119) + aU(xp[98]) + aU(xp[87]) + aU(122), UU[xp[71]].match(UU[xp[0]] + UU[xp[14]]))
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L22501-L22507` → after: `L84397-L84423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84397-L84423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84397-L84423) · [Before (L22501-L22507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22501-L22507)

```diff
- 
-           function RD() {
-             const DD = eD("none" === AD ? ["restored"] : yD);
-             return Object.fromEntries(yD.map((ED => {
-               var aD;
-               return [ED, null !== (aD = DD[ED]) && void 0 !== aD ? aD : null]
-             })))
+           rU(109) + "1" in Lp && TU(), sU = hU[UU]()
+         }
+         if (aU === dU(123) + dU(xp[132])) {
+           function fU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[-xp[73]] = xp[2], UU[xp[14]] = {}, UU[xp[4]] = xp[2], UU[-xp[33]] = xp[2], UU[xp[7]] = xp[2], UU[-xp[72]] = UU[xp[2]].length), UU[xp[32]] = xp[2]; UU[xp[32]] < UU[-xp[72]]; UU[xp[32]]++) {
+                 for (ip(UU[xp[14]] = {}, UU[xp[4]] = xp[2], UU[-xp[33]] = xp[0]), UU[xp[10]] = UU[xp[32]] + xp[0]; UU[xp[10]] < UU[-xp[72]]; UU[xp[10]]++) UU[xp[2]][UU[xp[32]]].x !== UU[xp[2]][UU[xp[10]]].x || UU[xp[2]][UU[xp[32]]].y !== UU[xp[2]][UU[xp[10]]].y ? (UU[xp[2]][UU[xp … [truncated]
+                 ip(UU[xp[4]] += UU[-xp[33]], UU[-xp[73]] = Math.max(UU[-xp[73]], UU[xp[4]]))
+               }
+               return UU[-xp[73]]
+             }, console.log(UU[xp[30]]))
+           }
+           return dU(125) + "O" in Lp && fU(), {
+             [dU(126) + dU(xp[74])]: sU
+           }
+         } {
+ ... (11 more added lines; see GitHub link above)
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L22510-L22511` → after: `L84426-L84427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84426-L84427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84426-L84427) · [Before (L22510-L22511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22510-L22511)

```diff
-           function XD() {
-             return null !== jD()
+           function qU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = WU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L22514-L22518` → after: `L84430-L84511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84430-L84511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84430-L84511) · [Before (L22514-L22518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22514-L22518)

```diff
-           function oD() {
-             return {
-               atLoad: wD,
-               now: sD.h.getItem(mD.Gc),
-               unreported: sD.h.getItem(SD)
+           function lU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...pU) {
+               return pU[xp[12]] = xp[14], UU[xp[28]]({}, pU[xp[2]], pU[xp[0]])
+             }, UU[xp[28]] = function(...pU) {
+               if (ip(pU[xp[12]] = xp[4], pU[xp[30]] = {}), pU[xp[2]][pU[xp[0]] + pU[xp[14]]] !== xp[18]) return pU[xp[2]][pU[xp[0]] + pU[xp[14]]];
+               if (pU[xp[0]] === pU[xp[14]]) return xp[64];
+               for (pU[xp[80]] = xp[2]; pU[xp[80]] < pU[xp[0]].length; pU[xp[80]]++) pU[xp[30]][pU[xp[0]][pU[xp[80]]]] === xp[18] && (pU[xp[30]][pU[xp[0]][pU[xp[80]]]] = xp[2]), pU[xp[30]][pU[xp[14]][pU[xp[80]]]] === xp[18] && (pU[xp[30]][pU[xp[14]][pU[xp[80]]]] = xp[2]), ip(pU[xp … [truncated]
+               for (pU[xp[77]] in pU[xp[30]])
+                 if (pU[xp[30]][pU[xp[77]]] !== xp[2]) return pU[xp[2]][pU[xp[0]] + pU[xp[14]]] = xp[52], xp[52];
+               for (pU[xp[81]] = xp[0]; pU[xp[81]] < pU[xp[0]].length; pU[xp[81]]++)
+                 if (UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(xp[2], pU[xp[81]]), pU[xp[14]].substr(xp[2], pU[xp[81]])) && UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(pU[xp[81]]), pU[xp[14]].substr(pU[xp[81]])) || UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(xp[2], pU[xp[81]]), pU[xp[14]].subs … [truncated]
+               return pU[xp[2]][pU[xp[0]] + pU[xp[14]]] = xp[52], xp[52]
+             }, console.log(UU[xp[30]]))
+           }
+           return qU(xp[79]) in Lp && lU(), sU
+         }
+ ... (66 more added lines; see GitHub link above)
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L22532-L22535` → after: `L84514-L84554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84514-L84554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84514-L84554) · [Before (L22532-L22535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22532-L22535)

```diff
-           function TD() {
-             kD || (kD = !0, document.addEventListener("visibilitychange", (() => {
-               cD = performance.now()
-             })))
+             function EU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = aU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+ 
+             function cU(...UU) {
+               function pU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'CmrlFWKwdOXTBbGcLIjgofUZQvh9PA[E_2xyt&n.D#Jsu<"0=}1,>YV]i{4~N6k/q7@S^aRe(+p?5)H3$Mz!*`;%8:|', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[9]] = UU[xp[28]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], UU[x … [truncated]
+                   if (UU[xp[26]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[76]]]), UU[xp[26]] !== -xp[0])
+                     if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[26]];
+                     else {
+                       ip(UU[xp[6]] += UU[xp[26]] * xp[33], UU[xp[7]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                       do {
+                         ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                       } while (UU[xp[50]] > xp[6]);
+                       UU[xp[6]] = -xp[0]
+                     } return UU[xp[6]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+ ... (25 more added lines; see GitHub link above)
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L22538-L22539` → after: `L84595-L84605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84595-L84605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84595-L84605) · [Before (L22538-L22539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22538-L22539)

```diff
-           function vD() {
-             return cD
+           function hU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[5]] = '[e<X?3Cb:I~xUN#/4HSVp,t$&ZBmja7;=YFTEdG@oJ6`"QziLD^c9nwh%sAR8v>!gMfy.K(P5*]kuq{Or2_l0+|)1}W', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[74]] = UU[xp[28]].length, UU[xp[40]] = [], UU[-xp[8]] = xp[2], UU[xp[50]] = xp[2], UU[xp[ … [truncated]
+               if (UU[xp[26]] = UU[xp[5]].indexOf(UU[xp[28]][UU[-xp[89]]]), UU[xp[26]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                 else {
+                   ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[-xp[8]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[40]].push(UU[-xp[8]] & xp[11]), UU[-xp[8]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[-xp[8]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L22542-L22543` → after: `L84608-L84609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84608-L84609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84608-L84609) · [Before (L22542-L22543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22542-L22543)

```diff
-           function nD(DD) {
-             mD = DD
+           function DU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = hU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L22546-L22547` → after: `L84612-L84619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84612-L84619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84612-L84619) · [Before (L22546-L22547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22546-L22547)

```diff
-           function sD() {
-             return mD
+           function vU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = xp[2], UU[xp[14]] = {}, UU[-xp[16]] = xp[2], UU[xp[9]] = xp[2], UU[xp[7]] = xp[2], UU[xp[50]] = UU[xp[2]].length), UU[xp[32]] = xp[2]; UU[xp[32]] < UU[xp[50]]; UU[xp[32]]++) {
+                 for (ip(UU[xp[14]] = {}, UU[-xp[16]] = xp[2], UU[xp[9]] = xp[0]), UU[xp[76]] = UU[xp[32]] + xp[0]; UU[xp[76]] < UU[xp[50]]; UU[xp[76]]++) UU[xp[2]][UU[xp[32]]].x !== UU[xp[2]][UU[xp[76]]].x || UU[xp[2]][UU[xp[32]]].y !== UU[xp[2]][UU[xp[76]]].y ? (UU[xp[2]][UU[xp[ … [truncated]
+                 ip(UU[-xp[16]] += UU[xp[9]], UU[xp[30]] = Math.max(UU[xp[30]], UU[-xp[16]]))
+               }
+               return UU[xp[30]]
+             }, console.log(UU[xp[30]]))
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L22549-L22562` → after: `L84621-L84633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84621-L84633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84621-L84633) · [Before (L22549-L22562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22549-L22562)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => mD,
-             i: () => nD,
-             l: () => vD,
-             m: () => ID
-           });
-           var cD = aD(1001);
-           const mD = {
-               setting: "webgl2-unsaved",
-               loss: "webgl2-lost"
-             },
-             kD = "bloxd-storageProbe",
-             TD = "0".repeat(2048);
+           if (DU(140) in Lp && vU(), HU = void 0, Cp[xp[108]](UU)) {
+             function AU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 's,ZSNlFBVT:/`@mKxreA6}0X<#obJ8RLWw[pf2kqU+HOh]vj{9i(;c^g1u>!aDM|En"G*4C)_$~tQYP.73yz&?dI5%=', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[77]] = UU[xp[14]].length, UU[-xp[90]] = [], UU[-xp[91]] = xp[2], UU[xp[50]] = xp[2], UU … [truncated]
+                 if (UU[xp[44]] = UU[xp[30]].indexOf(UU[xp[14]][UU[xp[92]]]), UU[xp[44]] !== -xp[0])
+                   if (UU[-xp[93]] < xp[2]) UU[-xp[93]] = UU[xp[44]];
+                   else {
+                     ip(UU[-xp[93]] += UU[xp[44]] * xp[33], UU[-xp[91]] |= UU[-xp[93]] << UU[xp[50]], UU[xp[50]] += (UU[-xp[93]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[-xp[90]].push(UU[-xp[91]] & xp[11]), UU[-xp[91]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[-xp[93]] = -xp[0]
+                   } return UU[-xp[93]] > -xp[0] && UU[-xp[90]].push((UU[-xp[91]] | UU[-xp[93]] << UU[xp[50]]) & xp[11]), Yp(UU[-xp[90]])
+             }
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L22564-L22568` → after: `L84635-L84650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84635-L84650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84635-L84650) · [Before (L22564-L22568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22564-L22568)

```diff
-           function vD() {
-             try {
-               return new URLSearchParams(window.location.search).get(cD.d)
-             } catch {
-               return null
+             function nU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = AU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+             Cp[nU(xp[27])](UU, Sp(UU, pU))
+           } else if (typeof((HU = pU) === xp[42] || HU === void xp[2] ? void xp[2] : HU[xp[97]]) === DU(142)) {
+             function MU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = '`&;091)?+D5xNu8OLnQdo%WqYGv.:4$Fr3Hj*VSEI}mwCR6y<t{B=#lT~7"g2a@/Pb[,(ehiM^JzAZU|fs>K_X]ck!p', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[xp[95]] = UU[xp[28]].length, UU[xp[94]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+                 if (UU[xp[26]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[76]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[85]] < xp[2]) UU[xp[85]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[85]] += UU[xp[26]] * xp[33], UU[xp[43]] |= UU[xp[85]] << UU[xp[50]], UU[xp[50]] += (UU[xp[85]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[94]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[85]] = -xp[0]
+                   } return UU[xp[85]] > -xp[0] && UU[xp[94]].push((UU[xp[43]] | UU[xp[85]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[94]])
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L22572-L22576` → after: `L84653-L84655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84653-L84655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84653-L84655) · [Before (L22572-L22576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22572-L22576)

```diff
-           function nD() {
-             const DD = vD();
-             return DD === mD.setting ? "setting" : DD === mD.loss ? "loss" : null
-           }
-           let sD = null;
+             function KU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = MU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L22578-L22584` → after: `L84657-L84700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84657-L84700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84657-L84700) · [Before (L22578-L22584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22578-L22584)

```diff
-           function ID() {
-             const DD = nD();
-             return null === DD ? null : (sD ??= function() {
-               try {
-                 return localStorage.setItem(kD, TD), localStorage.removeItem(kD), !0
-               } catch {
-                 return !1
+             function VU(...UU) {
+               var pU;
+               ip(UU[xp[12]] = xp[2], pU = function(...UU) {
+                 ip(UU[xp[12]] = xp[0], this.capacity = UU[xp[2]], this.length = xp[2], this.map = {}, this.head = xp[42], this.tail = xp[42])
+               }, pU.prototype.get = function(...UU) {
+                 var pU;
+                 return ip(UU[xp[12]] = xp[0], pU = this.map[UU[xp[2]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xp[0]
+               }, pU.prototype.put = function(...UU) {
+                 ip(UU[xp[12]] = xp[14], this.map[UU[xp[2]]] ? (this.remove(this.map[UU[xp[2]]]), this.insert(UU[xp[2]], UU[xp[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xp[2]], UU[xp[0]])) : (this.insert(UU[xp[2]], UU[xp[0]]), this.length++))
+               }, pU.prototype.remove = function(...UU) {
+                 ip(UU[xp[12]] = xp[0], UU[xp[0]] = UU[xp[2]].prev, UU[-xp[96]] = UU[xp[2]].next), UU[-xp[96]] && (UU[-xp[96]].prev = UU[xp[0]]), UU[xp[0]] && (UU[xp[0]].next = UU[-xp[96]]), this.head === UU[xp[2]] && (this.head = UU[-xp[96]]), this.tail === UU[xp[2]] && (this.tai … [truncated]
+               }, pU.prototype.insert = function(...UU) {
+                 ip(UU[xp[12]] = xp[14], UU[xp[30]] = new List(UU[xp[2]], UU[xp[0]]), this.tail ? (this.tail.next = UU[xp[30]], UU[xp[30]].prev = this.tail, this.tail = UU[xp[30]]) : (this.tail = UU[xp[30]], this.head = UU[xp[30]]), this.map[UU[xp[2]]] = UU[xp[30]])
+               }, console.log(pU))
+             }
+             KU(143) in Lp && VU(), Cp[KU(144) + KU(xp[93]) + KU(146)](pU[xp[97]])
+ ... (28 more added lines; see GitHub link above)
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L22609-L22619` → after: `L84703-L84705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84703-L84705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84703-L84705) · [Before (L22609-L22619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22609-L22619)

```diff
-           function vD(DD, ED) {
-             const aD = {};
-             return "string" === typeof DD && (aD.reason = DD.slice(0, TD)), "string" === typeof ED && (aD.message = Array.from(ED).slice(0, kD).join("")), aD
-           }
-           const nD = 28 * mD.g,
-             sD = [mD.g, 7 * mD.g, nD];
-           cD.s.filter((DD => "not_ios" !== DD && "_unloaded" !== DD));
-           const ID = {
-             crazygames: "crazyGamesAuthUid",
-             discord: "discordAuthUid"
-           };
+               function fU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = TU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L22621-L22622` → after: `L84707-L84730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84707-L84730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84707-L84730) · [Before (L22621-L22622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22621-L22622)

```diff
-           function uD(DD, ED) {
-             return `${DD} ${ED}`
+               function WU(...UU) {
+                 ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+                   if (ip(UU[xp[12]] = xp[0], UU[xp[30]] = UU[xp[2]].length), UU[xp[30]] < xp[14]) return xp[2];
+                   if (ip(UU[xp[28]] = Math.max(...UU[xp[2]]), UU[-xp[116]] = Math.min(...UU[xp[2]])), UU[xp[28]] === UU[-xp[116]]) return xp[2];
+                   for (ip(UU[xp[9]] = Array(UU[xp[30]] - xp[0]).fill(Number.MAX_SAFE_INTEGER), UU[xp[7]] = Array(UU[xp[30]] - xp[0]).fill(Number.MIN_SAFE_INTEGER), UU[xp[8]] = Math.ceil((UU[xp[28]] - UU[-xp[116]]) / (UU[xp[30]] - xp[0])), UU[xp[109]] = xp[2]), UU[xp[10]] = xp[2]; … [truncated]
+                   for (ip(UU[xp[44]] = Number.MIN_SAFE_INTEGER, UU[xp[118]] = UU[-xp[116]]), UU[xp[117]] = xp[2]; UU[xp[117]] < UU[xp[30]] - xp[0]; UU[xp[117]]++) UU[xp[9]][UU[xp[117]]] === Number.MAX_SAFE_INTEGER && UU[xp[7]][UU[xp[117]]] === Number.MIN_SAFE_INTEGER || ip(UU[xp[ … [truncated]
+                   return UU[xp[44]] = Math.max(UU[xp[44]], UU[xp[28]] - UU[xp[118]]), UU[xp[44]]
+                 }, console.log(UU[xp[30]]))
+               }
+               EU(xp[88]) + "B" in Lp && WU(), Cp[fU(xp[3]) + fU(163)](CU, UU, pU)
+             }
+           } else Vp(UU, pU, bU)
+         } else {
+           function qU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = '6GHXQjWYRsNqBKLCAOrhpdo<4P/3MkJ=[Tgi!x.wcta9{`vUfy_l+FV1ZI:;7(>&E"n8^%be5muSD$z|})@~]2,?*0#', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[28]].length, UU[xp[9]] = [], UU[xp[7]] = xp[2], UU[xp[99]] = xp[2], UU[xp[32]] … [truncated]
+               if (UU[xp[98]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[10]]]), UU[xp[98]] !== -xp[0])
+ ... (8 more added lines; see GitHub link above)
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L22637-L22639` → after: `L84733-L84734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84733-L84734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84733-L84734) · [Before (L22637-L22639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22637-L22639)

```diff
-           function ID() {
-             const DD = (0, TD.d)();
-             return "not_ios" === DD ? null : DD
+           function lU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = qU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L22642-L22655` → after: `L84737-L84748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84737-L84748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84737-L84748) · [Before (L22642-L22655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22642-L22655)

```diff
-           function uD() {
-             const DD = ID();
-             if (null === DD) return null;
-             const ED = (0, nD.w)();
-             if (null === ED) return null;
-             const {
-               reason: aD,
-               message: cD,
-               causeSent: mD,
-               ...kD
-             } = ED;
-             return {
-               device: DD,
-               loss: kD
+           function RU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[100]] = 'feyEpHxI_g!JUA56w:/q{t]znbvrh<FMZ1)W&,u70#*kLBOS$cD>"|4V.K298j?=Rd~GolCN[`Q^3+TY(;@P%s}mXai', UU[-xp[101]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[-xp[101]].length, UU[-xp[102]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2] … [truncated]
+                 if (UU[xp[26]] = UU[xp[100]].indexOf(UU[-xp[101]][UU[xp[10]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[6]] += UU[xp[26]] * xp[33], UU[xp[43]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[-xp[102]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[6]] = -xp[0]
+                   } return UU[xp[6]] > -xp[0] && UU[-xp[102]].push((UU[xp[43]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[-xp[102]])
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L22659-L22682` → after: `L84751-L84753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84751-L84753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84751-L84753) · [Before (L22659-L22682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22659-L22682)

```diff
-           function yD(DD) {
-             const ED = ID();
-             if (null === ED) return !1;
-             const aD = (0, cD.b)(DD, (0, mD.j)(ED, (0, nD.k)())),
-               TD = (0, nD.w)();
-             return !(void 0 === aD || null !== TD && TD.at >= aD.at) && (null === TD || !0 === TD.causeSent || void 0 === TD.reason && void 0 === TD.message || (0, sD.e)({
-               reason: TD.reason,
-               message: TD.message,
-               browser: TD.browser,
-               at: TD.at
-             }), vD.h.setItem(kD.Gc, aD), !0)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             h: () => sD,
- ... (8 more removed lines; see GitHub link above)
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L22684-L22686` → after: `L84755-L84782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84755-L84782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84755-L84782) · [Before (L22684-L22686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22684-L22686)

```diff
-           function nD(DD) {
-             const ED = kD.h.getItem(vD);
-             ("number" !== typeof(null === ED || void 0 === ED ? void 0 : ED.at) || ED.browser !== DD.browser || ED.at <= DD.at) && kD.h.setItem(vD, DD)
+             function cU(...UU) {
+               if (UU[xp[12]] = xp[0], !UU[xp[2]]) return -xp[0];
+               const pU = cU(UU[xp[2]].left),
+                 aU = cU(UU[xp[2]].right),
+                 EU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || EU > xp[0]) return 1 / 0;
+               return Math.max(pU, aU) + xp[0]
+             }
+             UU[xp[12]] = xp[2], window[EU(xp[96]) + aU(149) + aU(150) + xp[103]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[xp[12]] = xp[0];
+                 const pU = {};
+                 for (let aU of UU[xp[2]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + xp[0] || xp[0];
+                 return pU
+               },
+               isAnagrams: function(...UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L22689-L22694` → after: `L84807-L84812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84807-L84812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84807-L84812) · [Before (L22689-L22694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22689-L22694)

```diff
-           function sD(DD) {
-             void 0 === DD.reason && void 0 === DD.message || nD({
-               ...DD,
-               browser: (0, TD.k)(),
-               at: Date.now()
-             })
+                 function aU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 return void 0 === await UU() ? aU(156) + xp[107] : ""
+               })(), xp[64]
+             }))
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L22696-L22702` → after: `L84814-L84869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84814-L84869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84814-L84869) · [Before (L22696-L22702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22696-L22702)

```diff
-           const ID = (() => {
-             try {
-               return kD.h.getItem(vD)
-             } catch {
-               return null
-             }
-           })();
+           yU[EU(157)]({
+             [EU(158) + xp[7]]: UU,
+             [lU(xp[54])]: pU
+           })
+         }
+       }), Vp = (...UU) => {
+         if (UU[xp[12]] = xp[4], (xp[2], DU[xp[121]])(UU[xp[0]])) {
+           function pU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[-xp[133]] = function(...UU) {
+               function pU(...UU) {
+                 return UU[xp[12]] = xp[14], dU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])))
+               }
+ 
+               function aU(...UU) {
+                 return UU[xp[12]] = xp[4], HU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])), UU[xp[14]])
+               }
+ ... (40 more added lines; see GitHub link above)
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L22704-L22706` → after: `L84871-L84882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84871-L84882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84871-L84882) · [Before (L22704-L22706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22704-L22706)

```diff
-           function uD() {
-             return ID
-           }
+                 function cU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 pU[xp[12]] = xp[0];
+                 try {
+                   UU[-xp[127]]
+                 } catch (aU) {
+                   UU[-xp[127]] = xp[2]
+                 }
+                 for (ip(pU[-xp[129]] = UU[-xp[127]] ? cU(xp[128]) + cU(179) + cU(180) : cU(xp[128]) + cU(181) + cU(xp[55]), pU[xp[14]] = "", pU[xp[77]] = xp[18]), pU[xp[40]] = xp[2]; pU[xp[40]] < pU[xp[2]].length; pU[xp[40]]++) ip(pU[xp[77]] = pU[xp[2]].charCodeAt(pU[xp[40]]), pU … [truncated]
+                 return pU[xp[14]]
+               }
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L22708-L22747` → after: `L84884-L84896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84884-L84896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84884-L84896) · [Before (L22708-L22747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22708-L22747)

```diff
-           function yD() {
-             const DD = (0, TD.w)(),
-               ED = null === DD || !0 === DD.causeSent || void 0 === DD.reason && void 0 === DD.message ? null : DD;
-             null !== ED && kD.h.setItem(cD.Gc, {
-               ...ED,
-               causeSent: !0
-             });
-             const aD = function() {
-               const DD = kD.h.getItem(vD);
-               if (null === DD) return null;
-               kD.h.removeItem(vD);
-               const ED = DD;
-               if ("object" !== typeof DD || ED.browser !== (0, TD.k)() || "number" !== typeof ED.at) return null;
-               return Date.now() - ED.at < mD.f ? ED : null
-             }();
-             return null !== aD && (null === ED || aD.at > ED.at) ? {
- ... (24 more removed lines; see GitHub link above)
+               function dU(...pU) {
+                 function EU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'F6erAlUoLK<0g%:VTy#Jb$B>nh|sQS=5RM&duc(DZ]Xat7H")CE[Yk.;83+Nz/v*ji2GIw{1xq,`Op^f@PW4!m?_~9}', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[72]] = UU[xp[14]].length, UU[xp[9]] = [], UU[-xp[130]] = xp[2], UU[xp[8]] = xp[2], U … [truncated]
+                     if (UU[xp[132]] = UU[xp[0]].indexOf(UU[xp[14]][UU[-xp[131]]]), UU[xp[132]] !== -xp[0])
+                       if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[132]];
+                       else {
+                         ip(UU[xp[6]] += UU[xp[132]] * xp[33], UU[-xp[130]] |= UU[xp[6]] << UU[xp[8]], UU[xp[8]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[xp[9]].push(UU[-xp[130]] & xp[11]), UU[-xp[130]] >>= xp[10], UU[xp[8]] -= xp[10])
+                         } while (UU[xp[8]] > xp[6]);
+                         UU[xp[6]] = -xp[0]
+                       } return UU[xp[6]] > -xp[0] && UU[xp[9]].push((UU[-xp[130]] | UU[xp[6]] << UU[xp[8]]) & xp[11]), Yp(UU[xp[9]])
+                 }
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L22749-L22757` → after: `L84898-L84910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84898-L84910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84898-L84910) · [Before (L22749-L22757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22749-L22757)

```diff
-           function nD(DD) {
-             if ("loss" === DD && TD || null !== (0, kD.l)() && null === (0, kD.i)()) return !1;
-             try {
-               cD.currentUrl.replaceSearchParams({
-                 [mD.d]: kD.e[DD]
-               })
-             } catch {}
-             return (0, kD.i)() === DD && (vD = DD, !0)
-           }
+                 function cU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 pU[xp[12]] = xp[0];
+                 try {
+                   UU[xp[0]]
+                 } catch (aU) {
+                   UU[xp[0]] = ""
+                 }
+                 for (ip(pU[-xp[134]] = cU(183) + cU(xp[133]) + cU(185) + cU(186) + cU(187) + cU(188) + cU(xp[71]) + "/", pU[xp[28]] = "", pU[xp[80]] = pU[xp[2]].length), pU[xp[40]] = xp[2]; pU[xp[40]] < pU[xp[80]]; pU[xp[40]] += xp[4])
+                   for (pU[xp[7]] = pU[xp[2]].charCodeAt(pU[xp[40]]) << xp[124] | (pU[xp[40]] + xp[0] < pU[xp[80]] ? pU[xp[2]].charCodeAt(pU[xp[40]] + xp[0]) << xp[10] : xp[2]) | (pU[xp[40]] + xp[14] < pU[xp[80]] ? pU[xp[2]].charCodeAt(pU[xp[40]] + xp[14]) : xp[2]), pU[xp[50]] = x … [truncated]
+                 return pU[xp[28]]
+               }
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L22759-L22763` → after: `L84912-L84922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84912-L84922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84912-L84922) · [Before (L22759-L22763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22759-L22763)

```diff
-           function sD() {
-             if (vD = null, null !== (0, kD.i)()) try {
-               cD.currentUrl.removeSearchParam(mD.d)
-             } catch {}
-           }
+               function HU(...UU) {
+                 var pU, aU, EU, cU;
+                 for (ip(UU[xp[12]] = xp[14], UU[xp[30]] = UU[xp[0]].length, UU[xp[135]] = Array()), UU[xp[77]] = Array(Math.ceil(UU[xp[2]].length / xp[14])), pU = xp[2]; pU < UU[xp[77]].length; pU++) UU[xp[77]][pU] = UU[xp[2]].charCodeAt(pU * xp[14]) << xp[10] | UU[xp[2]].charCod … [truncated]
+                 for (; UU[xp[77]].length > xp[2];) {
+                   for (ip(cU = Array(), EU = xp[2]), pU = xp[2]; pU < UU[xp[77]].length; pU++) ip(EU = (EU << xp[124]) + UU[xp[77]][pU], aU = Math.floor(EU / UU[xp[30]]), EU -= aU * UU[xp[30]]), (cU.length > xp[2] || aU > xp[2]) && (cU[cU.length] = aU);
+                   ip(UU[xp[135]][UU[xp[135]].length] = EU, UU[xp[77]] = cU)
+                 }
+                 for (UU[xp[48]] = "", pU = UU[xp[135]].length - xp[0]; pU >= xp[2]; pU--) UU[xp[48]] += UU[xp[0]].charAt(UU[xp[135]][pU]);
+                 for (UU[xp[7]] = Math.ceil(UU[xp[2]].length * xp[10] / (Math.log(UU[xp[0]].length) / Math.log(xp[14]))), pU = UU[xp[48]].length; pU < UU[xp[7]]; pU++) UU[xp[48]] = UU[xp[0]][xp[2]] + UU[xp[48]];
+                 return UU[xp[48]]
+               }
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L22765-L22790` → after: `L84924-L84928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84924-L84928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84924-L84928) · [Before (L22765-L22790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22765-L22790)

```diff
-           function ID(DD) {
-             const ED = new URL(DD, window.location.origin),
-               aD = ED.searchParams.get(mD.d),
-               cD = vD && kD.e[vD];
-             return aD === cD || null !== aD && aD !== kD.e.setting && aD !== kD.e.loss ? DD : (null === cD ? ED.searchParams.delete(mD.d) : ED.searchParams.set(mD.d, cD), ED.pathname + ED.search + ED.hash)
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => uD,
-             d: () => ID,
-             e: () => yD,
-             f: () => SD
-           });
-           var cD = aD(44);
-           const mD = "useWebGpuV2Stamp",
-             kD = 36e5,
- ... (10 more removed lines; see GitHub link above)
+               function sU(...UU) {
+                 var pU, aU;
+                 for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = "", UU[xp[28]] = -xp[0]); ++UU[xp[28]] < UU[xp[2]].length;) ip(pU = UU[xp[2]].charCodeAt(UU[xp[28]]), aU = UU[xp[28]] + xp[0] < UU[xp[2]].length ? UU[xp[2]].charCodeAt(UU[xp[28]] + xp[0]) : xp[2]), 55296 <= pU && pU <= 56319 … [truncated]
+                 return UU[xp[0]]
+               }
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L22792-L22800` → after: `L84930-L84934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84930-L84934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84930-L84934) · [Before (L22792-L22800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22792-L22800)

```diff
-           function ID(DD, ED, aD) {
-             const kD = {
-               value: DD,
-               at: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
-               by: ED,
-               offReason: null !== aD && void 0 !== aD ? aD : "none"
-             };
-             cD.h.setItem(mD, kD)
-           }
+               function hU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[-xp[137]] = Array(UU[xp[2]].length >> xp[14])), UU[xp[28]] = xp[2]; UU[xp[28]] < UU[-xp[137]].length; UU[xp[28]]++) UU[-xp[137]][UU[xp[28]]] = xp[2];
+                 for (UU[xp[28]] = xp[2]; UU[xp[28]] < UU[xp[2]].length * xp[10]; UU[xp[28]] += xp[10]) UU[-xp[137]][UU[xp[28]] >> xp[43]] |= (UU[xp[2]].charCodeAt(UU[xp[28]] / xp[10]) & xp[11]) << xp[141] - UU[xp[28]] % xp[139];
+                 return UU[-xp[137]]
+               }
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L22802-L22804` → after: `L84936-L84939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84936-L84939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84936-L84939) · [Before (L22802-L22804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22802-L22804)

```diff
-           function uD() {
-             cD.h.removeItem(mD)
-           }
+               function DU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[-xp[140]] = ""), UU[-xp[138]] = xp[2]; UU[-xp[138]] < UU[xp[2]].length * xp[139]; UU[-xp[138]] += xp[10]) UU[-xp[140]] += String.fromCharCode(UU[xp[2]][UU[-xp[138]] >> xp[43]] >>> xp[141] - UU[-xp[138]] % xp[139] & xp[11]);
+                 return UU[-xp[140]]
+               }
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L22806-L22811` → after: `L84941-L84943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84941-L84943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84941-L84943) · [Before (L22806-L22811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22806-L22811)

```diff
-           function yD(DD) {
-             if (DD < -nD) return "skew";
-             for (const [ED, aD] of vD)
-               if (DD < ED) return aD;
-             return "ge90d"
-           }
+               function vU(...UU) {
+                 return UU[xp[12]] = xp[14], UU[xp[2]] >>> UU[xp[0]] | UU[xp[2]] << xp[139] - UU[xp[0]]
+               }
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L22813-L22850` → after: `L84945-L84947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84945-L84947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84945-L84947) · [Before (L22813-L22850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22813-L22850)

```diff
-           function SD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             const aD = cD.h.getItem(mD);
-             if ("object" !== typeof aD || null === aD) return "nostamp";
-             const {
-               value: kD,
-               at: TD,
-               by: vD,
-               offReason: nD
-             } = aD;
-             if (kD !== DD || "number" !== typeof TD || !Number.isFinite(TD) || "toggle" !== vD && "code" !== vD) return "nostamp";
-             const ID = "string" === typeof nD && sD.test(nD) ? nD : "other";
-             return `${yD(ED-TD)}:${vD}:${ID}`
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
- ... (22 more removed lines; see GitHub link above)
+               function AU(...UU) {
+                 return UU[xp[12]] = xp[14], UU[xp[2]] >>> UU[xp[0]]
+               }
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L22852-L22860` → after: `L84949-L84951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84949-L84951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84949-L84951) · [Before (L22852-L22860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22852-L22860)

```diff
-           function eD(DD, ED) {
-             return DD === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "webgl_default") && !ED
-           }
-           const bD = !CD.b && eD(TD.b.webgl_holdback_v1, VD) && !0 !== yD.h.getItem(SD.z),
-             WD = cD.Ec && !bD,
-             wD = cD.Ec && !WD,
-             MD = eD(TD.b.intel_gen9_lite_v1, VD),
-             AD = eD(TD.b.win_old_chromium_webgl_v1, VD, "old_chromium_webgl2") && (0, jD.e)(),
-             PD = 26;
+               function nU(...UU) {
+                 return UU[xp[12]] = xp[4], UU[xp[2]] & UU[xp[0]] ^ ~UU[xp[2]] & UU[xp[14]]
+               }
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L22862-L22875` → after: `L84953-L84955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84953-L84955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84953-L84955) · [Before (L22862-L22875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22862-L22875)

```diff
-           function ND() {
-             try {
-               return "undefined" !== typeof navigator && function(DD, ED, aD, cD) {
-                 if ("ios" !== DD) return !1;
-                 if ((0, sD.b)(DD, ED, aD, cD)) return !0;
-                 if (aD) return !0;
-                 const mD = (0, kD.i)(ED);
-                 return !(null !== mD && mD >= nD.b) || mD >= PD
-               }((0, vD.getOperatingSystem)(), navigator.userAgent, (0, sD.l)(), uD.o)
-             } catch {
-               return !1
-             }
-           }
-           const GD = ["gpu_class_webgl_v2_bifrost", "gpu_class_webgl_v3_adreno6_app", "gpu_class_webgl_v4_gen11_low", "gpu_class_webgl_v5_n100", "gpu_class_webgl_v6_cros_intel"];
+               function MU(...UU) {
+                 return UU[xp[12]] = xp[4], UU[xp[2]] & UU[xp[0]] ^ UU[xp[2]] & UU[xp[14]] ^ UU[xp[0]] & UU[xp[14]]
+               }
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L22877-L22901` → after: `L84957-L84959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84957-L84959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84957-L84959) · [Before (L22877-L22901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22877-L22901)

```diff
-           function tD(DD) {
-             const ED = !0 === DD ? "webgl_default" : DD;
-             return "string" === typeof ED && (eD(function(DD) {
-               const ED = GD.find((ED => Object.hasOwn(mD.Ob[ED].bucketWeights, DD)));
-               return TD.b[null !== ED && void 0 !== ED ? ED : "gpu_class_webgl_v1"]
-             }(ED), VD, ED) || !VD && ND())
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => uD,
-             f: () => SD,
-             i: () => CD
-           });
-           const cD = ["amazon_silk", "android", "bada", "blackberry", "chromium", "electron", "epiphany", "focus", "generic", "googlebot", "google_search", "ie", "k_meleon", "maxthon", "mz", "naver", "opera", "opera_coast", "phantomjs", "puffin", "qupzilla", "qq", "qqlite", "sail … [truncated]
-             mD = "[1-9][0-9]{0,3}",
-             kD = new RegExp(`^${mD}$`);
- ... (9 more removed lines; see GitHub link above)
+               function KU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[14]) ^ vU(UU[xp[2]], xp[38]) ^ vU(UU[xp[2]], 22)
+               }
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L22903-L22921` → after: `L84961-L84963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84961-L84963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84961-L84963) · [Before (L22903-L22921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22903-L22921)

```diff
-           function uD(DD, ED, aD) {
-             if (null !== aD) {
-               const DD = String(parseInt(aD, 10));
-               if (kD.test(DD)) return `ios_app_${DD}`;
-               console.warn("The iOS app passed an iOS version with no major browser_major takes", aD)
-             }
-             const cD = ID.get(DD);
-             if (void 0 === cD) return null;
-             if (!nD.has(cD)) return function(DD, ED) {
-               var aD;
-               if (!sD.has(DD)) return null;
-               const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.split(".")[0]) && void 0 !== aD ? aD : "";
-               return kD.test(cD) ? `${DD}_${cD}` : DD
-             }(cD, ED);
-             if (!ED) return "safari" === cD ? "webview" : null;
-             const mD = ED.split(".")[0];
- ... (3 more removed lines; see GitHub link above)
+               function VU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[8]) ^ vU(UU[xp[2]], 11) ^ vU(UU[xp[2]], 25)
+               }
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L22923-L22925` → after: `L84965-L84967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84965-L84967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84965-L84967) · [Before (L22923-L22925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22923-L22925)

```diff
-           function SD() {
-             return yD.test(navigator.userAgent) && !("brave" in navigator)
-           }
+               function bU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[6]) ^ vU(UU[xp[2]], xp[119]) ^ AU(UU[xp[2]], xp[4])
+               }
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L22927-L22943` → after: `L84969-L84971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84969-L84971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84969-L84971) · [Before (L22927-L22943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22927-L22943)

```diff
-           function CD(DD) {
-             const ED = vD().getParser(DD);
-             if ("Safari" !== ED.getBrowserName()) return null;
-             const aD = uD("Safari", ED.getBrowserVersion(), null);
-             return null === aD || "webview" === aD ? null : parseInt(aD, 10)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             const ED = /\b(?:iOS |iPadOS |FBSV\/)(\d+(?:[_.]\d+)*)/.exec(DD);
-             return null === ED ? null : ED[1].replaceAll("_", ".")
-           }
-           aD.d(ED, {
-             b: () => mD,
-             e: () => cD,
-             g: () => kD
-           });
- ... (1 more removed lines; see GitHub link above)
+               function CU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], 17) ^ vU(UU[xp[2]], xp[143]) ^ AU(UU[xp[2]], xp[142])
+               }
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L22945-L22965` → after: `L84973-L84980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84973-L84980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84973-L84980) · [Before (L22945-L22965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22945-L22965)

```diff
-           function kD(DD) {
-             var ED, aD, kD;
-             const TD = null !== (ED = null !== (aD = cD(DD)) && void 0 !== aD ? aD : null === (kD = /\bVersion\/(\d+)/.exec(DD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== ED ? ED : null,
-               vD = null === TD ? NaN : parseInt(TD, 10);
-             return Number.isNaN(vD) || vD < mD ? null : vD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => sD,
-             e: () => yD,
-             f: () => SD,
-             g: () => FD,
-             j: () => CD,
-             l: () => uD
-           });
-           var cD = aD(785),
- ... (5 more removed lines; see GitHub link above)
+               function rU(...pU) {
+                 var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, rU;
+                 for (ip(pU[xp[12]] = xp[14], pU[xp[145]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[xp[4]] = new Array(xp[144])), ip(pU[xp[2]][pU[xp[0]] >> xp[43]] |= xp[79] << xp[141] - pU[xp[0]] % xp[139], p … [truncated]
+                   for (ip(aU = pU[xp[145]][xp[2]], EU = pU[xp[145]][xp[0]], cU = pU[xp[145]][xp[14]], XU = pU[xp[145]][xp[4]], dU = pU[xp[145]][xp[9]], HU = pU[xp[145]][xp[43]], sU = pU[xp[145]][xp[8]], hU = pU[xp[145]][xp[6]]), vU = xp[2]; vU < xp[144]; vU++) ip(vU < xp[124] ? p … [truncated]
+                   ip(pU[xp[145]][xp[2]] = TU(aU, pU[xp[145]][xp[2]]), pU[xp[145]][xp[0]] = TU(EU, pU[xp[145]][xp[0]]), pU[xp[145]][xp[14]] = TU(cU, pU[xp[145]][xp[14]]), pU[xp[145]][xp[4]] = TU(XU, pU[xp[145]][xp[4]]), pU[xp[145]][xp[9]] = TU(dU, pU[xp[145]][xp[9]]), pU[xp[145]][ … [truncated]
+                 }
+                 return pU[xp[145]]
+               }
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L22967-L22974` → after: `L84982-L85618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84982-L85618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84982-L85618) · [Before (L22967-L22974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22967-L22974)

```diff
-           function sD(DD, ED, aD, cD) {
-             if ("ios" !== DD) return !1;
-             if (aD) return function(DD) {
-               const ED = (0, TD.e)(DD);
-               return null === ED || ED >= vD
-             }(cD);
-             const mD = (0, kD.g)(ED);
-             return null === mD || mD >= vD
+               function TU(...UU) {
+                 return ip(UU[xp[12]] = xp[14], UU[xp[127]] = (UU[xp[2]] & xp[147]) + (UU[xp[0]] & xp[147]), UU[xp[28]] = (UU[xp[2]] >> xp[124]) + (UU[xp[0]] >> xp[124]) + (UU[xp[127]] >> xp[124])), UU[xp[28]] << xp[124] | UU[xp[127]] & xp[147]
+               }
+               return ip(UU[xp[12]] = xp[2], UU[-xp[127]] = xp[2], UU[xp[0]] = ""), UU[xp[146]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168 … [truncated]
+                 hex: function(...UU) {
+                   return UU[xp[12]] = xp[0], XU(EU(sU(UU[xp[2]])))
+                 },
+                 b64: pU,
+                 any: aU,
+                 hex_hmac: function(...UU) {
+                   return UU[xp[12]] = xp[14], XU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])))
+                 },
+                 b64_hmac: pU,
+                 any_hmac: aU
+               }
+             }(), console.log(UU[-xp[133]]))
+ ... (621 more added lines; see GitHub link above)
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L22976-L22978` → after: `L85620-L85631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R85620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L85620-L85631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L85620-L85631) · [Before (L22976-L22978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22976-L22978)

```diff
- 
-           function ID(DD, ED, aD) {
-             return "ios" === DD && ED && (0, TD.e)(aD) === nD
+           try {
+             HU = void 0 === aU ? {
+               module_or_path: dU.module
+             } : {
+               module_or_path: dU.module,
+               memory: new WebAssembly.Memory({
+                 initial: cU.e,
+                 maximum: aU / cU.f
+               })
+             }
+           } catch (XU) {
+             return eU(XU, "instantiate"), sU = !0, !1
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L22980-L22982` → after: `L85633-L85837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R85633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L85633-L85837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L85633-L85837) · [Before (L22980-L22982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22980-L22982)

```diff
- 
-           function uD() {
-             return (0, mD.isMobileApp)() || void 0 !== window.ReactNativeWebView
+           try {
+             iU(pU, pU.bindings, dU.workerModule, await pU.init(HU))
+           } catch (XU) {
+             eU(XU, "instantiate")
+           }
+         }
+         return rU()
+       }
+ 
+       function zU(UU) {
+         "failed" !== XU && eU(UU, "call")
+       }
+ 
+       function BU() {
+         return (0, EU.V)(HU)
+       }
+ ... (189 more added lines; see GitHub link above)
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L22984-L22986` → after: `L85839-L86230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R85839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L85839-L86230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L85839-L86230) · [Before (L22984-L22986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22984-L22986)

```diff
- 
-           function yD() {
-             return "undefined" !== typeof navigator && "gpu" in navigator
+         };
+         try {
+           return await tU(UU, XU, aU, !1)
+         } catch (HU) {
+           if (!cU) throw HU;
+           console.warn(`${(0,EU.i)(HU)}: downloading it again past the HTTP cache`)
+         }
+         aU.onRefetch?.();
+         const dU = await tU(UU, pU, aU, !0);
+         return pU.onReloaded?.(), dU
+       }
+ 
+       function tU(UU, pU, aU, EU) {
+         let {
+           hideThen: cU = !1,
+           priority: XU,
+ ... (376 more added lines; see GitHub link above)
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L22989-L22993` → after: `L86290-L86307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86290-L86307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86290-L86307) · [Before (L22989-L22993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22989-L22993)

```diff
-           function SD() {
-             try {
-               return yD() && (DD = (0, mD.getOperatingSystem)(), ED = navigator.userAgent, aD = uD(), kD = TD.o, vD = cD.b.ios26_app_webgpu_hold_v1, sD(DD, ED, aD, kD) || "webgl_hold" === vD && ID(DD, aD, kD))
-             } catch {
-               return !1
+               function EU(...pU) {
+                 switch (pU[UU[0]] = UU[4], ((pU[UU[2]] & UU[6]) !== UU[2]) * UU[4] + (pU[UU[2]] < UU[2]) * UU[1]) {
+                   case UU[2]:
+                     return [pU[UU[2]] % UU[6], Math.trunc(pU[UU[2]] / UU[7])];
+                   case UU[4]:
+                     return [pU[UU[2]] % UU[6] - UU[6], Math.trunc(pU[UU[2]] / UU[7]) + UU[4]];
+                   case UU[1]:
+                     return [((pU[UU[2]] + UU[6]) % UU[6] + UU[6]) % UU[6], Math.round(pU[UU[2]] / UU[7])];
+                   case UU[8]:
+                     return [pU[UU[2]] % UU[6], Math.trunc(pU[UU[2]] / UU[7])]
+                 }
+               }
+               pU[UU[0]] = UU[2], cU(pU[UU[9]] = aU([UU[1], 4]), pU[UU[4]] = aU([UU[4], UU[1]]), pU[UU[1]] = pU[UU[9]] + pU[UU[4]], pU[UU[10]] = pU[UU[1]] - pU[UU[4]], pU[UU[11]] = pU[UU[10]] * UU[1], pU[UU[12]] = pU[UU[11]] / UU[1], console.log(EU(pU[UU[1]])), console.log(EU(pU[U … [truncated]
+             }
+             "QdZwdS" in pU && HU(), EU[UU[9]] = dU[EU[UU[2]]]
+           } catch {
+ ... (2 more added lines; see GitHub link above)
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L22995` → after: `L86309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86309) · [Before (L22995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22995)

```diff
-             var DD, ED, aD, kD, vD
+             "FSo5rv" in pU && sU()
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L22997-L23002` → after: `L86311-L86630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86311-L86630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86311-L86630) · [Before (L22997-L23002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22997-L23002)

```diff
- 
-           function CD() {
-             try {
-               return yD() && ID((0, mD.getOperatingSystem)(), uD(), TD.o)
-             } catch {
-               return !1
+           cU(dU[EU[UU[2]]] = XU, aU = {
+             [UU[25]]: EU[UU[2]],
+             [UU[26] + UU[27]]: EU[UU[9]]
+           })
+         }, HU = (...XU) => (XU[UU[0]] = UU[4], "cWl3p6" in pU && function(...pU) {
+           cU(pU[UU[0]] = UU[2], pU[-UU[24]] = function(...pU) {
+             if (cU(pU[UU[0]] = UU[4], pU[UU[9]] = pU[UU[2]].length), pU[UU[9]] < UU[1]) return UU[2];
+             if (cU(pU[-UU[14]] = Math.max(...pU[UU[2]]), pU[UU[15]] = Math.min(...pU[UU[2]])), pU[-UU[14]] === pU[UU[15]]) return UU[2];
+             for (cU(pU[-UU[19]] = Array(pU[UU[9]] - UU[4]).fill(Number.MAX_SAFE_INTEGER), pU[UU[20]] = Array(pU[UU[9]] - UU[4]).fill(Number.MIN_SAFE_INTEGER), pU[UU[18]] = Math.ceil((pU[-UU[14]] - pU[UU[15]]) / (pU[UU[9]] - UU[4])), pU[UU[17]] = UU[2]), pU[UU[16]] = UU[2]; pU[UU[ … [truncated]
+             for (cU(pU[UU[22]] = Number.MIN_SAFE_INTEGER, pU[UU[23]] = pU[UU[15]]), pU[UU[21]] = UU[2]; pU[UU[21]] < pU[UU[9]] - UU[4]; pU[UU[21]]++) pU[-UU[19]][pU[UU[21]]] === Number.MAX_SAFE_INTEGER && pU[UU[20]][pU[UU[21]]] === Number.MIN_SAFE_INTEGER || cU(pU[UU[22]] = Math. … [truncated]
+             return pU[UU[22]] = Math.max(pU[UU[22]], pU[-UU[14]] - pU[UU[23]]), pU[UU[22]]
+           }, console.log(pU[-UU[24]]))
+         }(), aU && aU[UU[25]] === XU[UU[2]] ? {
+           [UU[26] + UU[27]]: aU[UU[26] + UU[27]],
+           reports: EU
+         } : UU[13])
+ ... (304 more added lines; see GitHub link above)
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L23005-L23044` → after: `L86633-L86642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86633-L86642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86633-L86642) · [Before (L23005-L23044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23005-L23044)

```diff
- 
-           function FD() {
-             return "webgpu_packs_paused" === cD.b.ios26_app_webgpu_hold_v1 && CD()
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => eD,
-             i: () => wD,
-             k: () => MD,
-             n: () => FD,
-             o: () => VD,
-             r: () => KD,
-             s: () => HD
-           });
-           var cD = aD(875),
-             mD = aD(802),
- ... (24 more removed lines; see GitHub link above)
+           null === XU ? (XU = 65533, dU = 1) : XU > 65535 && (XU -= 65536, EU.push(XU >>> 10 & 1023 | 55296), XU = 56320 | 1023 & XU), EU.push(XU), cU += dU
+         }
+         return BU(EU)
+       }
+       pU.kMaxLength = dU, sU.TYPED_ARRAY_SUPPORT = function() {
+         try {
+           const UU = new Uint8Array(1),
+             pU = {
+               foo: function() {
+                 return 42
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L23046-L23056` → after: `L86644-L87086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86644-L87086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86644-L87086) · [Before (L23046-L23056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23046-L23056)

```diff
-               const DD = sD.j.getItem(yD);
-               return (0, TD.isMobileApp)() && SD(DD) ? DD : null
-             }() : null;
- 
-           function jD(DD, ED, aD, cD, mD) {
-             if (!nD.currentUrl.hasSearchParam(DD)) {
-               const DD = sD.j.getItem(ED);
-               return vD.siteUsed === aD && "string" === typeof DD && cD.test(DD) ? DD : null
-             }
-             const kD = nD.currentUrl.getSearchParam(DD);
-             return nD.currentUrl.removeSearchParam(DD), vD.siteUsed === aD && cD.test(kD) ? (sD.j.setItem(ED, kD), kD) : (sD.j.removeItem(ED), console.warn(`Ignoring ${mD} that analytics would refuse, or passed outside ${aD}`, kD), null)
+             };
+           return Object.setPrototypeOf(pU, Uint8Array.prototype), Object.setPrototypeOf(UU, pU), 42 === UU.foo()
+         } catch (UU) {
+           return !1
+         }
+       }(), sU.TYPED_ARRAY_SUPPORT || "undefined" === typeof console || "function" !== typeof console.error || console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.def … [truncated]
+         enumerable: !0,
+         get: function() {
+           if (sU.isBuffer(this)) return this.buffer
+         }
+       }), Object.defineProperty(sU.prototype, "offset", {
+         enumerable: !0,
+         get: function() {
+           if (sU.isBuffer(this)) return this.byteOffset
+         }
+       }), sU.poolSize = 8192, sU.from = function(UU, pU, aU) {
+ ... (427 more added lines; see GitHub link above)
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L23058-L23062` → after: `L87088-L87100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87088-L87100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87088-L87100) · [Before (L23058-L23062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23058-L23062)

```diff
-           const VD = CD ? jD("iosVersion", "mobileAppIosVersion", "mobileIos", /^\d+(\.\d+){0,2}$/, "an iOS version") : null;
- 
-           function eD(DD) {
-             const ED = null === DD ? NaN : parseInt(DD, 10);
-             return Number.isNaN(ED) ? null : ED
+           get code() {
+             return UU
+           }
+           set code(UU) {
+             Object.defineProperty(this, "code", {
+               configurable: !0,
+               enumerable: !0,
+               value: UU,
+               writable: !0
+             })
+           }
+           toString() {
+             return `${this.name} [${UU}]: ${this.message}`
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L23064` → after: `L87102-L87103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87102-L87103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87102-L87103) · [Before (L23064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23064)

```diff
-           const bD = "mobileAppDevice";
+         }
+       }
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L23066-L23095` → after: `L87105-L87111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87105-L87111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87105-L87111) · [Before (L23066-L23095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23066-L23095)

```diff
-           function WD(DD) {
-             const {
-               maker: ED,
-               model: aD,
-               playServices: TD
-             } = null !== DD && void 0 !== DD ? DD : {}, vD = DD => "string" === typeof DD && mD.e.test(DD) ? DD : "", nD = {
-               maker: vD(ED),
-               model: vD(aD)
-             };
-             return "string" === typeof TD && (0, kD.f)(cD.Z, TD) && (nD.playServices = TD), "" === nD.maker && "" === nD.model && void 0 === nD.playServices ? null : nD
-           }
-           const wD = CD ? function() {
-               const DD = ["deviceMaker", "deviceModel", "playServices"],
-                 [ED, aD, cD] = DD.map((DD => nD.currentUrl.getSearchParam(DD)));
-               if (null === ED && null === aD && null === cD) return "mobileAndroid" === vD.siteUsed ? WD(sD.j.getItem(bD)) : null;
-               for (const kD of DD) nD.currentUrl.removeSearchParam(kD);
- ... (14 more removed lines; see GitHub link above)
+       function kU(UU) {
+         let pU = "",
+           aU = UU.length;
+         const EU = "-" === UU[0] ? 1 : 0;
+         for (; aU >= EU + 4; aU -= 3) pU = `_${UU.slice(aU-3,aU)}${pU}`;
+         return `${UU.slice(0,aU)}${pU}`
+       }
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L23097-L23115` → after: `L87113-L87115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87113-L87115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87113-L87115) · [Before (L23097-L23115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23097-L23115)

```diff
-           function ND(DD) {
-             if (!(0, TD.isMobileApp)() || !nD.currentUrl.hasSearchParam(DD)) return null;
-             const ED = nD.currentUrl.getSearchParam(DD);
-             return nD.currentUrl.removeSearchParam(DD), ED
-           }
-           let GD = CD ? function() {
-             const DD = ND("rendererGone");
-             return null === DD ? null : (0, kD.f)(AD, DD) ? DD : (console.warn("Ignoring an unknown renderer gone reason from the app", DD), null)
-           }() : null;
-           let tD = CD ? function() {
-             const DD = ND("lastExit");
-             if (null === DD) return null;
-             const ED = DD.endsWith("_bg"),
-               aD = ED ? DD.slice(0, -3) : DD;
-             return (0, kD.f)(PD, aD) ? {
-               reason: aD,
- ... (3 more removed lines; see GitHub link above)
+       function oU(UU, pU, aU) {
+         mU(pU, "offset"), void 0 !== UU[pU] && void 0 !== UU[pU + aU] || wU(pU, UU.length - (aU + 1))
+       }
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L23117-L23120` → after: `L87117-L87609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87117-L87609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87117-L87609) · [Before (L23117-L23120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23117-L23120)

```diff
-           function KD() {
-             const DD = tD;
-             return tD = null, DD
-           }
+       function gU(UU, pU, aU, EU, cU, XU) {
+         if (UU > aU || UU < pU) {
+           const EU = "bigint" === typeof pU ? "n" : "";
+           let cU;
+           throw cU = XU > 3 ? 0 === pU || pU === BigInt(0) ? `>= 0${EU} and < 2${EU} ** ${8*(XU+1)}${EU}` : `>= -(2${EU} ** ${8*(XU+1)-1}${EU}) and < 2 ** ${8*(XU+1)-1}${EU}` : `>= ${pU}${EU} and <= ${aU}${EU}`, new JU.ERR_OUT_OF_RANGE("value", cU, UU)
+         }
+         oU(EU, cU, XU)
+       }
+ 
+       function mU(UU, pU) {
+         if ("number" !== typeof UU) throw new JU.ERR_INVALID_ARG_TYPE(pU, "number", UU)
+       }
+ 
+       function wU(UU, pU, aU) {
+         if (Math.floor(UU) !== UU) throw mU(UU, aU), new JU.ERR_OUT_OF_RANGE(aU || "offset", "an integer", UU);
+         if (pU < 0) throw new JU.ERR_BUFFER_OUT_OF_BOUNDS;
+ ... (477 more added lines; see GitHub link above)
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L23122-L23133` → after: `L87611-L87613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87611-L87613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87611-L87613) · [Before (L23122-L23133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23122-L23133)

```diff
-           function HD() {
-             const DD = GD;
-             return GD = null, DD
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => vD,
-             e: () => mD,
-             f: () => kD,
-             h: () => TD
-           });
-           var cD = aD(866);
+       function WU(...UU) {
+         return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = fU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+       }
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L23135-L23137` → after: `L87615-L87617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87615-L87617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87615-L87617) · [Before (L23135-L23137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23135-L23137)

```diff
-           function mD(DD) {
-             return "object" === typeof DD && null !== DD && !Array.isArray(DD)
-           }
+       function qU(...UU) {
+         return UU[TU[13]] = TU[2], typeof nc !== TU[18] && nc ? (new nc).decode(new Mc(UU[TU[1]])) : typeof Kc !== TU[18] && Kc ? Kc.from(UU[TU[1]]).toString("utf-8") : Cc(UU[TU[1]])
+       }
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L23139-L23141` → after: `L87619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87619) · [Before (L23139-L23141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23139-L23141)

```diff
-           function kD(DD, ED) {
-             return DD.includes(ED)
-           }
+       function lU() {}
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L23143-L23169` → after: `L87621-L87633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87621-L87633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87621-L87633) · [Before (L23143-L23169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23143-L23169)

```diff
-           function TD(DD) {
-             return DD.filter((DD => DD !== cD.g))
-           }
-           class vD {
-             constructor(DD, ED, aD) {
-               this.fields = DD, this.where = ED, this.errors = aD
-             }
-             fail(DD) {
-               this.errors.push(`${this.where}${DD}`)
-             }
-             onlyKnown(DD) {
-               for (const ED of Object.keys(this.fields)) DD.includes(ED) || this.fail(`unknown field ${JSON.stringify(ED)}`)
-             }
-             has(DD) {
-               return void 0 !== this.fields[DD]
-             }
- ... (11 more removed lines; see GitHub link above)
+       function RU(UU, pU, aU, EU = {}, cU, XU, dU, HU, sU) {
+         if (dU || (dU = function(...UU) {
+             function pU(...UU) {
+               for (PU(UU[TU[13]] = TU[2], UU[TU[2]] = 'Y`,HF<z+C}ud/So53%R&"g;i(ePIkUvW~)aVJrwL?>!c^E*71b[B4GN=:xT2y0D9.68|nM_ps$qX{h@]jt#fAmlQOKZ', UU[TU[49]] = "" + (UU[TU[1]] || ""), UU[TU[50]] = UU[TU[49]].length, UU[TU[51]] = [], UU[TU[17]] = TU[1], UU[TU[24]] = TU[1], UU[TU … [truncated]
+                 if (UU[TU[6]] = UU[TU[2]].indexOf(UU[TU[49]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                   if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+                   else {
+                     PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[TU[17]] |= UU[TU[33]] << UU[TU[24]], UU[TU[24]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                     do {
+                       PU(UU[TU[51]].push(UU[TU[17]] & TU[12]), UU[TU[17]] >>= TU[11], UU[TU[24]] -= TU[11])
+                     } while (UU[TU[24]] > TU[7]);
+                     UU[TU[33]] = -TU[2]
+                   } return UU[TU[33]] > -TU[2] && UU[TU[51]].push((UU[TU[17]] | UU[TU[33]] << UU[TU[24]]) & TU[12]), qU(UU[TU[51]])
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L23171-L23190` → after: `L87635-L87636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87635-L87636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87635-L87636) · [Before (L23171-L23190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23171-L23190)

```diff
-             wholeOrNull(DD, ED, aD) {
-               var cD;
-               return null === (null !== (cD = this.fields[DD]) && void 0 !== cD ? cD : null) ? null : this.whole(DD, ED, aD)
-             }
-             boolean(DD) {
-               const ED = this.fields[DD];
-               if ("boolean" === typeof ED) return ED;
-               void 0 !== ED && this.fail(`${DD} must be true or false`)
-             }
-             oneOf(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-               const cD = this.fields[DD];
-               return kD(ED, cD) ? cD : ((aD || void 0 !== cD && null !== cD) && this.fail(`${DD} must be one of ${ED.join(", ")}`), null)
-             }
-             list(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
- ... (4 more removed lines; see GitHub link above)
+             UU[TU[13]] = TU[1];
+             const aU = require("path"),
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L23192-L23244` → after: `L87638-L87678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87638-L87678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87638-L87678) · [Before (L23192-L23244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23192-L23244)

```diff
-                 const mD = ED instanceof RegExp ? `strings matching ${String(ED)}` : `values from ${ED.join(", ")}`;
-                 this.fail(`${DD} must be a list of ${cD} to ${aD} distinct ${mD}`)
-               }
-             }
-             range(DD) {
-               const ED = this.fields[DD];
-               if (void 0 === ED) return;
-               const aD = DD => void 0 === DD || "number" === typeof DD && Number.isFinite(DD);
-               if (mD(ED) && Object.keys(ED).every((DD => "min" === DD || "max" === DD)) && aD(ED.min) && aD(ED.max) && !(ED.min > ED.max)) return function(DD) {
-                 return Object.fromEntries(Object.entries(DD).filter((DD => {
-                   let [, ED] = DD;
-                   return void 0 !== ED
-                 })))
-               }({
-                 min: ED.min,
-                 max: ED.max
- ... (37 more removed lines; see GitHub link above)
+                 version: EU
+               } = require("../../package"),
+               {
+                 version: cU
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: XU
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: dU
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), aU.resolve(__dirname, WU(89) + function(...UU) {
+               return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+             }(TU[50]) + "js")
+           }), XU || (XU = function(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+ ... (25 more added lines; see GitHub link above)
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L23246-L23248` → after: `L87680-L87715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87680-L87715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87680-L87715) · [Before (L23246-L23248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23246-L23248)

```diff
-           function FD(DD) {
-             return "packsOnly" === DD ? sD : nD
-           }
+               function aU(...UU) {
+                 return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+               }
+               aU(92) in lU && function(...UU) {
+                 PU(UU[TU[13]] = TU[1], UU[TU[54]] = function(...pU) {
+                   return pU[TU[13]] = TU[20], UU[TU[2]]({}, pU[TU[1]], pU[TU[2]])
+                 }, UU[TU[2]] = function(...pU) {
+                   if (PU(pU[TU[13]] = TU[22], pU[TU[22]] = {}), pU[TU[1]][pU[TU[2]] + pU[TU[20]]] !== TU[19]) return pU[TU[1]][pU[TU[2]] + pU[TU[20]]];
+                   if (pU[TU[2]] === pU[TU[20]]) return TU[52];
+                   for (pU[TU[0]] = TU[1]; pU[TU[0]] < pU[TU[2]].length; pU[TU[0]]++) pU[TU[22]][pU[TU[2]][pU[TU[0]]]] === TU[19] && (pU[TU[22]][pU[TU[2]][pU[TU[0]]]] = TU[1]), pU[TU[22]][pU[TU[20]][pU[TU[0]]]] === TU[19] && (pU[TU[22]][pU[TU[20]][pU[TU[0]]]] = TU[1]), PU(pU[TU[22 … [truncated]
+                   for (pU[TU[14]] in pU[TU[22]])
+                     if (pU[TU[22]][pU[TU[14]]] !== TU[1]) return pU[TU[1]][pU[TU[2]] + pU[TU[20]]] = TU[42], TU[42];
+                   for (pU[-TU[53]] = TU[2]; pU[-TU[53]] < pU[TU[2]].length; pU[-TU[53]]++)
+                     if (UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(TU[1], pU[-TU[53]]), pU[TU[20]].substr(TU[1], pU[-TU[53]])) && UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(pU[-TU[53]]), pU[TU[20]].substr(pU[-TU[53]])) || UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(TU[1], pU[-TU[53]]), pU[TU[20] … [truncated]
+                   return pU[TU[1]][pU[TU[2]] + pU[TU[20]]] = TU[42], TU[42]
+                 }, console.log(UU[TU[54]]))
+ ... (20 more added lines; see GitHub link above)
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L23250-L23259` → after: `L87717-L87723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87717-L87723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87717-L87723) · [Before (L23250-L23259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23250-L23259)

```diff
-           function jD(DD) {
-             CD = DD;
-             try {
-               const ED = FD(DD),
-                 aD = kD.h.getItem(ED),
-                 nD = "guard" === DD && (!0 === kD.h.getItem(cD.Fc) || !0 === kD.h.getItem(TD.e)),
-                 sD = !(!0 === kD.h.getItem(ID)) && !0 === kD.h.getItem(mD.e);
-               SD = yD(null !== DD, aD, sD, nD), null !== SD && SD !== aD && ("guard" === DD && (kD.h.removeItem(cD.Fc), (0, vD.c)(), kD.h.removeItem(TD.e)), kD.h.setItem(ED, SD))
-             } catch (ED) {
-               console.error("Failed to read the iOS 27 WebGPU pause", ED)
+                 function XU(...UU) {
+                   return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+                 }
+                 const dU = EU + Math[XU(94)](UU[TU[2]][XU(95)]() * (UU[-TU[55]][XU(96)] - EU));
+                 [UU[-TU[55]][EU], UU[-TU[55]][dU]] = [UU[-TU[55]][dU], UU[-TU[55]][EU]]
+               }
+               return UU[-TU[55]]
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L23263-L23264` → after: `L87739-L87740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87739-L87740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87739-L87740) · [Before (L23263-L23264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23263-L23264)

```diff
-           function VD() {
-             return null !== CD
+           function DU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = hU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L23267-L23268` → after: `L87743-L87750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87743-L87750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87743-L87750) · [Before (L23267-L23268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23267-L23268)

```diff
-           function eD() {
-             return "packNoticeDue" === SD ? "pack" : "webGpuNoticeDue" === SD ? "webGpu" : "bothNoticeDue" === SD ? "both" : null
+           function vU(...UU) {
+             PU(UU[TU[13]] = TU[1], UU[TU[10]] = function(...UU) {
+               for (PU(UU[TU[13]] = TU[2], UU[-TU[58]] = TU[1], UU[-TU[61]] = {}, UU[TU[22]] = TU[1], UU[TU[21]] = TU[1], UU[TU[8]] = TU[1], UU[-TU[60]] = UU[TU[1]].length), UU[TU[59]] = TU[1]; UU[TU[59]] < UU[-TU[60]]; UU[TU[59]]++) {
+                 for (PU(UU[-TU[61]] = {}, UU[TU[22]] = TU[1], UU[TU[21]] = TU[2]), UU[TU[11]] = UU[TU[59]] + TU[2]; UU[TU[11]] < UU[-TU[60]]; UU[TU[11]]++) UU[TU[1]][UU[TU[59]]].x !== UU[TU[1]][UU[TU[11]]].x || UU[TU[1]][UU[TU[59]]].y !== UU[TU[1]][UU[TU[11]]].y ? (UU[TU[1]][UU[T … [truncated]
+                 PU(UU[TU[22]] += UU[TU[21]], UU[-TU[58]] = Math.max(UU[-TU[58]], UU[TU[22]]))
+               }
+               return UU[-TU[58]]
+             }, console.log(UU[TU[10]]))
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L23271-L23283` → after: `L87753-L87754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87753-L87754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87753-L87754) · [Before (L23271-L23283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23271-L23283)

```diff
-           function bD() {
-             const DD = eD();
-             null !== DD && ("webGpu" !== DD && kD.h.setItem(ID, !0), SD = "paused", kD.h.setItem(FD(CD), SD))
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => mD,
-             h: () => vD,
-             i: () => TD
-           });
-           var cD = aD(44);
-           const mD = "shaderPackActive",
-             kD = "shaderPackBuiltIn";
+           function AU(...pU) {
+             var aU;
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L23285-L23287` → after: `L87756-L87771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87756-L87771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87756-L87771) · [Before (L23285-L23287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23285-L23287)

```diff
-           function TD(DD) {
-             null === DD ? cD.h.removeItem(mD) : cD.h.setItem(mD, "none" !== DD), "builtIn" === DD ? cD.h.setItem(kD, !0) : cD.h.removeItem(kD)
-           }
+             function cU(UU) {
+               var pU, aU, EU, cU, XU, dU, HU;
+               for (PU(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = TU[1], XU = TU[1], dU = -TU[2]), HU = TU[1]; HU < aU; HU++) {
+                 var sU = 'ERWMTs!fj+0]$Xeplv@o|%Y6kh*LDU(aJ_tQC2u"wdSyBGAIqPnb1K^F`Om#r;ZV3?g}75>NH=c/x&89,~[{4<z:).i'.indexOf(pU[HU]);
+                 if (sU !== -TU[2])
+                   if (dU < TU[1]) dU = sU;
+                   else {
+                     PU(dU += sU * TU[34], cU |= dU << XU, XU += (dU & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                     do {
+                       PU(EU.push(cU & TU[12]), cU >>= TU[11], XU -= TU[11])
+                     } while (XU > TU[7]);
+                     dU = -TU[2]
+                   }
+               }
+               return dU > -TU[2] && EU.push((cU | dU << XU) & TU[12]), qU(EU)
+             }
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L23289-L23309` → after: `L87773-L87788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87773-L87788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87773-L87788) · [Before (L23289-L23309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23289-L23309)

```diff
-           function vD() {
-             return !0 === cD.h.getItem(kD)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
-           });
-           const cD = "useWebGpu"
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD
-           });
-           var cD = aD(963);
-           const mD = "undefined" !== typeof navigator && (kD = navigator.userAgent, (0, cD.f)(kD));
-           var kD
-         }, , , , , , , , (DD, ED, aD) => {
- ... (5 more removed lines; see GitHub link above)
+             function XU(...UU) {
+               return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+             }
+             return pU[TU[13]] = TU[1], XU(102) in lU && function(...UU) {
+               function pU(...UU) {
+                 for (PU(UU[TU[13]] = TU[2], UU[-TU[62]] = 'klSV?Yqu$D^T<c4vAL:Xs`gn_W>KhBM1Zbexa|5NRGfjJ;!73HUQp&]ydwF@zP/rO)i,2E.t6moI{"0[+=#89%}*(~C', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[-TU[63]] = UU[TU[20]].length, UU[TU[65]] = [], UU[TU[8]] = TU[1], UU[-TU[64]] = TU[1],  … [truncated]
+                   if (UU[TU[6]] = UU[-TU[62]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                     if (UU[TU[7]] < TU[1]) UU[TU[7]] = UU[TU[6]];
+                     else {
+                       PU(UU[TU[7]] += UU[TU[6]] * TU[34], UU[TU[8]] |= UU[TU[7]] << UU[-TU[64]], UU[-TU[64]] += (UU[TU[7]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                       do {
+                         PU(UU[TU[65]].push(UU[TU[8]] & TU[12]), UU[TU[8]] >>= TU[11], UU[-TU[64]] -= TU[11])
+                       } while (UU[-TU[64]] > TU[7]);
+                       UU[TU[7]] = -TU[2]
+                     } return UU[TU[7]] > -TU[2] && UU[TU[65]].push((UU[TU[8]] | UU[TU[7]] << UU[-TU[64]]) & TU[12]), qU(UU[TU[65]])
+               }
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L23311-L23324` → after: `L87790-L87792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87790-L87792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87790-L87792) · [Before (L23311-L23324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23311-L23324)

```diff
-           function kD(DD, ED, aD) {
-             if ("windows" !== DD && "Windows" !== (null === aD || void 0 === aD ? void 0 : aD.platform)) return !1;
-             const cD = function(DD, ED) {
-               var aD;
-               const cD = null === ED || void 0 === ED || null === (aD = ED.brands) || void 0 === aD ? void 0 : aD.find((DD => "Chromium" === DD.brand)),
-                 mD = void 0 === cD ? NaN : Number(cD.version);
-               if (Number.isInteger(mD) && mD > 0) return mD;
-               if (/(?:^|[\s(;])Edge\/\d/.test(DD)) return null;
-               const kD = /(?:^|[\s(;])(?:Headless)?Chrome\/(\d{1,4})(?![\d])/.exec(DD);
-               return null === kD ? null : Number(kD[1])
-             }(ED, aD);
-             return null !== cD && cD <= mD
-           }
-           let TD = null;
+               function aU(...UU) {
+                 return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+               }
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L23326-L23334` → after: `L87794-L87798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87794-L87798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87794-L87798) · [Before (L23326-L23334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23326-L23334)

```diff
-           function vD() {
-             return TD ??= function() {
-               try {
-                 var DD, ED;
-                 if ("undefined" === typeof navigator) return !1;
-                 const aD = null !== (DD = navigator.userAgentData) && void 0 !== DD ? DD : null;
-                 return kD((0, cD.pageOperatingSystem)(), null !== (ED = navigator.userAgent) && void 0 !== ED ? ED : "", aD)
-               } catch {
-                 return !1
+               function EU(...UU) {
+                 UU[TU[13]] = TU[2];
+                 const pU = {};
+                 for (let aU of UU[TU[1]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + TU[2] || TU[2];
+                 return pU
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L23336-L23373` → after: `L87800-L87807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87800-L87807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87800-L87807) · [Before (L23336-L23373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23336-L23373)

```diff
-             }(), TD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD
-           });
-           const cD = Object.keys({
-             toastAndTray: !0,
-             trayOnly: !0,
-             off: !0
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => TD,
-             e: () => cD,
-             f: () => kD,
- ... (22 more removed lines; see GitHub link above)
+ 
+               function cU(...UU) {
+                 UU[TU[13]] = TU[20];
+                 const pU = buildCharMap(UU[TU[1]]),
+                   aU = buildCharMap(UU[TU[2]]);
+                 for (let EU in pU)
+                   if (pU[EU] !== aU[EU]) return TU[42];
+                 return Object.keys(pU).length !== Object.keys(aU).length ? TU[42] : TU[52]
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L23428-L23437` → after: `L87810-L87813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87810-L87813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87810-L87813) · [Before (L23428-L23437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23428-L23437)

```diff
-           function eD(DD) {
-             VD = DD
-           }
-           const bD = "recoveredGuestId",
-             WD = "recoveredGuestIdPT",
-             wD = {
-               partitioned: !0
-             },
-             MD = "guestTokenStore",
-             AD = "guestTokenStorePT";
+               function XU(...UU) {
+                 UU[TU[13]] = TU[2];
+                 return dU(UU[TU[1]]) !== 1 / 0
+               }
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L23439-L23441` → after: `L87815-L87847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87815-L87847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87815-L87847) · [Before (L23439-L23441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23439-L23441)

```diff
-           function PD(DD) {
-             const ED = nD.c.getItem(DD);
-             return (0, nD.v)(ED) ? ED : null
+               function dU(...UU) {
+                 if (UU[TU[13]] = TU[2], !UU[TU[1]]) return -TU[2];
+                 const pU = dU(UU[TU[1]].left),
+                   aU = dU(UU[TU[1]].right),
+                   EU = Math.abs(pU - aU);
+                 if (pU === 1 / 0 || aU === 1 / 0 || EU > TU[2]) return 1 / 0;
+                 return Math.max(pU, aU) + TU[2]
+               }
+               UU[TU[13]] = TU[1], window[aU(103) + aU(104) + aU(105) + TU[83]] = {
+                 buildCharacterMap: EU,
+                 isAnagrams: cU,
+                 isBalanced: XU,
+                 getHeightBalanced: dU
+               }
+             }(), PU(aU = function(...pU) {
+               return XU(106) in lU && function(...UU) {
+ ... (17 more added lines; see GitHub link above)
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L23444-L23446` → after: `L87850-L87851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87850-L87851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87850-L87851) · [Before (L23444-L23446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23444-L23446)

```diff
-           function ND() {
-             const DD = nD.h.getItem(jD);
-             return "string" === typeof DD ? DD : null
+           function MU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = nU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L23449-L23453` → after: `L87854-L87876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87854-L87876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87854-L87876) · [Before (L23449-L23453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23449-L23453)

```diff
-           function GD(DD, ED) {
-             const aD = PD(DD);
-             return null === aD ? null : {
-               token: aD,
-               recoveredGuestId: PD(ED)
+           function KU(...UU) {
+             function pU() {}
+             UU[TU[13]] = TU[1], PU(UU[-TU[82]] = function(...UU) {
+               for (PU(UU[TU[13]] = TU[20], UU[-TU[80]] = TU[1], UU[TU[22]] = TU[1], UU[TU[10]] = new pU(TU[1]), UU[TU[15]] = UU[TU[10]], UU[TU[79]] = UU[TU[1]], UU[TU[9]] = UU[TU[2]]); UU[TU[79]] !== TU[72] || UU[TU[9]] !== TU[72];) PU(UU[TU[22]] = (UU[TU[79]] ? UU[TU[79]].val :  … [truncated]
+               return UU[-TU[80]] && (UU[TU[15]].next = new pU(UU[-TU[80]])), UU[TU[10]].next
+             }, console.log(UU[-TU[82]]))
+           }
+           MU(116) + "5" in lU && KU(), HU = sU[UU]()
+         }
+         if (aU === XU(117) + XU(118)) {
+           function fU(UU) {
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (PU(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = TU[1], XU = TU[1], dU = -TU[2]), HU = TU[1]; HU < aU; HU++) {
+               var sU = 'EwGAYgTBIikoFDbLWVJhlenax]H2(j[$P9O8zpqXc.y6M%#01f+dK|N>^tvCS5<uQm=rR3;U~`}Z*s&:@/,"!4)7{?_'.indexOf(pU[HU]);
+               if (sU !== -TU[2])
+                 if (dU < TU[1]) dU = sU;
+ ... (7 more added lines; see GitHub link above)
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L23457-L23463` → after: `L87881-L87882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87881-L87882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87881-L87882) · [Before (L23457-L23463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23457-L23463)

```diff
-           function tD() {
-             const DD = ND(),
-               ED = nD.h.getItem(bD);
-             return null === DD ? null : {
-               token: DD,
-               recoveredGuestId: "string" === typeof ED ? ED : null
-             }
+           function RU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = fU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L23465-L23467` → after: `L87884-L87885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87884-L87885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87884-L87885) · [Before (L23465-L23467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23465-L23467)

```diff
- 
-           function KD() {
-             return GD(FD, WD)
+           return {
+             [XU(119) + RU(120)]: HU
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L23470-L23471` → after: `L87891-L87951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87891-L87951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87891-L87951) · [Before (L23470-L23471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23470-L23471)

```diff
-           function HD() {
-             return (0, SD.d)() && "crazygames" === yD.siteUsed && (0, TD.j)(navigator.userAgent)
+       function FU(...UU) {
+         function pU(...UU) {
+           for (PU(UU[TU[13]] = TU[2], UU[TU[28]] = 'Faij}4A9>#w6oT+^<|;BOEMX?)*z@.3!ymUPtsxG~(]`5kcNRCL8:7,J$Qq/bIY%r12=df{Hen_g&v"uhWSlZ0KpDV[', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[22]] = UU[TU[20]].length, UU[TU[21]] = [], UU[TU[74]] = TU[1], UU[TU[9]] = TU[1], UU[TU[33] … [truncated]
+             if (UU[TU[6]] = UU[TU[28]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+               if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+               else {
+                 PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[TU[74]] |= UU[TU[33]] << UU[TU[9]], UU[TU[9]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                 do {
+                   PU(UU[TU[21]].push(UU[TU[74]] & TU[12]), UU[TU[74]] >>= TU[11], UU[TU[9]] -= TU[11])
+                 } while (UU[TU[9]] > TU[7]);
+                 UU[TU[33]] = -TU[2]
+               } return UU[TU[33]] > -TU[2] && UU[TU[21]].push((UU[TU[74]] | UU[TU[33]] << UU[TU[9]]) & TU[12]), qU(UU[TU[21]])
+         }
+         UU[TU[13]] = TU[1],
+           function(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+ ... (45 more added lines; see GitHub link above)
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L23474-L23482` → after: `L87954-L87969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87954-L87969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87954-L87969) · [Before (L23474-L23482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23474-L23482)

```diff
-           function QD() {
-             var DD, ED, aD;
-             return null !== (DD = null !== (ED = null !== (aD = HD() ? function() {
-               const DD = rD(KD()),
-                 ED = rD(tD());
-               if (null === DD || null === ED) return null !== DD && void 0 !== DD ? DD : ED;
-               const aD = RD(DD, BD());
-               return aD > 0 && RD(ED, JD()) > aD ? ED : DD
-             }() : null) && void 0 !== aD ? aD : GD(CD, bD)) && void 0 !== ED ? ED : KD()) && void 0 !== DD ? DD : tD()
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+           }
+           throw UU[TU[13]] = TU[1], new Error(aU(TU[49]))
+         }) => {
+           function pU(...UU) {
+             for (PU(UU[TU[13]] = TU[2], UU[TU[28]] = '3UJaijAdnHflDtbXmk%>Q)se#=4!qv"x2c5/0r[6^,+~TPL|y&R*91ES(8pM}@KG$B:._{o]YOwFu;<WIC`?7zgNVhZ', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[22]] = UU[TU[20]].length, UU[TU[10]] = [], UU[TU[8]] = TU[1], UU[TU[9]] = TU[1], UU[TU[7] … [truncated]
+               if (UU[-TU[41]] = UU[TU[28]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[-TU[41]] !== -TU[2])
+                 if (UU[TU[7]] < TU[1]) UU[TU[7]] = UU[-TU[41]];
+                 else {
+                   PU(UU[TU[7]] += UU[-TU[41]] * TU[34], UU[TU[8]] |= UU[TU[7]] << UU[TU[9]], UU[TU[9]] += (UU[TU[7]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                   do {
+                     PU(UU[TU[10]].push(UU[TU[8]] & TU[12]), UU[TU[8]] >>= TU[11], UU[TU[9]] -= TU[11])
+                   } while (UU[TU[9]] > TU[7]);
+                   UU[TU[7]] = -TU[2]
+                 } return UU[TU[7]] > -TU[2] && UU[TU[10]].push((UU[TU[8]] | UU[TU[7]] << UU[TU[9]]) & TU[12]), qU(UU[TU[10]])
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L23485-L23486` → after: `L87972-L87978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87972-L87978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87972-L87978) · [Before (L23485-L23486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23485-L23486)

```diff
-           function rD(DD) {
-             return null === DD || null === iD(DD.token) ? null : DD
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+           }
+           const EU = new Set(process.argv.slice(TU[20]));
+           if (!EU.has(aU(83))) {
+             if (EU.size !== TU[2]) return TU[42];
+             if (!EU.has("-v")) return TU[42]
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L23489-L23493` → after: `L87994-L87995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87994-L87995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87994-L87995) · [Before (L23489-L23493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23489-L23493)

```diff
-           function qD(DD) {
-             const [ED, aD = ""] = "string" === typeof DD ? DD.split(".") : [""];
-             return {
-               number: Number.parseInt(ED) || 0,
-               guestId: aD
+             function cU(UU) {
+               return typeof VU[UU] === TU[18] ? VU[UU] = EU(bU[UU]) : VU[UU]
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L23497-L23498` → after: `L88013-L88014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88013-L88014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88013-L88014) · [Before (L23497-L23498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23497-L23498)

```diff
-           function BD() {
-             return qD(PD(AD))
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L23501-L23502` → after: `L88052-L88373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88052-L88373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88052-L88373) · [Before (L23501-L23502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23501-L23502)

```diff
-           function JD() {
-             return qD(nD.h.getItem(MD))
+             function aU(UU) {
+               return typeof VU[UU] === TU[18] ? VU[UU] = pU(bU[UU]) : VU[UU]
+             }
+             return aU(TU[85]) in lU && function(...UU) {
+               var pU;
+               PU(UU[TU[13]] = TU[1], pU = function(UU) {
+                 PU(this.capacity = UU, this.length = TU[1], this.map = {}, this.head = TU[72], this.tail = TU[72])
+               }, pU.prototype.get = function(...UU) {
+                 var pU;
+                 return PU(UU[TU[13]] = TU[2], pU = this.map[UU[TU[1]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -TU[2]
+               }, pU.prototype.put = function(UU, pU) {
+                 this.map[UU] ? (this.remove(this.map[UU]), this.insert(UU, pU)) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU, pU)) : (this.insert(UU, pU), this.length++)
+               }, pU.prototype.remove = function(...UU) {
+                 PU(UU[TU[13]] = TU[2], UU[TU[2]] = UU[TU[1]].prev, UU[TU[20]] = UU[TU[1]].next), UU[TU[20]] && (UU[TU[20]].prev = UU[TU[2]]), UU[TU[2]] && (UU[TU[2]].next = UU[TU[20]]), this.head === UU[TU[1]] && (this.head = UU[TU[20]]), this.tail === UU[TU[1]] && (this.tail = U … [truncated]
+               }, pU.prototype.insert = function(...UU) {
+                 PU(UU[TU[13]] = TU[20], UU[-TU[92]] = new List(UU[TU[1]], UU[TU[2]]), this.tail ? (this.tail.next = UU[-TU[92]], UU[-TU[92]].prev = this.tail, this.tail = UU[-TU[92]]) : (this.tail = UU[-TU[92]], this.head = UU[-TU[92]]), this.map[UU[TU[1]]] = UU[-TU[92]])
+ ... (306 more added lines; see GitHub link above)
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L23505-L23510` → after: `L88376-L88397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88376-L88397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88376-L88397) · [Before (L23505-L23510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23505-L23510)

```diff
-           function RD(DD, ED) {
-             let {
-               number: aD,
-               guestId: cD
-             } = ED;
-             return cD === iD(DD.token) ? aD : 0
+           function cU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = EU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }
+           return cU(112), rc[54]
+         }
+         const aU = [];
+         for (const XU of UU) {
+           function dU(UU) {
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+               var sU = 'YxohUAtEFTZWlgHejLJbR~im9K)sNIP(X&42@>Vu|:3}5v;w$y6#?[zB7!/=+%_QM.18"qnCr<k,f`*d]DGSac^0Op{'.indexOf(pU[HU]);
+               if (sU !== -rc[0])
+                 if (dU < rc[2]) dU = sU;
+                 else {
+                   ic(dU += sU * rc[34], cU |= dU << XU, XU += (dU & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                   do {
+ ... (6 more added lines; see GitHub link above)
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L23513-L23514` → after: `L88400-L88401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88400-L88401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88400-L88401) · [Before (L23513-L23514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23513-L23514)

```diff
-           function XD() {
-             return Math.max(BD().number, JD().number)
+           function HU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = dU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L23518-L23521` → after: `L88405-L88407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88405-L88407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88405-L88407) · [Before (L23518-L23521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23518-L23521)

```diff
-             const DD = HD() ? rD(GD(CD, bD)) : null,
-               ED = QD();
-             return null === DD || null === ED || iD(DD.token) === iD(ED.token) ? null : DD
-           }
+             function UU(...UU) {
+               return UU[rc[12]] = rc[0], UU[rc[2]][rc[0]] * rc[56] + (UU[rc[2]][rc[2]] < rc[2] ? rc[55] | UU[rc[2]][rc[2]] : UU[rc[2]][rc[2]])
+             }
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L23523-L23526` → after: `L88409-L88443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88409-L88443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88409-L88443) · [Before (L23523-L23526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23523-L23526)

```diff
-           function LD() {
-             var DD, ED;
-             return null !== (DD = null === (ED = QD()) || void 0 === ED ? void 0 : ED.token) && void 0 !== DD ? DD : null
-           }
+             function pU(...UU) {
+               switch (UU[rc[12]] = rc[0], ((UU[rc[2]] & rc[55]) !== rc[2]) * rc[0] + (UU[rc[2]] < rc[2]) * rc[13]) {
+                 case rc[2]:
+                   return [UU[rc[2]] % rc[55], Math.trunc(UU[rc[2]] / rc[56])];
+                 case rc[0]:
+                   return [UU[rc[2]] % rc[55] - rc[55], Math.trunc(UU[rc[2]] / rc[56]) + rc[0]];
+                 case rc[13]:
+                   return [((UU[rc[2]] + rc[55]) % rc[55] + rc[55]) % rc[55], Math.round(UU[rc[2]] / rc[56])];
+                 case rc[31]:
+                   return [UU[rc[2]] % rc[55], Math.trunc(UU[rc[2]] / rc[56])]
+               }
+             }
+             let aU = UU([rc[13], rc[16]]),
+               EU = UU([rc[0], rc[13]]),
+               cU = aU + EU,
+               XU = cU - EU,
+ ... (19 more added lines; see GitHub link above)
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L23528-L23530` → after: `L88445-L88466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88445-L88466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88445-L88466) · [Before (L23528-L23530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23528-L23530)

```diff
-           function xD() {
-             return (0, cD.i)((0, mD.e)(), (0, mD.e)(), (0, mD.e)())
-           }
+             function vU(...UU) {
+               return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = DU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+             }
+             const AU = XU[rc[60]][vU(rc[66])],
+               nU = Object[rc[61]](AU)[rc[2]];
+             if (nU === vU(rc[59])) {
+               function MU(...UU) {
+                 for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = 'vYCrmHDWhoBdncANj}L|y5_9</(X%tR.eV2>OsG&I[*gT30])6uz?:M+1KF7ika~fb^"=wQPq,x#;l!4UJ`{@SEpZ$8', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[rc[19]] = UU[rc[1]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[rc[8]] = rc[2], UU[rc[ … [truncated]
+                   if (UU[rc[33]] = UU[rc[0]].indexOf(UU[rc[1]][UU[rc[62]]]), UU[rc[33]] !== -rc[0])
+                     if (UU[rc[26]] < rc[2]) UU[rc[26]] = UU[rc[33]];
+                     else {
+                       ic(UU[rc[26]] += UU[rc[33]] * rc[34], UU[rc[45]] |= UU[rc[26]] << UU[rc[8]], UU[rc[8]] += (UU[rc[26]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                       do {
+                         ic(UU[rc[14]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                       } while (UU[rc[8]] > rc[26]);
+                       UU[rc[26]] = -rc[0]
+ ... (6 more added lines; see GitHub link above)
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L23532-L23535` → after: `L88468-L88516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88468-L88516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88468-L88516) · [Before (L23532-L23535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23532-L23535)

```diff
-           function iD(DD) {
-             var ED, aD;
-             return null !== (ED = null === (aD = (0, cD.b)(DD)) || void 0 === aD ? void 0 : aD.x) && void 0 !== ED ? ED : null
-           }
+               function VU(...UU) {
+                 function pU(...UU) {
+                   for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = '@JBySAVK1rw&^}dLD{Ih%`(*2cE+/4#C$]O6P;oMWpvqtFUf"u8X~G3e>lZsiYR|H[.7N9a_?5gnk=:xb!z0mQ),<jT', UU[rc[63]] = "" + (UU[rc[2]] || ""), UU[rc[64]] = UU[rc[63]].length, UU[rc[14]] = [], UU[rc[35]] = rc[2], UU[rc[24]] = rc[2], U … [truncated]
+                     if (UU[rc[5]] = UU[rc[0]].indexOf(UU[rc[63]][UU[rc[10]]]), UU[rc[5]] !== -rc[0])
+                       if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[5]];
+                       else {
+                         ic(UU[rc[65]] += UU[rc[5]] * rc[34], UU[rc[35]] |= UU[rc[65]] << UU[rc[24]], UU[rc[24]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                         do {
+                           ic(UU[rc[14]].push(UU[rc[35]] & rc[11]), UU[rc[35]] >>= rc[10], UU[rc[24]] -= rc[10])
+                         } while (UU[rc[24]] > rc[26]);
+                         UU[rc[65]] = -rc[0]
+                       } return UU[rc[65]] > -rc[0] && UU[rc[14]].push((UU[rc[35]] | UU[rc[65]] << UU[rc[24]]) & rc[11]), Wc(UU[rc[14]])
+                 }
+                 UU[rc[12]] = rc[2];
+                 const aU = require("path"),
+                   {
+ ... (33 more added lines; see GitHub link above)
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L23537-L23543` → after: `L88518-L88520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88518-L88520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88518-L88520) · [Before (L23537-L23543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23537-L23543)

```diff
-           function zD() {
-             var DD;
-             const ED = LD();
-             if (null !== ED) return ED;
-             const aD = null !== (DD = VD) && void 0 !== DD ? DD : xD();
-             return eD(aD), aD
-           }
+               function CU(...UU) {
+                 return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = bU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+               }
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L23545-L23548` → after: `L88522-L88548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88522-L88548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88522-L88548) · [Before (L23545-L23548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23545-L23548)

```diff
-           function fD(DD, ED, aD) {
-             let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-             nD.c.setItem(DD, aD.token, cD), null !== aD.recoveredGuestId ? nD.c.setItem(ED, aD.recoveredGuestId, cD) : null !== PD(ED) && nD.c.removeItem(ED, cD)
-           }
+               function rU(...UU) {
+                 ic(UU[rc[12]] = rc[2], UU[rc[70]] = function(UU) {
+                   var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU = UU.length;
+                   if (vU < rc[13]) return rc[2];
+                   if (ic(pU = Math.max(...UU), aU = Math.min(...UU)), pU === aU) return rc[2];
+                   for (ic(EU = Array(vU - rc[0]).fill(Number.MAX_SAFE_INTEGER), cU = Array(vU - rc[0]).fill(Number.MIN_SAFE_INTEGER), XU = Math.ceil((pU - aU) / (vU - rc[0])), dU = rc[2]), HU = rc[2]; HU < vU; HU++) UU[HU] !== aU && UU[HU] !== pU && ic(dU = Math.floor((UU[HU] - a … [truncated]
+                   for (ic(sU = Number.MIN_SAFE_INTEGER, hU = aU), DU = rc[2]; DU < vU - rc[0]; DU++) EU[DU] === Number.MAX_SAFE_INTEGER && cU[DU] === Number.MIN_SAFE_INTEGER || ic(sU = Math.max(sU, EU[DU] - hU), hU = cU[DU]);
+                   return sU = Math.max(sU, pU - hU)
+                 }, console.log(UU[rc[70]]))
+               }
+               if (CU(rc[181]) in lc && rU(), nU === CU(rc[71]) + CU(rc[72]) + CU(129)) {
+                 function TU(UU) {
+                   var pU, aU, EU, cU, XU, dU, HU;
+                   for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                     var sU = '(eZdfhtOILcDQPp>a/@s[)wv%nb1g}|xRYu_XTMqFS5,3Wi?~H$B2k`^=lArU089j!"4o]67y*.J+mV;CK{#:&EGN<z'.indexOf(pU[HU]);
+                     if (sU !== -rc[0])
+ ... (11 more added lines; see GitHub link above)
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L23550-L23552` → after: `L88550-L88574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88550-L88574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88550-L88574) · [Before (L23550-L23552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23550-L23552)

```diff
-           function lD(DD) {
-             nD.h.setItem(jD, DD.token), null !== DD.recoveredGuestId ? nD.h.setItem(bD, DD.recoveredGuestId) : nD.h.removeItem(bD)
-           }
+                 function fU(...UU) {
+                   return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = TU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                 }
+                 aU[fU(rc[188])]({
+                   [fU(rc[210])]: AU[fU(rc[52]) + fU(133) + fU(134)],
+                   [fU(rc[46])]: XU[rc[60]][fU(rc[46])],
+                   [fU(rc[73]) + fU(rc[74])]: XU[rc[60]][fU(rc[73]) + fU(rc[74])]
+                 })
+               } else {
+                 function WU(UU) {
+                   var pU, aU, EU, cU, XU, dU, HU;
+                   for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                     var sU = 'AGdin=/`$]:H|3;RT?Bgxwl~0oaq.6jc+^#Q9&1OU"(*F5>v@ZW<yVmr!2uYSIefLhb}[C_87E{M,4D)%kzJNKpXtsP'.indexOf(pU[HU]);
+                     if (sU !== -rc[0])
+                       if (dU < rc[2]) dU = sU;
+                       else {
+ ... (9 more added lines; see GitHub link above)
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L23554-L23556` → after: `L88576-L88578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88576-L88578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88576-L88578) · [Before (L23554-L23556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23554-L23556)

```diff
-           function hD() {
-             nD.c.removeItem(FD), nD.c.removeItem(WD), nD.c.removeItem(AD)
-           }
+                 function qU(UU) {
+                   return typeof Dc[UU] === rc[17] ? Dc[UU] = WU(vc[UU]) : Dc[UU]
+                 }
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L23558-L23571` → after: `L88580-L88587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88580-L88587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88580-L88587) · [Before (L23558-L23571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23558-L23571)

```diff
-           function YD(DD, ED) {
-             const aD = QD(),
-               cD = {
-                 token: DD,
-                 recoveredGuestId: ED ? iD(DD) : DD === (null === aD || void 0 === aD ? void 0 : aD.token) ? aD.recoveredGuestId : null
-               },
-               mD = oD(),
-               kD = null === mD || iD(mD.token) === iD(DD);
-             if (fD(CD, bD, kD ? cD : mD), (0, SD.d)()) {
-               const ED = HD();
-               if (PD(CD) !== DD || ED) {
-                 if (ED) {
-                   const ED = `${XD()+1}.${iD(DD)}`;
-                   hD(), nD.c.setItem(AD, ED, wD), nD.h.setItem(MD, ED)
+                 function lU(...UU) {
+                   ic(UU[rc[12]] = rc[2], UU[rc[77]] = function(...UU) {
+                     for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = rc[2], UU[rc[1]] = {}, UU[rc[19]] = rc[2], UU[-rc[75]] = rc[2], UU[-rc[76]] = rc[2], UU[rc[24]] = UU[rc[2]].length), UU[-rc[26]] = rc[2]; UU[-rc[26]] < UU[rc[24]]; UU[-rc[26]]++) {
+                       for (ic(UU[rc[1]] = {}, UU[rc[19]] = rc[2], UU[-rc[75]] = rc[0]), UU[rc[10]] = UU[-rc[26]] + rc[0]; UU[rc[10]] < UU[rc[24]]; UU[rc[10]]++) UU[rc[2]][UU[-rc[26]]].x !== UU[rc[2]][UU[rc[10]]].x || UU[rc[2]][UU[-rc[26]]].y !== UU[rc[2]][UU[rc[10]]].y ? (UU[rc[2 … [truncated]
+                       ic(UU[rc[19]] += UU[-rc[75]], UU[rc[0]] = Math.max(UU[rc[0]], UU[rc[19]]))
+                     }
+                     return UU[rc[0]]
+                   }, console.log(UU[rc[77]]))
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L23573-L23580` → after: `L88589-L88605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88589-L88605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88589-L88605) · [Before (L23573-L23580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23573-L23580)

```diff
-                 fD(FD, WD, cD, wD), lD(cD)
-               } else ! function() {
-                 null !== PD(FD) && nD.c.removeItem(FD, wD);
-                 null !== PD(WD) && nD.c.removeItem(WD, wD);
-                 null !== ND() && (nD.h.removeItem(jD), nD.h.removeItem(bD))
-               }()
-             } else(0, uD.isMobileApp)() && lD(cD)
-           }
+                 if (qU(138) in lc && lU(), nU === qU(139) + qU(140) + qU(141) + rc[78]) {
+                   function RU(UU) {
+                     var pU, aU, EU, cU, XU, dU, HU;
+                     for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                       var sU = 'PIqFBOgu=vA}3_H,%8?#kZN"$Xw[sGC(V!xDyU)j~Q;t`@>62cez0.b1|W/+h9E4p*lJi:&mK^5r7do{T]nYLSMfRa<'.indexOf(pU[HU]);
+                       if (sU !== -rc[0])
+                         if (dU < rc[2]) dU = sU;
+                         else {
+                           ic(dU += sU * rc[34], cU |= dU << XU, XU += (dU & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                           do {
+                             ic(EU.push(cU & rc[11]), cU >>= rc[10], XU -= rc[10])
+                           } while (XU > rc[26]);
+                           dU = -rc[0]
+                         }
+                     }
+                     return dU > -rc[0] && EU.push((cU | dU << XU) & rc[11]), Wc(EU)
+ ... (1 more added lines; see GitHub link above)
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L23582-L23584` → after: `L88607-L88609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88607-L88609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88607-L88609) · [Before (L23582-L23584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23582-L23584)

```diff
-           function UD(DD, ED) {
-             eD(null), YD(DD, ED.fromRecovery), aE.keep(pD(DD))
-           }
+                   function FU(...UU) {
+                     return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = RU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                   }
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L23586-L23591` → after: `L88611-L89958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88611-L89958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88611-L89958) · [Before (L23586-L23591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23586-L23591)

```diff
-           function pD(DD) {
-             var ED;
-             return {
-               token: DD,
-               fromRecovery: null !== gD(DD),
-               accountId: null !== (ED = iD(DD)) && void 0 !== ED ? ED : void 0
+                   function PU(...UU) {
+                     ic(UU[rc[12]] = rc[2], UU[rc[29]] = function(UU) {
+                       var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU = UU.length;
+                       if (vU < rc[13]) return rc[2];
+                       if (ic(pU = Math.max(...UU), aU = Math.min(...UU)), pU === aU) return rc[2];
+                       for (ic(EU = Array(vU - rc[0]).fill(Number.MAX_SAFE_INTEGER), cU = Array(vU - rc[0]).fill(Number.MIN_SAFE_INTEGER), XU = Math.ceil((pU - aU) / (vU - rc[0])), dU = rc[2]), HU = rc[2]; HU < vU; HU++) UU[HU] !== aU && UU[HU] !== pU && ic(dU = Math.floor((UU[HU] … [truncated]
+                       for (ic(sU = Number.MIN_SAFE_INTEGER, hU = aU), DU = rc[2]; DU < vU - rc[0]; DU++) EU[DU] === Number.MAX_SAFE_INTEGER && cU[DU] === Number.MIN_SAFE_INTEGER || ic(sU = Math.max(sU, EU[DU] - hU), hU = cU[DU]);
+                       return sU = Math.max(sU, pU - hU)
+                     }, console.log(UU[rc[29]]))
+                   }
+                   qU(rc[36]) + rc[109] in lc && PU(), aU[qU(143)]({
+                     [FU(144)]: AU[FU(145) + FU(rc[64]) + FU(147) + rc[78]],
+                     [FU(rc[79])]: XU[rc[60]][FU(rc[79])],
+                     [FU(rc[80]) + FU(rc[81])]: XU[rc[60]][FU(rc[80]) + FU(rc[81])]
+                   })
+                 }
+ ... (1332 more added lines; see GitHub link above)
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L23593-L23695` → after: `L89960-L90052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R89960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L89960-L90052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L89960-L90052) · [Before (L23593-L23695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23593-L23695)

```diff
-           }
- 
-           function gD(DD) {
-             var ED, aD;
-             const cD = null !== (ED = null === (aD = QD()) || void 0 === aD ? void 0 : aD.recoveredGuestId) && void 0 !== ED ? ED : null;
-             return null !== cD && iD(DD) === cD ? cD : null
-           }
- 
-           function ZD() {
-             return eD(null), null === oD() && OD(), HD() && (nD.h.setItem(MD, `${XD()}.`), nD.c.removeItem(AD, wD), hD()), nD.c.removeItem(FD, wD), nD.c.removeItem(WD, wD), nD.h.removeItem(jD), nD.h.removeItem(bD), aE.keep(null)
-           }
- 
-           function OD() {
-             nD.c.removeItem(CD), nD.c.removeItem(bD)
-           }
- 
- ... (87 more removed lines; see GitHub link above)
+           }, {
+             [fc(rc[87])]: fc(rc[20]),
+             [fc(rc[82])]: Rc
+           }, {
+             [fc(rc[87])]: fc(209),
+             [fc(rc[82])]: Rc
+           }]
+         },
+         [XE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: rc[124],
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: rc[125],
+             [fc(rc[82])]: fc(rc[84])
+ ... (77 more added lines; see GitHub link above)
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L23697-L23708` → after: `L90054-L90200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90054-L90200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90054-L90200) · [Before (L23697-L23708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23697-L23708)

```diff
-               async store() {
-                 const DD = this.wanted;
-                 if (!(void 0 === DD || "known" !== this.state() || this.switchedOff && null !== DD)) {
-                   try {
-                     const ED = await this.loadBridge();
-                     if (await ED.ready, !this.listsGuestBackup() || this.holds(DD)) return;
-                     await ED.request("guestBackup.store", null !== DD && void 0 !== DD ? DD : {
-                       token: null,
-                       fromRecovery: !1
-                     }), this.held = DD, null !== DD && DD.accountId === nD.h.getItem(ID) && nD.h.removeItem(ID)
-                   } catch (ED) {
-                     this.held = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", ED)
+             }
+           }, {
+             [fc(rc[87])]: "Pc",
+             [fc(rc[82])]: [fc(rc[90]), {
+               [fc(rc[82])]: fc(rc[85]),
+               [fc(rc[87])]: "Ic",
+               [fc(rc[86])]: [{
+                 [fc(rc[87])]: fc(210),
+                 [fc(rc[82])]: {
+                   [fc(rc[82])]: fc(rc[50]),
+                   [fc(rc[83])]: {
+                     [fc(rc[82])]: fc(rc[85]),
+                     [fc(rc[87])]: "Zc",
+                     [fc(rc[86])]: [{
+                       [fc(rc[87])]: rc[134],
+                       [fc(rc[82])]: fc(rc[88])
+ ... (131 more added lines; see GitHub link above)
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L23712-L23782` → after: `L90203-L90339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90203-L90339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90203-L90339) · [Before (L23712-L23782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23712-L23782)

```diff
-               }
-               holds(DD) {
-                 const ED = this.held;
-                 return void 0 === ED || null === DD || null === ED ? ED === DD : ED.token === DD.token && ED.fromRecovery === DD.fromRecovery && ED.accountId === DD.accountId
-               }
-               take(DD) {
-                 this.read = !0, this.held = DD;
-                 const ED = null === DD ? null : this.page.idOf(DD.token);
-                 null !== DD && null === ED && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
-                 const aD = null === DD || null === ED ? null : {
-                     ...DD,
-                     accountId: ED
-                   },
-                   cD = this.page.stored();
-                 return null !== aD && (null !== cD && cD.accountId !== aD.accountId ? (this.conflicting = aD, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (nD.h.removeItem(ID), null === cD && (this.page.re … [truncated]
-               }
- ... (55 more removed lines; see GitHub link above)
+               }, {
+                 [fc(rc[87])]: "DX",
+                 [fc(rc[82])]: [fc(rc[90]), {
+                   [fc(rc[82])]: fc(rc[85]),
+                   [fc(rc[87])]: "vX",
+                   [fc(rc[86])]: [{
+                     [fc(rc[87])]: fc(214) + rc[104],
+                     [fc(rc[82])]: [fc(rc[90]), {
+                       [fc(rc[82])]: fc(rc[85]),
+                       [fc(rc[87])]: "AX",
+                       [fc(rc[86])]: [{
+                         [fc(rc[87])]: fc(rc[87]),
+                         [fc(rc[82])]: fc(rc[84])
+                       }, {
+                         [fc(rc[87])]: "nX",
+                         [fc(rc[82])]: [fc(rc[90]), fc(rc[84])]
+ ... (121 more added lines; see GitHub link above)
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L23784-L23786` → after: `L90341-L90448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90341-L90448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90341-L90448) · [Before (L23784-L23786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23784-L23786)

```diff
- 
-           function mD(DD, ED) {
-             return /Android/.test(DD) || "Linux armv81" === ED
+         },
+         [ZE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "tp",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Jp",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "yp",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "kp",
+             [fc(rc[82])]: fc(rc[108])
+           }]
+ ... (92 more added lines; see GitHub link above)
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L23788-L23790` → after: `L90450-L90830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90450-L90830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90450-L90830) · [Before (L23788-L23790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23788-L23790)

```diff
- 
-           function kD(DD, ED) {
-             return DD && ED.includes("Chrome/") || cD(ED)
+         },
+         [iE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: rc[148],
+             [fc(rc[82])]: fc(rc[84])
+           }, {
+             [fc(rc[87])]: "Ec",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Xc",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "dc",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+ ... (365 more added lines; see GitHub link above)
```

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L23792-L23811` → after: `L90832-L90895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90832-L90895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90832-L90895) · [Before (L23792-L23811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23792-L23811)

```diff
- 
-           function TD(DD, ED, aD) {
-             return kD(DD, ED) && mD(ED, aD)
-           }
-           aD.d(ED, {
-             e: () => mD,
-             f: () => TD,
-             j: () => cD,
-             n: () => kD
-           })
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => kD,
-             f: () => mD,
-             h: () => cD,
-             l: () => TD
- ... (4 more removed lines; see GitHub link above)
+         },
+         [gE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "ra",
+             [fc(rc[82])]: Pc
+           }, {
+             [fc(rc[87])]: "Ta",
+             [fc(rc[82])]: fc(rc[88])
+           }]
+         },
+         [xa]: {
+           [fc(rc[82])]: fc(rc[84])
+         },
+         [ME]: {
+           [fc(rc[82])]: fc(rc[84])
+ ... (48 more added lines; see GitHub link above)
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L23813-L23817` → after: `L90897-L90929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90897-L90929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90897-L90929) · [Before (L23813-L23817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23813-L23817)

```diff
-           class mD extends Error {}
-           class kD {
-             constructor(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD;
-               this.ms = DD, this.onExpired = ED, this.hidden = aD, this.left = 0, this.last = 0, this.visible = !0, this.timer = null, this.restart()
+         },
+         [AE]: {
+           ...Rc
+         },
+         [Sa]: {
+           ...Rc
+         },
+         [oE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "ja",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "ea",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+ ... (17 more added lines; see GitHub link above)
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L23819-L23822` → after: `L90931-L91158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90931-L91158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90931-L91158) · [Before (L23819-L23822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23819-L23822)

```diff
-             restart() {
-               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
-                 this.My()
-               }), 250)
+           }, {
+             [fc(rc[87])]: "wp",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Op",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+             [fc(rc[87])]: "Ua",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+             [fc(rc[87])]: "pa",
+             [fc(rc[82])]: [fc(rc[90]), {
+               [fc(rc[82])]: fc(rc[85]),
+               [fc(rc[87])]: "aa",
+               [fc(rc[86])]: [{
+                 [fc(rc[87])]: "Ea",
+ ... (212 more added lines; see GitHub link above)
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L23824-L23826` → after: `L91160-L91380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91160-L91380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91160-L91380) · [Before (L23824-L23826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23824-L23826)

```diff
-             elapsedMs() {
-               const DD = null !== this.timer && this.visible && !this.hidden() ? Math.min(performance.now() - this.last, 1e3) : 0;
-               return this.ms - this.left + DD
+           }, {
+             [fc(rc[87])]: "Dd",
+             [fc(rc[82])]: Ic
+           }]
+         },
+         [sE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "fa",
+             [fc(rc[82])]: fc(rc[84])
+           }, {
+             [fc(rc[87])]: "Wa",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "qa",
+             [fc(rc[82])]: fc(rc[88])
+ ... (205 more added lines; see GitHub link above)
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L23828-L23829` → after: `L91382-L91405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91382-L91405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91382-L91405) · [Before (L23828-L23829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23828-L23829)

```diff
-             stop() {
-               null !== this.timer && (clearInterval(this.timer), this.timer = null)
+           }]
+         },
+         [tE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "ga",
+             [fc(rc[82])]: {
+               [fc(rc[82])]: fc(rc[85]),
+               [fc(rc[86])]: [{
+                 [fc(rc[87])]: rc[172],
+                 [fc(rc[82])]: fc(rc[84])
+               }, {
+                 [fc(rc[87])]: "wa",
+                 [fc(rc[82])]: [fc(rc[90]), fc(rc[84])]
+               }, {
+                 [fc(rc[87])]: "Oa",
+ ... (8 more added lines; see GitHub link above)
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L23831-L23834` → after: `L91407-L91549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91407-L91549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91407-L91549) · [Before (L23831-L23834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23831-L23834)

```diff
-             My() {
-               const DD = performance.now(),
-                 ED = this.visible;
-               this.visible = !this.hidden(), ED && this.visible && (this.left -= Math.min(DD - this.last, 1e3)), this.last = DD, this.left <= 0 && (this.stop(), this.onExpired())
+           }, {
+             [fc(rc[87])]: "aE",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+             [fc(rc[87])]: rc[173],
+             [fc(rc[82])]: fc(rc[88])
+           }]
+         },
+         [oa]: {
+           [fc(rc[82])]: fc(rc[84])
+         },
+         [jE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "sU",
+             [fc(rc[82])]: fc(rc[84])
+ ... (127 more added lines; see GitHub link above)
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L23838-L23948` → after: `L91622-L91650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91622-L91650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91622-L91650) · [Before (L23838-L23948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23838-L23948)

```diff
-           function TD(DD, ED, aD) {
-             let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
-               vD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD;
-             return new Promise(((cD, nD) => {
-               let sD = !1;
-               const ID = new kD(ED, (() => {
-                 sD = !0, nD(new mD(aD))
-               }), vD);
-               DD.then((DD => {
-                 ID.stop(), sD ? TD(DD) : (sD = !0, cD(DD))
-               }), (DD => {
-                 ID.stop(), sD || (sD = !0, nD(DD))
-               }))
-             }))
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
- ... (95 more removed lines; see GitHub link above)
+           function aU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = pU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }
+           ic(UU[rc[29]] = cU()[aU(rc[49])][aU(238) + aU(rc[179])](UU[rc[0]][UU[rc[13]]]), UU[rc[2]][UU[rc[13]]] = UU[rc[29]], delete UU[rc[0]][UU[rc[13]]])
+         }
+         return UU[rc[29]]
+       };
+ 
+       function ic() {
+         ic = function() {}
+       }
+       ic(ac = (...UU) => {
+         UU[rc[12]] = rc[0];
+         for (const [pU, aU] of [
+             [Uc, wE],
+             [pc, OE]
+ ... (13 more added lines; see GitHub link above)
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L23953-L23956` → after: `L91653-L91655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91653-L91655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91653-L91655) · [Before (L23953-L23956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23953-L23956)

```diff
-           function AD(DD) {
-             var ED;
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MD()) && null !== (ED = DD.cameraFOVPortrait) && void 0 !== ED ? ED : DD.cameraFOV
-           }
+             function XU(...UU) {
+               return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = cU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+             }
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L23958-L23960` → after: `L91657-L91663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91657-L91663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91657-L91663) · [Before (L23958-L23960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23958-L23960)

```diff
-           function PD(DD) {
-             return MD(), eD.add(DD), () => {
-               eD.delete(DD)
+             function dU() {
+               var UU;
+               ic(UU = function(...pU) {
+                 return ic(pU[rc[12]] = rc[26], pU[rc[29]] = rc[139]), pU[rc[45]] >= pU[rc[13]].length ? rc[209] : pU[rc[24]]["" + pU[rc[31]] + pU[rc[16]] + pU[rc[45]]] !== rc[18] ? pU[rc[24]]["" + pU[rc[31]] + pU[rc[16]] + pU[rc[45]]] : (pU[rc[13]][pU[rc[45]]] === pU[rc[2]][pU[rc … [truncated]
+               }, console.log((function(...pU) {
+                 return ic(pU[rc[12]] = rc[31], pU[rc[31]] = {}), pU[rc[13]].length !== pU[rc[2]].length + pU[rc[0]].length ? rc[139] : UU(pU[rc[2]], pU[rc[0]], pU[rc[13]], rc[2], rc[2], rc[2], pU[rc[31]])
+               })))
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L23962` → after: `L91665-L91677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91665-L91677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91665-L91677) · [Before (L23962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23962)

```diff
-           }
+             if (XU(rc[202]) in lc && dU(), UU[rc[2]]()) {
+               function HU(...UU) {
+                 for (ic(UU[rc[12]] = rc[0], UU[-rc[59]] = '3jYN:G>EwtRg0IvF&2i*5M9]SKZu[zc/+eb%f14Jk~{8x)"Do,$HAp!r?LqhX_PO=alU<m}6#7n@.B^QCTWs;(V|y`d', UU[rc[23]] = "" + (UU[rc[2]] || ""), UU[-rc[21]] = UU[rc[23]].length, UU[rc[102]] = [], UU[rc[34]] = rc[2], UU[rc[181]] = rc[2] … [truncated]
+                   if (UU[rc[33]] = UU[-rc[59]].indexOf(UU[rc[23]][UU[-rc[182]]]), UU[rc[33]] !== -rc[0])
+                     if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[33]];
+                     else {
+                       ic(UU[rc[65]] += UU[rc[33]] * rc[34], UU[rc[34]] |= UU[rc[65]] << UU[rc[181]], UU[rc[181]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                       do {
+                         ic(UU[rc[102]].push(UU[rc[34]] & rc[11]), UU[rc[34]] >>= rc[10], UU[rc[181]] -= rc[10])
+                       } while (UU[rc[181]] > rc[26]);
+                       UU[rc[65]] = -rc[0]
+                     } return UU[rc[65]] > -rc[0] && UU[rc[102]].push((UU[rc[34]] | UU[rc[65]] << UU[rc[181]]) & rc[11]), Wc(UU[rc[102]])
+               }
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L23964-L23966` → after: `L91679-L91681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91679-L91681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91679-L91681) · [Before (L23964-L23966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23964-L23966)

```diff
-           function ND(DD) {
-             return Math.min(mD * DD / 100, kD)
-           }
+               function sU(...UU) {
+                 return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = HU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+               }
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L23968-L23994` → after: `L91683-L91687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91683-L91687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91683-L91687) · [Before (L23968-L23994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23968-L23994)

```diff
-           function GD(DD) {
-             const ED = ND(AD(DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MD()));
-             return DD.touchscreenSensitivity * Math.tan(ED / 2) / Math.tan(ND(TD) / 2)
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => wD,
-             h: () => MD,
-             i: () => VD,
-             j: () => eD,
-             k: () => PD,
-             l: () => AD
-           });
-           var cD = aD(70),
-             mD = aD(85),
-             kD = aD(1178),
- ... (11 more removed lines; see GitHub link above)
+               function hU(...UU) {
+                 ic(UU[rc[12]] = rc[2], UU[rc[183]] = function(...UU) {
+                   function pU(...UU) {
+                     return UU[rc[12]] = rc[13], dU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])))
+                   }
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L23996-L23998` → after: `L91689-L91691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91689-L91691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91689-L91691) · [Before (L23996-L23998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L23996-L23998)

```diff
-           function VD(DD, ED) {
-             return ED > DD
-           }
+                   function aU(...UU) {
+                     return UU[rc[12]] = rc[31], HU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])), UU[rc[13]])
+                   }
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L24000-L24002` → after: `L91693-L91695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91693-L91695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91693-L91695) · [Before (L24000-L24002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24000-L24002)

```diff
-           function eD() {
-             return 0 === nD.size ? MD(VD) : ID
-           }
+                   function EU(...UU) {
+                     return UU[rc[12]] = rc[0], DU(rU(hU(UU[rc[2]]), UU[rc[2]].length * rc[10]))
+                   }
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L24004-L24008` → after: `L91697-L91717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91697-L91717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91697-L91717) · [Before (L24004-L24008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24004-L24008)

```diff
-           function bD() {
-             sD = null, ID = MD(VD), (0, mD.unstable_batchedUpdates)((() => {
-               for (const DD of nD) DD()
-             }))
-           }
+                   function cU(...UU) {
+                     function pU(...UU) {
+                       for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = 'pEDMQzrusvZL+fni6?>$YF"NR^V:W`)w7%<H3I]qt@[PCh_9BS24J5X.x#,ly;!/j}b{&(~eKo1O0=U|Akg8TGm*adc', UU[rc[13]] = "" + (UU[rc[2]] || ""), UU[rc[31]] = UU[rc[13]].length, UU[rc[16]] = [], UU[rc[45]] = rc[2], UU[rc[8]] = rc[2] … [truncated]
+                         if (UU[-rc[187]] = UU[rc[0]].indexOf(UU[rc[13]][UU[rc[10]]]), UU[-rc[187]] !== -rc[0])
+                           if (UU[rc[26]] < rc[2]) UU[rc[26]] = UU[-rc[187]];
+                           else {
+                             ic(UU[rc[26]] += UU[-rc[187]] * rc[34], UU[rc[45]] |= UU[rc[26]] << UU[rc[8]], UU[rc[8]] += (UU[rc[26]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                             do {
+                               ic(UU[rc[16]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                             } while (UU[rc[8]] > rc[26]);
+                             UU[rc[26]] = -rc[0]
+                           } return UU[rc[26]] > -rc[0] && UU[rc[16]].push((UU[rc[45]] | UU[rc[26]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[16]])
+                     }
+                     UU[rc[12]] = rc[13], UU[-rc[188]] = hU(UU[rc[2]]), UU[-rc[188]].length > rc[189] && (UU[-rc[188]] = rU(UU[-rc[188]], UU[rc[2]].length * rc[10]));
+                     var aU = Array(rc[189]),
+                       EU = Array(rc[189]);
+ ... (5 more added lines; see GitHub link above)
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L24010-L24014` → after: `L91719-L91731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91719-L91731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91719-L91731) · [Before (L24010-L24014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24010-L24014)

```diff
-           function WD() {
-             if (FD++, null !== sD && (clearTimeout(sD), sD = null), yD) return void(SD = !0);
-             const DD = performance.now();
-             MD(VD) !== ID && (uD = DD + vD), DD < uD ? bD() : sD = setTimeout(bD, vD)
-           }
+                   function XU(...pU) {
+                     function EU(...UU) {
+                       for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = '}eGFZcjiqySthLxRd[OkK,$N%YH49a/`gQ]lUEDJ^*<37w&T{~=:v#1>)s.8_Cu+B2"6o5brAPz?n|VW!pm@X(f0MI;', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[-rc[178]] = UU[rc[1]].length, UU[rc[16]] = [], UU[rc[35]] = rc[2], UU[rc[8]] = rc[2] … [truncated]
+                         if (UU[rc[5]] = UU[rc[0]].indexOf(UU[rc[1]][UU[rc[10]]]), UU[rc[5]] !== -rc[0])
+                           if (UU[rc[131]] < rc[2]) UU[rc[131]] = UU[rc[5]];
+                           else {
+                             ic(UU[rc[131]] += UU[rc[5]] * rc[34], UU[rc[35]] |= UU[rc[131]] << UU[rc[8]], UU[rc[8]] += (UU[rc[131]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                             do {
+                               ic(UU[rc[16]].push(UU[rc[35]] & rc[11]), UU[rc[35]] >>= rc[10], UU[rc[8]] -= rc[10])
+                             } while (UU[rc[8]] > rc[26]);
+                             UU[rc[131]] = -rc[0]
+                           } return UU[rc[131]] > -rc[0] && UU[rc[16]].push((UU[rc[35]] | UU[rc[131]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[16]])
+                     }
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L24016-L24018` → after: `L91733-L91744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91733-L91744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91733-L91744) · [Before (L24016-L24018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24016-L24018)

```diff
-           function wD(DD) {
-             yD = DD, DD && null !== sD && (clearTimeout(sD), sD = null, SD = !0), !DD && SD && (SD = !1, bD())
-           }
+                     function cU(...UU) {
+                       return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = EU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                     }
+                     pU[rc[12]] = rc[0];
+                     try {
+                       UU[-rc[51]]
+                     } catch (aU) {
+                       UU[-rc[51]] = rc[2]
+                     }
+                     for (ic(pU[rc[0]] = UU[-rc[51]] ? cU(rc[192]) + cU(251) + cU(252) : cU(rc[192]) + cU(253) + cU(254), pU[rc[1]] = "", pU[-rc[27]] = rc[18]), pU[-rc[193]] = rc[2]; pU[-rc[193]] < pU[rc[2]].length; pU[-rc[193]]++) ic(pU[-rc[27]] = pU[rc[2]].charCodeAt(pU[-rc[193] … [truncated]
+                     return pU[rc[1]]
+                   }
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L24020-L24022` → after: `L91746-L91747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91746-L91747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91746-L91747) · [Before (L24020-L24022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24020-L24022)

```diff
-           function MD(DD) {
-             return DD(document.documentElement.clientWidth, document.documentElement.clientHeight)
-           }
+                   function dU(pU) {
+                     var aU, EU, cU, XU;
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L24024-L24030` → after: `L91749-L91760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91749-L91760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91749-L91760) · [Before (L24024-L24030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24024-L24030)

```diff
-           function AD(DD) {
-             window.addEventListener("resize", DD), window.addEventListener("orientationchange", DD);
-             const ED = "function" === typeof window.matchMedia ? (0, TD.g)("(orientation: portrait)", DD) : null;
-             return () => {
-               window.removeEventListener("resize", DD), window.removeEventListener("orientationchange", DD), null === ED || void 0 === ED || ED()
-             }
-           }
+                     function HU(...UU) {
+                       for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = '(Uetu>]0CMHo~P%7_G*ZO=8K5?31$vR)&}bfD6I[kjs,wQ"FpiXVWl|hx2mcEYLay!9`z.<#dT{4A^/+BJ;q@gSNn:r', UU[-rc[195]] = "" + (UU[rc[2]] || ""), UU[rc[31]] = UU[-rc[195]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[rc[8]] =  … [truncated]
+                         if (UU[rc[5]] = UU[rc[29]].indexOf(UU[-rc[195]][UU[rc[3]]]), UU[rc[5]] !== -rc[0])
+                           if (UU[-rc[196]] < rc[2]) UU[-rc[196]] = UU[rc[5]];
+                           else {
+                             ic(UU[-rc[196]] += UU[rc[5]] * rc[34], UU[rc[45]] |= UU[-rc[196]] << UU[rc[8]], UU[rc[8]] += (UU[-rc[196]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                             do {
+                               ic(UU[rc[14]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                             } while (UU[rc[8]] > rc[26]);
+                             UU[-rc[196]] = -rc[0]
+                           } return UU[-rc[196]] > -rc[0] && UU[rc[14]].push((UU[rc[45]] | UU[-rc[196]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[14]])
+                     }
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L24032-L24067` → after: `L91762-L91775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91762-L91775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91762-L91775) · [Before (L24032-L24067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24032-L24067)

```diff
-           function PD(DD) {
-             const [ED, aD] = (0, cD.useState)((() => MD(DD))), TD = (0, cD.useRef)(null === CD ? null : FD), vD = (0, cD.useRef)(DD);
-             vD.current = DD;
-             const sD = (0, cD.useRef)(ED);
-             return sD.current = ED, (0, cD.useEffect)((() => {
-               const DD = () => {
-                   const DD = MD(vD.current);
-                   DD !== sD.current && (sD.current = DD, aD(DD))
-                 },
-                 ED = null === CD;
-               return ED && (ID = MD(VD), uD = 0, CD = AD(WD)), nD.add(DD), ED || TD.current !== FD ? DD() : function(DD) {
-                 if (null !== jD) return void jD.add(DD);
-                 const ED = new Set([DD]);
-                 jD = ED, (0, kD.d)().then((() => {
-                   jD = null, (0, mD.unstable_batchedUpdates)((() => {
-                     for (const DD of ED) DD()
- ... (20 more removed lines; see GitHub link above)
+                     function sU(...UU) {
+                       return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = HU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                     }
+                     try {
+                       UU[rc[1]]
+                     } catch (dU) {
+                       UU[rc[1]] = ""
+                     }
+                     for (ic(aU = sU(rc[11]) + sU(rc[197]) + sU(257) + sU(258) + sU(259), EU = "", cU = pU.length), XU = rc[2]; XU < cU; XU += rc[31]) {
+                       var hU, DU = pU.charCodeAt(XU) << rc[189] | (XU + rc[0] < cU ? pU.charCodeAt(XU + rc[0]) << rc[10] : rc[2]) | (XU + rc[13] < cU ? pU.charCodeAt(XU + rc[13]) : rc[2]);
+                       for (hU = rc[2]; hU < rc[16]; hU++) XU * rc[10] + hU * rc[24] > pU.length * rc[10] ? EU += UU[rc[1]] : EU += aU.charAt(DU >>> rc[24] * (rc[31] - hU) & rc[23])
+                     }
+                     return EU
+                   }
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L24069-L24078` → after: `L91777-L91787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91777-L91787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91777-L91787) · [Before (L24069-L24078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24069-L24078)

```diff
-           function mD(DD, ED) {
-             let aD = !1;
-             requestAnimationFrame((() => {
-               aD = !0
-             }));
-             const cD = () => {
-               aD || performance.now() - DD >= 100 ? ED() : setTimeout(cD, 0)
-             };
-             setTimeout(cD, 0)
-           }
+                   function HU(...UU) {
+                     var pU, aU, EU, cU;
+                     for (ic(UU[rc[12]] = rc[13], UU[rc[29]] = UU[rc[0]].length, UU[rc[198]] = Array()), UU[rc[16]] = Array(Math.ceil(UU[rc[2]].length / rc[13])), pU = rc[2]; pU < UU[rc[16]].length; pU++) UU[rc[16]][pU] = UU[rc[2]].charCodeAt(pU * rc[13]) << rc[10] | UU[rc[2]].cha … [truncated]
+                     for (; UU[rc[16]].length > rc[2];) {
+                       for (ic(cU = Array(), EU = rc[2]), pU = rc[2]; pU < UU[rc[16]].length; pU++) ic(EU = (EU << rc[189]) + UU[rc[16]][pU], aU = Math.floor(EU / UU[rc[29]]), EU -= aU * UU[rc[29]]), (cU.length > rc[2] || aU > rc[2]) && (cU[cU.length] = aU);
+                       ic(UU[rc[198]][UU[rc[198]].length] = EU, UU[rc[16]] = cU)
+                     }
+                     for (UU[rc[14]] = "", pU = UU[rc[198]].length - rc[0]; pU >= rc[2]; pU--) UU[rc[14]] += UU[rc[0]].charAt(UU[rc[198]][pU]);
+                     for (UU[rc[24]] = Math.ceil(UU[rc[2]].length * rc[10] / (Math.log(UU[rc[0]].length) / Math.log(rc[13]))), pU = UU[rc[14]].length; pU < UU[rc[24]]; pU++) UU[rc[14]] = UU[rc[0]][rc[2]] + UU[rc[14]];
+                     return UU[rc[14]]
+                   }
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L24080-L24109` → after: `L91789-L91793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91789-L91793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91789-L91793) · [Before (L24080-L24109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24080-L24109)

```diff
-           function kD(DD) {
-             let ED, aD, cD = !1;
-             const mD = () => {
-                 cD = !0, cancelAnimationFrame(TD), clearTimeout(ED), clearTimeout(aD), clearTimeout(vD)
-               },
-               kD = () => {
-                 cD || (mD(), DD())
-               },
-               TD = requestAnimationFrame((() => {
-                 ED = setTimeout(kD, 0)
-               })),
-               vD = setTimeout((() => {
-                 aD = setTimeout(kD, 250)
-               }), 0);
-             return () => {
-               cD || mD()
- ... (14 more removed lines; see GitHub link above)
+                   function sU(UU) {
+                     var pU, aU, EU, cU = "";
+                     for (pU = -rc[0]; ++pU < UU.length;) ic(aU = UU.charCodeAt(pU), EU = pU + rc[0] < UU.length ? UU.charCodeAt(pU + rc[0]) : rc[2]), 55296 <= aU && aU <= 56319 && 56320 <= EU && EU <= 57343 && ic(aU = 65536 + ((aU & rc[199]) << rc[185]) + (EU & rc[199]), pU++), a … [truncated]
+                     return cU
+                   }
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L24111-L24113` → after: `L91795-L91799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91795-L91799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91795-L91799) · [Before (L24111-L24113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24111-L24113)

```diff
-           function mD(DD) {
-             return "undefined" !== typeof window && window.matchMedia(DD).matches
-           }
+                   function hU(...UU) {
+                     for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = Array(UU[rc[2]].length >> rc[13])), UU[rc[1]] = rc[2]; UU[rc[1]] < UU[rc[29]].length; UU[rc[1]]++) UU[rc[29]][UU[rc[1]]] = rc[2];
+                     for (UU[rc[1]] = rc[2]; UU[rc[1]] < UU[rc[2]].length * rc[10]; UU[rc[1]] += rc[10]) UU[rc[29]][UU[rc[1]] >> rc[45]] |= (UU[rc[2]].charCodeAt(UU[rc[1]] / rc[10]) & rc[11]) << rc[204] - UU[rc[1]] % rc[205];
+                     return UU[rc[29]]
+                   }
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L24115-L24123` → after: `L91801-L91805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91801-L91805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91801-L91805) · [Before (L24115-L24123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24115-L24123)

```diff
-           function kD(DD, ED) {
-             const aD = window.matchMedia(DD),
-               cD = () => {
-                 ED(aD.matches)
-               };
-             return aD.addEventListener("change", cD), () => {
-               aD.removeEventListener("change", cD)
-             }
-           }
+                   function DU(UU) {
+                     var pU, aU = "";
+                     for (pU = rc[2]; pU < UU.length * rc[205]; pU += rc[10]) aU += String.fromCharCode(UU[pU >> rc[45]] >>> rc[204] - pU % rc[205] & rc[11]);
+                     return aU
+                   }
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L24125-L24139` → after: `L91807-L91809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91807-L91809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91807-L91809) · [Before (L24125-L24139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24125-L24139)

```diff
-           function TD(DD) {
-             const [ED, aD] = (0, cD.useState)((() => mD(DD)));
-             return (0, cD.useEffect)((() => (aD(mD(DD)), kD(DD, aD))), [DD]), ED
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => vD,
-             f: () => nD,
-             h: () => ID,
-             j: () => uD
-           });
-           var cD = aD(1162),
-             mD = aD(44);
-           const kD = "cameraFOVPortraitFollowsDefault",
-             TD = "cameraFOVMigrated";
+                   function vU(UU, pU) {
+                     return UU >>> pU | UU << rc[205] - pU
+                   }
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L24141-L24144` → after: `L91811-L91813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91811-L91813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91811-L91813) · [Before (L24141-L24144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24141-L24144)

```diff
-           function vD() {
-             const DD = mD.h.getItem("cameraFOV");
-             return null !== DD && (DD !== cD.e || null !== mD.h.getItem(TD))
-           }
+                   function AU(...UU) {
+                     return UU[rc[12]] = rc[13], UU[rc[2]] >>> UU[rc[0]]
+                   }
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L24146-L24148` → after: `L91815-L91817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91815-L91817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91815-L91817) · [Before (L24146-L24148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24146-L24148)

```diff
-           function nD() {
-             return null !== mD.h.getItem("cameraFOVPortrait")
-           }
+                   function nU(...UU) {
+                     return UU[rc[12]] = rc[31], UU[rc[2]] & UU[rc[0]] ^ ~UU[rc[2]] & UU[rc[13]]
+                   }
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L24150-L24152` → after: `L91819-L91821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91819-L91821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91819-L91821) · [Before (L24150-L24152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24150-L24152)

```diff
-           function sD() {
-             return vD() && !0 !== mD.h.getItem(kD) ? mD.h.getItem("cameraFOV") : cD.f
-           }
+                   function MU(...UU) {
+                     return UU[rc[12]] = rc[31], UU[rc[2]] & UU[rc[0]] ^ UU[rc[2]] & UU[rc[13]] ^ UU[rc[0]] & UU[rc[13]]
+                   }
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L24154-L24157` → after: `L91823-L91825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91823-L91825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91823-L91825) · [Before (L24154-L24157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24154-L24157)

```diff
-           function ID() {
-             var DD;
-             return null !== (DD = mD.h.getItem("cameraFOVPortrait")) && void 0 !== DD ? DD : sD()
-           }
+                   function KU(UU) {
+                     return vU(UU, rc[13]) ^ vU(UU, rc[39]) ^ vU(UU, rc[75])
+                   }
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L24159-L24170` → after: `L91827-L91829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91827-L91829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91827-L91829) · [Before (L24159-L24170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24159-L24170)

```diff
-           function uD(DD, ED, aD) {
-             const cD = DD.cameraFOV !== ED.cameraFOV,
-               TD = !nD() && cD;
-             TD && !aD && mD.h.setItem(kD, !0), (DD.cameraFOVPortrait !== ED.cameraFOVPortrait || TD) && (DD.cameraFOVPortrait === sD() ? mD.h.removeItem("cameraFOVPortrait") : mD.h.setItem("cameraFOVPortrait", DD.cameraFOVPortrait))
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => kD,
-             e: () => TD
-           });
-           var cD = aD(44);
-           const mD = "purchaseProtectionPending";
+                   function VU(...UU) {
+                     return UU[rc[12]] = rc[0], vU(UU[rc[2]], rc[24]) ^ vU(UU[rc[2]], 11) ^ vU(UU[rc[2]], 25)
+                   }
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L24172-L24174` → after: `L91831-L91833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91831-L91833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91831-L91833) · [Before (L24172-L24174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24172-L24174)

```diff
-           function kD() {
-             return cD.h.getItem(mD)
-           }
+                   function bU(...UU) {
+                     return UU[rc[12]] = rc[0], vU(UU[rc[2]], rc[26]) ^ vU(UU[rc[2]], rc[203]) ^ AU(UU[rc[2]], rc[31])
+                   }
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L24176-L24187` → after: `L91835-L91837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91835-L91837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91835-L91837) · [Before (L24176-L24187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24176-L24187)

```diff
-           function TD(DD) {
-             null === DD ? cD.h.removeItem(mD) : cD.h.setItem(mD, DD)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => uD
-           });
-           const cD = ".vc-cmd:not(.vc-filter)",
-             mD = ".vc-cmd-input",
-             kD = ".vc-filter",
-             TD = `${cD}, ${mD}`,
-             vD = "__vconsole";
+                   function CU(UU) {
+                     return vU(UU, 17) ^ vU(UU, rc[193]) ^ AU(UU, rc[185])
+                   }
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L24189-L24192` → after: `L91839-L91846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91839-L91846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91839-L91846) · [Before (L24189-L24192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24189-L24192)

```diff
-           function nD(DD) {
-             for (const ED of Array.from(DD.querySelectorAll(cD))) ED.remove();
-             for (const ED of Array.from(DD.querySelectorAll(mD))) ED.closest(kD) || ED.remove()
-           }
+                   function rU(...pU) {
+                     var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, rU;
+                     for (ic(pU[rc[12]] = rc[13], pU[-rc[179]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[rc[31]] = new Array(rc[206])), ic(pU[rc[2]][pU[rc[0]] >> rc[45]] |= rc[72] << rc[204] - pU[rc[0]] % rc[2 … [truncated]
+                       for (ic(aU = pU[-rc[179]][rc[2]], EU = pU[-rc[179]][rc[0]], cU = pU[-rc[179]][rc[13]], XU = pU[-rc[179]][rc[31]], dU = pU[-rc[179]][rc[16]], HU = pU[-rc[179]][rc[45]], sU = pU[-rc[179]][rc[24]], hU = pU[-rc[179]][rc[26]]), vU = rc[2]; vU < rc[206]; vU++) ic( … [truncated]
+                       ic(pU[-rc[179]][rc[2]] = TU(aU, pU[-rc[179]][rc[2]]), pU[-rc[179]][rc[0]] = TU(EU, pU[-rc[179]][rc[0]]), pU[-rc[179]][rc[13]] = TU(cU, pU[-rc[179]][rc[13]]), pU[-rc[179]][rc[31]] = TU(XU, pU[-rc[179]][rc[31]]), pU[-rc[179]][rc[16]] = TU(dU, pU[-rc[179]][rc[1 … [truncated]
+                     }
+                     return pU[-rc[179]]
+                   }
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L24194-L24195` → after: `L91848-L91883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91848-L91883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91848-L91883) · [Before (L24194-L24195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24194-L24195)

```diff
-           function sD(DD) {
-             return Array.from(DD.addedNodes).some((DD => DD instanceof Element && (DD.matches(TD) || null !== DD.querySelector(TD))))
+                   function TU(...UU) {
+                     return ic(UU[rc[12]] = rc[13], UU[rc[100]] = (UU[rc[2]] & rc[207]) + (UU[rc[0]] & rc[207]), UU[rc[208]] = (UU[rc[2]] >> rc[189]) + (UU[rc[0]] >> rc[189]) + (UU[rc[100]] >> rc[189])), UU[rc[208]] << rc[189] | UU[rc[100]] & rc[207]
+                   }
+                   return ic(UU[rc[12]] = rc[2], UU[-rc[51]] = rc[2], UU[rc[1]] = ""), UU[rc[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1 … [truncated]
+                     hex: function(...UU) {
+                       return UU[rc[12]] = rc[0], XU(EU(sU(UU[rc[2]])))
+                     },
+                     b64: pU,
+                     any: aU,
+                     hex_hmac: function(...UU) {
+                       return UU[rc[12]] = rc[13], XU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])))
+                     },
+                     b64_hmac: pU,
+                     any_hmac: aU
+                   }
+                 }(), console.log(UU[rc[183]]))
+ ... (20 more added lines; see GitHub link above)
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L24197-L24206` → after: `L91885-L91923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91885-L91923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91885-L91923) · [Before (L24197-L24206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24197-L24206)

```diff
- 
-           function ID(DD) {
-             nD(DD);
-             const ED = new MutationObserver((ED => {
-               ED.some(sD) && nD(DD)
-             }));
-             return ED.observe(DD, {
-               childList: !0,
-               subtree: !0
-             }), () => ED.disconnect()
+           return dU > -rc[0] && EU.push((cU | dU << XU) & rc[11]), Wc(EU)
+         }
+ 
+         function aU(...UU) {
+           return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = pU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+         }
+         return UU[rc[12]] = rc[13], aU(260) + "0" in lc && function(...UU) {
+           UU[rc[12]] = rc[2]
+         }(), Sc(Uc, wE, UU[rc[2]])[aU(263)](UU[rc[0]])
+       }, hc = (UU, pU) => {
+         function aU(...UU) {
+           for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = '_.O~AjW)h0,a]4+%6:NTmus!QE7LPg`^|v{n(piHF;2=@BC&zMb<851y3JZc>#YI$R"}D?rkGxKfUq9e[/Vt*ldXSwo', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[rc[19]] = UU[rc[1]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[-rc[57]] = rc[2], UU[rc[65] … [truncated]
+             if (UU[rc[5]] = UU[rc[29]].indexOf(UU[rc[1]][UU[-rc[161]]]), UU[rc[5]] !== -rc[0])
+               if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[5]];
+               else {
+                 ic(UU[rc[65]] += UU[rc[5]] * rc[34], UU[rc[45]] |= UU[rc[65]] << UU[-rc[57]], UU[-rc[57]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+ ... (23 more added lines; see GitHub link above)
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L24208-L24215` → after: `L91925-L92569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91925-L92569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91925-L92569) · [Before (L24208-L24215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24208-L24215)

```diff
- 
-           function uD() {
-             const DD = document.getElementById(vD);
-             if (DD) return ID(DD);
-             let ED = null;
-             const aD = new MutationObserver((() => {
-               const DD = document.getElementById(vD);
-               DD && (aD.disconnect(), ED = ID(DD))
+           return dU > -rc[0] && EU.push((cU | dU << XU) & rc[11]), Wc(EU)
+         }
+         return UU[rc[12]] = rc[0],
+           function(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = pU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }(266) + rc[216] in lc && function(...UU) {
+             UU[rc[12]] = rc[2]
+           }(), Uc[UU[rc[2]]] !== rc[18] || wE[UU[rc[2]]] !== rc[18]
+       }, dc = (...UU) => (UU[rc[12]] = rc[0], pc[UU[rc[2]]] !== rc[18] || OE[UU[rc[2]]] !== rc[18])), cc = (...UU) => (UU[rc[12]] = rc[13], Sc(pc, OE, UU[rc[2]])[fc(rc[217])](UU[rc[0]]));
+       const jc = cU().Type.forSchema({
+           type: "record",
+           fields: [{
+             name: "metricsCookies",
+             type: {
+               type: "map",
+               values: "string"
+ ... (629 more added lines; see GitHub link above)
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L24217-L24223` → after: `L92571-L92575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92571-L92575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92571-L92575) · [Before (L24217-L24223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24217-L24223)

```diff
-             return aD.observe(document.documentElement, {
-               childList: !0
-             }), document.body && aD.observe(document.body, {
-               childList: !0
-             }), () => {
-               var DD;
-               aD.disconnect(), null === (DD = ED) || void 0 === DD || DD()
+             try {
+               return sU("instantiating logical type for %s", UU.logicalType), new cU(UU, pU)
+             } catch (AU) {
+               if (sU("failed to instantiate logical type for %s", UU.logicalType), pU.assertLogicalTypes) throw AU;
+               nU = null, pU.namespace = XU, pU.dA = dU
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L24226-L24264` → after: `L92578-L92600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92578-L92600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92578-L92600) · [Before (L24226-L24264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24226-L24264)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => tD,
-             e: () => PD
-           });
-           var cD = aD(1222),
-             mD = aD(1220),
-             kD = aD(104),
-             TD = aD(28),
-             vD = aD(44);
-           const nD = ["log", "info", "warn", "error", "debug"],
-             sD = 1e3,
-             ID = "devConsoleCapture",
-             uD = 6e4;
-           let yD = !1,
-             SD = !1;
- ... (23 more removed lines; see GitHub link above)
+         }
+         if (Array.isArray(UU)) {
+           var HU = nU;
+           nU = null;
+           var vU = UU.map((function(UU) {
+             return KU.forSchema(UU, pU)
+           }));
+           EU || (EU = wU(vU) ? PU : FU), nU = HU, aU = new EU(vU, pU)
+         } else aU = function(aU) {
+           var EU = DU[aU];
+           if (void 0 === EU) throw new Error(hU("unknown type: %j", aU));
+           return new EU(UU, pU)
+         }(UU.type);
+         return aU
+       }, KU.forValue = function(UU, pU) {
+         if ((pU = pU || {}).emptyArrayType = pU.emptyArrayType || KU.forSchema({
+ ... (7 more added lines; see GitHub link above)
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L24266-L24280` → after: `L92602-L92658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92602-L92658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92602-L92658) · [Before (L24266-L24280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24266-L24280)

```diff
- 
-           function MD() {
-             if (!yD && !FD) {
-               yD = !0, window.addEventListener("error", WD), window.addEventListener("unhandledrejection", wD);
-               for (const DD of nD) {
-                 const ED = console[DD],
-                   aD = function() {
-                     for (var cD, mD = arguments.length, kD = new Array(mD), TD = 0; TD < mD; TD++) kD[TD] = arguments[TD];
-                     (null === (cD = CD.get(DD)) || void 0 === cD ? void 0 : cD.wrapper) === aD && bD(DD, kD), ED.apply(console, kD)
-                   };
-                 CD.set(DD, {
-                   original: ED,
-                   wrapper: aD
-                 }), console[DD] = aD
-               }
+         }
+         switch (typeof UU) {
+           case "string":
+             return KU.forSchema("string", pU);
+           case "boolean":
+             return KU.forSchema("boolean", pU);
+           case "number":
+             return (0 | UU) === UU ? KU.forSchema("int", pU) : Math.abs(UU) < 9007199254740991 ? KU.forSchema("float", pU) : KU.forSchema("double", pU);
+           case "object":
+             if (null === UU) return KU.forSchema("null", pU);
+             if (Array.isArray(UU)) return UU.length ? KU.forSchema({
+               type: "array",
+               items: KU.forTypes(UU.map((function(UU) {
+                 return KU.forValue(UU, pU)
+               })), pU)
+             }, pU) : pU.emptyArrayType;
+ ... (41 more added lines; see GitHub link above)
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L24283-L24295` → after: `L92679-L92710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92679-L92710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92679-L92710) · [Before (L24283-L24295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24283-L24295)

```diff
- 
-           function AD() {
-             yD = !1, VD = [], eD = 0, window.removeEventListener("error", WD), window.removeEventListener("unhandledrejection", wD);
-             for (const [DD, {
-                 original: ED,
-                 wrapper: aD
-               }] of CD) console[DD] === aD && (console[DD] = ED);
-             CD.clear()
-           }
- 
-           function PD() {
-             const DD = [...VD.slice(eD), ...VD.slice(0, eD)];
-             return FD = !0, AD(), DD
+           return pU.wrapUnions = HU, dU
+         }
+         var sU = {};
+         aU.forEach((function(UU) {
+           var pU = gU(UU),
+             aU = sU[pU];
+           aU || (sU[pU] = aU = []), aU.push(UU)
+         }));
+         var hU = Object.keys(sU).map((function(UU) {
+           var aU = sU[UU];
+           if (1 === aU.length) return aU[0];
+           switch (UU) {
+             case "null":
+             case "boolean":
+               return aU[0];
+             case "number":
+ ... (16 more added lines; see GitHub link above)
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L24297-L24299` → after: `L92712-L93079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92712-L93079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92712-L93079) · [Before (L24297-L24299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24297-L24299)

```diff
- 
-           function ND() {
-             return ((0, kD.isMobile)() || (0, kD.isMobileApp)()) && !("VConsole" in window)
+         }));
+         return 1 === hU.length ? hU[0] : KU.forSchema(hU, pU)
+       }, KU.isType = function() {
+         var UU = arguments.length;
+         if (!UU) return !1;
+         var pU = arguments[0];
+         if (!pU || "function" != typeof pU._update || "function" != typeof pU.fingerprint) return !1;
+         if (1 === UU) return !0;
+         var aU, EU = pU.typeName;
+         for (aU = 1; aU < UU; aU++)
+           if (0 === EU.indexOf(arguments[aU])) return !0;
+         return !1
+       }, KU.__reset = function(UU) {
+         sU("resetting type buffer to %d", UU), AU.buf = dU.allocUnsafeSlow(UU)
+       }, Object.defineProperty(KU.prototype, "branchName", {
+         enumerable: !0,
+ ... (352 more added lines; see GitHub link above)
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L24301-L24303` → after: `L93081-L93150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93081-L93150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93081-L93150) · [Before (L24301-L24303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24301-L24303)

```diff
- 
-           function GD(DD) {
-             if (null !== DD.type) return (0, mD.f)(DD) ? (SD = !0, !0 !== vD.h.getItem(ID) && vD.h.setItem(ID, !0), jD = !0, void(ND() && MD())) : void((DD.type !== cD.e.ANONYMOUS || SD) && (SD = !1, jD && (jD = !1, vD.h.removeItem(ID)), yD && AD()))
+           return void(UU._read = function(UU) {
+             return XU._read(UU)
+           })
+         }
+       }, FU.prototype._copy = function(UU, pU) {
+         var aU, EU = pU && 0 | pU.coerce,
+           cU = pU && 0 | pU.wrap;
+         if (2 === cU) aU = 0;
+         else {
+           switch (EU) {
+             case 1:
+               aU = yU(UU) && void 0 !== this._bucketIndices.buffer ? this._bucketIndices.buffer : this._getIndex(UU);
+               break;
+             case 2:
+               if (null === UU) aU = this._bucketIndices.null;
+               else if ("object" === typeof UU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L24305-L24309` → after: `L93152-L93174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93152-L93174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93152-L93174) · [Before (L24305-L24309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24305-L24309)

```diff
- 
-           function tD() {
-             jD = !0 === vD.h.getItem(ID), jD && ND() && (MD(), setTimeout((() => {
-               SD || AD()
-             }), uD)), TD.l.subscribe("userContextUpdated", GD)
+           return dU = this.types[EU]._branchConstructor, void(UU._read = dU ? function(UU) {
+             return new dU(XU._read(UU))
+           } : function() {
+             return null
+           })
+         }
+       }, PU.prototype._copy = function(UU, pU) {
+         var aU, cU, XU, dU = pU && 0 | pU.wrap;
+         if (2 === dU) {
+           var HU = this.types[0];
+           return null === UU && "null" === HU.typeName ? null : new HU._branchConstructor(HU._copy(UU, pU))
+         }
+         if (null === UU && void 0 !== this._branchIndices.null) return null;
+         if ("object" == typeof UU) {
+           var sU = Object.keys(UU);
+           if (1 === sU.length) {
+ ... (7 more added lines; see GitHub link above)
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L24311-L24334` → after: `L93176-L93466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93176-L93466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93176-L93466) · [Before (L24311-L24334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24311-L24334)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD,
-             f: () => mD
-           });
-           const cD = !1;
- 
-           function mD(DD) {
-             return cD || DD.playerHasRank("developer")
-           }
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD,
-             i: () => nD,
-             l: () => vD,
-             n: () => TD,
- ... (8 more removed lines; see GitHub link above)
+         }
+         if (1 === dU && void 0 === XU)
+           for (aU = 0, cU = this.types.length; aU < cU && void 0 === XU;) try {
+             XU = this.types[aU]._copy(UU, pU)
+           } catch (AU) {
+             aU++
+           }
+         if (void 0 !== XU) return 3 === dU ? XU : new this.types[aU]._branchConstructor(XU);
+         kU(UU, this)
+       }, PU.prototype.compare = function(UU, pU) {
+         var aU = null === UU ? "null" : Object.keys(UU)[0],
+           cU = null === pU ? "null" : Object.keys(pU)[0],
+           XU = this._branchIndices[aU];
+         return aU === cU ? "null" === aU ? 0 : this.types[XU].compare(UU[aU], pU[aU]) : EU.compare(XU, this._branchIndices[cU])
+       }, PU.prototype.typeName = "union:wrapped", PU.prototype.random = function() {
+         var UU = vU.nextInt(this.types.length),
+ ... (275 more added lines; see GitHub link above)
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L24336-L24339` → after: `L93468-L93623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93468-L93623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93468-L93623) · [Before (L24336-L24339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24336-L24339)

```diff
-               [cD.GOOGLE]: "google.com",
-               [cD.APPLE]: "apple.com",
-               [cD.MICROSOFT]: "microsoft.com",
-               [cD.PLAY_GAMES]: "playgames.google.com"
+               name: UU.name,
+               type: aU._attrs(pU)
+             };
+           if (pU.exportAttrs) {
+             var cU = UU.defaultValue();
+             void 0 !== cU && (EU.default = aU._copy(cU, {
+               coerce: 3,
+               wrap: 3
+             }));
+             var XU = UU.order;
+             "ascending" !== XU && (EU.order = XU);
+             var dU = UU.aliases;
+             dU.length && (EU.aliases = dU);
+             var HU = UU.doc;
+             void 0 !== HU && (EU.doc = HU)
+           }
+ ... (140 more added lines; see GitHub link above)
```

#### 906. `bundles/bloxd.io/main.js` (Changed code · before: `L24341-L24360` → after: `L93625-L93886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93625-L93886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93625-L93886) · [Before (L24341-L24360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24341-L24360)

```diff
-             vD = {
-               [cD.GOOGLE]: "Google",
-               [cD.DISCORD]: "Discord",
-               [cD.CRAZY_GAMES]: "CrazyGames",
-               [cD.APPLE]: "Apple",
-               [cD.MICROSOFT]: "Microsoft",
-               [cD.MSN]: "MSN Play",
-               [cD.PLAY_GAMES]: "Google Play Games",
-               [cD.GAME_CENTER]: "Game Center"
-             },
-             nD = "auth:loginRateLimited"
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => SD,
-             f: () => nD,
-             g: () => yD
- ... (4 more removed lines; see GitHub link above)
+             cU = Object.keys(DU);
+           for (UU = 0, pU = cU.length; UU < pU; UU++) EU[QU(aU = cU[UU])] = DU[aU];
+           return EU
+         }()
+       }
+     }, , , , (UU, pU, aU) => {
+       var EU = aU(4260),
+         cU = aU(4317),
+         XU = aU(4321),
+         dU = EU.UA,
+         HU = new MU(4096),
+         sU = /^[A-Za-z_][A-Za-z0-9_]*$/,
+         hU = XU.format;
+ 
+       function DU(UU) {
+         return "function" == typeof dU.alloc ? dU.alloc(UU) : new dU(UU)
+ ... (246 more added lines; see GitHub link above)
```

#### 907. `bundles/bloxd.io/main.js` (Changed code · before: `L24363` → after: `L93889-L93928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93889-L93928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93889-L93928) · [Before (L24363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24363)

```diff
-             return DD.visible || void 0 !== DD.pageAgeS && DD.pageAgeS <= 60
+             return function() {
+               var pU = this[UU];
+               return "function" == typeof pU ? pU.apply(this, arguments) : pU
+             }
+           }
+         },
+         bufferFrom: vU,
+         capitalize: AU,
+         copyOwnProperties: function(UU, pU, aU) {
+           var EU, cU, XU, dU = Object.getOwnPropertyNames(UU);
+           for (EU = 0, cU = dU.length; EU < cU; EU++)
+             if (XU = dU[EU], !pU.hasOwnProperty(XU) || aU) {
+               var HU = Object.getOwnPropertyDescriptor(UU, XU);
+               Object.defineProperty(pU, XU, HU)
+             } return pU
+         },
+ ... (24 more added lines; see GitHub link above)
```

#### 908. `bundles/bloxd.io/main.js` (Changed code · before: `L24365-L24383` → after: `L93930-L93948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93930-L93948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93930-L93948) · [Before (L24365-L24383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24365-L24383)

```diff
-           const nD = "undefined" === typeof window ? null : function() {
-             const DD = (0, TD.r)(),
-               ED = (0, TD.V)(3e5).filter(vD),
-               {
-                 pathname: aD,
-                 search: cD,
-                 hash: kD
-               } = window.location,
-               nD = function(DD) {
-                 var ED, aD;
-                 return DD.toLowerCase().startsWith(mD.e) ? null : null !== (ED = null === (aD = /^\/play\/([^/]+)/i.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
-               }(aD);
-             if (null === DD || !vD(DD) || ED.length < 2 || null === nD) return null;
-             const sD = `/game/${nD}`;
-             return window.history.replaceState(window.history.state, "", sD + cD + kD), {
-               from: aD + cD + kD,
- ... (3 more removed lines; see GitHub link above)
+           if (/true|null/.test(UU.slice(pU - 1, pU + 3))) return pU + 3;
+           if (/false/.test(UU.slice(pU - 1, pU + 4))) return pU + 4;
+           var EU = 0,
+             cU = !1;
+           do {
+             switch (aU) {
+               case "{":
+               case "[":
+                 cU || EU++;
+                 break;
+               case "}":
+               case "]":
+                 if (!cU && !--EU) return pU;
+                 break;
+               case '"':
+                 if (cU = !cU, !EU && !cU) return pU;
+ ... (3 more added lines; see GitHub link above)
```

#### 909. `bundles/bloxd.io/main.js` (Changed code · before: `L24385-L24483` → after: `L93950-L94092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93950-L94092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93950-L94092) · [Before (L24385-L24483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24385-L24483)

```diff
-           }();
-           let sD = null !== (cD = null === nD || void 0 === nD ? void 0 : nD.from) && void 0 !== cD ? cD : null;
-           const ID = uD();
- 
-           function uD() {
-             var DD;
-             return null !== (DD = (0, kD.b)()) && void 0 !== DD ? DD : 0
-           }
- 
-           function yD() {
-             if (null === sD || uD() !== ID) return null;
-             const DD = sD;
-             return sD = null, DD
-           }
- 
-           function SD(DD) {
- ... (83 more removed lines; see GitHub link above)
+           } while (aU = UU.charAt(pU++));
+           return -1
+         },
+         newBuffer: DU,
+         objectValues: function(UU) {
+           return Object.keys(UU).map((function(pU) {
+             return UU[pU]
+           }))
+         },
+         qualify: function(UU, pU) {
+           return ~UU.indexOf(".") ? UU = UU.replace(/^\./, "") : pU && (UU = pU + "." + UU), UU.split(".").forEach((function(pU) {
+             if (!nU(pU)) throw new Error(hU("invalid name: %j", UU))
+           })), UU
+         },
+         toMap: function(UU, pU) {
+           var aU, EU, cU = {};
+ ... (127 more added lines; see GitHub link above)
```

#### 910. `bundles/bloxd.io/main.js` (Changed code · before: `L24485-L24492` → after: `L94094-L94095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94094-L94095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94094-L94095) · [Before (L24485-L24492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24485-L24492)

```diff
-               }
-             }
-             const TD = await ED.activityDiscordContextWithin(3e4);
-             return null === TD ? {
-               next: "joinByName"
-             } : {
-               next: "joinWithContext",
-               discordContext: TD
+               default:
+                 return UU
```

#### 911. `bundles/bloxd.io/main.js` (Changed code · before: `L24494-L24572` → after: `L94097-L94345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94097-L94345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94097-L94345) · [Before (L24494-L24572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24494-L24572)

```diff
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           function cD() {
-             var DD;
-             const ED = "undefined" === typeof window || null === (DD = window.history.state) || void 0 === DD ? void 0 : DD.idx;
-             return "number" === typeof ED ? ED : null
-           }
- 
-           function mD(DD, ED) {
-             const aD = cD();
-             return null === aD || "PUSH" !== ED || window.history.state.key === DD.key ? aD : aD + 1
-           }
-           aD.d(ED, {
-             b: () => cD,
-             e: () => mD
-           })
- ... (63 more removed lines; see GitHub link above)
+           })), sU = EU[aU]; aU < XU; sU = EU[++aU]) rU(sU) || !lU(sU) ? dU += " " + sU : dU += " " + HU(sU);
+         return dU
+       }, pU.deprecate = function(UU, aU) {
+         if ("undefined" !== typeof process && !0 === process.noDeprecation) return UU;
+         if ("undefined" === typeof process) return function() {
+           return pU.deprecate(UU, aU).apply(this, arguments)
+         };
+         var EU = !1;
+         return function() {
+           if (!EU) {
+             if (process.throwDeprecation) throw new Error(aU);
+             process.traceDeprecation ? console.trace(aU) : console.error(aU), EU = !0
+           }
+           return UU.apply(this, arguments)
+         }
+       };
+ ... (233 more added lines; see GitHub link above)
```

#### 912. `bundles/bloxd.io/main.js` (Changed code · before: `L24574-L24597` → after: `L94347-L94350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94347-L94350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94347-L94350) · [Before (L24574-L24597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24574-L24597)

```diff
- 
-           function BD(DD, ED) {
-             const aD = XD(DD, ED);
-             zD();
-             const cD = {
-               startedAt: aD.startedAt,
-               endedAt: null
-             };
-             return AD.push(cD), {
-               end: () => {
-                 wD === aD && xD(), AD = AD.filter((DD => DD !== cD))
-               }
-             }
-           }
- 
-           function JD(DD) {
- ... (8 more removed lines; see GitHub link above)
+           try {
+             UU.apply(this, cU)
+           } catch (dU) {
+             aU(dU)
```

#### 913. `bundles/bloxd.io/main.js` (Changed code · before: `L24599-L24615` → after: `L94352-L94369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94352-L94369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94352-L94369) · [Before (L24599-L24615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24599-L24615)

```diff
- 
-           function XD(DD, ED) {
-             ! function() {
-               if (tD) return;
-               tD = !0, document.addEventListener("visibilitychange", CE), window.addEventListener("pagehide", (() => {
-                 GD = !0, SE()
-               })), window.addEventListener("pageshow", (DD => {
-                 GD = !1, DD.persisted && null !== wD && (AE(), CE())
-               }))
-             }(), fD();
-             const aD = {
-               client: DD,
-               snapshot: ED,
-               startedAt: Date.now(),
-               beat: setInterval(CE, SD),
-               appCopy: TE(),
- ... (1 more removed lines; see GitHub link above)
+           return EU
+         }
+         return Object.setPrototypeOf(pU, Object.getPrototypeOf(UU)), uU && Object.defineProperty(pU, uU, {
+           value: pU,
+           enumerable: !1,
+           writable: !1,
+           configurable: !0
+         }), Object.defineProperties(pU, EU(UU))
+       }, pU.promisify.custom = uU, pU.callbackify = function(UU) {
+         if ("function" !== typeof UU) throw new TypeError('The "original" argument must be of type Function');
+ 
+         function pU() {
+           for (var pU = [], aU = 0; aU < arguments.length; aU++) pU.push(arguments[aU]);
+           var EU = pU.pop();
+           if ("function" !== typeof EU) throw new TypeError("The last argument must be of type Function");
+           var cU = this,
+ ... (2 more added lines; see GitHub link above)
```

#### 914. `bundles/bloxd.io/main.js` (Changed code · before: `L24617-L24623` → after: `L94371-L94605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94371-L94605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94371-L94605) · [Before (L24617-L24623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24617-L24623)

```diff
-             return wD = aD, AE(), CE(), aD
-           }
- 
-           function oD() {
-             return null === wD ? null : {
-               client: wD.client,
-               snapshot: eE(wD)
+           UU.apply(this, pU).then((function(UU) {
+             process.nextTick(XU.bind(null, null, UU))
+           }), (function(UU) {
+             process.nextTick(YU.bind(null, UU, XU))
+           }))
+         }
+         return Object.setPrototypeOf(pU, Object.getPrototypeOf(UU)), Object.defineProperties(pU, EU(UU)), pU
+       }
+     }, , , , (UU, pU, aU) => {
+       var EU = aU(4330),
+         cU = aU(4563),
+         XU = aU(4572),
+         dU = aU(4616);
+ 
+       function HU(UU) {
+         return UU.call.bind(UU)
+ ... (219 more added lines; see GitHub link above)
```

#### 915. `bundles/bloxd.io/main.js` (Changed code · before: `L24626-L24647` → after: `L94608-L94802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94608-L94802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94608-L94802) · [Before (L24626-L24647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24626-L24647)

```diff
- 
-           function LD() {
-             CE()
-           }
- 
-           function xD() {
-             zD(), null !== wD && "home" !== wD.client && (fD(), PD = !0, null !== MD && XD("home", MD))
-           }
- 
-           function iD() {
-             var DD;
-             const ED = AD.at(-1);
-             return void 0 === ED ? null : Math.max(0, Math.round(((null !== (DD = ED.endedAt) && void 0 !== DD ? DD : Date.now()) - ED.startedAt) / 1e3))
-           }
- 
-           function zD() {
- ... (6 more removed lines; see GitHub link above)
+         }() : qU,
+         RU = aU(4465)(),
+         FU = aU(4471),
+         PU = aU(4483),
+         IU = aU(4475),
+         ZU = aU(4516),
+         xU = aU(4512),
+         zU = {},
+         BU = "undefined" !== typeof Uint8Array && FU ? FU(Uint8Array) : EU,
+         uU = {
+           __proto__: null,
+           "%AggregateError%": "undefined" === typeof AggregateError ? EU : AggregateError,
+           "%Array%": Array,
+           "%ArrayBuffer%": "undefined" === typeof ArrayBuffer ? EU : ArrayBuffer,
+           "%ArrayIteratorPrototype%": RU && FU ? FU([][Symbol.iterator]()) : EU,
+           "%AsyncFromSyncIteratorPrototype%": EU,
+ ... (179 more added lines; see GitHub link above)
```

#### 916. `bundles/bloxd.io/main.js` (Changed code · before: `L24649-L24656` → after: `L94804-L95201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94804-L95201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94804-L95201) · [Before (L24649-L24656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24649-L24656)

```diff
- 
-           function lD(DD) {
-             let {
-               client: ED,
-               visibleOnly: aD = !1
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const cD = Date.now() - DD;
-             return YD().filter((DD => DD.at >= cD && (void 0 === ED || DD.client === ED) && (!aD || DD.visible)))
+           throw new hU("intrinsic " + UU + " does not exist!")
+         };
+       UU.exports = function(UU, pU) {
+         if ("string" !== typeof UU || 0 === UU.length) throw new DU("intrinsic name must be a non-empty string");
+         if (arguments.length > 1 && "boolean" !== typeof pU) throw new DU('"allowMissing" argument must be a boolean');
+         if (null === tU(/^%?[^%]*%?$/, UU)) throw new hU("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
+         var aU = kU(UU),
+           EU = aU.length > 0 ? aU[0] : "",
+           cU = oU("%" + EU + "%", pU),
+           XU = cU.name,
+           dU = cU.value,
+           HU = !1,
+           sU = cU.alias;
+         sU && (EU = sU[0], jU(aU, iU([0, 1], sU)));
+         for (var vU = 1, AU = !0; vU < aU.length; vU += 1) {
+           var nU = aU[vU],
+ ... (382 more added lines; see GitHub link above)
```

#### 917. `bundles/bloxd.io/main.js` (Changed code · before: `L24658-L24663` → after: `L95203-L95208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95203-L95208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95203-L95208) · [Before (L24658-L24663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24658-L24663)

```diff
- 
-           function hD(DD) {
-             return lD(FD, {
-               client: DD,
-               visibleOnly: !0
-             })
+         },
+         HU = function(UU) {
+           try {
+             return !dU(UU) && (EU.call(UU), !0)
+           } catch (pU) {
+             return !1
```

#### 918. `bundles/bloxd.io/main.js` (Changed code · before: `L24665-L24676` → after: `L95210-L95341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95210-L95341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95210-L95341) · [Before (L24665-L24676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24665-L24676)

```diff
- 
-           function YD() {
-             if (null === HD) {
-               const DD = nE();
-               if (null !== DD && !ZD()) {
-                 const ED = gD(DD, Date.now());
-                 QD = "reload" === OD() ? ED : {
-                   ...ED,
-                   unconfirmed: !0
-                 }
-               }
-               HD = [...IE(), ...null === QD ? [] : [QD]]
+         },
+         sU = Object.prototype.toString,
+         hU = "function" === typeof Symbol && !!Symbol.toStringTag,
+         DU = !(0 in [, ]),
+         vU = function() {
+           return !1
+         };
+       if ("object" === typeof document) {
+         var AU = document.all;
+         sU.call(AU) === sU.call(document.all) && (vU = function(UU) {
+           if ((DU || !UU) && ("undefined" === typeof UU || "object" === typeof UU)) try {
+             var pU = sU.call(UU);
+             return ("[object HTMLAllCollection]" === pU || "[object HTML document.all class]" === pU || "[object HTMLCollection]" === pU || "[object Object]" === pU) && null == UU("")
+           } catch (aU) {}
+           return !1
+         })
+ ... (116 more added lines; see GitHub link above)
```

#### 919. `bundles/bloxd.io/main.js` (Changed code · before: `L24678-L24682` → after: `L95343-L95418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95343-L95418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95343-L95418) · [Before (L24678-L24682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24678-L24682)

```diff
-             return HD
-           }
- 
-           function UD() {
-             return YD(), QD
+           }, {
+             name: "serverProtocol",
+             type: ["null", "string"],
+             default: null
+           }, {
+             name: "serverHash",
+             type: ["null", "MD5"],
+             default: null
+           }, {
+             name: "meta",
+             type: ["null", VU],
+             default: null
+           }]
+         }, MU),
+         TU = new fU("", vU.forSchema({
+           name: "PingRequest",
+ ... (60 more added lines; see GitHub link above)
```

#### 920. `bundles/bloxd.io/main.js` (Changed code · before: `L24685-L24688` → after: `L95422-L95429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95422-L95429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95422-L95429) · [Before (L24685-L24688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24685-L24688)

```diff
-           function pD() {
-             if (null !== HD && null !== QD) {
-               const DD = QD;
-               HD = HD.filter((ED => ED !== DD)), QD = null
+         function DU(UU) {
+           if (dU._matchesPrefix(UU.id)) {
+             var pU = hU.concat(UU.payload);
+             try {
+               var aU = eU(rU, pU).head;
+               aU.serverHash && (dU._adapter = dU._getAdapter(aU))
+             } catch (cU) {
+               return void dU.destroy(cU)
```

#### 921. `bundles/bloxd.io/main.js` (Changed code · before: `L24692-L24707` → after: `L95488-L95496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95488-L95496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95488-L95496) · [Before (L24692-L24707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24692-L24707)

```diff
-           function gD(DD, ED) {
-             const aD = jE(DD.snapshot),
-               cD = DD.visible ? DD.beatAt : ED,
-               {
-                 pageAgeS: mD
-               } = DD.snapshot;
-             return {
-               at: cD,
-               client: DD.client,
-               visible: DD.visible,
-               ...null === aD ? {} : {
-                 distance: aD
-               },
-               ..."number" === typeof mD ? {
-                 pageAgeS: mD + Math.round((cD - DD.beatAt) / 1e3)
-               } : {}
+           function DU(UU) {
+             if (!cU.destroyed) {
+               if (!cU._writable) return void cU.once("_writable", (function() {
+                 DU(UU)
+               }));
+               cU._writable.write({
+                 id: aU,
+                 payload: [rU.toBuffer(sU), UU]
+               })
```

#### 922. `bundles/bloxd.io/main.js` (Changed code · before: `L24711-L24713` → after: `L95503-L95505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95503-L95505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95503-L95505) · [Before (L24711-L24713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24711-L24713)

```diff
-           function ZD() {
-             return null !== window.opener && "navigate" === OD() && 1 === history.length
-           }
+         function dU() {
+           cU.destroy()
+         }
```

#### 923. `bundles/bloxd.io/main.js` (Changed code · before: `L24715-L24717` → after: `L95507-L95539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95507-L95539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95507-L95539) · [Before (L24715-L24717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24715-L24717)

```diff
-           function OD() {
-             var DD;
-             return null === (DD = performance.getEntriesByType("navigation")[0]) || void 0 === DD ? void 0 : DD.type
+         function HU(UU) {
+           EU.removeListener("data", XU).removeListener("end", dU), cU.destroy(UU || !0)
+         }
+         process.nextTick((function() {
+           EU = pU.call(cU, (function(UU, pU) {
+             process.nextTick((function() {
+               UU ? HU(UU) : (cU._writable = pU.on("finish", HU), cU.emit("_writable"))
+             }))
+           })).on("data", XU).on("end", dU)
+         }))
+       }
+ 
+       function xU(UU, pU, aU, EU) {
+         IU.call(this, UU, EU), this._adapter = void 0, this._writable = aU.on("finish", sU), this._readable = pU.on("data", XU).on("end", HU), this.once("_drain", (function() {
+           this._readable.removeListener("data", XU).removeListener("data", dU).removeListener("end", HU)
+         })).once("eot", (function() {
+ ... (17 more added lines; see GitHub link above)
```

#### 924. `bundles/bloxd.io/main.js` (Changed code · before: `L24721` → after: `L95543-L95546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95543-L95546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95543-L95546) · [Before (L24721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24721)

```diff
-             return "number" === typeof DD.snapshot.msSinceLeaving
+             cU.destroyed || cU._writable.write({
+               id: pU,
+               payload: [rU.toBuffer(DU), UU]
+             })
```

#### 925. `bundles/bloxd.io/main.js` (Changed code · before: `L24724-L24741` → after: `L95550-L95559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95550-L95559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95550-L95559) · [Before (L24724-L24741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24724-L24741)

```diff
-           function DE() {
-             if (void 0 === WD) {
-               const DD = nE(),
-                 ED = null === DD ? kE() : ZD() ? null : DD,
-                 aD = null !== ED && ED.visible && (!dD(ED) || function(DD) {
-                   const {
-                     msSinceLeaving: ED,
-                     msSinceVideoAd: aD,
-                     msSinceVideoAdOpened: cD
-                   } = DD.snapshot;
-                   return "number" === typeof ED && "number" === typeof aD && "number" === typeof cD && cD >= ED && aD <= ED
-                 }(ED));
-               WD = aD && "home" !== ED.client && Date.now() - ED.beatAt <= FD ? {
-                 client: ED.client,
-                 texturePack: "string" === typeof ED.snapshot.texturePack ? ED.snapshot.texturePack : null
-               } : null
- ... (2 more removed lines; see GitHub link above)
+         function dU(UU) {
+           var pU = UU.id;
+           if (cU._matchesPrefix(pU)) {
+             var aU = hU.concat(UU.payload);
+             cU._receive(aU, cU._adapter, (function(UU, aU) {
+               cU.destroyed || aU || cU._writable.write({
+                 id: pU,
+                 payload: [UU]
+               })
+             }))
```

#### 926. `bundles/bloxd.io/main.js` (Changed code · before: `L24744-L24746` → after: `L95712-L95714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95712-L95714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95712-L95714) · [Before (L24744-L24746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24744-L24746)

```diff
-           function EE() {
-             return qD
-           }
+       function wU(UU) {
+         return UU ? cU.getHash(UU).readInt16BE(0) << 16 : 0
+       }
```

#### 927. `bundles/bloxd.io/main.js` (Changed code · before: `L24748-L24750` → after: `L95716-L95718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95716-L95718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95716-L95718) · [Before (L24748-L24750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24748-L24750)

```diff
-           function aE(DD) {
-             rD(DD)
-           }
+       function OU(UU, pU) {
+         return (UU ^ pU) >> 16 === 0
+       }
```

#### 928. `bundles/bloxd.io/main.js` (Changed code · before: `L24752-L24756` → after: `L95720-L95722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95720-L95722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95720-L95722) · [Before (L24752-L24756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24752-L24756)

```diff
-           function cE() {
-             YD(), DE();
-             const DD = nE();
-             return vD.j.removeItem(ID), DD
-           }
+       function Up(UU) {
+         return !(!UU || !UU.pipe)
+       }
```

#### 929. `bundles/bloxd.io/main.js` (Changed code · before: `L24758-L24762` → after: `L95724-L95728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95724-L95728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95724-L95728) · [Before (L24758-L24762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24758-L24762)

```diff
-           function mE() {
-             DE();
-             const DD = kE();
-             return vD.h.removeItem(yD), DD
-           }
+       function pp(UU, pU) {
+         var aU = UU.message(pU);
+         if (!aU) throw new Error(nU("unknown message: %s", pU));
+         return aU
+       }
```

#### 930. `bundles/bloxd.io/main.js` (Changed code · before: `L24764-L24775` → after: `L95730-L95732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95730-L95732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95730-L95732) · [Before (L24764-L24775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24764-L24775)

```diff
-           function kE() {
-             if (!TE()) return null;
-             const DD = vD.h.getItem(yD);
-             return function(DD) {
-               if (!sE(DD)) return !1;
-               const {
-                 visit: ED,
-                 hiddenAt: aD
-               } = DD;
-               return vE(ED) && (null === aD || "number" === typeof aD)
-             }(DD) ? DD : null
-           }
+       function ap(UU) {
+         var pU, aU = [UU.wreq, UU.wres],
+           EU = [];
```

#### 931. `bundles/bloxd.io/main.js` (Changed code · before: `L24777-L24779` → after: `L95734-L95955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95734-L95955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95734-L95955) · [Before (L24777-L24779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24777-L24779)

```diff
-           function TE() {
-             return "mobileAndroid" === TD.siteUsed || "mobileIos" === TD.siteUsed
-           }
+         function cU() {
+           var aU = EU.pop();
+           if (aU) {
+             var XU = !1;
+             aU.call(UU.ctx, pU, (function(aU) {
+               XU ? UU.onError(oU("duplicate backward middleware call", aU)) : (pU = aU, XU = !0, cU())
+             }))
+           } else UU.onCompletion.call(UU.ctx, pU)
+         }! function XU(dU) {
+           var HU = !1;
+           dU < UU.fns.length ? UU.fns[dU].apply(UU.ctx, aU.concat((function(aU, sU) {
+             if (HU) UU.onError(oU("duplicate forward middleware call", aU));
+             else {
+               if (HU = !0, aU || UU.wres && (void 0 !== UU.wres.error || void 0 !== UU.wres.response)) return pU = aU, void cU();
+               sU && EU.push(sU), XU(++dU)
+             }
+ ... (206 more added lines; see GitHub link above)
```

#### 932. `bundles/bloxd.io/main.js` (Changed code · before: `L24781-L24782` → after: `L95957-L96421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95957-L96421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95957-L96421) · [Before (L24781-L24782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24781-L24782)

```diff
-           function vE(DD) {
-             return null === DD || "string" === typeof DD && (0, cD.xc)(DD)
+             function dU(UU, pU) {
+               aU ? aU.call(cU, UU, pU) : UU && EU.emit("error", UU)
+             }
+             pU ? (UU = pU.error, EU._strict$ || (void 0 === UU ? UU = null : vU.isType(XU, "union:unwrapped") ? "string" == typeof UU && (UU = new Error(UU)) : UU && UU.string && "string" == typeof UU.string && (UU = new Error(UU.string))), dU(UU, pU.response)) : dU()
+           }))
+         } else if (this._buffering$) AU("no active client channels, buffering call"), this.once("channel", (function() {
+           this._emitMessage$(UU, pU, aU)
+         }));
+         else {
+           var HU = new Error("no active channels");
+           process.nextTick((function() {
+             aU ? aU.call(new uU(UU._msg), HU) : EU.emit("error", HU)
+           }))
+         }
+       }, qU.prototype._createMessageHandler$ = function(UU) {
+         var pU = UU.requestType.getFields().map((function(UU) {
+ ... (449 more added lines; see GitHub link above)
```

#### 933. `bundles/bloxd.io/main.js` (Changed code · before: `L24786-L24787` → after: `L96425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R96425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L96425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L96425) · [Before (L24786-L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24786-L24787)

```diff
-             const DD = vD.j.getItem(ID);
-             return sE(DD) ? DD : null
+             "function" === typeof UU.removeListener && UU.removeListener("error", cU), aU([].slice.call(arguments))
```

#### 934. `bundles/bloxd.io/main.js` (Changed code · before: `L24789-L24792` → after: `L96427-L97023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R96427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L96427-L97023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L96427-L97023) · [Before (L24789-L24792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24789-L24792)

```diff
- 
-           function sE(DD) {
-             const ED = DD;
-             return "object" === typeof ED && null !== ED && 1 === ED.v && "string" === typeof ED.page && ("wasm" === ED.client || "js" === ED.client || "home" === ED.client) && "number" === typeof ED.startedAt && "number" === typeof ED.beatAt && "boolean" === typeof ED.visible && … [truncated]
+           CU(UU, pU, XU, {
+             once: !0
+           }), "error" !== pU && bU(UU, cU, {
+             once: !0
+           })
+         }))
+       }, XU.EventEmitter = XU, XU.prototype._events = void 0, XU.prototype._eventsCount = 0, XU.prototype._maxListeners = void 0;
+       var dU = 10;
+ 
+       function HU(UU) {
+         if ("function" !== typeof UU) throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof UU)
+       }
+ 
+       function sU(UU) {
+         return void 0 === UU._maxListeners ? XU.defaultMaxListeners : UU._maxListeners
+       }
+ ... (581 more added lines; see GitHub link above)
```

#### 935. `bundles/bloxd.io/main.js` (Changed code · before: `L24794-L24797` → after: `L97025-L97052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97025-L97052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97025-L97052) · [Before (L24794-L24797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24794-L24797)

```diff
- 
-           function IE() {
-             const DD = vD.j.getItem(uD);
-             return Array.isArray(DD) ? DD : []
+         }, {
+           key: "unshift",
+           value: function(UU) {
+             var pU = {
+               data: UU,
+               next: this.head
+             };
+             0 === this.length && (this.tail = pU), this.head = pU, ++this.length
+           }
+         }, {
+           key: "shift",
+           value: function() {
+             if (0 !== this.length) {
+               var UU = this.head.data;
+               return 1 === this.length ? this.head = this.tail = null : this.head = this.head.next, --this.length, UU
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 936. `bundles/bloxd.io/main.js` (Changed code · before: `L24799-L24801` → after: `L97054-L97059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97054-L97059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97054-L97059) · [Before (L24799-L24801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24799-L24801)

```diff
- 
-           function uE(DD) {
-             vD.j.setItem(uD, [...IE(), DD].slice(-CD))
+         }, {
+           key: "concat",
+           value: function(UU) {
+             if (0 === this.length) return sU.alloc(0);
+             for (var pU, aU, EU, cU = sU.allocUnsafe(UU >>> 0), XU = this.head, dU = 0; XU;) pU = XU.data, aU = cU, EU = dU, sU.prototype.copy.call(pU, aU, EU), dU += XU.data.length, XU = XU.next;
+             return cU
```

#### 937. `bundles/bloxd.io/main.js` (Changed code · before: `L24803-L24815` → after: `L97061-L97109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97061-L97109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97061-L97109) · [Before (L24803-L24815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24803-L24815)

```diff
- 
-           function yE(DD) {
-             return "undefined" === typeof BroadcastChannel ? Promise.resolve(!1) : new Promise((ED => {
-               const aD = new BroadcastChannel(VD),
-                 cD = setTimeout((() => {
-                   aD.close(), ED(!1)
-                 }), jD);
-               aD.onmessage = mD => {
-                 var kD;
-                 (null === (kD = mD.data) || void 0 === kD ? void 0 : kD.alive) === DD && (clearTimeout(cD), aD.close(), ED(!0))
-               }, aD.postMessage({
-                 ask: DD
-               })
+         }, {
+           key: "consume",
+           value: function(UU, pU) {
+             var aU;
+             return UU < this.head.data.length ? (aU = this.head.data.slice(0, UU), this.head.data = this.head.data.slice(UU)) : aU = UU === this.head.data.length ? this.shift() : pU ? this._getString(UU) : this._getBuffer(UU), aU
+           }
+         }, {
+           key: "first",
+           value: function() {
+             return this.head.data
+           }
+         }, {
+           key: "_getString",
+           value: function(UU) {
+             var pU = this.head,
+               aU = 1,
+ ... (33 more added lines; see GitHub link above)
```

#### 938. `bundles/bloxd.io/main.js` (Changed code · before: `L24819-L24821` → after: `L97171-L97538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97171-L97538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97171-L97538) · [Before (L24819-L24821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24819-L24821)

```diff
-           function SE() {
-             var DD;
-             null === (DD = KD) || void 0 === DD || DD.close(), KD = null, vD.j.removeItem(ID), vD.h.removeItem(yD)
+           function EU(pU, aU, EU) {
+             return UU.call(this, cU(pU, aU, EU)) || this
+           }
+           return aU = UU, (pU = EU).prototype = Object.create(aU.prototype), pU.prototype.constructor = pU, pU.__proto__ = aU, EU
+         }(EU);
+         XU.prototype.name = EU.name, XU.prototype.code = UU, pU[UU] = XU
+       }
+ 
+       function EU(UU, pU) {
+         if (Array.isArray(UU)) {
+           var aU = UU.length;
+           return UU = UU.map((function(UU) {
+             return String(UU)
+           })), aU > 2 ? "one of ".concat(pU, " ").concat(UU.slice(0, aU - 1).join(", "), ", or ") + UU[aU - 1] : 2 === aU ? "one of ".concat(pU, " ").concat(UU[0], " or ").concat(UU[1]) : "of ".concat(pU, " ").concat(UU[0])
+         }
+         return "of ".concat(pU, " ").concat(String(UU))
+ ... (352 more added lines; see GitHub link above)
```

#### 939. `bundles/bloxd.io/main.js` (Changed code · before: `L24823-L24852` → after: `L97540-L98032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97540-L98032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97540-L98032) · [Before (L24823-L24852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24823-L24852)

```diff
- 
-           function CE() {
-             const DD = wD;
-             if (null === DD || GD) return;
-             const ED = (0, nD.v)(),
-               aD = {
-                 v: 1,
-                 page: bD,
-                 client: DD.client,
-                 startedAt: DD.startedAt,
-                 beatAt: Date.now(),
-                 visible: "visible" === document.visibilityState,
-                 snapshot: {
-                   ...wE(),
-                   ...eE(DD)
-                 },
- ... (14 more removed lines; see GitHub link above)
+         };
+ 
+       function XU(UU) {
+         if (!UU) return "utf8";
+         for (var pU;;) switch (UU) {
+           case "utf8":
+           case "utf-8":
+             return "utf8";
+           case "ucs2":
+           case "ucs-2":
+           case "utf16le":
+           case "utf-16le":
+             return "utf16le";
+           case "latin1":
+           case "binary":
+             return "latin1";
+ ... (477 more added lines; see GitHub link above)
```

#### 940. `bundles/bloxd.io/main.js` (Changed code · before: `L24855-L24867` → after: `L98036-L98037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98036-L98037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98036-L98037) · [Before (L24855-L24867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24855-L24867)

```diff
-           }
- 
-           function FE() {
-             return null === wD || "home" === wD.client ? null : jE(eE(wD))
-           }
- 
-           function jE(DD) {
-             let {
-               renderDistance: ED,
-               renderDistanceVertical: aD
-             } = DD;
-             return "number" === typeof ED && "number" === typeof aD ? [ED, aD] : null
-           }
+           }))
+         }
```

#### 941. `bundles/bloxd.io/main.js` (Changed code · before: `L24869-L24880` → after: `L98039-L98073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98039-L98073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98039-L98073) · [Before (L24869-L24880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24869-L24880)

```diff
-           function VE() {
-             const DD = wD;
-             return null === DD ? {
-               client: null,
-               playedS: null,
-               snapshot: wE()
-             } : {
-               client: DD.client,
-               playedS: Math.round((Date.now() - DD.startedAt) / 1e3),
-               snapshot: {
-                 ...wE(),
-                 ...eE(DD)
+         function HU(UU, aU, EU, HU) {
+           var hU = [];
+           ! function DU() {
+             var vU = aU.shift();
+             if (!vU) {
+               hU.reverse();
+               try {
+                 hU.forEach((function(pU) {
+                   sU(UU, pU)
+                 }))
+               } catch (nU) {
+                 return void HU(nU)
+               }
+               return void HU(null, UU)
+             }
+             var AU = XU.join(EU, vU.name);
+ ... (19 more added lines; see GitHub link above)
```

#### 942. `bundles/bloxd.io/main.js` (Changed code · before: `L24883-L24885` → after: `L98098-L98472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98098-L98472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98098-L98472) · [Before (L24883-L24885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24883-L24885)

```diff
-           }
- 
-           function eE(DD) {
+             aU(null, pU)
+           } else aU(new Error("empty root import"))
+         }))
+       }
+ 
+       function hU(UU, pU) {
+         pU = pU || {}, this._tk = new DU(UU), this._ackVoidMessages = !!pU.ackVoidMessages, this._implicitTags = !pU.delimitedCollections, this._typeRefs = pU.typeRefs || HU
+       }
+ 
+       function DU(UU) {
+         this._str = UU, this.pos = 0
+       }
+ 
+       function vU(UU) {
+         for (var pU = UU.replace(/^[ \t]+|[ \t]+$/g, "").split("\n").map((function(UU, pU) {
+             return pU ? UU.replace(/^\s*\*\s?/, "") : UU
+ ... (359 more added lines; see GitHub link above)
```

#### 943. `bundles/bloxd.io/main.js` (Changed code · before: `L24887` → after: `L98474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98474) · [Before (L24887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24887)

```diff
-               return DD.snapshot()
+               return JSON.parse(aU)
```

#### 944. `bundles/bloxd.io/main.js` (Changed code · before: `L24889` → after: `L98476-L98494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98476-L98494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98476-L98494) · [Before (L24889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24889)

```diff
-               return console.warn("Couldn't read the page kill snapshot", ED), {}
+               sU(UU, {
+                 importHook: EU.createSyncImportHook()
+               }, (function(UU, EU) {
+                 pU = UU ? aU : EU
+               }))
+             }
+           } else pU = UU;
+           if ("string" != typeof pU || "null" === pU) return pU;
+           try {
+             return JSON.parse(pU)
+           } catch (cU) {
+             try {
+               return hU.readProtocol(pU)
+             } catch (cU) {
+               try {
+                 return hU.readSchema(pU)
+ ... (3 more added lines; see GitHub link above)
```

#### 945. `bundles/bloxd.io/main.js` (Changed code · before: `L24892-L24901` → after: `L98497-L98598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98497-L98598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98497-L98598) · [Before (L24892-L24901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24892-L24901)

```diff
- 
-           function bE() {
-             return Date.now() - performance.timeOrigin
-           }
- 
-           function WE() {
-             const DD = performance.memory;
-             return {
-               jsHeapMiB: DD ? ME(Reflect.get(DD, "usedJSHeapSize")) : null,
-               jsHeapLimitMiB: DD ? ME(Reflect.get(DD, "jsHeapSizeLimit")) : null
+         },
+         readProtocol: hU.readProtocol,
+         readSchema: hU.readSchema
+       }
+     }, , , , , , UU => {
+       function pU() {
+         return new Error("unsupported in the browser")
+       }
+       UU.exports = {
+         createImportHook: function() {
+           return function(UU, aU, EU) {
+             EU(pU())
+           }
+         },
+         createSyncImportHook: function() {
+           return function() {
+ ... (86 more added lines; see GitHub link above)
```

#### 946. `bundles/bloxd.io/main.js` (Changed code · before: `L24903-L24911` → after: `L98600-L98639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98600-L98639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98600-L98639) · [Before (L24903-L24911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24903-L24911)

```diff
-           }
- 
-           function wE() {
-             var DD, ED;
-             return {
-               pageAgeS: Math.round(bE() / 1e3),
-               deviceMemory: null !== (DD = navigator.deviceMemory) && void 0 !== DD ? DD : null,
-               cores: null !== (ED = navigator.hardwareConcurrency) && void 0 !== ED ? ED : null,
-               ...WE()
+             var AU = UU.charCodeAt(EU + vU);
+             if (AU !== aU.charCodeAt(HU + vU)) break;
+             47 === AU && (DU = vU)
+           }
+           var nU = "";
+           for (vU = EU + DU + 1; vU <= XU; ++vU) vU !== XU && 47 !== UU.charCodeAt(vU) || (0 === nU.length ? nU += ".." : nU += "/..");
+           return nU.length > 0 ? nU + aU.slice(HU + DU) : (HU += DU, 47 === aU.charCodeAt(HU) && ++HU, aU.slice(HU))
+         },
+         _makeLong: function(UU) {
+           return UU
+         },
+         dirname: function(UU) {
+           if (pU(UU), 0 === UU.length) return ".";
+           for (var aU = UU.charCodeAt(0), EU = 47 === aU, cU = -1, XU = !0, dU = UU.length - 1; dU >= 1; --dU)
+             if (47 === (aU = UU.charCodeAt(dU))) {
+               if (!XU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 947. `bundles/bloxd.io/main.js` (Changed code · before: `L24914-L24916` → after: `L98643-L98660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98643-L98660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98643-L98660) · [Before (L24914-L24916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24914-L24916)

```diff
- 
-           function ME(DD) {
-             return Math.round(DD / eD * 10) / 10
+           for (EU = UU.length - 1; EU >= 0; --EU)
+             if (47 === UU.charCodeAt(EU)) {
+               if (!dU) {
+                 cU = EU + 1;
+                 break
+               }
+             } else - 1 === XU && (dU = !1, XU = EU + 1);
+           return -1 === XU ? "" : UU.slice(cU, XU)
+         },
+         extname: function(UU) {
+           pU(UU);
+           for (var aU = -1, EU = 0, cU = -1, XU = !0, dU = 0, HU = UU.length - 1; HU >= 0; --HU) {
+             var sU = UU.charCodeAt(HU);
+             if (47 !== sU) - 1 === cU && (XU = !1, cU = HU + 1), 46 === sU ? -1 === aU ? aU = HU : 1 !== dU && (dU = 1) : -1 !== aU && (dU = -1);
+             else if (!XU) {
+               EU = HU + 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 948. `bundles/bloxd.io/main.js` (Changed code · before: `L24919-L24954` → after: `L100247-L100252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R100247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L100247-L100252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L100247-L100252) · [Before (L24919-L24954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24919-L24954)

```diff
-           function AE() {
-             if (null === KD && "undefined" !== typeof BroadcastChannel) try {
-               const DD = new BroadcastChannel(VD);
-               DD.onmessage = ED => {
-                 var aD;
-                 (null === (aD = ED.data) || void 0 === aD ? void 0 : aD.ask) === bD && DD.postMessage({
-                   alive: bD
-                 })
-               }, KD = DD
-             } catch (DD) {
-               console.warn("Couldn't open the page kill channel", DD)
-             }
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => vD,
- ... (20 more removed lines; see GitHub link above)
+         function vU(UU) {
+           for (let pU = 0; pU < hU; pU++) {
+             if (UU < DU[pU]) return {
+               level: pU,
+               pointsIntoCurrentLevel: UU,
+               totalPointsForNextLevel: DU[pU]
```

#### 949. `bundles/bloxd.io/main.js` (Changed code · before: `L24956-L24963` → after: `L100254-L100299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R100254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L100254-L100299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L100254-L100299) · [Before (L24956-L24963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24956-L24963)

```diff
-           let uD = null,
-             yD = null,
-             SD = !1;
-           const CD = [];
- 
-           function FD(DD) {
-             return CD.push(DD), () => {
-               const ED = CD.indexOf(DD); - 1 !== ED && CD.splice(ED, 1)
+             UU -= DU[pU]
+           }
+           return {
+             level: hU,
+             pointsIntoCurrentLevel: UU,
+             totalPointsForNextLevel: 0
+           }
+         }
+         UU.getFriendshipLevelInfo = vU, UU.getFriendshipBarText = function(UU) {
+           let {
+             level: pU,
+             pointsIntoCurrentLevel: aU,
+             totalPointsForNextLevel: EU
+           } = UU;
+           return pU === hU ? null : `${Math.ceil(aU)}/${Math.ceil(EU)}`
+         }, UU.getIconsFromFriendshipPoints = function(UU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 950. `bundles/bloxd.io/main.js` (Changed code · before: `L24965-L25003` → after: `L100301-L100321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R100301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L100301-L100321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L100301-L100321) · [Before (L24965-L25003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L24965-L25003)

```diff
-           }
- 
-           function jD(DD) {
-             const ED = FD(((aD, cD) => {
-               ED(), DD(aD, cD)
-             }));
-             return ED
-           }
- 
-           function VD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD.j;
-             const ED = (0, mD.c)(DD, ID),
-               aD = null !== ED && (0, mD.e)(DD, ID),
-               TD = aD ? ED : (0, cD.e)();
-             (0, mD.l)(DD, ID, TD);
-             const vD = SD ? "return" : "load";
- ... (23 more removed lines; see GitHub link above)
+           },
+           "Special Drops": {
+             icon: (UU, pU, aU) => {
+               var EU, cU;
+               return null !== (EU = null === (cU = pU.tameInfo) || void 0 === cU ? void 0 : cU.guaranteedDrop) && void 0 !== EU ? EU : "Question Mark"
+             },
+             displayName: (UU, pU, aU) => {
+               var EU;
+               const cU = null === (EU = pU.tameInfo) || void 0 === EU ? void 0 : EU.guaranteedDrop,
+                 dU = UU.getDefaultItemStat(cU, "displayName");
+               return [{
+                 translationKey: "mobAiPlugin:specialDropsTitle"
+               }, " (", ...(0, XU.pb)(dU), ")"]
+             },
+             description: (UU, pU, aU) => {
+               var EU, cU;
+ ... (5 more added lines; see GitHub link above)
```

#### 951. `bundles/bloxd.io/main.js` (Changed code · before: `L25008-L25035` → after: `L101574-L101636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101574-L101636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101574-L101636) · [Before (L25008-L25035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25008-L25035)

```diff
-             return null !== uD
-           }
- 
-           function wD() {
-             null !== uD && (clearInterval(uD), uD = null)
-           }
- 
-           function MD() {
-             return yD
-           }
- 
-           function AD() {
-             VD();
-             const DD = () => {
-               yD = performance.now()
-             };
- ... (12 more removed lines; see GitHub link above)
+             for (var pU, aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
+             return (pU = UU.call.apply(UU, [this].concat(EU)) || this).appliedClasses = {
+               appear: {},
+               enter: {},
+               exit: {}
+             }, pU.onEnter = function(UU, aU) {
+               var EU = pU.resolveArguments(UU, aU),
+                 cU = EU[0],
+                 XU = EU[1];
+               pU.removeClasses(cU, "exit"), pU.addClass(cU, XU ? "appear" : "enter", "base"), pU.props.onEnter && pU.props.onEnter(UU, aU)
+             }, pU.onEntering = function(UU, aU) {
+               var EU = pU.resolveArguments(UU, aU),
+                 cU = EU[0],
+                 XU = EU[1] ? "appear" : "enter";
+               pU.addClass(cU, XU, "active"), pU.props.onEntering && pU.props.onEntering(UU, aU)
+             }, pU.onEntered = function(UU, aU) {
+ ... (47 more added lines; see GitHub link above)
```

#### 952. `bundles/bloxd.io/main.js` (Changed code · before: `L25037-L25070` → after: `L101638-L101777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101638-L101777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101638-L101777) · [Before (L25037-L25070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25037-L25070)

```diff
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD,
-             e: () => kD,
-             i: () => TD,
-             l: () => vD
-           });
-           var cD = aD(148);
- 
-           function mD(DD, ED) {
-             const aD = DD.getItem(ED.idStorageKey);
-             return "string" === typeof aD && (0, cD.xc)(aD) ? aD : null
-           }
- 
-           function kD(DD, ED) {
- ... (18 more removed lines; see GitHub link above)
+           }, pU
+         }(sU.Component);
+       qU.defaultProps = {
+         classNames: ""
+       }, qU.propTypes = {};
+       const lU = qU
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => cU
+       });
+       var EU = aU(4903);
+ 
+       function cU(UU, pU) {
+         UU.prototype = Object.create(pU.prototype), UU.prototype.constructor = UU, (0, EU.c)(UU, pU)
+       }
+     }, , , , , (UU, pU, aU) => {
+ ... (124 more added lines; see GitHub link above)
```

#### 953. `bundles/bloxd.io/main.js` (Changed code · before: `L25072-L25086` → after: `L101779-L101948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101779-L101948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101779-L101948) · [Before (L25072-L25086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25072-L25086)

```diff
-             mD = new Map;
- 
-           function kD(DD) {
-             "function" === typeof reportError ? reportError(DD) : setTimeout((() => {
-               throw DD
-             }))
-           }
- 
-           function TD(DD) {
-             for (const cD of null !== (ED = mD.get(DD.type)) && void 0 !== ED ? ED : []) {
-               var ED;
-               if (cD.subscribed) try {
-                 cD.handler(DD)
-               } catch (aD) {
-                 kD(aD)
+             onFailed: UU => {
+               "popup_blocked" !== UU.code && (0, WU.w)("prompt.accept", "signIn", "link_failed"), FU(UU)
+             }
+           }), !zU && !PU && (0, qU.jsx)(MU.b, {
+             onPress: pU,
+             showProgressUpdateMessage: !0,
+             onlyTypes: "crazygames" === sU.siteUsed ? xU : void 0
+           })]
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+ ... (154 more added lines; see GitHub link above)
```

#### 954. `bundles/bloxd.io/main.js` (Changed code · before: `L25088-L25089` → after: `L101950-L102034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101950-L102034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101950-L102034) · [Before (L25088-L25089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25088-L25089)

```diff
-             }
-           }
+             },
+             showKeys: MU,
+             hide: KU
+           })]
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => sU,
+         g: () => hU
+       });
+       var EU = aU(467),
+         cU = aU(28),
+         XU = aU(1428),
+         dU = aU(1436);
+       let HU = null;
+ ... (69 more added lines; see GitHub link above)
```

#### 955. `bundles/bloxd.io/main.js` (Changed code · before: `L25091-L25105` → after: `L102036-L102046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102036-L102046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102036-L102046) · [Before (L25091-L25105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25091-L25105)

```diff
-           function vD(DD, ED, aD) {
-             var kD;
-             if (null !== aD && void 0 !== aD && aD.aborted) return () => {};
-             const vD = {
-                 handler: ED,
-                 subscribed: !0
-               },
-               nD = null !== (kD = mD.get(DD)) && void 0 !== kD ? kD : [];
-             0 === nD.length && window.addEventListener(DD, TD, cD), mD.set(DD, [...nD, vD]);
-             const sD = () => {
-               var ED;
-               if (!vD.subscribed) return;
-               vD.subscribed = !1, null === aD || void 0 === aD || aD.removeEventListener("abort", sD);
-               const kD = (null !== (ED = mD.get(DD)) && void 0 !== ED ? ED : []).filter((DD => DD !== vD));
-               mD.set(DD, kD), 0 === kD.length && window.removeEventListener(DD, TD, cD)
+       function CU(UU) {
+         switch (UU.kind) {
+           case "gameTakenDown":
+             return () => {
+               (0, hU.navigatePreserveSearch)((0, DU.t)((0, XU.d)(UU.schematicId), "manage"))
+             };
+           case "thumbnailRejected":
+           case "thumbnailApproved":
+           case "thumbnailRestored":
+             return () => {
+               (0, hU.navigatePreserveSearch)(null !== UU.schematicId ? (0, DU.t)((0, XU.d)(UU.schematicId), "manage") : "/studio")
```

#### 956. `bundles/bloxd.io/main.js` (Changed code · before: `L25107` → after: `L102048-L102195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102048-L102195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102048-L102195) · [Before (L25107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25107)

```diff
-             return null === aD || void 0 === aD || aD.addEventListener("abort", sD), sD
+           case "reportActioned":
+             return null
+         }
+       }
+ 
+       function rU(UU) {
+         return "reportActioned" === UU.kind
+       }
+ 
+       function TU(UU) {
+         let {
+           notice: pU
+         } = UU;
+         return (0, MU.jsx)(sU.d, {
+           name: "reportActioned" === pU.kind ? "circle-check" : "gavel"
+         })
+ ... (132 more added lines; see GitHub link above)
```

#### 957. `bundles/bloxd.io/main.js` (Changed code · before: `L25109-L25112` → after: `L102197-L102345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102197-L102345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102197-L102345) · [Before (L25109-L25112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25109-L25112)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           function cD() {
-             var DD;
-             return null !== (DD = "1snwdh") ? DD : ""
+         }), [dU.callToActionButton, fU]), (0, KU.jsxs)(EU.e, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "UpdateLog AnimFadeIn",
+           style: {
+             animationDelay: .1 * (HU + 1) + "s",
+             flexDirection: TU ? "column-reverse" : "row"
+           },
+           children: [(0, KU.jsxs)("div", {
+             className: "UpdateLeft",
+             children: [(0, KU.jsx)("div", {
+               className: "UpdateDate",
+               children: dU.date.toLocaleDateString()
+             }), (0, KU.jsx)("div", {
+               className: "UpdateTitle",
+ ... (133 more added lines; see GitHub link above)
```

#### 958. `bundles/bloxd.io/main.js` (Changed code · before: `L25114-L25183` → after: `L102347-L102349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102347-L102349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102347-L102349) · [Before (L25114-L25183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25114-L25183)

```diff
- 
-           function mD() {
-             const DD = cD();
-             return "" === DD ? {} : {
-               clientBuild: DD
-             }
-           }
-           aD.d(ED, {
-             c: () => mD,
-             g: () => cD
-           })
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => bD,
-             d: () => RD,
-             f: () => oD,
- ... (54 more removed lines; see GitHub link above)
+           case "navigate":
+             return () => {
+               (0, DU.navigatePreserveSearch)(UU.to)
```

#### 959. `bundles/bloxd.io/main.js` (Changed code · before: `L25185-L25216` → after: `L102351-L102421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102351-L102421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102351-L102421) · [Before (L25185-L25216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25185-L25216)

```diff
-             for (const cD in ED)
-               if (window.location.href.includes(cD) || yD.siteUsed === cD || yD.subsiteUsed === cD) {
-                 DD = cD;
-                 break
-               } if (console.log(`Aggregator is ${DD}`), "bloxd.io" === DD && eD.n) return KD = !0,
-               function(DD) {
-                 const {
-                   topGameGroup: ED
-                 } = DD.availableGameNamesWithVariation, aD = ED[0];
-                 if (!aD || 0 === aD.length) return DD;
-                 const cD = new Set(ED.flat(2)),
-                   kD = DD => !cD.has(DD) && !(0, CD.L)(mD.c[DD]) && (cD.add(DD), !0),
-                   TD = aD.map((() => []));
-                 MD.forEach(((DD, ED) => {
-                   TD[Math.min(ED, aD.length - 1)].push(...DD.filter(kD))
-                 }));
- ... (16 more removed lines; see GitHub link above)
+           case "openUrl":
+             return () => {
+               window.open(UU.url)
+             };
+           case "openAppStore":
+             return () => {
+               (0, bU.g)(UU.store, UU.placement)
+             };
+           case "custom":
+             return TU[UU.id].callback
+         }
+       }
+       var WU = aU(3086),
+         qU = aU(3084),
+         lU = aU(5018),
+         RU = aU(5026),
+ ... (55 more added lines; see GitHub link above)
```

#### 960. `bundles/bloxd.io/main.js` (Changed code · before: `L25218-L25235` → after: `L102423-L102441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102423-L102441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102423-L102441) · [Before (L25218-L25235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25218-L25235)

```diff
-                 const aD = DD.availableGameNamesWithVariation.topGameGroup,
-                   cD = null === (ED = aD[0]) || void 0 === ED ? void 0 : ED[0];
-                 if (!cD || cD.includes(WD)) return DD;
-                 const mD = aD.map(((DD, ED) => DD.map(((DD, aD) => {
-                   var cD;
-                   const mD = DD.filter((DD => DD !== WD));
-                   return 0 !== ED ? mD : 0 === aD ? [...mD, WD] : [...mD, ...null !== (cD = wD[aD]) && void 0 !== cD ? cD : []]
-                 }))));
-                 return {
-                   ...DD,
-                   availableGameNamesWithVariation: {
-                     ...DD.availableGameNamesWithVariation,
-                     topGameGroup: mD
-                   }
-                 }
-               }(sD.d);
- ... (2 more removed lines; see GitHub link above)
+                 const {
+                   color: cU,
+                   label: XU,
+                   action: dU
+                 } = UU.callToAction, HU = "custom" === dU.type ? (EU = dU.id, TU[EU]) : void 0;
+                 pU.callToActionButton = {
+                   color: cU,
+                   content: null !== (aU = null === HU || void 0 === HU ? void 0 : HU.content) && void 0 !== aU ? aU : (0, CU.jsx)(IU, {
+                     label: XU
+                   }),
+                   callback: fU(dU)
+                 }, null !== HU && void 0 !== HU && HU.shouldShow && (pU.callToActionButton.shouldShow = HU.shouldShow)
+               }
+               var EU;
+               return pU
+             }));
+ ... (3 more added lines; see GitHub link above)
```

#### 961. `bundles/bloxd.io/main.js` (Changed code · before: `L25237-L25259` → after: `L102443-L103597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102443-L103597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102443-L103597) · [Before (L25237-L25259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25237-L25259)

```diff
-             return ED[DD]
-           }();
- 
-           function QD() {
-             return KD ? PD : FD.cc
-           }
- 
-           function rD() {
-             return KD ? 2 : 1
-           }
- 
-           function qD() {
-             return tD
-           }
-           const BD = null === HD || void 0 === HD ? void 0 : HD.gameConfigOverrides;
-           if (BD)
- ... (7 more removed lines; see GitHub link above)
+             return null !== (pU = UU.showIf) && void 0 !== pU ? pU : []
+           })))],
+           cU = new Set;
+         return await Promise.all(EU.map((async UU => {
+           await xU[UU]() && cU.add(UU)
+         }))), pU.filter((UU => void 0 === UU.showIf || cU.has(UU.showIf)))
+       }
+       async function BU() {
+         if (!cU.g.getItem(WU.l)) return await YU(), [];
+         const UU = await (0, WU.k)();
+         return (await zU()).filter((pU => pU.date.getTime() > UU))
+       }
+       async function uU() {
+         const [UU, pU] = await Promise.all([BU(), (0, WU.h)()]);
+         return UU.filter((UU => (0, lU.g)(UU) && !pU.has((0, lU.c)(UU))))
+       }
+ ... (1139 more added lines; see GitHub link above)
```

#### 962. `bundles/bloxd.io/main.js` (Changed code · before: `L25261-L25262` → after: `L103599-L103839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103599-L103839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103599-L103839) · [Before (L25261-L25262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25261-L25262)

```diff
- 
-           function RD() {
+         },
+         RU = {
+           id: "CodeEditor",
+           icon: "code",
+           noaAction: null,
+           open: () => {
+             (0, DU.q)(sU.gameBridge.lookup("localPos", null), "pause_menu")
+           }
+         },
+         FU = {
+           id: "Emotes",
+           icon: "face-smile",
+           noaAction: "OpenEmoteWheel",
+           open: () => {
+             HU.n.Ov("requestToggleEmoteWheel")
+           }
+ ... (225 more added lines; see GitHub link above)
```

#### 963. `bundles/bloxd.io/main.js` (Changed code · before: `L25264-L25268` → after: `L103841-L103845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103841-L103845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103841-L103845) · [Before (L25264-L25268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25264-L25268)

```diff
-             const ED = null !== (DD = JD().availableGameNamesWithVariation.categoryGroup) && void 0 !== DD ? DD : [];
-             return (0, ID.i)(ED)
-           }
- 
-           function XD() {
+             return null !== (pU = HU.e.values[UU]) && void 0 !== pU ? pU : null
+           },
+           [DU, vU] = (0, EU.useState)(XU);
+         return AU(UU, vU), (0, EU.useEffect)((() => {
+           vU((UU => {
```

#### 964. `bundles/bloxd.io/main.js` (Changed code · before: `L25270-L25277` → after: `L103847-L103937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103847-L103937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103847-L103937) · [Before (L25270-L25277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25270-L25277)

```diff
-             return KD ? function(DD) {
-               return DD.filter((DD => !GD.has(DD)))
-             }(DD) : DD
-           }
- 
-           function oD() {
-             const DD = (0, uD.c)(JD());
-             return cD.g.filter((ED => DD.includes(ED)))
+             return UU === pU ? UU : (0, dU.b)(pU)
+           }))
+         }), [UU]), pU.inGameUi || "inGame" === cU ? DU : null
+       }
+ 
+       function vU(UU) {
+         const pU = DU(UU),
+           aU = DU("_spectatorHud");
+         return (0, cU.e)(aU, UU, pU)
+       }
+ 
+       function AU(UU, pU) {
+         const aU = (0, EU.useRef)(pU);
+         aU.current = pU, (0, EU.useEffect)((() => HU.e.subscribe(UU, (UU => {
+           aU.current((0, dU.b)(UU))
+         }))), [UU])
+ ... (75 more added lines; see GitHub link above)
```

#### 965. `bundles/bloxd.io/main.js` (Changed code · before: `L25279-L25289` → after: `L103939-L104967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103939-L104967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103939-L104967) · [Before (L25279-L25289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25279-L25289)

```diff
- 
-           function LD(DD, ED) {
-             const aD = DD.trim().toLowerCase();
-             if (!aD) return [];
-             const kD = new Set((0, FD.sc)(aD)),
-               TD = [...(0, uD.e)(JD()), ...(0, cD.m)(oD())];
-             return [...new Set(TD)].filter((DD => {
-               if ((0, jD.k)(DD)) return !1;
-               const cD = mD.c[DD];
-               return !(0, CD.L)(cD) && (ED(cD.title).toLowerCase().includes(aD) || ED(cD.description).toLowerCase().includes(aD) || kD.has(cD.type))
-             }))
+         }
+         show() {
+           if (this.isShown) return;
+           if (this.isShown = !0, hU(this.waitingAtShow), null === this.scheduleStarts) return void hU(this.waiting);
+           let UU = !1;
+           const pU = this.scheduleStarts((() => {
+             UU = !0, this.cancelStarts = null, hU(this.waiting)
+           }));
+           UU || (this.cancelStarts = pU)
+         }
+         dispose() {
+           var UU;
+           null === (UU = this.cancelStarts) || void 0 === UU || UU.call(this), this.cancelStarts = null
+         }
+       }
+ 
+ ... (1013 more added lines; see GitHub link above)
```

#### 966. `bundles/bloxd.io/main.js` (Changed code · before: `L25291-L25302` → after: `L104969-L104971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R104969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L104969-L104971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L104969-L104971) · [Before (L25291-L25302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25291-L25302)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => SD,
-             h: () => VD,
-             l: () => uD,
-             o: () => jD
-           });
-           var cD = aD(1300),
-             mD = aD(785),
-             kD = aD(806),
-             TD = aD(44);
-           const vD = "cg_first_screen_v1_games",
+           var cU, XU;
+           const dU = Array.isArray(pU.hudLocked) ? pU.hudLocked : [],
+             sU = fU.filter((UU => dU.includes(UU))),
```

#### 967. `bundles/bloxd.io/main.js` (Changed code · before: `L25304-L25306` → after: `L104973-L105107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R104973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L104973-L105107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L104973-L105107) · [Before (L25304-L25306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25304-L25306)

```diff
-               hero_bedwars: {
-                 game: "bedwars",
-                 taglineKey: "homePage:cgHeroBedwarsTagline"
+               hudElements: EU,
+               hudSafe: gU(pU.hudSafe),
+               hudLocked: sU
+             };
+           if (sU.includes("inventory") && "number" === typeof pU.hudLockedEndsScale && Number.isFinite(pU.hudLockedEndsScale)) {
+             const UU = jU(pU.hudLockedEndsScale);
+             1 !== UU && (hU.hudLockedEndsScale = UU)
+           }
+           return !0 === pU.hudPairAbove && (0, CU.e)(hU) && (hU.hudPairAbove = !0), hU
+         },
+         wU = UU => {
+           const pU = HU(UU) ? UU : {},
+             aU = HU(pU.hudLayouts) ? pU.hudLayouts : {};
+           return {
+             hudShape: "round" === pU.hudShape ? "round" : "square",
+             hudKeyOpacity: SU(GU(iU(pU.hudKeyOpacity, 1), xU, 1), 2),
+ ... (119 more added lines; see GitHub link above)
```

#### 968. `bundles/bloxd.io/main.js` (Changed code · before: `L25308-L25310` → after: `L105109-L105112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R105109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L105109-L105112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L105109-L105112) · [Before (L25308-L25310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25308-L25310)

```diff
-               hero_factory: {
-                 game: "buildAFactory2",
-                 taglineKey: "homePage:cgHeroFactoryTagline"
+               portrait: {
+                 hudElements: {},
+                 hudSafe: null,
+                 hudLocked: []
```

#### 969. `bundles/bloxd.io/main.js` (Changed code · before: `L25312-L25334` → after: `L105114-L106660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R105114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L105114-L106660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L105114-L106660) · [Before (L25312-L25334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25312-L25334)

```diff
-             },
-             sD = 3,
-             ID = (0, cD.e)("cg_first_screen_v1", (() => (0, cD.i)("cg_first_screen_v1"))),
-             uD = ID.joinedThisLoad,
-             yD = ID.inCohort ? mD.b.cg_first_screen_v1 : null,
-             SD = "eight_tiles" === yD;
- 
-           function CD() {
-             return null !== yD && yD in nD ? yD : null
-           }
- 
-           function FD() {
-             const DD = TD.h.getItem(vD);
-             return "number" === typeof DD && Number.isFinite(DD) ? DD : 0
-           }
- 
- ... (7 more removed lines; see GitHub link above)
+             }
+           } : np(UU, (UU => ({
+             ...UU,
+             hudElements: {},
+             hudSafe: null
+           })))), pU && lp === aU && Hp(lp)
+         },
+         Cp = (UU, pU, aU, EU) => {
+           const cU = UU.hudLayouts[pU],
+             XU = cU.hudLocked.filter((UU => UU !== aU)),
+             dU = {
+               ...cU,
+               hudLocked: EU ? [...XU, aU] : XU
+             };
+           if ("inventory" === aU) {
+             const aU = Ap(UU, pU, "hotbar")[2];
+ ... (1531 more added lines; see GitHub link above)
```

#### 970. `bundles/bloxd.io/main.js` (Changed code · before: `L25336-L25349` → after: `L106662-L106735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106662-L106735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106662-L106735) · [Before (L25336-L25349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25336-L25349)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => yD,
-             i: () => SD
-           });
-           var cD = aD(1306),
-             mD = aD(785),
-             kD = aD(806),
-             TD = aD(117),
-             vD = aD(1309),
-             nD = aD(44);
-           const sD = {
-               cg_first_screen_v1: "cg_first_screen_v1_cohort",
-               classic_home_v1: "classic_home_v1_cohort"
+         }), [UU]), pU
+       }
+ 
+       function YU(UU) {
+         let {
+           store: pU,
+           onBack: aU
+         } = UU;
+         const {
+           t: EU
+         } = (0, HU.J)(), cU = (0, XU.Jb)(pU, zU, WU.d), dU = uU(fU(RU(), pU, BU, WU.d));
+         return (0, xU.jsxs)(xU.Fragment, {
+           children: [(0, xU.jsx)(hU.y, {
+             className: "GenericPopupCornerButton",
+             icon: "arrow-left",
+             Button: hU.c,
+ ... (58 more added lines; see GitHub link above)
```

#### 971. `bundles/bloxd.io/main.js` (Changed code · before: `L25351-L25378` → after: `L106737-L106931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106737-L106931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106737-L106931) · [Before (L25351-L25378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25351-L25378)

```diff
-             ID = "cg_new_player_split";
-           let uD = null;
- 
-           function yD(DD, ED) {
-             if ("undefined" === typeof window || !(0, mD.e)(DD)) return {
-               inCohort: !1,
-               joinedThisLoad: !1
-             };
-             const aD = nD.h.getItem(sD[DD]);
-             if ("in" === aD || "out" === aD) return {
-               inCohort: "in" === aD,
-               joinedThisLoad: !1
-             };
-             const cD = ED(),
-               kD = nD.h.setItem(sD[DD], cD ? "in" : "out"),
-               TD = cD && kD;
- ... (12 more removed lines; see GitHub link above)
+             children: [(0, xU.jsx)(PU.e, {
+               as: "span",
+               level: 2,
+               className: "LinksPopupLinkIcon",
+               children: (0, xU.jsx)(vU.d, {
+                 name: "download"
+               })
+             }), (0, xU.jsxs)("span", {
+               className: "LinksPopupLinkText",
+               children: [(0, xU.jsx)("span", {
+                 className: "LinksPopupLinkName",
+                 children: EU("general:install")
+               }), (0, xU.jsx)("span", {
+                 className: "LinksPopupLinkHandle",
+                 children: EU("homePage:pwaPrompt")
+               })]
+ ... (179 more added lines; see GitHub link above)
```

#### 972. `bundles/bloxd.io/main.js` (Changed code · before: `L25380-L25391` → after: `L106933-L106979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106933-L106979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106933-L106979) · [Before (L25380-L25391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25380-L25391)

```diff
-             const SD = "classic_home_v1" === DD ? "cg_first_screen_v1" : "classic_home_v1";
-             return ! function(DD) {
-               const ED = nD.h.getItem(sD[DD]);
-               return "in" === ED || "out" === ED
-             }(SD) && (!(0, mD.e)(SD) || (uD = Math.random() < .5 ? DD : SD, nD.h.setItem(ID, uD), uD === DD))
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => yD,
-             g: () => uD,
-             h: () => vD,
-             k: () => ID
+             return (0, vU.jsx)(nU, {
+               link: UU,
+               mM: null !== (pU = null === XU || void 0 === XU ? void 0 : XU(UU)) && void 0 !== pU ? pU : null
+             }, UU.name)
+           }))]
+         })
+       }
+ 
+       function nU(UU) {
+         let {
+           link: pU,
+           mM: aU
+         } = UU;
+         const EU = "youtube" === pU.icon,
+           {
+             achLink: cU
+ ... (31 more added lines; see GitHub link above)
```

#### 973. `bundles/bloxd.io/main.js` (Changed code · before: `L25393-L25410` → after: `L106981-L107710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106981-L107710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106981-L107710) · [Before (L25393-L25410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25393-L25410)

```diff
-           var cD = aD(28),
-             mD = aD(806),
-             kD = aD(117),
-             TD = aD(1309);
- 
-           function vD() {
-             return (0, TD.p)() || kD.currentUrl.hasSearchParam("g") || (0, mD.is99NightsCrazyGamesBundle)()
-           }
-           const nD = ["findingLobby", "loadingScreen"],
-             sD = new Set;
- 
-           function ID() {
-             for (const DD of [...sD]) DD()
-           }
- 
-           function uD(DD) {
- ... (2 more removed lines; see GitHub link above)
+         return null !== aU ? (0, vU.jsx)(hU.e, {
+           as: "button",
+           type: "button",
+           level: 2,
+           surface: "control",
+           className: "LinksPopupLink LinksPopupLinkPick",
+           ...(0, DU.getAnalyticsClickAttributes)(aU.click),
+           onClick: aU.onPick,
+           children: AU
+         }) : (0, vU.jsx)(hU.e, {
+           as: "a",
+           level: 2,
+           surface: "control",
+           href: pU.url,
+           target: "_blank",
+           rel: "noopener noreferrer",
+ ... (714 more added lines; see GitHub link above)
```

#### 974. `bundles/bloxd.io/main.js` (Changed code · before: `L25413-L25416` → after: `L108079-L108367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108079-L108367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108079-L108367) · [Before (L25413-L25416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25413-L25416)

```diff
-           function yD(DD, ED) {
-             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.p;
-             if (!uD(DD, aD)) return void ED();
-             let mD = nD.includes(DD);
+       function DU() {
+         const [UU, pU] = (0, EU.useState)(sU);
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU(sU())
+           };
+           return XU.add(UU), UU(), () => {
+             XU.delete(UU)
+           }
+         }), []), UU
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => qU,
+         d: () => WU,
+         e: () => fU,
+ ... (273 more added lines; see GitHub link above)
```

#### 975. `bundles/bloxd.io/main.js` (Changed code · before: `L25418-L25421` → after: `L108369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108369) · [Before (L25418-L25421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25418-L25421)

```diff
-                 cD.l.unsubscribe(ID), sD.delete(vD), ED()
-               },
-               vD = () => {
-                 mD || aD() || kD()
+                 aU(nU.getSnapshot())
```

#### 976. `bundles/bloxd.io/main.js` (Changed code · before: `L25423-L25440` → after: `L108371-L108776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108371-L108776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108371-L108776) · [Before (L25423-L25440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25423-L25440)

```diff
-               ID = cD.l.subscribe("appManagerUpdated|gameState", (DD => {
-                 nD.includes(DD) ? mD = !0 : "inGame" !== DD && !mD && aD() || kD()
-               }));
-             sD.add(vD)
-           }
-         }, , , (DD, ED, aD) => {
-           function cD(DD) {
-             const ED = DD.toLowerCase();
-             return "/play" === ED || ED.startsWith("/play/")
-           }
-           aD.d(ED, {
-             c: () => mD,
-             g: () => cD,
-             h: () => kD,
-             i: () => sD,
-             m: () => nD,
- ... (2 more removed lines; see GitHub link above)
+               EU = "fetch" === UU ? nU.subscribe(pU) : nU.listen(pU);
+             return pU(), EU
+           }), [UU]), "loaded" === pU.status) {
+           const {
+             endsAtMs: UU,
+             claimGraceMs: aU
+           } = pU.view.config;
+           return (0, vU.A)() < UU + aU ? pU : bU
+         }
+         return pU
+       }
+ 
+       function rU() {
+         const UU = VU(),
+           pU = (0, vU.f)(),
+           aU = (0, vU.d)();
+ ... (390 more added lines; see GitHub link above)
```

#### 977. `bundles/bloxd.io/main.js` (Changed code · before: `L25442-L25449` → after: `L108778-L108936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108778-L108936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108778-L108936) · [Before (L25442-L25449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25442-L25449)

```diff
-           const mD = "/updating";
- 
-           function kD(DD) {
-             return DD.toLowerCase() === mD
-           }
- 
-           function TD() {
-             return kD(window.location.pathname)
+           aU || (0, bU.u)(EU, UU, pU), this.loaded = {
+             config: EU,
+             state: UU,
+             fetchedAtMs: pU
+           }, this.publishLoaded()
+         }
+         publishLoaded() {
+           if (!this.loaded) return;
+           const {
+             config: UU,
+             state: pU,
+             fetchedAtMs: aU
+           } = this.loaded, EU = "loaded" === this.snapshot.status && this.snapshot.view.state === pU ? this.snapshot.view : RU(UU, pU, aU);
+           this.update({
+             status: "loaded",
+             view: EU,
+ ... (143 more added lines; see GitHub link above)
```

#### 978. `bundles/bloxd.io/main.js` (Changed code · before: `L25451-L25462` → after: `L108938-L109091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108938-L109091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108938-L109091) · [Before (L25451-L25462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25451-L25462)

```diff
- 
-           function vD() {
-             return cD(window.location.pathname)
-           }
-           const nD = "undefined" !== typeof window && vD(),
-             sD = "undefined" !== typeof window && "/" === window.location.pathname
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => uD,
-             g: () => nD,
-             k: () => ID,
-             n: () => yD
+         }
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => EU
+       });
+       const EU = [{
+         rarity: "legendary",
+         label: "Legendary",
+         ticketItemName: "Legendary Lottery Ticket",
+         colour: "#ffa500",
+         probability: .015625
+       }, {
+         rarity: "epic",
+         label: "Epic",
+         ticketItemName: "Epic Lottery Ticket",
+ ... (138 more added lines; see GitHub link above)
```

#### 979. `bundles/bloxd.io/main.js` (Changed code · before: `L25464-L25479` → after: `L109093-L109176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109093-L109176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109093-L109176) · [Before (L25464-L25479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25464-L25479)

```diff
-           var cD = aD(785),
-             mD = aD(1300),
-             kD = aD(806),
-             TD = aD(1317),
-             vD = aD(44);
-           const nD = "classic_home_v1_flag_off";
-           const sD = (0, mD.e)("classic_home_v1", (function() {
-               return "crazygames" === kD.siteUsed ? (0, mD.i)("classic_home_v1") : TD.f
-             })),
-             ID = sD.joinedThisLoad,
-             uD = sD.inCohort ? cD.b.classic_home_v1 : null,
-             yD = "classic" === uD && !0 !== vD.h.getItem(nD) && !(0, kD.is99NightsCrazyGamesBundle)()
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => SD,
-             f: () => yD
+         return aU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         B: () => fU,
+         b: () => lU,
+         e: () => RU,
+         i: () => KU,
+         k: () => WU,
+         m: () => PU,
+         o: () => TU,
+         q: () => CU,
+         r: () => qU,
+         v: () => bU,
+         w: () => VU,
+         z: () => FU
+ ... (68 more added lines; see GitHub link above)
```

#### 980. `bundles/bloxd.io/main.js` (Changed code · before: `L25481-L25506` → after: `L109178-L109188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109178-L109188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109178-L109188) · [Before (L25481-L25506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25481-L25506)

```diff
-           var cD = aD(1323),
-             mD = aD(1306),
-             kD = aD(104),
-             TD = aD(1309),
-             vD = aD(44),
-             nD = aD(1126);
-           const sD = "onboarding_popup_v1_cohort";
- 
-           function ID() {
-             return kD.featureFlags.tellsNewPlayers && TD.i && !(0, mD.h)() && !cD.e
-           }
- 
-           function uD() {
-             const DD = vD.h.getItem(sD);
-             return "in" === DD || "out" === DD
-           }
- ... (10 more removed lines; see GitHub link above)
+           "ok" !== aU.outcome && console.warn("Couldn't mark the Inventory seen", aU.outcome)
+         } catch (aU) {
+           console.warn("Couldn't mark the Inventory seen", aU)
+         }
+       }
+       async function qU(UU, pU) {
+         try {
+           const aU = await XU.e.makeSocialApiRequest("/social/inventory/use", UU, {
+             itemId: pU
+           }, {
+             retries: 0
```

#### 981. `bundles/bloxd.io/main.js` (Changed code · before: `L25508-L25517` → after: `L109190-L109200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109190-L109200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109190-L109200) · [Before (L25508-L25517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25508-L25517)

```diff
-           const cD = "undefined" !== typeof window && void 0 !== window.bloxdRecoveryLink;
- 
-           function mD() {
-             var DD;
-             const ED = null !== (DD = window.bloxdRecoveryLink) && void 0 !== DD ? DD : null;
-             return delete window.bloxdRecoveryLink, ED
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD
+           return "used" === aU.outcome && (sU = aU.view, hU = UU, MU()), aU.outcome
+         } catch (aU) {
+           return console.warn("Couldn't use an Inventory item", aU), "failed"
+         }
+       }
+       async function lU(UU, pU) {
+         try {
+           const aU = await XU.e.makeSocialApiRequest("/social/inventory/claim", UU, {
+             itemId: pU
+           }, {
+             retries: 0
```

#### 982. `bundles/bloxd.io/main.js` (Changed code · before: `L25519-L25532` → after: `L109202-L109575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109202-L109575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109202-L109575) · [Before (L25519-L25532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25519-L25532)

```diff
-           const cD = {
-             title: "Escape the Forest",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["ninetyNineNights"]
-                 ]
-               ]
-             },
-             homeRowSize: 1.5,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
-               ninetyNineNights: {
-                 smallPicture: "bloxd_99_nights_thumbnail_large_v3"
+           return "claimed" === aU.outcome && (sU = aU.view, hU = UU, MU()), aU.outcome
+         } catch (aU) {
+           return console.warn("Couldn't claim an Inventory item", aU), "failed"
+         }
+       }
+       async function RU(UU, pU, aU) {
+         let EU;
+         try {
+           EU = (await XU.e.makeSocialApiRequest("/social/inventory/gift", UU, {
+             itemId: pU,
+             recipientName: aU
+           }, {
+             retries: 0
+           })).outcome
+         } catch (cU) {
+           return console.warn("Couldn't gift an Inventory item", cU), "failed"
+ ... (358 more added lines; see GitHub link above)
```

#### 983. `bundles/bloxd.io/main.js` (Changed code · before: `L25534-L25565` → after: `L109577-L109580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109577-L109580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109577-L109580) · [Before (L25534-L25565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25534-L25565)

```diff
-             }
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD
-           });
-           const cD = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
-                 ]
-               ]
-             },
-             homeRowSize: 6,
- ... (16 more removed lines; see GitHub link above)
+             }), (0, sU.jsx)("div", {
+               className: "LuckySkinBlockFace LuckySkinBlockSide",
+               style: {
+                 backgroundImage: `url(${XU})`
```

#### 984. `bundles/bloxd.io/main.js` (Changed code · before: `L25567` → after: `L109582-L109623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109582-L109623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109582-L109623) · [Before (L25567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25567)

```diff
-             }
+             }), (0, sU.jsx)("div", {
+               className: "LuckySkinBlockFace LuckySkinBlockTop",
+               style: {
+                 backgroundImage: `url(${dU})`
+               }
+             })]
+           })
+         })
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => sU,
+         f: () => XU,
+         g: () => dU,
+         j: () => hU,
+         l: () => HU
+ ... (26 more added lines; see GitHub link above)
```

#### 985. `bundles/bloxd.io/main.js` (Changed code · before: `L25569-L25636` → after: `L109625-L110001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109625-L110001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109625-L110001) · [Before (L25569-L25636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25569-L25636)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD
-           });
-           const cD = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   [...aD(1346).e]
-                 ]
-               ]
-             },
-             homeRowSize: 11
-           }
-         }, , , , , , , , (DD, ED, aD) => {
- ... (52 more removed lines; see GitHub link above)
+       }
+ 
+       function hU(UU) {
+         return cU.add(UU), () => {
+           cU.delete(UU)
+         }
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         D: () => nU,
+         E: () => LU,
+         F: () => VU,
+         H: () => TU,
+         K: () => RU,
+         L: () => BU,
+         O: () => zU,
+ ... (361 more added lines; see GitHub link above)
```

#### 986. `bundles/bloxd.io/main.js` (Changed code · before: `L25638-L25657` → after: `L110003-L110332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110003-L110332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110003-L110332) · [Before (L25638-L25657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25638-L25657)

```diff
-           var cD = aD(144),
-             mD = aD(1346),
-             kD = aD(1366),
-             TD = aD(1375),
-             vD = aD(453),
-             nD = aD(128);
-           const sD = new Set([...TD.e, vD.n]);
-           const ID = function() {
-             const DD = [],
-               ED = new Set;
-             for (const aD of Object.keys(nD.c)) {
-               const TD = aD;
-               if (!sD.has(aD) || (0, cD.k)(TD) || mD.f.has(TD)) continue;
-               const vD = (0, kD.f)(TD, !0);
-               ED.add(vD), vD === aD && DD.push(TD)
-             }
- ... (4 more removed lines; see GitHub link above)
+         return "inButton" === EU ? (0, hU.jsx)("span", {
+           className: vU,
+           children: AU
+         }) : (0, hU.jsx)(HU.e, {
+           level: 2,
+           as: "span",
+           className: vU,
+           children: AU
+         })
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => AU,
+         f: () => nU
+       });
+       var EU = aU(76),
+ ... (314 more added lines; see GitHub link above)
```

#### 987. `bundles/bloxd.io/main.js` (Changed code · before: `L25659-L25662` → after: `L110334-L110370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110334-L110370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110334-L110370) · [Before (L25659-L25662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25659-L25662)

```diff
-             return DD
-           }();
- 
-           function uD(DD) {
+             return console.error("Failed to gift a Block Pass skip", UU.seasonId, UU.tier, pU), {
+               errorMessageForUser: "homePage:premiumCurrencyPurchaseFailed"
+             }
+           }
+         }
+       }
+       const nU = new AU;
+ 
+       function MU() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         return (0, XU.f)(nU, UU || "unlessFresh")
+       }
+ 
+       function KU() {
+         return MU(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]).data
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 988. `bundles/bloxd.io/main.js` (Changed code · before: `L25664-L25687` → after: `L110372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110372) · [Before (L25664-L25687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25664-L25687)

```diff
-             return null !== (ED = ID.find((ED => ED === DD))) && void 0 !== ED ? ED : null
-           }
- 
-           function yD(DD) {
-             const ED = new Set;
-             for (const aD of DD) {
-               const DD = uD(aD);
-               DD && ED.add(DD)
-             }
-             return [...ED].sort()
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => nD,
-             f: () => vD,
-             h: () => sD
- ... (8 more removed lines; see GitHub link above)
+             return null !== (pU = this.inFlight.get(UU)) && void 0 !== pU ? pU : 0
```
