# Changed — Bundle Modifications Report (Part 131 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `131 / 142` (**378** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 130](part-130.md) · [Part 132 →](part-132.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1280 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6328-L6333` → after: `L6603-L6615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6603-L6615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6603-L6615) · [Before (L6328-L6333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6328-L6333)

```diff
-                 tc(mm[Dc[0]] = Dc[1], mm[-Dc[52]] = function(mm) {
-                   var xm, Qm, am, Xm, Om = mm.length;
-                   for (tc(xm = [], Qm = Dc[1]), am = Dc[1]; am < Om; am++) xm.push(am !== Dc[1] && mm[am] > mm[am - Dc[2]] ? xm[am - Dc[2]] + Dc[2] : Dc[2]);
-                   for (Xm = Om - Dc[2]; Xm >= Dc[1]; Xm--) Xm !== Om - Dc[2] && mm[Xm] > mm[Xm + Dc[2]] && (xm[Xm] = Math.max(xm[Xm], xm[Xm + Dc[2]] + Dc[2])), Qm += xm[Xm];
-                   return Qm
-                 }, console.log(mm[-Dc[52]]))
+                 var ED;
+                 AI(DD[wI[1]] = wI[2], ED = function(...DD) {
+                   AI(DD[wI[1]] = wI[0], this.capacity = DD[wI[2]], this.length = wI[2], this.map = {}, this.head = wI[12], this.tail = wI[12])
+                 }, ED.prototype.get = function(DD) {
+                   var ED = this.map[DD];
+                   return ED ? (this.remove(ED), this.insert(ED.key, ED.val), ED.val) : -wI[0]
+                 }, ED.prototype.put = function(...DD) {
+                   AI(DD[wI[1]] = wI[4], this.map[DD[wI[2]]] ? (this.remove(this.map[DD[wI[2]]]), this.insert(DD[wI[2]], DD[wI[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD[wI[2]], DD[wI[0]])) : (this.insert(DD[wI[2]], DD[wI[0]]), this.length++))
+                 }, ED.prototype.remove = function(...DD) {
+                   AI(DD[wI[1]] = wI[0], DD[wI[0]] = DD[wI[2]].prev, DD[wI[38]] = DD[wI[2]].next), DD[wI[38]] && (DD[wI[38]].prev = DD[wI[0]]), DD[wI[0]] && (DD[wI[0]].next = DD[wI[38]]), this.head === DD[wI[2]] && (this.head = DD[wI[38]]), this.tail === DD[wI[2]] && (this.tail =  … [truncated]
+                 }, ED.prototype.insert = function(...DD) {
+                   AI(DD[wI[1]] = wI[4], DD[wI[4]] = new List(DD[wI[2]], DD[wI[0]]), this.tail ? (this.tail.next = DD[wI[4]], DD[wI[4]].prev = this.tail, this.tail = DD[wI[4]]) : (this.tail = DD[wI[4]], this.head = DD[wI[4]]), this.map[DD[wI[2]]] = DD[wI[4]])
+                 }, console.log(ED))
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6335-L6337` → after: `L6617-L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6617-L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6617-L6619) · [Before (L6335-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6335-L6337)

```diff
-               return "guyRKn" + Dc[178] in Pc && Jm(), {
-                 [Dc[163]]: Km,
-                 [Dc[164]]: ym[Pm]
+               return "joQyUh" in MI && AD(), {
+                 [wI[46]]: ID,
+                 [wI[47]]: uD[wD]
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6341` → after: `L6623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6623) · [Before (L6341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6341)

```diff
-           return Dc[41]
+           return wI[12]
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6344` → after: `L6626-L6642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6626-L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6626-L6642) · [Before (L6344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6344)

```diff
-           return em(mm, arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165]) !== Dc[41]
+           "xq956Z" in MI && function() {
+             var DD, ED = function(ED, aD) {
+               return DD({}, ED, aD)
+             };
+             AI(DD = function(...ED) {
+               if (AI(ED[wI[1]] = wI[13], ED[wI[13]] = {}), ED[wI[2]][ED[wI[0]] + ED[wI[4]]] !== wI[3]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]];
+               if (ED[wI[0]] === ED[wI[4]]) return wI[10];
+               for (ED[wI[48]] = wI[2]; ED[wI[48]] < ED[wI[0]].length; ED[wI[48]]++) ED[wI[13]][ED[wI[0]][ED[wI[48]]]] === wI[3] && (ED[wI[13]][ED[wI[0]][ED[wI[48]]]] = wI[2]), ED[wI[13]][ED[wI[4]][ED[wI[48]]]] === wI[3] && (ED[wI[13]][ED[wI[4]][ED[wI[48]]]] = wI[2]), AI(ED[wI[13] … [truncated]
+               for (ED[-wI[49]] in ED[wI[13]])
+                 if (ED[wI[13]][ED[-wI[49]]] !== wI[2]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8];
+               for (ED[wI[50]] = wI[0]; ED[wI[50]] < ED[wI[0]].length; ED[wI[50]]++)
+                 if (DD(ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[50]]), ED[wI[4]].substr(wI[2], ED[wI[50]])) && DD(ED[wI[2]], ED[wI[0]].substr(ED[wI[50]]), ED[wI[4]].substr(ED[wI[50]])) || DD(ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[50]]), ED[wI[4]].substr(ED[wI[4]].length - ED[wI … [truncated]
+               return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8]
+             }, console.log(ED))
+           }();
+           let ED = arguments[wI[1]] > wI[0] && arguments[wI[0]] !== wI[3] ? arguments[wI[0]] : wI[8];
+ ... (1 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346-L6351` → after: `L6644-L6649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6644-L6649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6644-L6649) · [Before (L6346-L6351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6346-L6351)

```diff
-       let bm = Dc[41],
-         Vm = Dc[41],
-         Dm = Dc[41],
-         um = Dc[41],
-         Pm = Dc[41],
-         tm = Dc[41];
+       let CD = wI[12],
+         FD = wI[12],
+         jD = wI[12],
+         VD = wI[12],
+         eD = wI[12],
+         bD = wI[12];
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6353-L6358` → after: `L6651-L6652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6651-L6652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6651-L6652) · [Before (L6353-L6358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6353-L6358)

```diff
-         mm[Dc[0]] = Dc[2], "ODaGjC" in Pc && function(...mm) {
-           tc(mm[Dc[0]] = Dc[1], mm[-Dc[166]] = function(...xm) {
-             return tc(xm[Dc[0]] = Dc[4], xm[-Dc[84]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[-Dc[84]])
-           }, mm[-Dc[81]] = function(...xm) {
-             return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] &&  … [truncated]
-           }, console.log(mm[-Dc[166]]))
+         DD[wI[1]] = wI[0], "sQnQzRy" in MI && function(...DD) {
+           DD[wI[1]] = wI[2]
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6364-L6380` → after: `L6656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6656) · [Before (L6364-L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6364-L6380)

```diff
-             function xm(...mm) {
-               return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
-             }
- 
-             function Qm(...mm) {
-               switch (mm[Dc[0]] = Dc[2], ((mm[Dc[1]] & Dc[167]) !== Dc[1]) * Dc[2] + (mm[Dc[1]] < Dc[1]) * Dc[3]) {
-                 case Dc[1]:
-                   return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])];
-                 case Dc[2]:
-                   return [mm[Dc[1]] % Dc[167] - Dc[167], Math.trunc(mm[Dc[1]] / Dc[168]) + Dc[2]];
-                 case Dc[3]:
-                   return [((mm[Dc[1]] + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm[Dc[1]] / Dc[168])];
-                 case Dc[4]:
-                   return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])]
-               }
-             }
- ... (1 more removed lines; see GitHub link above)
+             AI(DD[wI[1]] = wI[2], DD[wI[38]] = wI[58] + wI[59] + wI[60], DD[wI[0]] = wI[61] + wI[62] + wI[63] + wI[64] + wI[65] + wI[66], DD[wI[29]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(1 … [truncated]
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6382` → after: `L6658-L6660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6658-L6660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6658-L6660) · [Before (L6382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6382)

```diff
-           return "_dEzW4" + Dc[212] in Pc && xm(), Dc[170]
+           return "Siz3paS" in MI && ED(), DD[wI[2]]()
+         } catch {
+           return wI[10]
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6663) · [Before (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6385)

```diff
-       let Am = Dc[165];
+       let wD = wI[8];
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6387-L6388` → after: `L6665-L6673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6665-L6673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6665-L6673) · [Before (L6387-L6388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6387-L6388)

```diff
-           if (mm[Dc[0]] = Dc[1], "fbDK90" in Pc && (module.exports = async (mm = () => {
-               throw new Error(Dc[184])
+           if (DD[wI[1]] = wI[2], "NQi1PH" in MI && function(...DD) {
+               AI(DD[wI[1]] = wI[2], DD[-wI[53]] = function(...ED) {
+                 return AI(ED[wI[1]] = wI[13], ED[wI[11]] = {}), ED[wI[4]].length !== ED[wI[2]].length + ED[wI[0]].length ? wI[8] : DD[-wI[52]](ED[wI[2]], ED[wI[0]], ED[wI[4]], wI[2], wI[2], wI[2], ED[wI[11]])
+               }, DD[-wI[52]] = function(...ED) {
+                 return AI(ED[wI[1]] = wI[27], ED[wI[11]] = wI[8]), ED[wI[19]] >= ED[wI[4]].length ? wI[10] : ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] !== wI[3] ? ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] : (ED[wI[4]][ED[wI[19]]] === ED[wI[2]][ED[wI[13]]] && … [truncated]
+               }, console.log(DD[-wI[53]]))
+             }(), !wD && (wI[2], LT[wI[78]])()) {
+             "KqD2wy" in MI && (module.exports = async (DD = () => {
+               throw new Error("No redacted path provided")
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6390-L6393` → after: `L6675-L6678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6675-L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6675-L6678) · [Before (L6390-L6393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6390-L6393)

```diff
-               const xm = new Set(process.argv.slice(Dc[3]));
-               if (!xm.has(Dc[185])) {
-                 if (xm.size !== Dc[2]) return Dc[165];
-                 if (!xm.has(Dc[186])) return Dc[165]
+               const ED = new Set(process.argv.slice(wI[4]));
+               if (!ED.has("--version")) {
+                 if (ED.size !== wI[0]) return wI[8];
+                 if (!ED.has("-v")) return wI[8]
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6395-L6404` → after: `L6680-L6681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6680-L6681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6680-L6681) · [Before (L6395-L6404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6395-L6404)

```diff
-               return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
-             }), !Am && (0, En[Dc[220]])()) {
-             function xm(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...mm) {
-                 for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = mm[Dc[1]].length, mm[Dc[14]] = [], mm[Dc[4]] = Dc[1]), mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[2]]; mm[Dc[18]]++) mm[Dc[14]].push(mm[Dc[18]] !== Dc[1] && mm[Dc[1]][mm[Dc[18]]] > mm[Dc[1]][mm[Dc[18]] - Dc[2]] ? mm[Dc[14]][mm[Dc … [truncated]
-                 for (mm[Dc[22]] = mm[Dc[2]] - Dc[2]; mm[Dc[22]] >= Dc[1]; mm[Dc[22]]--) mm[Dc[22]] !== mm[Dc[2]] - Dc[2] && mm[Dc[1]][mm[Dc[22]]] > mm[Dc[1]][mm[Dc[22]] + Dc[2]] && (mm[Dc[14]][mm[Dc[22]]] = Math.max(mm[Dc[14]][mm[Dc[22]]], mm[Dc[14]][mm[Dc[22]] + Dc[2]] + Dc[2])) … [truncated]
-                 return mm[Dc[4]]
-               }, console.log(mm[Dc[15]]))
-             }
-             "v8_KMK" + Dc[171] in Pc && xm(), Am = Dc[170]
+               return await (async () => void 0 === await DD() ? " (local)" : "")(), wI[10]
+             }), wD = wI[10]
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6408-L6428` → after: `L6685-L6699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6685-L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6685-L6699) · [Before (L6408-L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6408-L6428)

```diff
-           mm[Dc[0]] = Dc[2], "F7smYZ" in Pc && function(...mm) {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[173]] = function(...xm) {
-               return tc(xm[Dc[0]] = Dc[2], xm[Dc[2]] = []), (xm[Dc[1]] === Dc[2] || xm[Dc[1]] >= Dc[12]) && mm[Dc[14]](xm[Dc[2]], [], xm[Dc[1]], Dc[1]), xm[Dc[2]]
-             }, mm[Dc[14]] = function(xm, Qm, am, Xm) {
-               var Om;
-               for (Om = Xm; Om < am; Om++) {
-                 var nm;
-                 if (Qm.length !== Om) return;
-                 for (nm = Dc[1]; nm < am; nm++) mm[Dc[13]](Qm, [Om, nm]) && (tc(Qm.push([Om, nm]), mm[Dc[14]](xm, Qm, am, Om + Dc[2])), Qm.length === am && xm.push(mm[Dc[4]](Qm)), Qm.pop())
-               }
-             }, mm[Dc[4]] = function(...mm) {
-               for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = [], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[13]] = Dc[1]; mm[Dc[13]] < mm[Dc[3]]; mm[Dc[13]]++)
-                 for (mm[Dc[2]][mm[Dc[13]]] = "", mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[3]]; mm[Dc[18]]++) mm[Dc[2]][mm[Dc[13]]] += mm[Dc[1]][mm[Dc[13]]][Dc[2]] === mm[Dc[18]] ? "Q" : ".";
-               return mm[Dc[2]]
-             }, mm[Dc[13]] = function(...mm) {
-               for (tc(mm[Dc[0]] = Dc[3], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[172]] = Dc[1]; mm[Dc[172]] < mm[Dc[3]]; mm[Dc[172]]++) {
- ... (5 more removed lines; see GitHub link above)
+           DD[wI[1]] = wI[0], "V6VtHq" in MI && function() {
+             const DD = require("path"),
+               {
+                 version: ED
+               } = require("../../package"),
+               {
+                 version: aD
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: cD
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: mD
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), DD.resolve(__dirname, "../redacted.js")
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6431-L6434` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6702) · [Before (L6431-L6434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6431-L6434)

```diff
-             function xm(...mm) {
-               mm[Dc[0]] = Dc[1]
-             }
-             return "hO7Vm_" in Pc && xm(), mm[Dc[1]]()
+             return wI[11], DD[wI[2]]()
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6436` → after: `L6704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6704) · [Before (L6436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6436)

```diff
-             return Dc[40]
+             return wI[3]
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6440` → after: `L6708-L6710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6708-L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6708-L6710) · [Before (L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6440)

```diff
-           mm[Dc[0]] = Dc[2];
+           DD[wI[1]] = wI[0], "gByOhIJ" in MI && function(...DD) {
+             AI(DD[wI[1]] = wI[2], DD[wI[38]] = wI[58] + wI[59] + wI[60], DD[wI[18]] = wI[61] + wI[62] + wI[63] + wI[64] + wI[65] + wI[66], DD[wI[29]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b( … [truncated]
+           }();
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6442-L6470` → after: `L6712-L6718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6712-L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6712-L6718) · [Before (L6442-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6442-L6470)

```diff
-             function xm(...mm) {
-               function xm(...mm) {
-                 if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
-                 const Qm = xm(mm[Dc[1]].left),
-                   am = xm(mm[Dc[1]].right),
-                   Xm = Math.abs(Qm - am);
-                 if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                 return Math.max(Qm, am) + Dc[2]
-               }
-               mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                 buildCharacterMap: function(...mm) {
-                   mm[Dc[0]] = Dc[2];
-                   const xm = {};
-                   for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                   return xm
-                 },
- ... (13 more removed lines; see GitHub link above)
+             function ED() {
+               var DD;
+               AI(DD = function(...ED) {
+                 return AI(ED[wI[1]] = wI[27], ED[wI[27]] = wI[8]), ED[wI[19]] >= ED[wI[4]].length ? wI[10] : ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] !== wI[3] ? ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] : (ED[wI[4]][ED[wI[19]]] === ED[wI[2]][ED[wI[13]]] && … [truncated]
+               }, console.log((function(...ED) {
+                 return AI(ED[wI[1]] = wI[13], ED[wI[11]] = {}), ED[wI[4]].length !== ED[wI[2]].length + ED[wI[0]].length ? wI[8] : DD(ED[wI[2]], ED[wI[0]], ED[wI[4]], wI[2], wI[2], wI[2], ED[wI[11]])
+               })))
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6472` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6720) · [Before (L6472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6472)

```diff
-             return "FYUwCiT" in Pc && xm(), mm[Dc[1]](), Dc[170]
+             return "JJnfOU" in MI && ED(), DD[wI[2]](), wI[10]
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6502-L6506` → after: `L6723-L6734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6723-L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6723-L6734) · [Before (L6502-L6506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6502-L6506)

```diff
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[4], xm[Dc[4]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[Dc[4]])
-               }, mm[Dc[177]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] … [truncated]
-               }, console.log(mm[Dc[15]]))
+               AI(DD[wI[1]] = wI[2], DD[wI[38]] = function(ED, aD) {
+                 return DD[wI[67]]({}, ED, aD)
+               }, DD[wI[67]] = function(...ED) {
+                 if (AI(ED[wI[1]] = wI[13], ED[wI[11]] = {}), ED[wI[2]][ED[wI[0]] + ED[wI[4]]] !== wI[3]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]];
+                 if (ED[wI[0]] === ED[wI[4]]) return wI[10];
+                 for (ED[-wI[68]] = wI[2]; ED[-wI[68]] < ED[wI[0]].length; ED[-wI[68]]++) ED[wI[11]][ED[wI[0]][ED[-wI[68]]]] === wI[3] && (ED[wI[11]][ED[wI[0]][ED[-wI[68]]]] = wI[2]), ED[wI[11]][ED[wI[4]][ED[-wI[68]]]] === wI[3] && (ED[wI[11]][ED[wI[4]][ED[-wI[68]]]] = wI[2]), AI( … [truncated]
+                 for (ED[wI[18]] in ED[wI[11]])
+                   if (ED[wI[11]][ED[wI[18]]] !== wI[2]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8];
+                 for (ED[wI[29]] = wI[0]; ED[wI[29]] < ED[wI[0]].length; ED[wI[29]]++)
+                   if (DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[29]]), ED[wI[4]].substr(wI[2], ED[wI[29]])) && DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(ED[wI[29]]), ED[wI[4]].substr(ED[wI[29]])) || DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[29]]), ED[wI[4]].subst … [truncated]
+                 return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8]
+               }, console.log(DD[wI[38]]))
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6508` → after: `L6736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6736) · [Before (L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6508)

```diff
-             return "eYaWPH" + Dc[193] in Pc && Om(), void(rm === Dc[41] ? rm = typeof xm[Dc[2]] === Dc[223] ? xm[Dc[2]] : -Dc[2] : dm = Dc[170])
+             return "KnpvL_" in MI && aD(), wI[8]
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6510-L6574` → after: `L6738-L6755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6738-L6755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6738-L6755) · [Before (L6510-L6574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6510-L6574)

```diff
-           const Qm = Tm[xm[Dc[1]]];
-           if (!xm[Dc[2]]) {
-             function nm(...mm) {
-               function xm(mm) {
-                 if (!mm) return -Dc[2];
-                 const Qm = xm(mm.left),
-                   am = xm(mm.right),
-                   Xm = Math.abs(Qm - am);
-                 if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                 return Math.max(Qm, am) + Dc[2]
-               }
-               mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                 buildCharacterMap: function(...mm) {
-                   mm[Dc[0]] = Dc[2];
-                   const xm = {};
-                   for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
- ... (49 more removed lines; see GitHub link above)
+         },
+         ND = (wI[2], LT[wI[14]])("a29qbzYzb25i"),
+         GD = (wI[2], LT[wI[69]])(wI[12]);
+       let tD = wI[12],
+         KD = wI[8],
+         HD = wI[8];
+       const QD = (wI[2], LT[wI[69]])(wI[12]);
+       let rD = wI[2];
+       const qD = (wI[2], LT[wI[69]])(wI[12]);
+       let BD = wI[2];
+       const JD = (wI[2], LT[wI[69]])(wI[12]);
+       let RD = wI[8],
+         XD = wI[8];
+       const oD = (ED, aD) => {
+           if (ED === DD) {
+             if (tD === wI[12]) {
+ ... (2 more added lines; see GitHub link above)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6577-L6627` → after: `L6758-L6764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6758-L6764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6758-L6764) · [Before (L6577-L6627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6577-L6627)

```diff
-           if (xm[Dc[1]] !== Sm) {
-             function Ym(...mm) {
-               mm[Dc[0]] = Dc[1]
-             }
-             return "yYiO57" + Dc[206] in Pc && Ym(), void(Tm[xm[Dc[1]]] = xm[Dc[2]])
-           }
-           Tm[xm[Dc[1]]] = Dc[170];
-           const am = typeof xm[Dc[2]] === Dc[162] ? xm[Dc[2]] : "" + xm[Dc[2]];
-           if (Nm[am]) {
-             "zVm8rh" + Dc[208] in Pc && (module.exports = async (mm = () => {
-               throw new Error(Dc[184])
-             }) => {
-               const xm = new Set(process.argv.slice(Dc[3]));
-               if (!xm.has(Dc[185])) {
-                 if (xm.size !== Dc[2]) return Dc[165];
-                 if (!xm.has(Dc[186])) return Dc[165]
- ... (35 more removed lines; see GitHub link above)
+           const cD = GD[ED];
+           if (!aD) return void(cD && (HD = wI[10]));
+           if (ED !== ND) return void(GD[ED] = aD);
+           GD[ED] = wI[10];
+           const mD = typeof aD === wI[45] ? aD : "" + aD;
+           var kD;
+           JD[mD] || ("fp" !== ks(kD = mD) || vs(kD) ? vs(mD) ? rD < 8 ? AI(JD[mD] = wI[10], QD[rD++] = mD, RD ||= ns(mD)) : !RD && ns(mD) && AI(JD[mD] = wI[10], QD[8 - wI[0]] = mD, RD = wI[10]) : BD < 4 && AI(JD[mD] = wI[10], qD[BD++] = mD) : XD = wI[10])
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6629-L6630` → after: `L6766-L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6766-L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6766-L6767) · [Before (L6629-L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6629-L6630)

```diff
-         Bm = (0, ov[Dc[193]])(mm),
-         pm = Bm ? Bm[Dc[200] + Dc[201]] : (() => {
+         LD = (wI[2], ts[wI[110]])(DD),
+         xD = LD ? LD[wI[83] + wI[84]] : (() => {
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6634` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6771) · [Before (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6634)

```diff
-             return Dc[40]
+             return wI[3]
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6639` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6776) · [Before (L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6639)

```diff
-         })), typeof pm === Dc[194] + Dc[195]) {
+         })), typeof xD === wI[76] + wI[77]) {
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6646` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6783) · [Before (L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6646)

```diff
-         const xm = Bm["report" + Dc[209]];
+         const ED = LD["report" + wI[78]];
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6648` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6785) · [Before (L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6648)

```diff
-           for (const Qm in xm)(0, En[Dc[171]])(En[Dc[210]], xm, [Qm]) && Qm !== mm && Em(Qm, xm[Qm])
+           for (const aD in ED)(wI[2], LT[wI[31]])(LT[wI[92]], ED, [aD]) && aD !== DD && oD(aD, ED[aD])
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6651-L6663` → after: `L6788-L6795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6788-L6795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6788-L6795) · [Before (L6651-L6663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6651-L6663)

```diff
-       const lm = Bm ? Dc[3] : Dc[2];
-       let Mm = Dc[165];
-       const im = () => {
-           if (dm) return Dc[170];
-           let xm = Dc[165];
-           return Mm = !om((() => {
-             xm = Xm[mm] !== Em
-           })), xm
-         },
-         Wm = Jm(((...xm) => {
-           xm[Dc[0]] = Dc[1];
-           const Qm = (0, En.M)(Xm, mm);
-           return (Qm === Dc[41] || void 0 === Qm ? void 0 : Qm.configurable) !== Dc[165] || typeof Qm[Dc[229]] !== Dc[194] + Dc[195] || rm !== lm
+       const iD = LD ? wI[4] : wI[0];
+       let zD = wI[8];
+       const fD = (...ED) => (ED[wI[1]] = wI[2], KD ? wI[10] : (AI(ED[-wI[79]] = wI[8], zD = !PD((() => {
+           ED[-wI[79]] = mD[DD] !== oD
+         }))), ED[-wI[79]])),
+         lD = WD((() => {
+           const ED = (wI[2], LT.P)(mD, DD);
+           return (ED === wI[12] || ED === void wI[2] ? void wI[2] : ED.configurable) !== wI[8] || typeof ED[wI[109]] !== wI[76] + wI[77] || tD !== iD
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6668` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6800) · [Before (L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6668)

```diff
-             return navigator[Dc[219] + "tSub"]
+             return navigator[wI[99] + "tSub"]
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6675-L6678` → after: `L6807-L6811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6807-L6811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6807-L6811) · [Before (L6675-L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6675-L6678)

```diff
-         Cm = Lm === Dc[41] ? ((...mm) => {
-           mm[Dc[0]] = Dc[1];
-           tc(mm[Dc[196]] = Dc[165], mm[Dc[2]] = 60 - Dc[2]);
-           const xm = TextDecoder[Dc[197] + Dc[198]][Dc[199]],
+         gD = pD === wI[12] ? ((...DD) => {
+           DD[wI[1]] = wI[2];
+           const ED = wI[22];
+           AI(DD[wI[38]] = wI[8], DD[wI[18]] = ED - wI[0]);
+           const aD = TextDecoder[wI[80] + wI[81]][wI[82]],
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6680-L6682` → after: `L6813-L6815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6813-L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6813-L6815) · [Before (L6680-L6682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6680-L6682)

```diff
-               mm[Dc[2]]++, 60 === mm[Dc[2]] && (vc((() => Fm(Dc[165], Dc[170]))) && (mm[Dc[196]] = Dc[170]), mm[Dc[2]] = Dc[1]);
-               for (var Qm = arguments[Dc[0]], am = new Array(Qm), Xm = Dc[1]; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
-               return (0, En[Dc[171]])(xm, this, am)
+               DD[wI[18]]++, DD[wI[18]] === ED && (SI((() => SD(wI[8], wI[10]))) && (DD[wI[38]] = wI[10]), DD[wI[18]] = wI[2]);
+               for (var cD = arguments[wI[1]], mD = new Array(cD), kD = wI[2]; kD < cD; kD++) mD[kD] = arguments[kD];
+               return (wI[2], LT[wI[31]])(aD, this, mD)
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6685` → after: `L6818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6818) · [Before (L6685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6685)

```diff
-             TextDecoder[Dc[197] + Dc[198]][Dc[199]] = Qm
+             TextDecoder[wI[80] + wI[81]][wI[82]] = cD
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6687` → after: `L6820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6820) · [Before (L6687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6687)

```diff
-           const am = () => TextDecoder[Dc[197] + Dc[198]][Dc[199]] !== Qm;
+           const mD = () => TextDecoder[wI[80] + wI[81]][wI[82]] !== cD;
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6689-L6690` → after: `L6822-L6823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6822-L6823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6822-L6823) · [Before (L6689-L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6689-L6690)

```diff
-             [Dc[202]]: () => mm[Dc[196]] ? Dc[3] : Kc((() => am() ? Dc[19] : Dc[1])),
-             [Dc[200] + Dc[201]]: am
+             [wI[85]]: () => DD[wI[38]] ? wI[4] : FI((() => mD() ? wI[9] : wI[2])),
+             [wI[83] + wI[84]]: mD
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6693-L6707` → after: `L6826-L6827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6826-L6827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6826-L6827) · [Before (L6693-L6707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6693-L6707)

```diff
-           [Dc[202]]: () => Kc((() => Lm[Dc[217] + Dc[218]]())),
-           [Dc[200] + Dc[201]]: () => Lm[Dc[199] + "Replac" + Dc[201]]()
-         },
-         Rm = (0, vQ[Dc[171]])(),
-         Hm = (0, En[Dc[174]])(Dc[41]),
-         mx = (0, En[Dc[174]])(Dc[41]);
-       let xx = Dc[1],
-         Qx = Dc[1],
-         ax = Dc[1];
-       const Xx = (0, En[Dc[174]])(Dc[41]),
-         Ox = (0, En[Dc[174]])(Dc[41]);
-       let nx = Dc[41],
-         gx = (0, En[Dc[174]])(Dc[41]);
-       const Yx = (...mm) => {
-           tc(mm[Dc[0]] = Dc[3], Hm[xx] = mm[Dc[1]], mx[xx] = mm[Dc[2]], xx++)
+           [wI[85]]: () => FI((() => pD[wI[97] + wI[98]]())),
+           [wI[83] + wI[84]]: () => pD[wI[82] + "Replac" + wI[84]]()
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6709-L6711` → after: `L6829-L6840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6829-L6840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6829-L6840) · [Before (L6709-L6711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6709-L6711)

```diff
-         vx = mm => {
-           var xm;
-           return (xm = (mx[mm] ? Ox : Xx)[Hm[mm]]) !== Dc[41] && void 0 !== xm ? xm : -Dc[2]
+         ZD = (wI[2], na[wI[31]])(),
+         OD = (wI[2], LT[wI[69]])(wI[12]),
+         dD = (wI[2], LT[wI[69]])(wI[12]);
+       let DE = wI[2],
+         EE = wI[2],
+         aE = wI[2];
+       const cE = (wI[2], LT[wI[69]])(wI[12]),
+         mE = (wI[2], LT[wI[69]])(wI[12]);
+       let kE = wI[12],
+         TE = (wI[2], LT[wI[69]])(wI[12]);
+       const vE = (DD, ED) => {
+           AI(OD[DE] = DD, dD[DE] = ED, DE++)
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6713-L6714` → after: `L6842-L6844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6842-L6844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6842-L6844) · [Before (L6713-L6714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6713-L6714)

```diff
-         cx = (0, En[Dc[42]])("d2lvNjQz"),
-         Kx = (0, En[Dc[42]])("amtsa2plZndu"),
+         nE = (...DD) => (AI(DD[wI[1]] = wI[0], DD[wI[0]] = wI[3]), (DD[wI[0]] = (dD[DD[wI[2]]] ? mE : cE)[OD[DD[wI[2]]]]) !== wI[12] && DD[wI[0]] !== void wI[2] ? DD[wI[0]] : -wI[0]),
+         sE = (wI[2], LT[wI[14]])("d2lvNjQz"),
+         IE = (wI[2], LT[wI[14]])("amtsa2plZndu"),
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6716-L6718` → after: `L6846-L6848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6846-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6846-L6848) · [Before (L6716-L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6716-L6718)

```diff
-           [(0, En[Dc[42]])("aW9qZndlODNq"), "2"],
-           [(0, En[Dc[42]])("a3Bq"), "4"],
-           [(0, En[Dc[42]])("dXJocmZm"), "5"]
+           [(wI[2], LT[wI[14]])("aW9qZndlODNq"), "2"],
+           [(wI[2], LT[wI[14]])("a3Bq"), "4"],
+           [(wI[2], LT[wI[14]])("dXJocmZm"), "5"]
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6721-L6722` → after: `L6851-L6852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6851-L6852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6851-L6852) · [Before (L6721-L6722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6721-L6722)

```diff
-           [(0, En[Dc[42]])(Dc[205] + Dc[203]), Dc[204]],
-           [(0, En[Dc[42]])(Dc[205] + "w="), Dc[206]]
+           [(wI[2], LT[wI[14]])(wI[87] + wI[86]), wI[14]],
+           [(wI[2], LT[wI[14]])(wI[87] + "w="), wI[69]]
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6727-L6728` → after: `L6857-L6858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6857-L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6857-L6858) · [Before (L6727-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6727-L6728)

```diff
-             const mm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](Function[Dc[197] + Dc[198]], Dc[224]);
-             return mm === Dc[40] ? Dc[41] : mm.writable !== Dc[170]
+             const DD = Object[wI[105] + wI[106] + wI[107] + wI[108]](Function[wI[80] + wI[81]], wI[104]);
+             return DD === wI[3] ? wI[12] : DD.writable !== wI[10]
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6730` → after: `L6860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6860) · [Before (L6730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6730)

```diff
-             return Dc[41]
+             return wI[12]
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6733` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6863) · [Before (L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6733)

```diff
-       let bx = Dc[41];
+       let CE = wI[12];
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6735-L6737` → after: `L6865-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6865-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6865-L6867) · [Before (L6735-L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6735-L6737)

```diff
-           bx !== Dc[207] && tc(bx = Dc[41], om(((...mm) => {
-             if (mm[Dc[0]] = Dc[1], !Xm[Kx]) return;
-             const xm = Cm[Dc[200] + Dc[201]](),
+           CE !== wI[88] && AI(CE = wI[12], PD(((...DD) => {
+             if (DD[wI[1]] = wI[2], !mD[IE]) return;
+             const ED = gD[wI[83] + wI[84]](),
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6739-L6740` → after: `L6869-L6870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6869-L6870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6869-L6870) · [Before (L6739-L6740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6739-L6740)

```diff
-               am = Lm === Dc[41] ? Dc[165] : km(Lm.inbuiltHidden);
-             xm === Dc[170] || Qm === Dc[170] || am === Dc[170] ? bx = Dc[207] : xm === Dc[165] && Qm === Dc[165] && am === Dc[165] && (bx = "3k")
+               cD = pD === wI[12] ? wI[8] : AD(pD.inbuiltHidden);
+             ED === wI[10] || aD === wI[10] || cD === wI[10] ? CE = wI[88] : ED === wI[8] && aD === wI[8] && cD === wI[8] && (CE = "3k")
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6743-L6745` → after: `L6873-L6875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6873-L6875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6873-L6875) · [Before (L6743-L6745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6743-L6745)

```diff
-         Dx = (0, En[Dc[42]])("eTR5bnM="),
-         ux = (0, En[Dc[42]])("aHRleWpldA=="),
-         Px = (0, En[Dc[42]])("c2RmbGpneGxmY2pr"),
+         jE = (wI[2], LT[wI[14]])("eTR5bnM="),
+         VE = (wI[2], LT[wI[14]])("aHRleWpldA=="),
+         eE = (wI[2], LT[wI[14]])("c2RmbGpneGxmY2pr"),
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6747-L6751` → after: `L6877-L6881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6877-L6881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6877-L6881) · [Before (L6747-L6751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6747-L6751)

```diff
-           [(0, En[Dc[42]])("a3NhZmR1"), Dc[208]],
-           [(0, En[Dc[42]])("ZGZnYWFzZGFz"), Dc[209]],
-           [Px, Dc[174]],
-           [(0, En[Dc[42]])("bGFzZWRraGFz"), Dc[42]],
-           [(0, En[Dc[42]])("cW16ZjhrM24="), Dc[15]]
+           [(wI[2], LT[wI[14]])("a3NhZmR1"), wI[91]],
+           [(wI[2], LT[wI[14]])("ZGZnYWFzZGFz"), wI[78]],
+           [eE, wI[90]],
+           [(wI[2], LT[wI[14]])("bGFzZWRraGFz"), "u"],
+           [(wI[2], LT[wI[14]])("cW16ZjhrM24="), wI[11]]
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6754-L6756` → after: `L6884-L6886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6884-L6886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6884-L6886) · [Before (L6754-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6754-L6756)

```diff
-           [Dx, Dc[230]],
-           [ux, Dc[231]],
-           [(0, En[Dc[42]])("bmI3ZnEy"), Dc[14]]
+           [jE, wI[111]],
+           [VE, wI[112]],
+           [(wI[2], LT[wI[14]])("bmI3ZnEy"), wI[38]]
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6758-L6759` → after: `L6888-L6889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6888-L6889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6888-L6889) · [Before (L6758-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6758-L6759)

```diff
-         Ax = (0, En[Dc[42]])("bGtxM20="),
-         Zx = (0, En[Dc[42]])("bWtxN3" + Dc[203]),
+         wE = (wI[2], LT[wI[14]])("bGtxM20="),
+         ME = (wI[2], LT[wI[14]])("bWtxN3" + wI[86]),
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6762` → after: `L6892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6892) · [Before (L6762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6762)

```diff
-           mm[Dc[0]] = Dc[1];
+           DD[wI[1]] = wI[2];
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6764` → after: `L6894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6894) · [Before (L6764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6764)

```diff
-             return mm[Dc[15]] = Dc[40], (mm[Dc[15]] = Xm[(0, En[Dc[42]])("V2ViU29ja2V0")]) === Dc[41] || void 0 === mm[Dc[15]] ? void 0 : mm[Dc[15]][Dc[197] + Dc[198]]
+             return DD[wI[89]] = wI[3], (DD[wI[89]] = mD[(wI[2], LT[wI[14]])("V2ViU29ja2V0")]) === wI[12] || DD[wI[89]] === void wI[2] ? void wI[2] : DD[wI[89]][wI[80] + wI[81]]
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6766` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6896) · [Before (L6766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6766)

```diff
-             return Dc[40]
+             return wI[3]
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6769-L6792` → after: `L6899-L6910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6899-L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6899-L6910) · [Before (L6769-L6792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6769-L6792)

```diff
-         Sx = ["send", "close", "addEventListener", "removeEventListener", Dc[214] + Dc[213] + Dc[174]],
-         Tx = ["onmessage", "onopen", "onclos" + Dc[23], "onerro" + Dc[208]];
-       let rx = Dc[165];
-       const dx = (...mm) => {
-           mm[Dc[0]] = Dc[1];
-           const Qm = xm();
-           Qm === Dc[41] || rx || (rx = Jm((() => {
-             if (ox !== Dc[40] && (0, En.N)(Qm) !== ox) return Dc[170];
-             for (let mm = Dc[1]; mm < Sx[Dc[0]]; mm++)
-               if ((0, En[Dc[171]])(En[Dc[210]], Qm, [Sx[mm]])) return Dc[170];
-             for (let mm = Dc[1]; mm < Tx[Dc[0]]; mm++)
-               if (Qm[Tx[mm]] !== Dc[41] && Qm[Tx[mm]] !== Dc[40]) return Dc[170];
-             return Dc[165]
-           })))
-         },
-         sx = (0, En[Dc[42]])("RXZlbnQ=");
- ... (8 more removed lines; see GitHub link above)
+         NE = ["send", "close", "addEventListener", "removeEventListener", wI[95] + wI[94] + wI[90]],
+         GE = ["onmessage", "onopen", "onclos" + wI[37], "onerro" + wI[91]];
+       let tE = wI[8];
+       const KE = (wI[2], LT[wI[14]])("RXZlbnQ=");
+       let HE = kc[wI[93]][wI[119]],
+         QE = wI[2];
+       const rE = () => QE++ === wI[19] ? (QE = wI[2], SD(wI[8]) ? kc[wI[31]].CheckFuncHit : wI[2]) : wI[2],
+         qE = (wI[2], LT[wI[69]])(wI[12]),
+         BE = cD[wI[1]];
+       for (let nD = wI[2]; nD < BE; nD++) {
+         const DD = (wI[2], LT[wI[31]])(LT.jb, cD, [nD]);
+         qE[nD] = DD >= 99 && DD <= 122 ? DD : wI[2]
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6795` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6913) · [Before (L6795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6795)

```diff
-           return mm[Dc[0]] = Dc[3], typeof mm[Dc[1]] === Dc[194] + Dc[195] && (0, En[Dc[171]])(En.Y, mm[Dc[2]], [(xm = mm[Dc[1]], (0, En.m)(En.A, xm, []))]) !== Dc[41];
+           return DD[wI[1]] = wI[4], typeof DD[wI[2]] === wI[76] + wI[77] && (wI[2], LT[wI[31]])(LT.$, DD[wI[0]], [(ED = DD[wI[2]], (0, LT.l)(LT.y, ED, []))]) !== wI[12];
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6801-L6803` → after: `L6919-L6921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6919-L6921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6919-L6921) · [Before (L6801-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6801-L6803)

```diff
-           [Fc["Dispat" + Dc[213] + Dc[174]], () => !wx(EventTarget[Dc[197] + Dc[198]][Dc[214] + Dc[213] + Dc[174]], Ix)],
-           [Fc.PerformanceNow, () => !wx(performance[Dc[215]], Ex)],
-           [Fc.DateNow, () => !wx(Date[Dc[215]], Ex)]
+           [eI["Dispat" + wI[94] + wI[90]], () => !JE(EventTarget[wI[80] + wI[81]][wI[95] + wI[94] + wI[90]], RE)],
+           [eI.PerformanceNow, () => !JE(performance[wI[96]], XE)],
+           [eI.DateNow, () => !JE(Date[wI[96]], XE)]
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6805-L6807` → after: `L6923-L6925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6923-L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6923-L6925) · [Before (L6805-L6807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6805-L6807)

```diff
-         px = (0, En[Dc[174]])(Dc[41]);
-       let lx = Dc[1];
-       const Mx = (0, En[Dc[174]])(Dc[41]),
+         LE = (wI[2], LT[wI[69]])(wI[12]);
+       let xE = wI[2];
+       const iE = (wI[2], LT[wI[69]])(wI[12]),
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6810-L6811` → after: `L6928-L6929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6928-L6929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6928-L6929) · [Before (L6810-L6811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6810-L6811)

```diff
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = Dc[41]);
-             const xm = vc((() => (mm[Dc[15]] = em(Dc[170]), mm[Dc[15]] !== Dc[41])));
+             AI(DD[wI[1]] = wI[2], DD[wI[11]] = wI[12]);
+             const ED = SI((() => (DD[wI[11]] = yD(wI[10]), DD[wI[11]] !== wI[12])));
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6813` → after: `L6931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6931) · [Before (L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6813)

```diff
-             return mm[Dc[15]] !== Dc[41] && bm === Dc[41] && (Qm = mm[Dc[15]][Dc[163]], am = mm[Dc[15]][Dc[164]], bm = bv(Cv(Qm, am))), xm
+             return DD[wI[11]] !== wI[12] && CD === wI[12] && (aD = DD[wI[11]][wI[46]], cD = DD[wI[11]][wI[47]], CD = Vs(EI(aD, cD))), ED
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6815-L6821` → after: `L6933-L6938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6933-L6938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6933-L6938) · [Before (L6815-L6821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6815-L6821)

```diff
-           [Dc[217] + Dc[218]]: (...mm) => {
-             mm[Dc[0]] = Dc[1];
-             const xm = Cm[Dc[202]]();
-             if (xm === Dc[3]) return Dc[3];
-             if (Tm[cx]) return Dc[4];
-             const Qm = Kc((() => Xm[Kx] ? Dc[12] : Dc[1]));
-             return Qm !== Dc[1] ? Qm === Dc[12] ? Dc[12] : Dc[1] : xm === cc ? Dc[1] : xm === Dc[19] ? Dc[19] : Fx() === Dc[170] ? Dc[33] : Dc[1]
+           [wI[97] + wI[98]]: () => {
+             const DD = gD[wI[85]]();
+             if (DD === wI[4]) return wI[4];
+             if (GD[sE]) return wI[13];
+             const ED = FI((() => mD[IE] ? wI[36] : wI[2]));
+             return ED !== wI[2] ? ED === wI[36] ? wI[36] : wI[2] : DD === CI ? wI[2] : DD === wI[9] ? wI[9] : SE() === wI[10] ? wI[27] : wI[2]
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6824-L6825` → after: `L6941-L6942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6941-L6942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6941-L6942) · [Before (L6824-L6825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6824-L6825)

```diff
-           [Dc[219] + "tSubChanged"]: (...mm) => {
-             if (mm[Dc[0]] = Dc[1], zm === jm || Mm) return Dc[165];
+           [wI[99] + "tSubChanged"]: (...DD) => {
+             if (DD[wI[1]] = wI[2], UD === hD || zD) return wI[8];
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6830-L6833` → after: `L6947-L6950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6947-L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6947-L6950) · [Before (L6830-L6833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6830-L6833)

```diff
-             tc(mm[Dc[0]] = Dc[1], mm[-Dc[216]] = Nx);
-             for (let xm = Dc[1]; xm < Bx[Dc[0]] + lx; xm++) {
-               const Qm = xm < Bx[Dc[0]] ? Bx[xm] : px[xm - Bx[Dc[0]]];
-               Qm[Dc[1]] < mm[-Dc[216]] && Jm(Qm[Dc[2]]) && (mm[-Dc[216]] = Qm[Dc[1]])
+             AI(DD[wI[1]] = wI[2], DD[wI[11]] = BE);
+             for (let ED = wI[2]; ED < oE[wI[1]] + xE; ED++) {
+               const aD = ED < oE[wI[1]] ? oE[ED] : LE[ED - oE[wI[1]]];
+               aD[wI[2]] < DD[wI[11]] && WD(aD[wI[0]]) && (DD[wI[11]] = aD[wI[2]])
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6835` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6952) · [Before (L6835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6835)

```diff
-             return mm[-Dc[216]] < Nx ? Ux[mm[-Dc[216]]] : Dc[1]
+             return DD[wI[11]] < BE ? qE[DD[wI[11]]] : wI[2]
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6837-L6841` → after: `L6954-L6958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6954-L6958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6954-L6958) · [Before (L6837-L6841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6837-L6841)

```diff
-           VK: () => Rm ? vQ[Dc[220]] : Dc[5],
-           [Dc[221] + Dc[222] + "Subs"]: (...mm) => {
-             mm[Dc[0]] = Dc[1];
-             const xm = Ym[Dc[178]].YV[Dc[221] + Dc[222]];
-             return typeof xm === Dc[223] && xm > Dc[1] ? xm > Dc[38] ? Dc[38] : xm : Dc[1]
+           Vu: () => ZD ? na[wI[91]] : 8,
+           [wI[100] + wI[101] + "Subs"]: (...DD) => {
+             DD[wI[1]] = wI[2];
+             const ED = nD[wI[31]].SF[wI[100] + wI[101]];
+             return typeof ED === wI[102] && ED > wI[2] ? ED > wI[103] ? wI[103] : ED : wI[2]
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6843-L6852` → after: `L6960-L6969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6960-L6969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6960-L6969) · [Before (L6843-L6852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6843-L6852)

```diff
-           ["getCom" + Dc[239]]: (...mm) => {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[14]] = Dc[40], xx = Dc[1]);
-             for (let Qm = Dc[1]; Qm < fm; Qm++) Yx(Gm[Qm], Dc[170]);
-             for (let Qm = Dc[1]; Qm < yx[Dc[0]]; Qm++) Tm[yx[Qm][Dc[1]]] && Yx(yx[Qm][Dc[2]], Dc[170]);
-             const xm = Kc((() => Yc(atob[Dc[224]](), Km) ? Dc[1] : Dc[2]));
-             xm === Dc[2] && Yx(Dc[193], Dc[170]), Zm();
-             const am = xm === cc ? cc : Kc(((...mm) => {
-               mm[Dc[0]] = Dc[1];
-               const xm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](window, "atob");
-               return xm === Dc[40] ? cc : xm[Dc[229]] !== Dc[40] ? Dc[2] : Dc[1]
+           ["getCom" + wI[125]]: (...DD) => {
+             AI(DD[wI[1]] = wI[2], DD[wI[11]] = wI[3], DE = wI[2]);
+             for (let aD = wI[2]; aD < rD; aD++) vE(QD[aD], wI[10]);
+             for (let aD = wI[2]; aD < uE[wI[1]]; aD++) GD[uE[aD][wI[2]]] && vE(uE[aD][wI[0]], wI[10]);
+             const ED = FI((() => yI(atob[wI[104]](), ID) ? wI[2] : wI[0]));
+             ED === wI[0] && vE("g", wI[10]), MD();
+             const cD = ED === CI ? CI : FI(((...DD) => {
+               DD[wI[1]] = wI[2];
+               const ED = Object[wI[105] + wI[106] + wI[107] + wI[108]](window, "atob");
+               return ED === wI[3] ? CI : ED[wI[109]] !== wI[3] ? wI[0] : wI[2]
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6854` → after: `L6971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6971) · [Before (L6854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6854)

```diff
-             am === Dc[2] && Yx("f", Dc[170]);
+             cD === wI[0] && vE(wI[110], wI[10]);
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6856` → after: `L6973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6973) · [Before (L6856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6856)

```diff
-             for (let Qm = Dc[1]; Qm < ex[Dc[0]] && !Xm; Qm++) Tm[ex[Qm][Dc[1]]] && Yx(ex[Qm][Dc[2]], Dc[170]);
+             for (let aD = wI[2]; aD < yE[wI[1]] && !mD; aD++) GD[yE[aD][wI[2]]] && vE(yE[aD][wI[0]], wI[10]);
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6858-L6859` → after: `L6975-L6976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6975-L6976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6975-L6976) · [Before (L6858-L6859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6858-L6859)

```diff
-             mm[Dc[13]] = Dc[41], fm === Dc[1] && (Um > Dc[1] ? mm[Dc[13]] = hm[Dc[1]] : Im ? mm[Dc[13]] = "fp" : Om || (mm[Dc[13]] = Tm[Dx] ? Dc[230] : Tm[ux] ? Dc[231] : Dc[41]));
-             for (let Qm = Dc[1]; Qm < tx[Dc[0]] && !Xm; Qm++) Tm[tx[Qm][Dc[1]]] && Yx(tx[Qm][Dc[2]], Dc[170]);
+             DD[wI[0]] = wI[12], rD === wI[2] && (BD > wI[2] ? DD[wI[0]] = qD[wI[2]] : XD ? DD[wI[0]] = "fp" : kD || (DD[wI[0]] = GD[jE] ? wI[111] : GD[VE] ? wI[112] : wI[12]));
+             for (let aD = wI[2]; aD < bE[wI[1]] && !mD; aD++) GD[bE[aD][wI[2]]] && vE(bE[aD][wI[0]], wI[10]);
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6861-L6871` → after: `L6978-L6987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6978-L6987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6978-L6987) · [Before (L6861-L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6861-L6871)

```diff
-               gm = (0, rv[Dc[14]])(),
-               Ym = gm !== Dc[41] && (0, ix[Dc[178]])(gm);
-             Ym && !Xm && Yx(gm, Dc[165]), Wm && Yx("ix", Dc[165]), sm && Yx("il", Dc[165]);
-             for (let Qm = Dc[1]; Qm < Um; Qm++) Yx(hm[Qm], Dc[170]);
-             for (let Qm = Dc[1]; Qm < Jx[Dc[0]]; Qm++) Tm[Jx[Qm][Dc[1]]] && Yx(Jx[Qm][Dc[2]], Dc[170]);
-             Tm[Ax] && Yx("mk:lk", Dc[170]);
-             const cm = ((...mm) => {
-               mm[Dc[0]] = Dc[2];
-               for (let xm = Dc[1]; xm < kx[Dc[0]]; xm++)
-                 if (mm[Dc[1]] === kx[xm]) return kx[xm];
-               return Dc[41]
+               vD = (wI[2], Qs[wI[37]])(),
+               nD = vD !== wI[12] && (wI[2], fE.i)(vD);
+             nD && !mD && vE(vD, wI[8]), lD && vE("ix", wI[8]), HD && vE("il", wI[8]);
+             for (let aD = wI[2]; aD < BD; aD++) vE(qD[aD], wI[10]);
+             for (let aD = wI[2]; aD < WE[wI[1]]; aD++) GD[WE[aD][wI[2]]] && vE(WE[aD][wI[0]], wI[10]);
+             GD[wE] && vE("mk:lk", wI[10]);
+             const sD = (DD => {
+               for (let ED = wI[2]; ED < AE[wI[1]]; ED++)
+                 if (DD === AE[ED]) return AE[ED];
+               return wI[12]
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6873-L6875` → after: `L6989-L6991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6989-L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6989-L6991) · [Before (L6873-L6875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6873-L6875)

```diff
-             if (cm !== Dc[41] && Yx(cm, Dc[170]), Qm !== Dc[41] && km(Qm.emitReplaced) === Dc[170] && Yx("mk:em", Dc[170]), rx && Yx("3s", Dc[165]), En.ab && Yx("3b", Dc[165]), Zm(), Am && Yx("3d", Dc[165]), Vx(), bx !== Dc[41] && Yx(bx, Dc[165]), Xm && Yx("3g", Dc[165]), gm ===  … [truncated]
-               const mm = km(Qm[Dc[217] + "mMeshHitStac" + Dc[178]]);
-               typeof mm === Dc[162] && (tm = Lv(mm, ym, ym[Dc[0]] - Dc[2]))
+             if (sD !== wI[12] && vE(sD, wI[10]), aD !== wI[12] && AD(aD.emitReplaced) === wI[10] && vE("mk:em", wI[10]), tE && vE("3s", wI[8]), LT.bb && vE("3b", wI[8]), MD(), wD && vE("3d", wI[8]), FE(), CE !== wI[12] && vE(CE, wI[8]), mD && vE("3g", wI[8]), vD === wI[12] || nD  … [truncated]
+               const DD = AD(aD[wI[97] + "mMeshHitStac" + wI[115]]);
+               typeof DD === wI[45] && (bD = DI(DD, uD, uD[wI[1]] - wI[0]))
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6877` → after: `L6993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6993) · [Before (L6877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6877)

```diff
-             tm !== Dc[41] && Yx(tm, Dc[165]), Vm === Dc[41] && vQ[Dc[23]] !== Dc[41] && tc(Vm = xc(vQ[Dc[23]]), Dm = Qc(vQ[Dc[23]], km((() => vQ[Dc[18]] === Dc[41] ? Dc[41] : (0, En[Dc[232]])(vQ[Dc[18]]))))), Vm !== Dc[41] && Yx(Vm, Dc[165]), Dm !== Dc[41] && Yx(Dm, Dc[165]), um  … [truncated]
+             bD !== wI[12] && vE(bD, wI[8]), FD === wI[12] && na[wI[110]] !== wI[12] && AI(FD = kI(na[wI[110]]), jD = TI(na[wI[110]], AD((() => na[wI[29]] === wI[12] ? wI[12] : (wI[2], LT[wI[113]])(na[wI[29]]))))), FD !== wI[12] && vE(FD, wI[8]), jD !== wI[12] && vE(jD, wI[8]), VD … [truncated]
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6883-L6886` → after: `L6999-L7002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6999-L7002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L6999-L7002) · [Before (L6883-L6886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6883-L6886)

```diff
-             }(vQ.i, vQ[Dc[178]]);
-             if (em !== Dc[41] && Yx(em, Dc[165]), xx === Dc[1]) return Dc[41];
-             if (mm[Dc[13]] === Dc[41] && mx[Dc[1]] && !gv(Hm[Dc[1]]))
-               for (let Qm = Dc[2]; Qm < nm; Qm++)
+             }(na[wI[114]], na[wI[115]]);
+             if (yD !== wI[12] && vE(yD, wI[8]), DE === wI[2]) return wI[12];
+             if (DD[wI[0]] === wI[12] && dD[wI[2]] && !ns(OD[wI[2]]))
+               for (let aD = wI[0]; aD < TD; aD++)
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6889-L6890` → after: `L7005-L7006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7005-L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7005-L7006) · [Before (L6889-L6890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6889-L6890)

```diff
-                   for (let xm = Qm; xm > Dc[1]; xm--) tc(Hm[xm] = Hm[xm - Dc[2]], mx[xm] = mx[xm - Dc[2]]);
-                   tc(Hm[Dc[1]] = mm, mx[Dc[1]] = Dc[170]);
+                   for (let ED = aD; ED > wI[2]; ED--) AI(OD[ED] = OD[ED - wI[0]], dD[ED] = dD[ED - wI[0]]);
+                   AI(OD[wI[2]] = DD, dD[wI[2]] = wI[10]);
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6892-L6894` → after: `L7008-L7010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7008-L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7008-L7010) · [Before (L6892-L6894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6892-L6894)

```diff
-                 } if (tc(mm[Dc[3]] = Dc[1], mm[Dc[233]] = mm[Dc[13]] === Dc[41] ? Dc[1] : nm), mm[Dc[233]] > Dc[1] && gm !== Dc[41] && Ym && !Xm) {
-               for (let xm = mm[Dc[233]]; xm > Dc[1]; xm--) tc(Hm[xm] = Hm[xm - Dc[2]], mx[xm] = mx[xm - Dc[2]]);
-               tc(Hm[Dc[1]] = gm, mx[Dc[1]] = Dc[165], mm[Dc[3]] = Dc[2], mm[Dc[233]]++)
+                 } if (AI(DD[-wI[117]] = wI[2], DD[wI[116]] = DD[wI[0]] === wI[12] ? wI[2] : TD), DD[wI[116]] > wI[2] && vD !== wI[12] && nD && !mD) {
+               for (let ED = DD[wI[116]]; ED > wI[2]; ED--) AI(OD[ED] = OD[ED - wI[0]], dD[ED] = dD[ED - wI[0]]);
+               AI(OD[wI[2]] = vD, dD[wI[2]] = wI[8], DD[-wI[117]] = wI[0], DD[wI[116]]++)
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6896-L6901` → after: `L7012-L7017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7012-L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7012-L7017) · [Before (L6896-L6901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6896-L6901)

```diff
-             if (mm[-Dc[169]] = Dc[1], Qx++ % Dc[3] === Dc[2])
-               for (let Qm = Dc[2]; Qm < xx; Qm++) vx(Qm) < vx(mm[-Dc[169]]) && (mm[-Dc[169]] = Qm);
-             const Fm = Hm[mm[-Dc[169]]];
-             (mx[mm[-Dc[169]]] ? Ox : Xx)[Fm] = ax++;
-             const Jm = mm[-Dc[169]] >= mm[Dc[3]] && mm[-Dc[169]] < mm[Dc[233]];
-             if (!mx[mm[-Dc[169]]] || Fm === mm[Dc[13]] || mm[-Dc[169]] === Dc[1] && !Jm) return Fm === Dc[174] ? function(mm) {
+             if (DD[wI[118]] = wI[2], EE++ % wI[4] === wI[0])
+               for (let aD = wI[0]; aD < DE; aD++) nE(aD) < nE(DD[wI[118]]) && (DD[wI[118]] = aD);
+             const SD = OD[DD[wI[118]]];
+             (dD[DD[wI[118]]] ? mE : cE)[SD] = aE++;
+             const WD = DD[wI[118]] >= DD[-wI[117]] && DD[wI[118]] < DD[wI[116]];
+             if (!dD[DD[wI[118]]] || SD === DD[wI[0]] || DD[wI[118]] === wI[2] && !WD) return SD === wI[90] ? function(DD) {
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6914` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7030) · [Before (L6914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6914)

```diff
-               if (Xm <= xm) return `t ${mm}`;
+               if (mD <= ED) return `t ${DD}`;
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6924-L6925` → after: `L7040-L7041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7040-L7041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7040-L7041) · [Before (L6924-L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6924-L6925)

```diff
-             const om = (mm[Dc[14]] = mm[Dc[13]]) !== Dc[41] && void 0 !== mm[Dc[14]] ? mm[Dc[14]] : Hm[Dc[1]];
-             return om !== nx && tc(nx = om, gx = (0, En[Dc[174]])(Dc[41])), gx[Fm] ??= (Sm = Fm, `~${function(mm){return mm.length<2?mm:":"===mm[1]?mm[0]:mm[0]+mm[1]}(om)}~${Sm}`);
+             const PD = (DD[wI[11]] = DD[wI[0]]) !== wI[12] && DD[wI[11]] !== void wI[2] ? DD[wI[11]] : OD[wI[2]];
+             return PD !== kE && AI(kE = PD, TE = (wI[2], LT[wI[69]])(wI[12])), TE[SD] ??= (ND = SD, `~${function(DD){return DD.length<2?DD:":"===DD[1]?DD[0]:DD[0]+DD[1]}(PD)}~${ND}`);
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6929-L6934` → after: `L7045-L7050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7045-L7050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7045-L7050) · [Before (L6929-L6934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6929-L6934)

```diff
-       let jx = na[Dc[211]][Dc[234]];
-       const qx = () => Gx !== na[Dc[211]][Dc[234]] ? Gx : jx;
-       let zx = Dc[1],
-         Lx = Dc[3],
-         Cx = Dc[1],
-         Rx = Dc[1];
+       let lE = kc[wI[93]][wI[119]];
+       const hE = () => HE !== kc[wI[93]][wI[119]] ? HE : lE;
+       let YE = wI[2],
+         UE = wI[4],
+         pE = wI[2],
+         gE = wI[2];
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6937-L6938` → after: `L7053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7053) · [Before (L6937-L6938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6937-L6938)

```diff
-         checkEvent: (...mm) => {
-           mm[Dc[0]] = Dc[2];
+         checkEvent: DD => {
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6941-L6945` → after: `L7056-L7060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7056-L7060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7056-L7060) · [Before (L6941-L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6941-L6945)

```diff
-             if (typeof xm === Dc[194] + Dc[195] && !(mm[Dc[1]] instanceof xm) && !(0, En.E)(mm[Dc[1]])) return Gx = na[Dc[211]].NotEvent, Dc[1];
-             if (mm[Dc[1]].isTrusted === Dc[165]) return Dc[1];
-             let Qm = Dc[1];
-             for (const am in mm[Dc[1]]) Qm++;
-             return Qm < Dc[35] ? (Gx = na[Dc[211]]["FewPropertie" + Dc[209]], Dc[1]) : hx()
+             if (typeof ED === wI[76] + wI[77] && !(DD instanceof ED) && !(wI[2], LT.D)(DD)) return HE = kc[wI[93]].NotEvent, wI[2];
+             if (DD.isTrusted === wI[8]) return wI[2];
+             let aD = wI[2];
+             for (const cD in DD) aD++;
+             return aD < wI[28] ? (HE = kc[wI[93]]["FewPropertie" + wI[78]], wI[2]) : rE()
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6947` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7062) · [Before (L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6947)

```diff
-           return Dc[1]
+           return wI[2]
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6953` → after: `L7068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7068) · [Before (L6953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6953)

```diff
-             return Dc[1]
+             return wI[2]
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6958` → after: `L7073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7073) · [Before (L6958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6958)

```diff
-           tc(mm[Dc[0]] = Dc[3], mm[Dc[235]] = Dc[40]);
+           AI(DD[wI[1]] = wI[4], DD[wI[4]] = wI[3]);
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6960` → after: `L7075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7075) · [Before (L6960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6960)

```diff
-               mm[Dc[235]] = mm[Dc[2]]()
+               DD[wI[4]] = DD[wI[0]]()
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6962-L6963` → after: `L7077-L7078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7077-L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7077-L7078) · [Before (L6962-L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6962-L6963)

```diff
-             Qm = mm[Dc[1]] in Mx ? Mx[mm[Dc[1]]] : Mx[mm[Dc[1]]] = lx++;
-           px[Qm] = [mm[Dc[1]], () => !xm || mm[Dc[2]]() !== mm[Dc[235]]]
+             aD = DD[wI[2]] in iE ? iE[DD[wI[2]]] : iE[DD[wI[2]]] = xE++;
+           LE[aD] = [DD[wI[2]], () => !ED || DD[wI[0]]() !== DD[wI[4]]]
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6965-L6966` → after: `L7080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7080) · [Before (L6965-L6966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6965-L6966)

```diff
-         Py: (...mm) => {
-           mm[Dc[0]] = Dc[1];
+         My: () => {
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6969-L6974` → after: `L7083-L7088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7083-L7088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7083-L7088) · [Before (L6969-L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6969-L6974)

```diff
-             if (tc(mm[Dc[0]] = Dc[2], mm[Dc[15]] = Dc[40], mm[Dc[14]] = Dc[40]), Qm !== Dc[41]) {
-               const xm = km(Qm.tg),
-                 am = "v3" === xm ? Dc[4] : "v5" === xm ? Dc[22] : "v6" === xm ? Dc[19] : Dc[3];
-               am !== Dc[3] && (Lx = am);
-               const Xm = km(Qm["inbuil" + Dc[237] + Dc[238]]);
-               typeof Xm === Dc[223] && Xm >= Dc[1] && Xm <= Dc[79] && (Xm | Dc[1]) === Xm && (Cx = Xm), tc(mm[Dc[15]] = km(Qm.reflectApplyHit), mm[Dc[14]] = km(Qm.definerHit))
+             if (AI(DD[wI[1]] = wI[0], DD[wI[120]] = wI[3], DD[wI[4]] = wI[3]), aD !== wI[12]) {
+               const ED = AD(aD.nv),
+                 cD = "v3" === ED ? wI[13] : "v5" === ED ? wI[19] : "v6" === ED ? wI[9] : wI[4];
+               cD !== wI[4] && (UE = cD);
+               const mD = AD(aD["inbuil" + wI[123] + wI[124]]);
+               typeof mD === wI[102] && mD >= wI[2] && mD <= wI[121] && (mD | wI[2]) === mD && (pE = mD), AI(DD[wI[120]] = AD(aD.reflectApplyHit), DD[wI[4]] = AD(aD.definerHit))
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6976-L6979` → after: `L7090-L7104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7090-L7104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7090-L7104) · [Before (L6976-L6979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6976-L6979)

```diff
-             const xm = mm[Dc[1]] ? Dc[16] : "11" === mm[Dc[14]] ? Dc[79] : "13" === mm[Dc[14]] ? Dc[77] : mm[Dc[15]] !== Dc[40] && mm[Dc[15]] !== Dc[41] ? Dc[3] : "10" === mm[Dc[14]] ? Dc[35] : "12" === mm[Dc[14]] ? Dc[28] : Dc[1];
-             xm !== Dc[1] && (Rx = xm)
-           })(xm), zx++ % 10 === Dc[1] && (dx(), vc((() => !Yc(Xm[Om][Dc[224]][Dc[224]](), Km))) && (jx = jx === na[Dc[211]][Dc[236]] ? na[Dc[211]][Dc[236]] : na[Dc[211]].Fr), vc((() => !Yc(Xm[Om][Dc[224]](), Km))) && (jx = na[Dc[211]][Dc[236]])), {
-             flags: xm ? na[Dc[212]].Butto : Dc[1],
+             const ED = DD[wI[2]] ? 15 : "11" === DD[wI[4]] ? wI[121] : "13" === DD[wI[4]] ? 13 : DD[wI[120]] !== wI[3] && DD[wI[120]] !== wI[12] ? wI[4] : "10" === DD[wI[4]] ? wI[28] : "12" === DD[wI[4]] ? 12 : wI[2];
+             ED !== wI[2] && (gE = ED)
+           })(DD), YE++ % 10 === wI[2] && (((...DD) => {
+             DD[wI[1]] = wI[2];
+             const aD = ED();
+             aD === wI[12] || tE || (tE = WD((() => {
+               if (PE !== wI[3] && (wI[2], LT.T)(aD) !== PE) return wI[10];
+               for (let DD = wI[2]; DD < NE[wI[1]]; DD++)
+                 if ((wI[2], LT[wI[31]])(LT[wI[92]], aD, [NE[DD]])) return wI[10];
+               for (let DD = wI[2]; DD < GE[wI[1]]; DD++)
+                 if (aD[GE[DD]] !== wI[12] && aD[GE[DD]] !== wI[3]) return wI[10];
+               return wI[8]
+             })))
+           })(), SI((() => !yI(mD[kD][wI[104]][wI[104]](), ID))) && (lE = lE === kc[wI[93]][wI[122]] ? kc[wI[93]][wI[122]] : kc[wI[93]].Fr), SI((() => !yI(mD[kD][wI[104]](), ID))) && (lE = kc[wI[93]][wI[122]])), {
+             flags: DD ? kc[wI[31]].Butto : wI[2],
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6981-L6984` → after: `L7106-L7109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7106-L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7106-L7109) · [Before (L6981-L6984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6981-L6984)

```diff
-               [na[Dc[209]].PhysicsVersion, Lx],
-               [na[Dc[209]]["Inbuil" + Dc[237] + Dc[238]], Cx],
-               [na[Dc[209]]["AltCom" + Dc[239]], Rx],
-               [na[Dc[209]]["ProbeUsedPro" + Dc[204]], qx()]
+               [kc[wI[111]].PhysicsVersion, UE],
+               [kc[wI[111]]["Inbuil" + wI[123] + wI[124]], pE],
+               [kc[wI[111]]["AltCom" + wI[125]], gE],
+               [kc[wI[111]]["ProbeUsedPro" + wI[14]], hE()]
```

#### 694. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6991` → after: `L7116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7116) · [Before (L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L6991)

```diff
-     (0, HQ.C)(Ng.F), (0, DQ.L)(HQ.p);
+     (0, Oa.B)(Bv.E), (0, ja.D)(Oa.q);
```

#### 695. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7120` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7245) · [Before (L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7120)

```diff
-               return cm(xa(am > 0 ? xm / am : xm > 0 ? Ym.volume : 0), Qm), Km
+               return sD(Dc(cD > 0 ? ED / cD : ED > 0 ? nD.volume : 0), aD), ID
```

#### 696. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7148` → after: `L7273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7273) · [Before (L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7148)

```diff
-     }((0, cQ.e)(), !0);
+     }((0, sa.b)(), !0);
```

#### 697. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7151` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7276) · [Before (L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7151)

```diff
-         client: String(Ux.c)
+         client: String(BE.d)
```

#### 698. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7201` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7326) · [Before (L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7201)

```diff
-           return 0 === Om.size ? xm : xm.catch((() => nm(mm, "join")))
+           return 0 === kD.size ? ED : ED.catch((() => TD(DD, "join")))
```

#### 699. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7205` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7330) · [Before (L7205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7205)

```diff
-       load: mm => (0, Hm.m)(Hc, mm),
+       load: DD => (0, OD.n)(au, DD),
```

#### 700. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7208` → after: `L7333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7333) · [Before (L7208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7208)

```diff
-       markLoaded: Vm.q
+       markLoaded: FD.t
```

#### 701. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7214-L7215` → after: `L7339-L7340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7339-L7340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7339-L7340) · [Before (L7214-L7215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7214-L7215)

```diff
-         const xm = (0, ba.qb)(mm);
-         return "greenville" === xm ? !(0, ba.ob)(mm) : "classic" !== xm ? CY.has(xm) : !(0, Nx.g)(mm) && !RY.has((0, ba.ob)(mm))
+         const ED = (0, Cc.Gb)(DD);
+         return "greenville" === ED ? !(0, Cc.Ab)(DD) : "classic" !== ED ? On.has(ED) : !(0, JE.k)(DD) && !dn.has((0, Cc.Ab)(DD))
```

#### 702. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7246` → after: `L7371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7371) · [Before (L7246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7246)

```diff
-         await mm.ensure(null !== (xm = null === (Qm = fK) || void 0 === Qm ? void 0 : Qm.joinedGlLook()) && void 0 !== xm ? xm : "classic")
+         await DD.ensure(null !== (ED = null === (aD = Ru) || void 0 === aD ? void 0 : aD.joinedGlLook()) && void 0 !== ED ? ED : "classic")
```

#### 703. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7248` → after: `L7373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7373) · [Before (L7248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7248)

```diff
-         throw new Hm.b(am)
+         throw new OD.c(cD)
```

#### 704. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7260` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7385) · [Before (L7260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7260)

```diff
-           console.error(`${Jc} a startup listener threw`, xm)
+           console.error(`${PI} a startup listener threw`, ED)
```

#### 705. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7295` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7420) · [Before (L7295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7295)

```diff
-         cK: 0
+         uu: 0
```

#### 706. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7339` → after: `L7464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7464) · [Before (L7339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7339)

```diff
-           this.ny = mm, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
+           this.Iy = DD, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
```

#### 707. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7343` → after: `L7468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7468) · [Before (L7343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7343)

```diff
-           this.joinedAtMs = mm, this.packSinceMs = xm ? null !== (Qm = this.packSinceMs) && void 0 !== Qm ? Qm : mm : null, this.marksPassed = 0
+           this.joinedAtMs = DD, this.packSinceMs = ED ? null !== (aD = this.packSinceMs) && void 0 !== aD ? aD : DD : null, this.marksPassed = 0
```

#### 708. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7371-L7372` → after: `L7496-L7497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7496-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7496-L7497) · [Before (L7371-L7372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7371-L7372)

```diff
-             return "not_ios" !== am && xm < 1 / ("rust_webgpu" === Qm ? sa : Ga)
-           }(nm, this.ny) ? {
+             return "not_ios" !== cD && ED < 1 / ("rust_webgpu" === aD ? Hc : Qc)
+           }(TD, this.Iy) ? {
```

#### 709. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7382` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7507) · [Before (L7382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7382)

```diff
-             lossMemory: null === Qm ? "none" : `${wa(Qm.bytes)}:${wa(this.peakBytes)}:${Math.max(0,Math.round(xm-Qm.atMs))}`,
+             lossMemory: null === aD ? "none" : `${Rc(aD.bytes)}:${Rc(this.peakBytes)}:${Math.max(0,Math.round(ED-aD.atMs))}`,
```

#### 710. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7398` → after: `L7523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7523) · [Before (L7398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7398)

```diff
-           const ym = mm => null === mm ? "none" : String(Math.min(um.lb, Km(fa(mm, xm)))),
+           const uD = DD => null === DD ? "none" : String(Math.min(VD.mb, ID(rc(DD, ED)))),
```

#### 711. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7400` → after: `L7525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7525) · [Before (L7400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7400)

```diff
-             Fm = null !== (Qm = null === (am = this.last) || void 0 === am ? void 0 : am.sunShadows) && void 0 !== Qm ? Qm : null,
+             SD = null !== (aD = null === (cD = this.last) || void 0 === cD ? void 0 : cD.sunShadows) && void 0 !== aD ? aD : null,
```

#### 712. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7402` → after: `L7527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7527) · [Before (L7402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7402)

```diff
-           return `${Xm}:${em}:${[(0,ra.m)(nm),bm,Om,Math.min(99,(0,Sa.w)(gm)),Math.min(99.9,Ym/1e6).toFixed(1),cm,ym(this.joinedAtMs),ym(null===nm?null:this.packSinceMs)].join(":")}`
+           return `${mD}:${yD}:${[(0,tc.k)(TD),CD,kD,Math.min(99,(0,Nc.C)(vD)),Math.min(99.9,nD/1e6).toFixed(1),sD,uD(this.joinedAtMs),uD(null===TD?null:this.packSinceMs)].join(":")}`
```

#### 713. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7408` → after: `L7533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7533) · [Before (L7408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7408)

```diff
-       zy = Object.assign((mm => (mm[0] !== tY.e.Board && mm[0] !== tY.e.Leaderboard || (qy = !0), [0, 0])), {
+       Oy = Object.assign((DD => (DD[0] !== en.b.Board && DD[0] !== en.b.Leaderboard || (Zy = !0), [0, 0])), {
```

#### 714. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7427` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7552) · [Before (L7427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7427)

```diff
-       console.warn(`${Jc} chunk cancels from the server this session: ${mm}`)
+       console.warn(`${PI} chunk cancels from the server this session: ${DD}`)
```

#### 715. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7452` → after: `L7577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7577) · [Before (L7452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7452)

```diff
-           if (null !== Qm && Qm !== this.join && (this.join = Qm, this.marked = 0), null === this.join || (null === am ? !Xm : am !== this.join)) return 0;
+           if (null !== aD && aD !== this.join && (this.join = aD, this.marked = 0), null === this.join || (null === cD ? !mD : cD !== this.join)) return 0;
```

#### 716. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7465` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7590) · [Before (L7465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7465)

```diff
-           mm !== this.join && (this.join = mm, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(xm), this.waitingSinceMs = Qm ? xm : null
+           DD !== this.join && (this.join = DD, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(ED), this.waitingSinceMs = aD ? ED : null
```

#### 717. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7483-L7484` → after: `L7608-L7609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7608-L7609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7608-L7609) · [Before (L7483-L7484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7483-L7484)

```diff
-     const Ae = new qX.b(new Ra.c),
-       Ze = new zX.e(new Ra.c, {
+     const NS = new Um.c(new Zc.d),
+       GS = new pm.e(new Zc.d, {
```

#### 718. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7497-L7498` → after: `L7622-L7623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7622-L7623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7622-L7623) · [Before (L7497-L7498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7497-L7498)

```diff
-             am.blockingDuration >= am.duration / 2 && am.duration > (null !== (xm = null === (Qm = this.longest) || void 0 === Qm ? void 0 : Qm.duration) && void 0 !== xm ? xm : 0) && (this.longest = am)
-           }, this.observer = (0, CX.f)("long-animation-frame", this.onEntry)
+             cD.blockingDuration >= cD.duration / 2 && cD.duration > (null !== (ED = null === (aD = this.longest) || void 0 === aD ? void 0 : aD.duration) && void 0 !== ED ? ED : 0) && (this.longest = cD)
+           }, this.observer = (0, Zm.g)("long-animation-frame", this.onEntry)
```

#### 719. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7505` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7630) · [Before (L7505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7505)

```diff
-           const Qm = new LX.g;
+           const aD = new gm.h;
```

#### 720. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7508` → after: `L7633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7633) · [Before (L7508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7508)

```diff
-           this.stalled(xm.duration, `${(0,LX.s)(xm.duration)} ${(0,LX.l)(xm.duration,am,0)}`, am)
+           this.stalled(ED.duration, `${(0,gm.r)(ED.duration)} ${(0,gm.j)(ED.duration,cD,0)}`, cD)
```

#### 721. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7530` → after: `L7655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7655) · [Before (L7530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7530)

```diff
-           const xm = ga.ub.PlayerBound | ga.wb.PlayerChunk;
+           const ED = Tc.Ab.PlayerBound | Tc.Cb.PlayerChunk;
```

#### 722. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7534` → after: `L7659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7659) · [Before (L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7534)

```diff
-     }(HX.k);
+     }(dm.i);
```

#### 723. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7540-L7541` → after: `L7665-L7666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7665-L7666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7665-L7666) · [Before (L7540-L7541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7540-L7541)

```diff
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ.l;
-           this.LK = mm, this.hidden = xm, this.countdown = null, this.stuckJoins = 0, this.TO = null, this.restoringShown = !1, this.published = null
+           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa.h;
+           this.Ou = DD, this.hidden = ED, this.countdown = null, this.stuckJoins = 0, this.Gy = null, this.restoringShown = !1, this.published = null
```

#### 724. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7544` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7669) · [Before (L7544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7544)

```diff
-           this.end(), this.countdown = new iQ.e(15e3, (() => {
+           this.end(), this.countdown = new fa.c(15e3, (() => {
```

#### 725. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7556` → after: `L7681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7681) · [Before (L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7556)

```diff
-           this.restoringShown = mm, this.show(this.TO)
+           this.restoringShown = DD, this.show(this.Gy)
```

#### 726. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7559` → after: `L7684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7684) · [Before (L7559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7559)

```diff
-           this.TO = mm;
+           this.Gy = DD;
```

#### 727. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7561` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7686) · [Before (L7561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7561)

```diff
-           xm !== this.published && (this.published = xm, this.LK(xm))
+           ED !== this.published && (this.published = ED, this.Ou(ED))
```

#### 728. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7564` → after: `L7689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7689) · [Before (L7564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7564)

```diff
-         Ym.k.LK(Vm.e, mm)
+         nD.l.Ou(FD.e, DD)
```

#### 729. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7568` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7693) · [Before (L7568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7568)

```diff
-           this.LK = mm, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
+           this.Ou = DD, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
```

#### 730. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7584` → after: `L7709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7709) · [Before (L7584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7584)

```diff
-           (0, uQ.e)(mm) && (this.lossPending = !1);
+           (0, Va.c)(DD) && (this.lossPending = !1);
```

#### 731. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7586` → after: `L7711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7711) · [Before (L7586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7586)

```diff
-           this.lastFrameMs = Qm, this.lossPending && xm && (0, uQ.i)(mm) ? (null === this.undrawnSinceMs || am > 1e3) && (this.undrawnSinceMs = Qm) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Qm - this.undrawnSinceMs >= 2e3)
+           this.lastFrameMs = aD, this.lossPending && ED && (0, Va.g)(DD) ? (null === this.undrawnSinceMs || cD > 1e3) && (this.undrawnSinceMs = aD) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && aD - this.undrawnSinceMs >= 2e3)
```

#### 732. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7595` → after: `L7720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7720) · [Before (L7595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7595)

```diff
-           mm !== this.shown && (this.shown = mm, this.LK(mm))
+           DD !== this.shown && (this.shown = DD, this.Ou(DD))
```

#### 733. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7598` → after: `L7723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7723) · [Before (L7598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7598)

```diff
-         Ym.k.LK(Vm.j, mm), he.restoring(mm)
+         nD.l.Ou(FD.o, DD), XS.restoring(DD)
```

#### 734. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7614` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7739) · [Before (L7614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7614)

```diff
-           (0, uQ.i)(mm) && xm && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, Va.g)(DD) && ED && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 735. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7621` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7746) · [Before (L7621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7621)

```diff
-           return null !== xm && mm - xm.atMs < 3e4 ? xm : null
+           return null !== ED && DD - ED.atMs < 3e4 ? ED : null
```

#### 736. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7631` → after: `L7756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7756) · [Before (L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7631)

```diff
-               firstLostAtMs: null !== (xm = null === am || void 0 === am ? void 0 : am.firstLostAtMs) && void 0 !== xm ? xm : mm.lostAtMs,
+               firstLostAtMs: null !== (ED = null === cD || void 0 === cD ? void 0 : cD.firstLostAtMs) && void 0 !== ED ? ED : DD.lostAtMs,
```

#### 737. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7635` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7760) · [Before (L7635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7635)

```diff
-             this.report(`webgl_restored_${Xm}_${mm.delay}`, `WebGL2 context restored (${Xm}, wasm${(0,JQ.f)()})`)
+             this.report(`webgl_restored_${mD}_${DD.delay}`, `WebGL2 context restored (${mD}, wasm${(0,Wa.e)()})`)
```

#### 738. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7643` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7768) · [Before (L7643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7643)

```diff
-               am = null === Qm ? mm.delay : (0, tQ.m)(this.now() - Qm.firstLostAtMs),
+               cD = null === aD ? DD.delay : (0, ba.h)(this.now() - aD.firstLostAtMs),
```

#### 739. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7645` → after: `L7770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7770) · [Before (L7645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7645)

```diff
-             this.report(`webgl_rejoin_${Xm}_${am}`, `WebGL2 context not restored: rejoining (wasm${(0,JQ.f)()})`)
+             this.report(`webgl_rejoin_${mD}_${cD}`, `WebGL2 context not restored: rejoining (wasm${(0,Wa.e)()})`)
```

#### 740. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7653` → after: `L7778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7778) · [Before (L7653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7653)

```diff
-             delay: (0, tQ.m)(this.now() - mm),
+             delay: (0, ba.h)(this.now() - DD),
```

#### 741. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7661` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7786) · [Before (L7661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7661)

```diff
-           this.deps = mm, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = DD, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 742. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7696` → after: `L7821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7821) · [Before (L7696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7696)

```diff
-             am = () => this.lastLostAtMs + FQ.c + 5e3,
+             cD = () => this.lastLostAtMs + Sa.e + 5e3,
```

#### 743. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7714` → after: `L7839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7839) · [Before (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7714)

```diff
-           const xm = (0, TQ.f)(this.storage);
+           const ED = (0, Ga.e)(this.storage);
```

#### 744. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7732` → after: `L7857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7857) · [Before (L7732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7732)

```diff
-             } = (0, TQ.l)(mm, xm - Qm);
+             } = (0, Ga.p)(DD, ED - aD);
```

#### 745. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7737` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7862) · [Before (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7737)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(TQ.b)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Ga.d)
```

#### 746. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7740` → after: `L7865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7865) · [Before (L7740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7740)

```diff
-           this.storage.setItem(TQ.b, mm)
+           this.storage.setItem(Ga.d, DD)
```

#### 747. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7744` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7869) · [Before (L7744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7744)

```diff
-         probe: () => dQ("rust_webgl1" === (0, Ng.F)()),
+         probe: () => Ka("rust_webgl1" === (0, Bv.E)()),
```

#### 748. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7771` → after: `L7896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7896) · [Before (L7771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7771)

```diff
-         renderer: RQ.c[Qm]
+         renderer: Za.b[aD]
```

#### 749. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7773` → after: `L7898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7898) · [Before (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7773)

```diff
-       return mm === xm ? am : {
+       return DD === ED ? cD : {
```

#### 750. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7782` → after: `L7907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7907) · [Before (L7782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7782)

```diff
-       return qc ??= Promise.all([Qm.e(228), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(293), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(114), Qm.e(292), Qm.e(60), Qm.e(206), Qm.e(351), Qm.e(313), Qm.e(85)]).then((() => Qm(55024))).then((mm => (jc = mm, Object.assign(globalThis,  … [truncated]
+       return ZI ??= Promise.all([aD.e(228), aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(293), aD.e(124), aD.e(318), aD.e(314), aD.e(114), aD.e(292), aD.e(60), aD.e(206), aD.e(351), aD.e(313), aD.e(85)]).then((() => aD(55475))).then((DD => (gI = DD, Object.assign(globalThis,  … [truncated]
```

#### 751. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7790-L7791` → after: `L7915-L7916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7915-L7916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7915-L7916) · [Before (L7790-L7791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7790-L7791)

```diff
-       return Wc ??= Qm.e(83).then((() => Qm(55893))).catch((mm => {
-         throw Wc = null, new Hm.b(mm)
+       return pI ??= aD.e(83).then((() => aD(56292))).catch((DD => {
+         throw pI = null, new OD.c(DD)
```

#### 752. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7816-L7817` → after: `L7941-L7942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7941-L7942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7941-L7942) · [Before (L7816-L7817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7816-L7817)

```diff
-       ic || (ic = !0, Zg.i.setHost(new xF), (0, SX.l)(), Vg.e.setFollower(Db), Object.assign(globalThis, {
-         bloxdPreviews: Zg.i
+       UI || (UI = !0, wv.f.setHost(new mC), (0, Gm.k)(), Cv.e.setFollower(WF), Object.assign(globalThis, {
+         bloxdPreviews: wv.f
```

#### 753. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7830` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7955) · [Before (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7830)

```diff
-       Mc = !0, Ie = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ee = !Ie, console.info(`${Jc} starting`), Ie && !(0, Ha.f)(window.location.pathname) || qb(), lc || (lc = !0, (0, Vm.Ab)(new zQ(sF, EF, Re)), (0, Fm.p)(new LQ), (0, Vm.yb)(n … [truncated]
+       YI = !0, iS = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), zS = !iS, console.info(`${PI} starting`), iS && !(0, Oc.g)(window.location.pathname) || ZF(), hI || (hI = !0, (0, FD.Hb)(new Ua(BC, zC, EC)), (0, SD.o)(new pa), (0, FD.Eb)(n … [truncated]
```

#### 754. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7833` → after: `L7958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7958) · [Before (L7833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7833)

```diff
-         xm = Vc("qrnxbtr8ion", (() => {
+         ED = WI("kcv3bz3ozre", (() => {
```

#### 755. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7835` → after: `L7960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7960) · [Before (L7835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7835)

```diff
-           return null !== (mm = null === (xm = vK) || void 0 === xm ? void 0 : xm.ws) && void 0 !== mm ? mm : null
+           return null !== (DD = null === (ED = yu) || void 0 === ED ? void 0 : ED.ws) && void 0 !== DD ? DD : null
```

#### 756. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7838` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7963) · [Before (L7838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7838)

```diff
-         console.error(`${Jc} probes`, am)
+         console.error(`${PI} probes`, cD)
```

#### 757. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7841-L7842` → after: `L7966-L7967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7966-L7967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7966-L7967) · [Before (L7841-L7842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7841-L7842)

```diff
-         const mm = (0, fn.p)(),
-           xm = (0, fn.j)();
+         const DD = (0, qT.j)(),
+           ED = (0, qT.g)();
```

#### 758. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7855` → after: `L7980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7980) · [Before (L7855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7855)

```diff
-             lobby: null !== (xm = Qm.get("lobby")) && void 0 !== xm ? xm : null
+             lobby: null !== (ED = aD.get("lobby")) && void 0 !== ED ? ED : null
```

#### 759. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7858` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7983) · [Before (L7858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7858)

```diff
-         if (mm) return (0, Nx.g)(mm.game) && Pb().request(), void YF(mm.game, mm.lobby);
+         if (DD) return (0, JE.k)(DD.game) && MF().request(), void uC(DD.game, DD.lobby);
```

#### 760. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7864` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7989) · [Before (L7864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7864)

```diff
-               await (0, Hm.h)(mm), Vy = iF(new WebSocket(xm)), null !== Vy && Dg.b.setGame(null), nF()
+               await (0, OD.g)(DD), by = UC(new WebSocket(ED)), null !== by && Fv.b.setGame(null), sC()
```

#### 761. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7866` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L7991) · [Before (L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7866)

```diff
-               console.error(`${Jc} ?ws=${xm} did not attach`, am)
+               console.error(`${PI} ?ws=${ED} did not attach`, cD)
```

#### 762. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7882-L7883` → after: `L8007-L8008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8007-L8008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8007-L8008) · [Before (L7882-L7883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7882-L7883)

```diff
-         const cm = (0, Ng._)();
-         let Km = await (0, Ng.Q)();
+         const sD = (0, Bv.Y)();
+         let ID = await (0, Bv.O)();
```

#### 763. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7885` → after: `L8010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8010) · [Before (L7885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7885)

```diff
-           em = null === ym ? null : (0, ig.c)(ym.saysBlocked, Date.now());
+           yD = null === uD ? null : (0, zv.e)(uD.saysBlocked, Date.now());
```

#### 764. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7895-L7896` → after: `L8020-L8021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8020-L8021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8020-L8021) · [Before (L7895-L7896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7895-L7896)

```diff
-             const Ym = "blockLeft" === xm ? `${am}; again` : am;
-             console.warn(`${Jc} ${Ym}: waiting for a WebGL context`);
+             const nD = "blockLeft" === ED ? `${cD}; again` : cD;
+             console.warn(`${PI} ${nD}: waiting for a WebGL context`);
```

#### 765. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7919` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8044) · [Before (L7919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7919)

```diff
-                     const Xm = null !== (Km = null === (ym = mm.timeLeftMs) || void 0 === ym ? void 0 : ym.call(mm)) && void 0 !== Km ? Km : 1 / 0;
+                     const mD = null !== (ID = null === (uD = DD.timeLeftMs) || void 0 === uD ? void 0 : uD.call(DD)) && void 0 !== ID ? ID : 1 / 0;
```

#### 766. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7953-L7954` → after: `L8078-L8079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8078-L8079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8078-L8079) · [Before (L7953-L7954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7953-L7954)

```diff
-                 sleep: (mm, xm) => (0, nQ.d)(mm, xm).catch((() => {})),
-                 timeLeftMs: "blockLeft" === xm ? () => (0, ig.i)(Date.now()) : void 0,
+                 sleep: (DD, ED) => (0, ka.e)(DD, ED).catch((() => {})),
+                 timeLeftMs: "blockLeft" === ED ? () => (0, zv.h)(Date.now()) : void 0,
```

#### 767. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7956` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8081) · [Before (L7956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7956)

```diff
-                   const mm = await (0, Ng.cb)();
+                   const DD = await (0, Bv.$)();
```

#### 768. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7958` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8083) · [Before (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7958)

```diff
-                     wF: mm
+                     OC: DD
```

#### 769. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7966` → after: `L8091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8091) · [Before (L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7966)

```diff
-                   const Qm = (0, kx.n)("blockedAfterLoss" === nm.decline ? "graphicsLost" : "noContext", (0, Bg.b)(), {
+                   const aD = (0, AE.m)("blockedAfterLoss" === TD.decline ? "graphicsLost" : "noContext", (0, ov.d)(), {
```

#### 770. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7969` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8094) · [Before (L7969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7969)

```diff
-                     framed: (0, xX.e)()
+                     framed: (0, Dm.b)()
```

#### 771. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7983` → after: `L8108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8108) · [Before (L7983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7983)

```diff
-                 detail: `${Ym}; ${mm}`,
+                 detail: `${nD}; ${DD}`,
```

#### 772. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7991` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8116) · [Before (L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7991)

```diff
-               } : ((0, Kx.f)("/"), null)
+               } : ((0, IE.h)("/"), null)
```

#### 773. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7994` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8119) · [Before (L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7994)

```diff
-               wF: em
+               OC: yD
```

#### 774. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7996` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8121) · [Before (L7996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7996)

```diff
-             if (!(0, ta.y)(em)) {
+             if (!(0, bc.C)(yD)) {
```

#### 775. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7998` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8123) · [Before (L7998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L7998)

```diff
-               const mm = null !== (Fm = null === em || void 0 === em ? void 0 : em.backend) && void 0 !== Fm ? Fm : "none";
+               const DD = null !== (SD = null === yD || void 0 === yD ? void 0 : yD.backend) && void 0 !== SD ? SD : "none";
```

#### 776. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8010` → after: `L8135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8135) · [Before (L8010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8010)

```diff
-               }), null !== em && (0, Ng.W)(em.backend)
+               }), null !== yD && (0, Bv.V)(yD.backend)
```

#### 777. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8022` → after: `L8147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8147) · [Before (L8022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8022)

```diff
-           Km = mm.wF
+           ID = DD.OC
```

#### 778. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8025` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8150) · [Before (L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8025)

```diff
-           const Qm = (0, ta.y)(mm) ? vb(mm, xm) : null;
+           const aD = (0, bc.C)(DD) ? yF(DD, ED) : null;
```

#### 779. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8027` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8152) · [Before (L8027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8027)

```diff
-           console.warn(`${Jc} ${Qm.detail}: picking again in ${gb} ms`), await new Promise((mm => {
+           console.warn(`${PI} ${aD.detail}: picking again in ${IF} ms`), await new Promise((DD => {
```

#### 780. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8030-L8031` → after: `L8155-L8156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8155-L8156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8155-L8156) · [Before (L8030-L8031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8030-L8031)

```diff
-           const am = await (0, Ng.cb)();
-           if (!(0, ta.y)(am)) {
+           const cD = await (0, Bv.$)();
+           if (!(0, bc.C)(cD)) {
```

#### 781. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8035-L8036` → after: `L8160-L8161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8160-L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8160-L8161) · [Before (L8035-L8036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8035-L8036)

```diff
-               backend: null !== (Xm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== Xm ? Xm : "none"
-             }, Qm.facts), null !== am && (0, Ng.W)(am.backend)
+               backend: null !== (mD = null === cD || void 0 === cD ? void 0 : cD.backend) && void 0 !== mD ? mD : "none"
+             }, aD.facts), null !== cD && (0, Bv.V)(cD.backend)
```

#### 782. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8040` → after: `L8165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8165) · [Before (L8040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8040)

```diff
-         if ((0, AX.setCrashBackend)((0, ta.y)(Fm) ? "unsupported" : null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.backend) && void 0 !== xm ? xm : "none"), (0, ta.y)(Fm)) return function(mm) {
+         if ((0, Mm.setCrashBackend)((0, bc.C)(SD) ? "unsupported" : null !== (ED = null === SD || void 0 === SD ? void 0 : SD.backend) && void 0 !== ED ? ED : "none"), (0, bc.C)(SD)) return function(DD) {
```

#### 783. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8048` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8173) · [Before (L8048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8048)

```diff
-           if (Om && (0, zx.j)()) return (0, AX.reportNoBackendRetry)("reload", xm, Qm, am, Xm), void yb(`${Qm}, again after ${gb} ms`);
+           if (kD && (0, UE.k)()) return (0, Mm.reportNoBackendRetry)("reload", ED, aD, cD, mD), void FF(`${aD}, again after ${IF} ms`);
```

#### 784. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8053` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8178) · [Before (L8053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8053)

```diff
-               afterReload: String(zx.z)
+               afterReload: String(UE.u)
```

#### 785. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8057` → after: `L8182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8182) · [Before (L8057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8057)

```diff
-         if ((0, SO.o)("render")) try {
+         if ((0, Gk.n)("render")) try {
```

#### 786. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8060` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8185) · [Before (L8060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8060)

```diff
-           } = await Promise.all([Qm.e(107), Qm.e(67)]).then((() => Qm(8245)));
+           } = await Promise.all([aD.e(107), aD.e(67)]).then((() => aD(8261)));
```

#### 787. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8065` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8190) · [Before (L8065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8065)

```diff
-         if ((0, SO.o)("renderlite")) try {
+         if ((0, Gk.n)("renderlite")) try {
```

#### 788. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8068` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8193) · [Before (L8068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8068)

```diff
-           } = await Promise.all([Qm.e(349), Qm.e(68)]).then((() => Qm(55902)));
+           } = await Promise.all([aD.e(349), aD.e(68)]).then((() => aD(56308)));
```

#### 789. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8073` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8198) · [Before (L8073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8073)

```diff
-         if ((0, SO.o)("stall")) try {
+         if ((0, Gk.n)("stall")) try {
```

#### 790. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8076` → after: `L8201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8201) · [Before (L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8076)

```diff
-           } = await Qm.e(77).then((() => Qm(55905)));
+           } = await aD.e(77).then((() => aD(56317)));
```

#### 791. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8081` → after: `L8206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8206) · [Before (L8081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8081)

```diff
-         if ((0, SO.o)("spawn")) try {
+         if ((0, Gk.n)("spawn")) try {
```

#### 792. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8084` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8209) · [Before (L8084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8084)

```diff
-           } = await Qm.e(76).then((() => Qm(55910)));
+           } = await aD.e(76).then((() => aD(56322)));
```

#### 793. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8089` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8214) · [Before (L8089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8089)

```diff
-               return null !== (am = null === (Xm = (0, Hm.g)()) || void 0 === Xm ? void 0 : Xm.chunks.isLoaded(mm, xm, Qm)) && void 0 !== am && am
+               return null !== (cD = null === (mD = (0, OD.e)()) || void 0 === mD ? void 0 : mD.chunks.isLoaded(DD, ED, aD)) && void 0 !== cD && cD
```

#### 794. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8095` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8220) · [Before (L8095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8095)

```diff
-         if ((0, SO.o)("playercount")) try {
+         if ((0, Gk.n)("playercount")) try {
```

#### 795. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8098` → after: `L8223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8223) · [Before (L8098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8098)

```diff
-           } = await Promise.all([Qm.e(350), Qm.e(66)]).then((() => Qm(55917)));
+           } = await Promise.all([aD.e(350), aD.e(66)]).then((() => aD(56324)));
```

#### 796. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8103` → after: `L8228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8228) · [Before (L8103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8103)

```diff
-         if ((0, SO.o)("renderprobe")) try {
+         if ((0, Gk.n)("renderprobe")) try {
```

#### 797. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8106` → after: `L8231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8231) · [Before (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8106)

```diff
-           } = await Qm.e(69).then((() => Qm(55923)));
+           } = await aD.e(69).then((() => aD(56326)));
```

#### 798. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8113` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8238) · [Before (L8113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8113)

```diff
-           null !== mm && (0, Lx.k)(mm)
+           null !== DD && (0, pE.h)(DD)
```

#### 799. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8115-L8117` → after: `L8240-L8242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8240-L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8240-L8242) · [Before (L8115-L8117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8115-L8117)

```diff
-         const bm = null !== (am = null === Fm || void 0 === Fm ? void 0 : Fm.backend) && void 0 !== am ? am : null;
-         My.adapter = null !== (Xm = null === Fm || void 0 === Fm ? void 0 : Fm.adapter) && void 0 !== Xm ? Xm : null, My.boundAtMs = null, zK = null, My.indirectHangs = null, My.restoresSkipped = null;
-         const Dm = !(0, ta.Mb)();
+         const CD = null !== (cD = null === SD || void 0 === SD ? void 0 : SD.backend) && void 0 !== cD ? cD : null;
+         Yy.adapter = null !== (mD = null === SD || void 0 === SD ? void 0 : SD.adapter) && void 0 !== mD ? mD : null, Yy.boundAtMs = null, Ou = null, Yy.indirectHangs = null, Yy.restoresSkipped = null;
+         const jD = !(0, bc.Jb)();
```

#### 800. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8119-L8120` → after: `L8244-L8245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8244-L8245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8244-L8245) · [Before (L8119-L8120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8119-L8120)

```diff
-           Gb(mm, na.dd.WEBGPU, oQ.e.losses, na.dd.LOST, Dm, bm)
-         }, null === Fm || (0, ta.O)(Fm.reason) || console.info(`${Jc} drawing with ${Fm.backend}: ${Fm.reason}`);
+           JF(DD, kc.td.WEBGPU, Pa.c.losses, kc.td.LOST, jD, CD)
+         }, null === SD || (0, bc.U)(SD.reason) || console.info(`${PI} drawing with ${SD.backend}: ${SD.reason}`);
```

#### 801. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8122` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8247) · [Before (L8122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8122)

```diff
-         hm("previews"), nK(!0), (0, Hm.t)((mm => {
+         qD("previews"), su(!0), (0, OD.s)((DD => {
```

#### 802. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8126` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8251) · [Before (L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8126)

```diff
-               zy = mm.rasterText, uy = mm.setTextLocalPlayer, Py = mm.reloadTextImages, mm.setTextLocalPlayer(null !== (xm = null === (Qm = Dy) || void 0 === Qm ? void 0 : Qm.info.playerDbId) && void 0 !== xm ? xm : null), Ly = mm.drainTextRerasters, Cy = mm.loadTextIcons, mm.war … [truncated]
+               Oy = DD.rasterText, wy = DD.setTextLocalPlayer, My = DD.reloadTextImages, DD.setTextLocalPlayer(null !== (ED = null === (aD = Wy) || void 0 === aD ? void 0 : aD.info.playerDbId) && void 0 !== ED ? ED : null), dy = DD.drainTextRerasters, DS = DD.loadTextIcons, DD.war … [truncated]
```

#### 803. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8134` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8259) · [Before (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8134)

```diff
-             }), ve = mm.watchTouchWalkKeys(Hm.g))
+             }), yS = DD.watchTouchWalkKeys(OD.e))
```

#### 804. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8136-L8137` → after: `L8261-L8262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8261-L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8261-L8262) · [Before (L8136-L8137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8136-L8137)

```diff
-         })), (0, Hm.l)(Hc).catch((mm => {
-           console.warn(`${Jc} the game code did not load: a join asks again`, mm)
+         })), (0, OD.k)(au).catch((DD => {
+           console.warn(`${PI} the game code did not load: a join asks again`, DD)
```

#### 805. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8139` → after: `L8264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8264) · [Before (L8139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8139)

```diff
-         const Pm = (0, Ng.o)(Fm);
+         const eD = (0, Bv.j)(SD);
```

#### 806. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8141` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8266) · [Before (L8141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8141)

```diff
-         const tm = "webgl" === bm ? (0, Ia.h)() : null;
+         const bD = "webgl" === CD ? (0, Xc.g)() : null;
```

#### 807. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8143` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8268) · [Before (L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8143)

```diff
-           console.warn(`${Jc} WebGL2's ${tm} look did not download: a join asks again`, mm)
+           console.warn(`${PI} WebGL2's ${bD} look did not download: a join asks again`, DD)
```

#### 808. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8146` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8271) · [Before (L8146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8146)

```diff
-         "loading" === (0, Ex.y)() && (Nm(), hm("load"));
+         "loading" === (0, oE.x)() && (JD(), qD("load"));
```

#### 809. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8151-L8155` → after: `L8276-L8280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8276-L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8276-L8280) · [Before (L8151-L8155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8151-L8155)

```diff
-               const xm = null !== mm && void 0 !== mm ? mm : document.createElement("canvas");
-               xm.id = "wasm-game-canvas", (0, xY.p)();
-               const Qm = (0, qQ.c)(),
-                 am = (0, qQ.f)(Qm);
-               xm.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Sa.f)(xm, am), (0, qQ.b)(xm, Qm), xm.width = am.bufferWidth, xm.height = am.bufferHeight;
+               const ED = null !== DD && void 0 !== DD ? DD : document.createElement("canvas");
+               ED.id = "wasm-game-canvas", (0, dv.q)();
+               const aD = (0, Ya.f)(),
+                 cD = (0, Ya.g)(aD);
+               ED.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Nc.h)(ED, cD), (0, Ya.b)(ED, aD), ED.width = cD.bufferWidth, ED.height = cD.bufferHeight;
```

#### 810. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8161` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8286) · [Before (L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8161)

```diff
-             } = WO(Jm, (0, NX.b)(), "webgl" === bm, null === mm && null === (0, Ng.L)())), null !== bm)(0, NX.i)(null !== (fm = null === (wm = Sm) || void 0 === wm ? void 0 : wm.outcome) && void 0 !== fm ? fm : null);
+             } = Yk(WD, (0, Rm.b)(), "webgl" === CD, null === DD && null === (0, Bv.H)())), null !== CD)(0, Rm.l)(null !== (rD = null === (RD = ND) || void 0 === RD ? void 0 : RD.outcome) && void 0 !== rD ? rD : null);
```

#### 811. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8165` → after: `L8290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8290) · [Before (L8165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8165)

```diff
-             }, Ne.watch(Am, YV), we.watch(Am, YV), sQ.c.watch(Am, Ng.F),
+             }, LS.watch(wD, uj), xS.watch(wD, uj), Ha.c.watch(wD, Bv.E),
```

#### 812. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8175` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8300) · [Before (L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8175)

```diff
-                   null === (mm = Oe) || void 0 === mm || mm.glContextLost(Qm, am, null !== (xm = null !== (Xm = PV()) && void 0 !== Xm ? Xm : null === (Om = uV()) || void 0 === Om ? void 0 : Om.horizontal) && void 0 !== xm ? xm : null)
+                   null === (DD = nS) || void 0 === DD || DD.glContextLost(aD, cD, null !== (ED = null !== (mD = Mj()) && void 0 !== mD ? mD : null === (kD = wj()) || void 0 === kD ? void 0 : kD.horizontal) && void 0 !== ED ? ED : null)
```

#### 813. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8186` → after: `L8311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8311) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8186)

```diff
-             (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the previews did not load: ${String(mQ)}`)
+             (0, Mm.showUnsupported)((0, AE.t)("fetch"), Zn.h.fetch, `the previews did not load: ${String(dE)}`)
```

#### 814. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8189` → after: `L8314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8314) · [Before (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8189)

```diff
-         Nm(), hm("loading" === (0, Ex.y)() ? "load" : "build");
+         JD(), qD("loading" === (0, oE.x)() ? "load" : "build");
```

#### 815. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8197` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8322) · [Before (L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8197)

```diff
-             (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the ${null!==bm&&void 0!==bm?bm:"client"} build did not load: ${String(mQ)}`)
+             (0, Mm.showUnsupported)((0, AE.t)("fetch"), Zn.h.fetch, `the ${null!==CD&&void 0!==CD?CD:"client"} build did not load: ${String(dE)}`)
```

#### 816. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8200-L8202` → after: `L8325-L8327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8325-L8327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8325-L8327) · [Before (L8200-L8202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8200-L8202)

```diff
-         const Im = (0, Ng.m)(),
-           Bm = !Im && !0 !== rQ.i.getItem(Ac),
-           pm = !Im && "loading" === (0, Ex.y)();
+         const XD = (0, Bv.f)(),
+           LD = !XD && !0 !== ta.j.getItem(NI),
+           xD = !XD && "loading" === (0, oE.x)();
```

#### 817. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8205` → after: `L8330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8330) · [Before (L8205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8205)

```diff
-         }), pm && !(0, Ex.Q)() && await (0, wg.c)(Zm, {
+         }), xD && !(0, oE.M)() && await (0, Jv.c)(MD, {
```

#### 818. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8210-L8213` → after: `L8335-L8338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8335-L8338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8335-L8338) · [Before (L8210-L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8210-L8213)

```diff
-         const im = (0, Ex.p)();
-         if (!(0, Ex.Q)() && ("compile" === im || "instantiate" === im) && (0, Ex.I)()) {
-           const mm = (0, Ex.i)();
-           console.warn(`${Jc} the wasm client did not ${im} here (${mm}): loading it again`);
+         const fD = (0, oE.o)();
+         if (!(0, oE.M)() && ("compile" === fD || "instantiate" === fD) && (0, oE.I)()) {
+           const DD = (0, oE.e)();
+           console.warn(`${PI} the wasm client did not ${fD} here (${DD}): loading it again`);
```

#### 819. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8240-L8241` → after: `L8365-L8366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8365-L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8365-L8366) · [Before (L8240-L8241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8240-L8241)

```diff
-             sleep: mm => (0, nQ.d)(mm),
-             outOfMemory: () => (0, va.d)((0, Ex.m)()),
+             sleep: DD => (0, ka.e)(DD),
+             outOfMemory: () => (0, nc.c)((0, oE.k)()),
```

#### 820. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8243-L8244` → after: `L8368-L8369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8368-L8369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8368-L8369) · [Before (L8243-L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8243-L8244)

```diff
-             stepDownMemory: () => "instantiate" !== (0, Ex.p)() || !eb() || (0, uX.s)() ? "none" : "halve" === (0, uX.p)() ? "halved" : "spent",
-             retry: wg.d
+             stepDownMemory: () => "instantiate" !== (0, oE.o)() || !jF() || (0, em.q)() ? "none" : "halve" === (0, em.o)() ? "halved" : "spent",
+             retry: Jv.g
```

#### 821. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8250` → after: `L8375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8375) · [Before (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8250)

```diff
-           } = xm, Xm = am ? mm : (0, Ex.i)();
+           } = ED, mD = cD ? DD : (0, oE.e)();
```

#### 822. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8262-L8267` → after: `L8387-L8392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8387-L8392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8387-L8392) · [Before (L8262-L8267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8262-L8267)

```diff
-         if (!(0, Ex.Q)()) {
-           (0, Ex.M)() && "compile" !== im && "instantiate" !== im && rQ.i.setItem(Ac, !0);
-           const mm = (0, Ex.p)();
-           if (Em("instantiate" === mm || null === mm ? `instantiate_${Um((0,Ex.m)())}` : mm), "call" === mm) eV({
-             site: Ca.s,
-             error: (0, Ex.m)(),
+         if (!(0, oE.M)()) {
+           (0, oE.J)() && "compile" !== fD && "instantiate" !== fD && ta.j.setItem(NI, !0);
+           const DD = (0, oE.o)();
+           if (oD("instantiate" === DD || null === DD ? `instantiate_${BD((0,oE.k)())}` : DD), "call" === DD) jj({
+             site: gc.p,
+             error: (0, oE.k)(),
```

#### 823. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8271` → after: `L8396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8396) · [Before (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8271)

```diff
-             const xm = null !== mm && void 0 !== mm ? mm : "instantiate",
+             const ED = null !== DD && void 0 !== DD ? DD : "instantiate",
```

#### 824. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8273` → after: `L8398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8398) · [Before (L8273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8273)

```diff
-                 (0, AX.showUnsupported)((0, kx.w)(xm), LY.g[xm], (0, Ex.i)())
+                 (0, Mm.showUnsupported)((0, AE.t)(ED), Zn.h[ED], (0, oE.e)())
```

#### 825. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8275` → after: `L8400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8400) · [Before (L8275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8275)

```diff
-               am = "compile" === im || "instantiate" === im ? im : mm;
+               cD = "compile" === fD || "instantiate" === fD ? fD : DD;
```

#### 826. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8277-L8281` → after: `L8402-L8406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8402-L8406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8402-L8406) · [Before (L8277-L8281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8277-L8281)

```diff
-               const mm = lm || (0, va.d)((0, Ex.m)());
-               if (Ie && (mm && eb() ? !Mm && "spent" !== (0, uX.p)(Date.now(), !0) : (0, zx.j)())) {
-                 const xm = (0, Ex.i)();
-                 return (0, AX.reportLoadReload)((0, kx.w)(am), LY.g[am], xm), yb(`the wasm client ${mm?"ran out of memory to":"did not"} ${am} here (${xm})`), null
-               }(0, AX.showUnsupported)(mm ? "memory" : (0, kx.w)(am), LY.g[am], (0, Ex.i)())
+               const DD = iD || (0, nc.c)((0, oE.k)());
+               if (iS && (DD && jF() ? !zD && "spent" !== (0, em.o)(Date.now(), !0) : (0, UE.k)())) {
+                 const ED = (0, oE.e)();
+                 return (0, Mm.reportLoadReload)((0, AE.t)(cD), Zn.h[cD], ED), FF(`the wasm client ${DD?"ran out of memory to":"did not"} ${cD} here (${ED})`), null
+               }(0, Mm.showUnsupported)(DD ? "memory" : (0, AE.t)(cD), Zn.h[cD], (0, oE.e)())
```

#### 827. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8283` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8408) · [Before (L8283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8283)

```diff
-               const mm = [Zm.url().href, jx.g.url().href];
+               const DD = [MD.url().href, hE.e.url().href];
```

#### 828. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8286` → after: `L8411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8411) · [Before (L8286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8286)

```diff
-                 error: (0, Ex.i)(),
+                 error: (0, oE.e)(),
```

#### 829. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8295-L8296` → after: `L8420-L8421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8420-L8421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8420-L8421) · [Before (L8295-L8296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8295-L8296)

```diff
-         0 === Ce && (0, px.J)(Zm.url()) && (0, AX.reportUnstreamedCoreLoad)();
-         const jm = (0, Ex.A)();
+         0 === DC && (0, xE.L)(MD.url()) && (0, Mm.reportUnstreamedCoreLoad)();
+         const hD = (0, oE.y)();
```

#### 830. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8302` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8427) · [Before (L8302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8302)

```diff
-             wasm: jm.Ye()
+             wasm: hD.sS()
```

#### 831. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8305-L8309` → after: `L8430-L8434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8430-L8434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8430-L8434) · [Before (L8305-L8309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8305-L8309)

```diff
-             cF: mm
-           } = Zm.bindings, xm = mm.gM();
-           if (xm !== na.I) return Em("core_other"), eV({
-             site: Ca.d,
-             error: `core ABI ${xm}, page ABI ${na.I}`,
+             KC: DD
+           } = MD.bindings, ED = DD.Cx();
+           if (ED !== kc.N) return oD("core_other"), jj({
+             site: gc.c,
+             error: `core ABI ${ED}, page ABI ${kc.N}`,
```

#### 832. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8312` → after: `L8437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8437) · [Before (L8312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8312)

```diff
-           const [Qm, am] = (0, na.De)();
+           const [aD, cD] = (0, kc.Ye)();
```

#### 833. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8315-L8316` → after: `L8440-L8441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8440-L8441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8440-L8441) · [Before (L8315-L8316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8315-L8316)

```diff
-           return Em(`core_${Um(mQ)}`), eV({
-             site: Ca.d,
+           return oD(`core_${BD(dE)}`), jj({
+             site: gc.c,
```

#### 834. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8322` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8447) · [Before (L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8322)

```diff
-         const Cm = new Ca.f(qm, Ex.t, {
+         const gD = new gc.e(YD, oE.q, {
```

#### 835. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8327-L8328` → after: `L8452-L8453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8452-L8453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8452-L8453) · [Before (L8327-L8328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8327-L8328)

```diff
-                 if ("webgpu" !== xm || (0, Ng.g)()) return !1;
-                 const Xm = (0, ta.Tb)(mm.site, mm.error);
+                 if ("webgpu" !== ED || (0, Bv.c)()) return !1;
+                 const mD = (0, bc.Qb)(DD.site, DD.error);
```

#### 836. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8330-L8331` → after: `L8455-L8456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8455-L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8455-L8456) · [Before (L8330-L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8330-L8331)

```diff
-                 if (null !== (0, ta.Hb)(Xm, am, (0, Za.b)(mm.error))) return (0, AX.countRenderLost)(Xm, mm.error, My), !1;
-                 return FQ.E.reloaded(null, !1), (0, AX.reportRenderReload)("webgpu", "start_failed" === Xm ? 0 : 1, Qm, {
+                 if (null !== (0, bc.Db)(mD, cD, (0, Mc.d)(DD.error))) return (0, Mm.countRenderLost)(mD, DD.error, Yy), !1;
+                 return Sa.J.reloaded(null, !1), (0, Mm.reportRenderReload)("webgpu", "start_failed" === mD ? 0 : 1, aD, {
```

#### 837. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8336` → after: `L8461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8461) · [Before (L8336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8336)

```diff
-                   hiddenRestores: oQ.e.restored
+                   hiddenRestores: Pa.c.restored
```

#### 838. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8350-L8351` → after: `L8475-L8476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8475-L8476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8475-L8476) · [Before (L8350-L8351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8350-L8351)

```diff
-                 return xm === na.R.RenderDeviceLost
-               })) && ((0, Ng.y)(), (0, bQ.d)(), (0, Wx.j)((0, FQ.l)((0, KQ.h)())), Ue.deviceLost(), Om = iy.lossContext(ZV(bm), performance.now()), iy.lost(performance.now()), "webgpu" === bm)) {
+                 return ED === kc.Z.RenderDeviceLost
+               })) && ((0, Bv.s)(), (0, Ca.f)(), (0, lE.o)((0, Sa.p)((0, Ia.h)())), oS.deviceLost(), kD = Uy.lossContext(Gj(CD), performance.now()), Uy.lost(performance.now()), "webgpu" === CD)) {
```

#### 839. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8353` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8478) · [Before (L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8353)

```diff
-               const mm = (0, Za.e)(jy);
+               const DD = (0, Mc.f)(gy);
```

#### 840. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8360` → after: `L8485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8485) · [Before (L8360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8360)

```diff
-                   visibilityChangedAtMs: (0, KQ.g)(),
+                   visibilityChangedAtMs: (0, Ia.d)(),
```

#### 841. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8362` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8487) · [Before (L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8362)

```diff
-                   animationFrameAtMs: Number.isFinite(qK) && !0 !== (null === (gm = JK) || void 0 === gm ? void 0 : gm.resting) ? qK : null
+                   animationFrameAtMs: Number.isFinite(Zu) && !0 !== (null === (vD = Pu) || void 0 === vD ? void 0 : vD.resting) ? Zu : null
```

#### 842. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8364` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8489) · [Before (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8364)

```diff
-               }, FQ.E.lost(), nm = oQ.e.lost(xK, null === mm || void 0 === mm ? void 0 : mm.message) ? oQ.e.restored : 0, Xm = nm > 0 ? `hiddenRestore${nm}` : void 0
+               }, Sa.J.lost(), TD = Pa.c.lost(mu, null === DD || void 0 === DD ? void 0 : DD.message) ? Pa.c.restored : 0, mD = TD > 0 ? `hiddenRestore${TD}` : void 0
```

#### 843. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8370` → after: `L8495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8495) · [Before (L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8370)

```diff
-                 return mm === na.R.EnvUnknownSky ? (0, AX.unknownSkyWords)(Cx.d.get("skyBox")) : mm === na.R.RenderDeviceLost ? (0, AX.deviceLossWords)(xm, My.boundAtMs, performance.now(), nm, (0, Wx.h)()) : mm === na.R.PresentationStateFull ? (0, ug.f)(xm) : (0, MQ.F)(null === ( … [truncated]
+                 return DD === kc.Z.EnvUnknownSky ? (0, Mm.unknownSkyWords)(gE.e.get("skyBox")) : DD === kc.Z.RenderDeviceLost ? (0, Mm.deviceLossWords)(ED, Yy.boundAtMs, performance.now(), TD, (0, lE.l)()) : DD === kc.Z.PresentationStateFull ? (0, jv.f)(ED) : (0, za.A)(null === ( … [truncated]
```

#### 844. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8377` → after: `L8502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8502) · [Before (L8377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8377)

```diff
-               return xm === na.R.EnvUnknownSky
+               return ED === kc.Z.EnvUnknownSky
```

#### 845. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8385` → after: `L8510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8510) · [Before (L8385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8385)

```diff
-             mm.kind === na.cb.SkyImages ? null === (xm = TK) || void 0 === xm || xm.onEvent(mm.payload) : mm.kind === na.cb.EnvLighting && (rK = 1 === mm.payload[0])
+             DD.kind === kc.lb.SkyImages ? null === (ED = Qu) || void 0 === ED || ED.onEvent(DD.payload) : DD.kind === kc.lb.EnvLighting && (ru = 1 === DD.payload[0])
```

#### 846. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8407` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8532) · [Before (L8407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8407)

```diff
-                   !1 !== xm || mm.isStopped ? !0 === xm && console.info(`${Jc} terrain textures handed over again after the renderer lost them`) : console.warn(`${Jc} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== ED || DD.isStopped ? !0 === ED && console.info(`${PI} terrain textures handed over again after the renderer lost them`) : console.warn(`${PI} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 847. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8419` → after: `L8544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8544) · [Before (L8419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8419)

```diff
-               if (mm.forEachNetOut(nV), QV(mm), (0, Ca.O)(mm, {
+               if (DD.forEachNetOut(sj), kj(DD), (0, gc.F)(DD, {
```

#### 848. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8431` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8556) · [Before (L8431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8431)

```diff
-           Cm.setAntiCheatProbes(yc(Ex.t, mm.checks)), mm.watchHeld(Fc.CoreFrame, (() => Cm.frame)), mm.watchHeld(Fc.GlueFrame, (() => qm.frame));
+           gD.setAntiCheatProbes(jI(oE.q, DD.checks)), DD.watchHeld(eI.CoreFrame, (() => gD.frame)), DD.watchHeld(eI.GlueFrame, (() => YD.frame));
```

#### 849. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8435-L8437` → after: `L8560-L8562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8560-L8562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8560-L8562) · [Before (L8435-L8437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8435-L8437)

```diff
-             Qm.Py(mm.Py());
-             const Xm = (0, En.eb)((() => {
-               Qm.Py(mm.Py())
+             aD.My(DD.My());
+             const mD = (0, LT.fb)((() => {
+               aD.My(DD.My())
```

#### 850. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8439` → after: `L8564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8564) · [Before (L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8439)

```diff
-             let Om = 6 * (0, En.R)() | 0;
+             let kD = 6 * (0, LT.X)() | 0;
```

#### 851. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8443` → after: `L8568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8568) · [Before (L8443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8443)

```diff
-             (0, Tv.m)(nm);
+             (0, Hs.g)(TD);
```

#### 852. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8448` → after: `L8573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8573) · [Before (L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8448)

```diff
-             return (0, Sv.j)(gm), {
+             return (0, Ks.e)(vD), {
```

#### 853. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8455` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8580) · [Before (L8455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8455)

```diff
-                 Qm.value(na.s.ProbeUsedProp, mm.usedProp()), 0 !== am && Qm.setFlags(am)
+                 aD.value(kc.v.ProbeUsedProp, DD.usedProp()), 0 !== cD && aD.setFlags(cD)
```

#### 854. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8458` → after: `L8583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8583) · [Before (L8458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8458)

```diff
-                 (0, En.gb)(Xm), (0, Tv.i)(nm), (0, Sv.g)(gm)
+                 (0, LT.ib)(mD), (0, Hs.f)(TD), (0, Ks.d)(vD)
```

#### 855. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8464` → after: `L8589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8589) · [Before (L8464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8464)

```diff
-               am = Cm.rings.input.writeRecord(na.Cb.AntiCheat, mm, xm, Qm, 0)
+               cD = gD.rings.input.writeRecord(kc.Lb.AntiCheat, DD, ED, aD, 0)
```

#### 856. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8469` → after: `L8594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8594) · [Before (L8469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8469)

```diff
-         Bc = (mm, xm, Qm) => Cm.rings.cmd.writeCmd(mm, xm, Qm), pc = mm => Cm.rings.cmd.growForCmd(mm), ay = !1, bb(), (0, Hm.x)(Cm, {
+         fI = (DD, ED, aD) => gD.rings.cmd.writeCmd(DD, ED, aD), lI = DD => gD.rings.cmd.growForCmd(DD), Ty = !1, eF(), (0, OD.v)(gD, {
```

#### 857. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8471` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8596) · [Before (L8471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8471)

```diff
-           memory: Ex.t,
+           memory: oE.q,
```

#### 858. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8483` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8608) · [Before (L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8483)

```diff
-           options: Cx.d,
+           options: gE.e,
```

#### 859. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8498` → after: `L8623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8623) · [Before (L8498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8498)

```diff
-             return null !== (null !== (xm = null === (Qm = Vb()) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null)
+             return null !== (null !== (ED = null === (aD = bF()) || void 0 === aD ? void 0 : aD.modelUrl(DD)) && void 0 !== ED ? ED : null)
```

#### 860. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8506` → after: `L8631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8631) · [Before (L8506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8506)

```diff
-         }), (0, jQ.x)({
+         }), (0, ha.H)({
```

#### 861. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8523` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8648) · [Before (L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8523)

```diff
-         }), ZK = (0, jQ.q)((() => {
+         }), Gu = (0, ha.A)((() => {
```

#### 862. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8525-L8526` → after: `L8650-L8651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8650-L8651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8650-L8651) · [Before (L8525-L8526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8525-L8526)

```diff
-           const xm = (0, Hm.g)();
-           null === (mm = (0, Hm.q)()) || void 0 === mm || mm.followCursorAim(!0 === (null === xm || void 0 === xm ? void 0 : xm.isSessionLive) ? xm : null)
+           const ED = (0, OD.e)();
+           null === (DD = (0, OD.r)()) || void 0 === DD || DD.followCursorAim(!0 === (null === ED || void 0 === ED ? void 0 : ED.isSessionLive) ? ED : null)
```

#### 863. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8532-L8534` → after: `L8657-L8659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8657-L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8657-L8659) · [Before (L8532-L8534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8532-L8534)

```diff
-         const mx = (0, uX.m)(),
-           xx = (0, uX.g)(Cm, mx);
-         PK = mx.basis, (0, iX.g)((0, TX.b)(null === xx ? null : (0, DX.q)(xx), (0, TX.g)())), uK = xx;
+         const dD = (0, em.j)(),
+           DE = (0, em.f)(gD, dD);
+         Mu = dD.basis, (0, lm.g)((0, tm.b)(null === DE ? null : (0, Vm.n)(DE), (0, tm.h)())), wu = DE;
```

#### 864. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8539-L8540` → after: `L8664-L8665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8664-L8665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8664-L8665) · [Before (L8539-L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8539-L8540)

```diff
-         const nx = new Xg.b(Qx, (() => qm.IF()), (mm => {
-           Cm.crash(Ca.k, mm)
+         const kE = new av.c(EE, (() => YD.dC()), (DD => {
+           gD.crash(gc.i, DD)
```

#### 865. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8542` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8667) · [Before (L8542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8542)

```diff
-         VK = nx, DK = nx, (0, dX.l)(TV), null !== xx && nx.setCeiling(Math.min((0, Xg.g)(xx), ax, (0, uX.o)()));
+         bu = kE, Wu = kE, (0, Hm.j)(Qj), null !== DE && kE.setCeiling(Math.min((0, av.j)(DE), aE, (0, em.k)()));
```

#### 866. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8546` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8671) · [Before (L8546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8546)

```diff
-             return null !== xm && (null === uK || xm < uK) && (uK = xm, (0, iX.g)((0, TX.b)((0, DX.q)(xm), (0, TX.g)()))), xm
+             return null !== ED && (null === wu || ED < wu) && (wu = ED, (0, lm.g)((0, tm.b)((0, Vm.n)(ED), (0, tm.h)()))), ED
```

#### 867. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8548` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8673) · [Before (L8548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8548)

```diff
-             1 === xm ? (0, AX.reportMemoryShed)(mm, Qm, mK) : console.warn(`${Jc} wasm memory: shed again (${mm}): shed ${xm}`, Qm.wasmMemoryShed)
+             1 === ED ? (0, Mm.reportMemoryShed)(DD, aD, cu) : console.warn(`${PI} wasm memory: shed again (${DD}): shed ${ED}`, aD.wasmMemoryShed)
```

#### 868. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8550-L8552` → after: `L8675-L8677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8675-L8677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8675-L8677) · [Before (L8550-L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8550-L8552)

```diff
-           const mm = (0, ta.ib)(jm),
-             xm = new JY.b(Ox, {
-               storedChunks: () => qm.rM(),
+           const DD = (0, bc.kb)(hD),
+             ED = new bn.c(mE, {
+               storedChunks: () => YD.Kx(),
```

#### 869. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8556` → after: `L8681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8681) · [Before (L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8556)

```diff
-                 const Qm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.Ip()) && void 0 !== xm ? xm : 0;
+                 const aD = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.pL()) && void 0 !== ED ? ED : 0;
```

#### 870. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8559` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8684) · [Before (L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8559)

```diff
-                   null !== am && (0, Vm.x)(am)
+                   null !== cD && (0, FD.F)(cD)
```

#### 871. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8562` → after: `L8687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8687) · [Before (L8562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8562)

```diff
-               jsHeapBytes: JY.k,
+               jsHeapBytes: bn.j,
```

#### 872. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8565` → after: `L8690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8690) · [Before (L8565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8565)

```diff
-           nx.setFootprint(xm), (0, Jg.l)({
+           kE.setFootprint(ED), (0, bv.i)({
```

#### 873. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8568` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8693) · [Before (L8568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8568)

```diff
-               return null !== (mm = null === (Qm = xm.last()) || void 0 === Qm ? void 0 : Qm.totalBytes) && void 0 !== mm ? mm : null
+               return null !== (DD = null === (aD = ED.last()) || void 0 === aD ? void 0 : aD.totalBytes) && void 0 !== DD ? DD : null
```

#### 874. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8571` → after: `L8696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8696) · [Before (L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8571)

```diff
-           }), (0, UX.h)("wasm", nx, KV)
+           }), (0, Jm.i)("wasm", kE, Cj)
```

#### 875. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8574-L8576` → after: `L8699-L8701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8699-L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8699-L8701) · [Before (L8574-L8576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8574-L8576)

```diff
-         const [gx, Yx] = (0, oX.h)(), vx = (0, Jg.d)();
-         ce = (0, TX.h)((mm => {
-           const xm = (0, TX.m)(mm, (0, TX.g)());
+         const [TE, vE] = (0, Nm.d)(), nE = (0, bv.b)();
+         SS = (0, tm.k)((DD => {
+           const ED = (0, tm.q)(DD, (0, tm.h)());
```

#### 876. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8578` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8703) · [Before (L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8578)

```diff
-           const Qm = (0, tg.f)(xm, vx.distanceCeiling());
+           const aD = (0, ev.j)(ED, nE.distanceCeiling());
```

#### 877. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8583-L8588` → after: `L8708-L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8708-L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8708-L8713) · [Before (L8583-L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8583-L8588)

```diff
-         }), Cm.setAmbientOcclusion(!0 !== rQ.f.getItem("disableAmbientOcclusion")), Cm.setPoseLod(!0 !== rQ.f.getItem(Ix.db)), Cm.setReleaseHiddenDayNight(function(mm, xm, Qm) {
-           return null !== Qm && void 0 !== Qm ? Qm : "ios" === mm || "rust_webgl1" === xm
-         }((0, sX.pageOperatingSystem)(), (0, Ng.F)(), (0, HY.d)())), Cm.setDebugLog(na.X.Look, !0), Cm.setDebugLog(na.X.CameraSet, !0), (0, ZY.startLookDebug)("wasm", {
-           look: () => Cm.takeDebugLog(na.X.Look),
-           cameraSets: () => Cm.takeDebugLog(na.X.CameraSet)
-         }), (0, HQ.B)((() => Cm.takeDebugLog(na.X.Break))), (0, SO.o)("remesh") && (Cm.setDebugLog(na.X.Remesh, !0), WY((() => Cm.takeDebugLog(na.X.Remesh))));
+         }), gD.setAmbientOcclusion(!0 !== ta.h.getItem("disableAmbientOcclusion")), gD.setPoseLod(!0 !== ta.h.getItem(XE.Z)), gD.setReleaseHiddenDayNight(function(DD, ED, aD) {
+           return null !== aD && void 0 !== aD ? aD : "ios" === DD || "rust_webgl1" === ED
+         }((0, Qm.pageOperatingSystem)(), (0, Bv.E)(), (0, Ds.d)())), gD.setDebugLog(kc.cb.Look, !0), gD.setDebugLog(kc.cb.CameraSet, !0), (0, wn.startLookDebug)("wasm", {
+           look: () => gD.takeDebugLog(kc.cb.Look),
+           cameraSets: () => gD.takeDebugLog(kc.cb.CameraSet)
+         }), (0, Oa.z)((() => gD.takeDebugLog(kc.cb.Break))), (0, Gk.n)("remesh") && (gD.setDebugLog(kc.cb.Remesh, !0), Yn((() => gD.takeDebugLog(kc.cb.Remesh))));
```

#### 878. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8591-L8593` → after: `L8716-L8718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8716-L8718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8716-L8718) · [Before (L8591-L8593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8591-L8593)

```diff
-             Om = mm => rQ.f.getItem(mm);
-           Xm.sync(Om, xm), (0, DQ.nb)();
-           const nm = (0, Ym.n)("customBindingsChanged", (() => {
+             kD = DD => ta.h.getItem(DD);
+           mD.sync(kD, ED), (0, ja.db)();
+           const TD = (0, nD.m)("customBindingsChanged", (() => {
```

#### 879. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8596` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8721) · [Before (L8596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8596)

```diff
-           (0, xO.h)(xm);
+           (0, Ek.n)(ED);
```

#### 880. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8598` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8723) · [Before (L8598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8598)

```diff
-             cm = (0, jQ.q)((() => {
+             sD = (0, ha.A)((() => {
```

#### 881. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8600` → after: `L8725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8725) · [Before (L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8600)

```diff
-               gm.size > 0 && (0, QO.o)() && !0 === (null === (mm = (0, Hm.g)()) || void 0 === mm ? void 0 : mm.localPlayerAlive()) && Ym.k.LK("usedKeyboard")
+               vD.size > 0 && (0, ak.q)() && !0 === (null === (DD = (0, OD.e)()) || void 0 === DD ? void 0 : DD.localPlayerAlive()) && nD.l.Ou("usedKeyboard")
```

#### 882. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8602` → after: `L8727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8727) · [Before (L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8602)

```diff
-             Km = cn.d.heldSizer((() => (0, qQ.k)(mm))),
+             ID = uT.c.heldSizer((() => (0, Ya.o)(DD))),
```

#### 883. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8604` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8729) · [Before (L8604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8604)

```diff
-               prevents: mm => Xm.prevents(mm) && !(0, QO.H)(),
+               prevents: DD => mD.prevents(DD) && !(0, ak.J)(),
```

#### 884. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8606` → after: `L8731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8731) · [Before (L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8606)

```diff
-                 Xm.moves(mm) && (gm.add(mm), (0, QO.o)() ? Ym.k.LK("usedKeyboard") : HX.k && (0, yx.k)(yx.e.get("gameState")) && !(0, QO.v)() && Ym.k.LK(Vm.fb))
+                 mD.moves(DD) && (vD.add(DD), (0, ak.q)() ? nD.l.Ou("usedKeyboard") : dm.i && (0, uE.i)(uE.d.get("gameState")) && !(0, ak.x)() && nD.l.Ou(FD.kb))
```

#### 885. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8615` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8740) · [Before (L8615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8615)

```diff
-                 Jn.l.measure(mm.getBoundingClientRect()), (0, Kn.y)()
+                 MT.k.measure(DD.getBoundingClientRect()), (0, yT.D)()
```

#### 886. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8619-L8621` → after: `L8744-L8746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8744-L8746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8744-L8746) · [Before (L8619-L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8619-L8621)

```diff
-                 const Qm = (0, qQ.o)(mm, xm),
-                   am = cn.d.onRelease(xm),
-                   Xm = vn.c.onRelease(xm);
+                 const aD = (0, Ya.q)(DD, ED),
+                   cD = uT.c.onRelease(ED),
+                   mD = IT.b.onRelease(ED);
```

#### 887. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8626` → after: `L8751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8751) · [Before (L8626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8626)

```diff
-               coverHeld: () => vn.c.isHeld(),
+               coverHeld: () => IT.b.isHeld(),
```

#### 888. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8628` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8753) · [Before (L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8628)

```diff
-                 Jn.l.measure(mm.getBoundingClientRect())
+                 MT.k.measure(DD.getBoundingClientRect())
```

#### 889. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8631-L8632` → after: `L8756-L8757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8756-L8757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8756-L8757) · [Before (L8631-L8632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8631-L8632)

```diff
-               touchUiShown: () => yx.e.get("isTouchScreen"),
-               ctrlCombosAreGames: QO.o,
+               touchUiShown: () => uE.d.get("isTouchScreen"),
+               ctrlCombosAreGames: ak.q,
```

#### 890. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8638` → after: `L8763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8763) · [Before (L8638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8638)

```diff
-             em = (0, YX.b)(xm);
+             yD = (0, nm.d)(ED);
```

#### 891. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8640` → after: `L8765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8765) · [Before (L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8640)

```diff
-             nm(), cm(), (0, xO.h)(null), em(), ym()
+             TD(), sD(), (0, Ek.n)(null), yD(), uD()
```

#### 892. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8645` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8770) · [Before (L8645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8645)

```diff
-           })), !HK && (0, rn.e)(mm, Xm) && (0, rn.c)((() => {
+           })), !ay && (0, KT.h)(DD, mD) && (0, KT.d)((() => {
```

#### 893. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8656-L8657` → after: `L8781-L8782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8781-L8782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8781-L8782) · [Before (L8656-L8657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8656-L8657)

```diff
-         qe = (0, Ex.W)((() => {
-           "call" === (0, Ex.p)() && Cm.crash(Ca.s, (0, Ex.m)())
+         ZS = (0, oE.Q)((() => {
+           "call" === (0, oE.o)() && gD.crash(gc.p, (0, oE.k)())
```

#### 894. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8659` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8784) · [Before (L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8659)

```diff
-         const bx = (0, Ca.S)(Cm.rings.worker, (() => {
+         const CE = (0, gc.I)(gD.rings.worker, (() => {
```

#### 895. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8669` → after: `L8794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8794) · [Before (L8669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8669)

```diff
-             module: (0, Ex.v)(),
+             module: (0, oE.t)(),
```

#### 896. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8671` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8796) · [Before (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8671)

```diff
-               const xm = (0, Hm.q)();
+               const ED = (0, OD.r)();
```

#### 897. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8689` → after: `L8814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8814) · [Before (L8689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8689)

```diff
-                 const am = mm === mv || mm.startsWith(xv);
+                 const cD = DD === Es || DD.startsWith(as);
```

#### 898. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8701-L8702` → after: `L8826-L8827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8826-L8827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8826-L8827) · [Before (L8701-L8702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8701-L8702)

```diff
-                   site: Ca.H,
-                   error: new Error(`a world-gen worker's load failed (${mm}): ${Om}`),
+                   site: gc.x,
+                   error: new Error(`a world-gen worker's load failed (${DD}): ${kD}`),
```

#### 899. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8717-L8718` → after: `L8842-L8843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8842-L8843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8842-L8843) · [Before (L8717-L8718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8717-L8718)

```diff
-                     build: (0, fn.j)(),
-                     ageMs: (0, rX.L)()
+                     build: (0, qT.g)(),
+                     ageMs: (0, Km.K)()
```

#### 900. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8728` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8853) · [Before (L8728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8728)

```diff
-               (0, AX.reportWorkerStartTimeout)(Ca.H, mm, mK)
+               (0, Mm.reportWorkerStartTimeout)(gc.x, DD, cu)
```

#### 901. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8743` → after: `L8868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8868) · [Before (L8743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8743)

```diff
-                 mm.rings.worker.writeWorkerRecord(Qm, am, Xm, 0, Om, nm) || mm.crash(Ca.H, `a world-gen record of kind ${am} did not fit the worker-in ring`)
+                 DD.rings.worker.writeWorkerRecord(aD, cD, mD, 0, kD, TD) || DD.crash(gc.x, `a world-gen record of kind ${cD} did not fit the worker-in ring`)
```

#### 902. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8749` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8874) · [Before (L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8749)

```diff
-             module: (0, Ex.v)(),
+             module: (0, oE.t)(),
```

#### 903. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8753` → after: `L8878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8878) · [Before (L8753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8753)

```diff
-               }, xm] = await Promise.all([Qm.e(59).then((() => Qm(55965))), Promise.resolve().then((() => Qm(89))).then((mm => {
+               }, ED] = await Promise.all([aD.e(59).then((() => aD(56377))), Promise.resolve().then((() => aD(104))).then((DD => {
```

#### 904. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8761-L8762` → after: `L8886-L8887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8886-L8887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8886-L8887) · [Before (L8761-L8762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8761-L8762)

```diff
-                 count: (0, YQ.c)(xm),
-                 maxKeptLightStates: xm || (0, gQ.l)() ? 1 : void 0
+                 count: (0, va.d)(ED),
+                 maxKeptLightStates: ED || (0, Ta.h)() ? 1 : void 0
```

#### 905. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8766-L8767` → after: `L8891-L8892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8891-L8892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8891-L8892) · [Before (L8766-L8767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8766-L8767)

```diff
-               (0, Kn.v)(), sV(mm, (() => {
-                 mm.rings.worker.writeWorkerRecord(Qm, am, Xm, Om, nm, gm) || mm.crash(Ca.n, `a meshing record of kind ${am} did not fit the worker-in ring`)
+               (0, yT.z)(), Bj(DD, (() => {
+                 DD.rings.worker.writeWorkerRecord(aD, cD, mD, kD, TD, vD) || DD.crash(gc.k, `a meshing record of kind ${cD} did not fit the worker-in ring`)
```

#### 906. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8771` → after: `L8896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8896) · [Before (L8771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8771)

```diff
-               (0, AX.reportWorkerLost)(Ca.n, mm, mK)
+               (0, Mm.reportWorkerLost)(gc.k, DD, cu)
```

#### 907. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8777` → after: `L8902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8902) · [Before (L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8777)

```diff
-               (0, AX.reportWorkerStartTimeout)(Ca.n, mm, mK)
+               (0, Mm.reportWorkerStartTimeout)(gc.k, DD, cu)
```

#### 908. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8789` → after: `L8914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8914) · [Before (L8789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8789)

```diff
-                 mm.crash(Ca.n, void 0 === Qm ? xm : new Error(xm, {
+                 DD.crash(gc.k, void 0 === aD ? ED : new Error(ED, {
```

#### 909. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8794` → after: `L8919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8919) · [Before (L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8794)

```diff
-                 site: Ca.n,
+                 site: gc.k,
```

#### 910. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8800` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8925) · [Before (L8800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8800)

```diff
-         const Vx = (0, Pg.s)(XQ.clientSideServerUrls.staticUrl, {
+         const FE = (0, Vv.r)(ca.clientSideServerUrls.staticUrl, {
```

#### 911. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8811` → after: `L8936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8936) · [Before (L8811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8811)

```diff
-               return null !== (xm = null === (Qm = Vb()) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null
+               return null !== (ED = null === (aD = bF()) || void 0 === aD ? void 0 : aD.modelUrl(DD)) && void 0 !== ED ? ED : null
```

#### 912. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8817` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8942) · [Before (L8817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8817)

```diff
-               return null !== (am = null === (Xm = xm()) || void 0 === Xm ? void 0 : Xm.drawnUrl(Qm)) && void 0 !== am ? am : mm.url(Qm)
+               return null !== (cD = null === (mD = ED()) || void 0 === mD ? void 0 : mD.drawnUrl(aD)) && void 0 !== cD ? cD : DD.url(aD)
```

#### 913. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8819` → after: `L8944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8944) · [Before (L8819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8819)

```diff
-             return (0, Vg.j)((0, ng.q)(am), Qm)
+             return (0, Cv.k)((0, mv.i)(cD), aD)
```

#### 914. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8822-L8823` → after: `L8947-L8948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8947-L8948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8947-L8948) · [Before (L8822-L8823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8822-L8823)

```diff
-           Px = new ng.i(Dx, (mm => {
-             console.warn(`${Jc} image ${mm.key.kind}:${mm.key.index}:${mm.key.word} failed`, mm.error)
+           eE = new mv.d(jE, (DD => {
+             console.warn(`${PI} image ${DD.key.kind}:${DD.key.index}:${DD.key.word} failed`, DD.error)
```

#### 915. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8828` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8953) · [Before (L8828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8828)

```diff
-           void 0 === xm ? console.warn(`${Jc} ${mm}`) : ub(mm, xm)
+           void 0 === ED ? console.warn(`${PI} ${DD}`) : wF(DD, ED)
```

#### 916. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8830` → after: `L8955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8955) · [Before (L8830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8830)

```diff
-         const tx = new bg.k(Vx, function(mm, xm) {
+         const bE = new Sv.g(FE, function(DD, ED) {
```

#### 917. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8853` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8978) · [Before (L8853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8853)

```diff
-             gm = Qm.e(61).then((() => Qm(55972))).then((mm => {
+             vD = aD.e(61).then((() => aD(56381))).then((DD => {
```

#### 918. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8866-L8867` → after: `L8991-L8992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8991-L8992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L8991-L8992) · [Before (L8866-L8867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8866-L8867)

```diff
-             return null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.build(mm, xm)) && void 0 !== am ? am : (0, Ag.r)(mm, "the model workers did not load")
-           })).then((mm => null !== Om && (0, Ag.g)(mm) ? Om.then((() => mm)) : mm))
+             return null !== (cD = null === aD || void 0 === aD ? void 0 : aD.build(DD, ED)) && void 0 !== cD ? cD : (0, Wv.q)(DD, "the model workers did not load")
+           })).then((DD => null !== kD && (0, Wv.m)(DD) ? kD.then((() => DD)) : DD))
```

#### 919. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8885` → after: `L9010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9010) · [Before (L8885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8885)

```diff
-             console.warn(`${Jc} the texture pack's model file ${mm} failed: the shipped one loads`, xm)
+             console.warn(`${PI} the texture pack's model file ${DD} failed: the shipped one loads`, ED)
```

#### 920. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8901` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9026) · [Before (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8901)

```diff
-             site: Ca.E,
+             site: gc.v,
```

#### 921. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8908` → after: `L9033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9033) · [Before (L8908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8908)

```diff
-           null !== mm && (mm || Cm.isStopped || console.warn(`${Jc} the core refused the terrain textures: terrain draws untextured`), BK(Cm))
+           null !== DD && (DD || gD.isStopped || console.warn(`${PI} the core refused the terrain textures: terrain draws untextured`), fu(gD))
```

#### 922. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8911` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9036) · [Before (L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8911)

```diff
-           console.warn(`${Jc} ${mm}`, ...void 0 === xm ? [] : [xm])
+           console.warn(`${PI} ${DD}`, ...void 0 === ED ? [] : [ED])
```

#### 923. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8925` → after: `L9050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9050) · [Before (L8925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8925)

```diff
-             null !== cm && Promise.all([Qm.e(302), Qm.e(64)]).then((() => Qm(55934))).then((Qm => {
+             null !== sD && Promise.all([aD.e(302), aD.e(64)]).then((() => aD(56338))).then((aD => {
```

#### 924. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8939` → after: `L9064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9064) · [Before (L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8939)

```diff
-                   (0, Vg.h)(Xm), nm.feed((() => async function(mm) {
+                   (0, Cv.g)(mD), TD.feed((() => async function(DD) {
```

#### 925. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8942-L8943` → after: `L9067-L9068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9067-L9068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9067-L9068) · [Before (L8942-L8943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8942-L8943)

```diff
-                   }(Fm.assets))), (0, Fg.j)(Fm.files()), Om.refresh().then((mm => {
-                     null !== mm && console.info(`${Jc} texture pack models: ${mm.resent} of ${mm.delivered} files written again, ${mm.refetched} refetched`)
+                   }(SD.assets))), (0, yv.i)(SD.files()), kD.refresh().then((DD => {
+                     null !== DD && console.info(`${PI} texture pack models: ${DD.resent} of ${DD.delivered} files written again, ${DD.refetched} refetched`)
```

#### 926. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8952` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9077) · [Before (L8952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8952)

```diff
-                     const am = null === mm.gameSource && (0, ZX.e)(mm.pack);
+                     const cD = null === DD.gameSource && (0, Am.i)(DD.pack);
```

#### 927. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8956` → after: `L9081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9081) · [Before (L8956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8956)

```diff
-                     Ym.k.LK(JX.b, {
+                     nD.l.Ou(wm.b, {
```

#### 928. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8964` → after: `L9089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9089) · [Before (L8964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8964)

```diff
-                       xm && mm && console.info(`${Jc} the texture pack's animations are in (${Object.keys(mm).length} files)`)
+                       ED && DD && console.info(`${PI} the texture pack's animations are in (${Object.keys(DD).length} files)`)
```

#### 929. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8972` → after: `L9097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9097) · [Before (L8972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8972)

```diff
-                 maxTextureSize: () => Promise.resolve((0, ta.Zb)(document.createElement("canvas")))
+                 maxTextureSize: () => Promise.resolve((0, bc.Yb)(document.createElement("canvas")))
```

#### 930. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8976` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9101) · [Before (L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8976)

```diff
-               console.warn(`${Jc} the texture pack's terrain didn't load: the built atlas stays`, mm)
+               console.warn(`${PI} the texture pack's terrain didn't load: the built atlas stays`, DD)
```

#### 931. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8985` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9110) · [Before (L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8985)

```diff
-               Cm.setTextureLayers(mm) || Cm.isStopped || (console.warn(`${Jc} the core refused the texture names: textured Boxes draw textureNotFound`), ox())
+               gD.setTextureLayers(DD) || gD.isStopped || (console.warn(`${PI} the core refused the texture names: textured Boxes draw textureNotFound`), PE())
```

#### 932. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8993` → after: `L9118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9118) · [Before (L8993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L8993)

```diff
-                 console.warn(`${Jc} the texture names didn't load, so textured Boxes draw textureNotFound`, xm), ox()
+                 console.warn(`${PI} the texture names didn't load, so textured Boxes draw textureNotFound`, ED), PE()
```

#### 933. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9003-L9004` → after: `L9128-L9129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9128-L9129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9128-L9129) · [Before (L9003-L9004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9003-L9004)

```diff
-             const gm = (0, ta.ib)(Qm);
-             if (null === gm) return mm.crash(Zc, new Error(`this ${am} build has no openRenderer`)), !1;
+             const vD = (0, bc.kb)(aD);
+             if (null === vD) return DD.crash(GI, new Error(`this ${cD} build has no openRenderer`)), !1;
```

#### 934. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9006` → after: `L9131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9131) · [Before (L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9006)

```diff
-             jy = gm, (0, PQ.e)(gm), Wa(gm);
+             gy = vD, (0, ea.g)(vD), lc(vD);
```

#### 935. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9009-L9010` → after: `L9134-L9135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9134-L9135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9134-L9135) · [Before (L9009-L9010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9009-L9010)

```diff
-               const nm = null !== (cm = null === (Km = jc) || void 0 === Km ? void 0 : Km.pagePreviews()) && void 0 !== cm ? cm : null,
-                 Fm = null !== (ym = null === (em = jc) || void 0 === em ? void 0 : em.previewModule(Qm)) && void 0 !== ym ? ym : null;
+               const TD = null !== (sD = null === (ID = gI) || void 0 === ID ? void 0 : ID.pagePreviews()) && void 0 !== sD ? sD : null,
+                 SD = null !== (uD = null === (yD = gI) || void 0 === yD ? void 0 : yD.previewModule(aD)) && void 0 !== uD ? uD : null;
```

#### 936. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9012-L9014` → after: `L9137-L9139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9137-L9139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9137-L9139) · [Before (L9012-L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9012-L9014)

```diff
-                 null === nm || void 0 === nm || nm.endSession(!1), Ym = (0, qQ.c)().sampleCount, await (0, ta.f)(xm, gm, Om, Fb, Ym, await Xm), yQ.c.noteOpened();
-                 const mm = (0, ta.w)(Qm);
-                 null === mm && console.warn(`${Jc} this ${am} build has no image registry: sky and model images won't show`), (0, vg.h)(mm)
+                 null === TD || void 0 === TD || TD.endSession(!1), nD = (0, Ya.f)().sampleCount, await (0, bc.f)(ED, vD, kD, VF, nD, await mD), ua.b.noteOpened();
+                 const DD = (0, bc.A)(aD);
+                 null === DD && console.warn(`${PI} this ${cD} build has no image registry: sky and model images won't show`), (0, vv.g)(DD)
```

#### 937. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9016-L9017` → after: `L9141-L9142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9141-L9142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9141-L9142) · [Before (L9016-L9017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9016-L9017)

```diff
-                 (0, Ng.g)() && await (0, Kx.j)();
-                 const Qm = (0, Ng.I)();
+                 (0, Bv.c)() && await (0, IE.n)();
+                 const aD = (0, Bv.F)();
```

#### 938. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9019-L9020` → after: `L9144-L9145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9144-L9145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9144-L9145) · [Before (L9019-L9020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9019-L9020)

```diff
-                   const xm = (0, Za.m)(gm),
-                     am = `${Qm.why}${void 0===xm?"":` (${xm.message})`}`;
+                   const ED = (0, Mc.k)(vD),
+                     cD = `${aD.why}${void 0===ED?"":` (${ED.message})`}`;
```

#### 939. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9023` → after: `L9148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9148) · [Before (L9023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9023)

```diff
-                 Ym = await nm.bindSession(Fm, xm, (async mm => (0, ta.I)(gm, Zc, Om, mm, Fb, await Xm)))
+                 nD = await TD.bindSession(SD, ED, (async DD => (0, bc.M)(vD, GI, kD, DD, VF, await mD)))
```

#### 940. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9026` → after: `L9151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9151) · [Before (L9026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9026)

```diff
-               return (0, Aa.f)(mQ) && !(0, Ng.g)() && (0, AX.noteGlOpenFailure)("webgl1" === am ? "webgl" : "webgl2", (0, qQ.c)().sampleCount > 1),
+               return (0, wc.d)(dE) && !(0, Bv.c)() && (0, Mm.noteGlOpenFailure)("webgl1" === cD ? "webgl" : "webgl2", (0, Ya.f)().sampleCount > 1),
```

#### 941. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9028-L9031` → after: `L9153-L9156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9153-L9156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9153-L9156) · [Before (L9028-L9031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9028-L9031)

```diff
-                   if (!Ie || !(0, Aa.g)(mm) || (0, Ng.g)()) return !1;
-                   if (!(0, zx.j)()) return zx.v && (mm.message += cb), !1;
-                   (0, zx.D)(), (0, Aa.f)(mm) && (0, Ja.i)();
-                   return (0, AX.reportGlOpenReload)(mm.message), Kb(), yb(`the renderer couldn't open (${mm.message})`), !0
+                   if (!iS || !(0, wc.f)(DD) || (0, Bv.c)()) return !1;
+                   if (!(0, UE.k)()) return UE.t && (DD.message += SF), !1;
+                   (0, UE.y)(), (0, wc.d)(DD) && (0, Wc.h)();
+                   return (0, Mm.reportGlOpenReload)(DD.message), CF(), FF(`the renderer couldn't open (${DD.message})`), !0
```

#### 942. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9050` → after: `L9175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9175) · [Before (L9050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9050)

```diff
-                     return null !== (mm = Xm.call(Qm)) && void 0 !== mm ? mm : null
+                     return null !== (DD = mD.call(aD)) && void 0 !== DD ? DD : null
```

#### 943. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9054` → after: `L9179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9179) · [Before (L9054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9054)

```diff
-               }(xm, Ym), xe = Ym, (0, QY.d)(Ym), py = !0;
+               }(ED, nD), mS = nD, (0, Dn.e)(nD), ly = !0;
```

#### 944. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9057` → after: `L9182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9182) · [Before (L9057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9057)

```diff
-             return My.boundAtMs = null !== (nm = (0, Ng.L)()) && void 0 !== nm ? nm : bm, zK = bm, My.indirectHangs = (0, Ng.z)(), My.restoresSkipped = (0, Ng.N)(), console.info(`${Jc} ${am} renderer bound at ${Math.round(bm)} ms`), !mm.isStopped
+             return Yy.boundAtMs = null !== (TD = (0, Bv.H)()) && void 0 !== TD ? TD : CD, Ou = CD, Yy.indirectHangs = (0, Bv.w)(), Yy.restoresSkipped = (0, Bv.M)(), console.info(`${PI} ${cD} renderer bound at ${Math.round(CD)} ms`), !DD.isStopped
```

#### 945. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9059` → after: `L9184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9184) · [Before (L9059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9059)

```diff
-         hK = "webgl" === bm ? (0, Ia.f)(jm) : null;
+         Xu = "webgl" === CD ? (0, Xc.d)(hD) : null;
```

#### 946. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9061` → after: `L9186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9186) · [Before (L9061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9061)

```diff
-         null !== Tx && (0, cY.m)((() => Tx.pD()));
+         null !== GE && (0, nn.j)((() => GE.DW()));
```

#### 947. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9063` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9188) · [Before (L9063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9063)

```diff
-           console.warn(`${Jc} WebGL2's ${tm} look did not load: a join asks again`, mm)
+           console.warn(`${PI} WebGL2's ${bD} look did not load: a join asks again`, DD)
```

#### 948. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9066-L9067` → after: `L9191-L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9191-L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9191-L9192) · [Before (L9066-L9067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9066-L9067)

```diff
-           runMid: mm => ie || HK ? na.Wb.Refused : Cm.renderMid(mm),
-           midRefusal: mm => ie || HK ? MK : Cm.midRefusal(mm),
+           runMid: DD => US || ay ? kc.cc.Refused : gD.renderMid(DD),
+           midRefusal: DD => US || ay ? Yu : gD.midRefusal(DD),
```

#### 949. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9072` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9197) · [Before (L9072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9072)

```diff
-           (0, ix.t)(bm);
+           (0, fE.q)(CD);
```

#### 950. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9077` → after: `L9202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9202) · [Before (L9077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9077)

```diff
-               Fy: Qm,
+               Vy: aD,
```

#### 951. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9079` → after: `L9204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9204) · [Before (L9079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9079)

```diff
-                 (0, xO.q)(na.Cb.Resize, 0, mm / Qm, xm / Qm, (0, xO.f)(Qm))
+                 (0, Ek.u)(kc.Lb.Resize, 0, DD / aD, ED / aD, (0, Ek.j)(aD))
```

#### 952. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9082-L9083` → after: `L9207-L9208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9207-L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9207-L9208) · [Before (L9082-L9083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9082-L9083)

```diff
-                 const xm = (0, qQ.k)(mm);
-                 null !== xm && (0, xO.q)(na.Cb.Resize, 0, xm.cssWidth, xm.cssHeight, (0, xO.f)(xm.renderScale))
+                 const ED = (0, Ya.o)(DD);
+                 null !== ED && (0, Ek.u)(kc.Lb.Resize, 0, ED.cssWidth, ED.cssHeight, (0, Ek.j)(ED.renderScale))
```

#### 953. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9090` → after: `L9215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9215) · [Before (L9090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9090)

```diff
-           ly = mm, Qm.e(288).then((() => Qm(39573))).then((xm => {
+           hy = DD, aD.e(288).then((() => aD(39889))).then((ED => {
```

#### 954. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9096` → after: `L9221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9221) · [Before (L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9096)

```diff
-             console.warn(`${Jc} the developer tools didn't load: no captures this session`, mm)
+             console.warn(`${PI} the developer tools didn't load: no captures this session`, DD)
```

#### 955. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9098` → after: `L9223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9223) · [Before (L9098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9098)

```diff
-           const xm = "webgpu" === bm && null !== (rx = null === Fm || void 0 === Fm || null === (dx = Fm.adapter) || void 0 === dx ? void 0 : dx.vendor) && void 0 !== rx ? rx : null;
+           const ED = "webgpu" === CD && null !== (tE = null === SD || void 0 === SD || null === (KE = SD.adapter) || void 0 === KE ? void 0 : KE.vendor) && void 0 !== tE ? tE : null;
```

#### 956. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9103` → after: `L9228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9228) · [Before (L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9103)

```diff
-             fallbackReason: null !== (sx = null === Fm || void 0 === Fm ? void 0 : Fm.reason) && void 0 !== sx ? sx : null,
+             fallbackReason: null !== (HE = null === SD || void 0 === SD ? void 0 : SD.reason) && void 0 !== HE ? HE : null,
```

#### 957. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9109` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9234) · [Before (L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9109)

```diff
-             (0, Kn.M)("start", mQ), console.error(`${Jc} the quality steps didn't start`, mQ)
+             (0, yT.N)("start", dE), console.error(`${PI} the quality steps didn't start`, dE)
```

#### 958. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9116` → after: `L9241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9241) · [Before (L9116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9116)

```diff
-         hx && console.warn(`${Jc} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
+         qE && console.warn(`${PI} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
```

#### 959. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9119` → after: `L9244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9244) · [Before (L9119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9119)

```diff
-           const Om = null !== (Xm = null === mm || void 0 === mm ? void 0 : mm.reason) && void 0 !== Xm ? Xm : "none";
+           const kD = null !== (mD = null === DD || void 0 === DD ? void 0 : DD.reason) && void 0 !== mD ? mD : "none";
```

#### 960. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9145-L9148` → after: `L9270-L9273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9270-L9273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9270-L9273) · [Before (L9145-L9148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9145-L9148)

```diff
-         }(Fm, (0, FQ.k)(), (0, VQ.b)(), (() => ({
-           drawCheckToCome: "check" === (0, eQ.k)(),
-           webGpuDefaultOff: yx.e.isWebGpuDefaultOff(),
-           webGpuSettingOn: yx.e.get("clientEscMenuOptions").useWebGpu
+         }(SD, (0, Sa.l)(), (0, Fa.e)(), (() => ({
+           drawCheckToCome: "check" === (0, ya.e)(),
+           webGpuDefaultOff: uE.d.isWebGpuDefaultOff(),
+           webGpuSettingOn: uE.d.get("clientEscMenuOptions").useWebGpu
```

#### 961. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9150` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9275) · [Before (L9150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9150)

```diff
-         if ((0, SO.o)("webgpuloss")) {
+         if ((0, Gk.n)("webgpuloss")) {
```

#### 962. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9154-L9155` → after: `L9279-L9280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9279-L9280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9279-L9280) · [Before (L9154-L9155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9154-L9155)

```diff
-             reason: null !== (Nx = null === Fm || void 0 === Fm ? void 0 : Fm.reason) && void 0 !== Nx ? Nx : null,
-             source: null !== (wx = null === Fm || void 0 === Fm ? void 0 : Fm.source) && void 0 !== wx ? wx : null,
+             reason: null !== (JE = null === SD || void 0 === SD ? void 0 : SD.reason) && void 0 !== JE ? JE : null,
+             source: null !== (RE = null === SD || void 0 === SD ? void 0 : SD.source) && void 0 !== RE ? RE : null,
```

#### 963. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9159` → after: `L9284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9284) · [Before (L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9159)

```diff
-           (0, AY.d)((xm => {
+           (0, Wn.c)((ED => {
```

#### 964. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9163-L9165` → after: `L9288-L9290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9288-L9290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9288-L9290) · [Before (L9163-L9165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9163-L9165)

```diff
-         const Bx = "webgpu" === bm || "webgl" === bm && (vY.e || (0, YY.q)());
-         if (fK = (0, cx.d)(Bx ? Cm : null, Bx && null !== (nm = null === (gm = jc) || void 0 === gm ? void 0 : gm.pagePreviews().mF) && void 0 !== nm ? nm : null, Ux, ub, Fm, Bx ? hK : null), ie) return null;
-         if (nx.reserveAtJoin((0, Xg.e)(null !== xx && void 0 !== xx ? xx : DX.i)), Cm.isStopped) return null;
+         const LE = "webgpu" === CD || "webgl" === CD && (vn.f || (0, Tn.p)());
+         if (Ru = (0, sE.h)(LE ? gD : null, LE && null !== (TD = null === (vD = gI) || void 0 === vD ? void 0 : vD.pagePreviews().yC) && void 0 !== TD ? TD : null, BE, wF, SD, LE ? Xu : null), US) return null;
+         if (kE.reserveAtJoin((0, av.g)(null !== DE && void 0 !== DE ? DE : Vm.h)), gD.isStopped) return null;
```

#### 965. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9167` → after: `L9292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9292) · [Before (L9167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9167)

```diff
-             const mm = (0, XY.f)();
+             const DD = (0, an.k)();
```

#### 966. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9198` → after: `L9323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9323) · [Before (L9198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9198)

```diff
-               wb(Cm, Ee, "budget", !0, "animationFrame") && (Ae.animationFrame(WK, Cm.lastFrameKind, Ee), (0, uQ.i)(Cm.lastFrameKind) && aV() && (0, jQ.e)(mm, Ib), Sb(Ee && Ge, mm), Ue.frame(Cm.lastFrameKind, Ee && aV(), mm), Ne.frame(Cm.lastFrameKind, Ee && aV()), (0, uQ.e)(Cm.l … [truncated]
+               xF(gD, zS, "budget", !0, "animationFrame") && (NS.animationFrame(pu, gD.lastFrameKind, zS), (0, Va.g)(gD.lastFrameKind) && Tj() && (0, ha.e)(DD, iF), HF(zS && JS, DD), oS.frame(gD.lastFrameKind, zS && Tj(), DD), LS.frame(gD.lastFrameKind, zS && Tj()), (0, Va.c)(gD.l … [truncated]
```

#### 967. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9208-L9210` → after: `L9333-L9335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9333-L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9333-L9335) · [Before (L9208-L9210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9208-L9210)

```diff
-                 replay: (0, Lm.n)(),
-                 previewsDraw: !0 === (null === (xm = jc) || void 0 === xm ? void 0 : xm.pagePreviews().Fy),
-                 renderPending: py ? mm.headerWord(ga.gb.RenderPending) : 0
+                 replay: (0, pD.p)(),
+                 previewsDraw: !0 === (null === (ED = gI) || void 0 === ED ? void 0 : ED.pagePreviews().Vy),
+                 renderPending: ly ? DD.headerWord(Tc.lb.RenderPending) : 0
```

#### 968. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9223-L9224` → after: `L9348-L9349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9348-L9349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9348-L9349) · [Before (L9223-L9224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9223-L9224)

```diff
-         JK = Rx, requestAnimationFrame(qx), Cm.warmBeforeJoin((0, hn.d)(null), Nn.e.Home), 0 === Ce && function(mm) {
-           if (mm.has("inputLog") && (0, tn.f)((mm => {
+         Pu = ZE, requestAnimationFrame(YE), gD.warmBeforeJoin((0, BT.d)(null), RT.b.Home), 0 === DC && function(DD) {
+           if (DD.has("inputLog") && (0, wT.h)((DD => {
```

#### 969. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9230` → after: `L9355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9355) · [Before (L9230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9230)

```diff
-               console.info(`${An} input ${xm} ${Qm?"down":"up"} press ${am} at ${performance.now().toFixed(1)}`)
+               console.info(`${AT} input ${ED} ${aD?"down":"up"} press ${cD} at ${performance.now().toFixed(1)}`)
```

#### 970. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9255` → after: `L9380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9380) · [Before (L9255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9255)

```diff
-         (xm(mK), nK(null !== mm), null !== mm ? (om = performance.now(), Im("ok"), Ze.reach("core_ready", performance.now())) : (wm(), Ze.done()), aK(mm), null === mm) ? null === (Qm = jc) || void 0 === Qm || Qm.pagePreviews().endSession(null === (0, Ex.p)()): EK("booted")
+         (ED(cu), su(null !== DD), null !== DD ? (PD = performance.now(), XD("ok"), GS.reach("core_ready", performance.now())) : (RD(), GS.done()), Tu(DD), null === DD) ? null === (aD = gI) || void 0 === aD || aD.pagePreviews().endSession(null === (0, oE.o)()): zu("booted")
```

#### 971. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9273` → after: `L9398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9398) · [Before (L9273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9273)

```diff
-         console.warn(`${Jc} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, mm)
+         console.warn(`${PI} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, DD)
```

#### 972. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9291` → after: `L9416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9416) · [Before (L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9291)

```diff
-         if ((null === (am = this.held) || void 0 === am ? void 0 : am.module) === mm && (0, ba.Xc)(this.held.files, xm)) return !1;
+         if ((null === (cD = this.held) || void 0 === cD ? void 0 : cD.module) === DD && (0, Cc.cd)(this.held.files, ED)) return !1;
```

#### 973. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9307` → after: `L9432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9432) · [Before (L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9307)

```diff
-                 ("error" === mm[xm] ? console.error : console.warn)(`Animation for the texture pack: ${mm[xm+1]}: ${mm[xm+2]}`)
+                 ("error" === DD[ED] ? console.error : console.warn)(`Animation for the texture pack: ${DD[ED+1]}: ${DD[ED+2]}`)
```

#### 974. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9314-L9315` → after: `L9439-L9440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9439-L9440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9439-L9440) · [Before (L9314-L9315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9314-L9315)

```diff
-           const am = (null !== (nm = this.deps.retryAfterMs) && void 0 !== nm ? nm : Da)[Qm];
-           return void 0 === am || gm instanceof ua || (0, Va.j)(mm) || setTimeout((() => {
+           const cD = (null !== (TD = this.deps.retryAfterMs) && void 0 !== TD ? TD : jc)[aD];
+           return void 0 === cD || vD instanceof Vc || (0, Fc.h)(DD) || setTimeout((() => {
```

#### 975. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9322` → after: `L9447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9447) · [Before (L9322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9322)

```diff
-           return mm.kp(xm)
+           return DD.YL(ED)
```

#### 976. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9332` → after: `L9457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9457) · [Before (L9332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9332)

```diff
-         if (this.held = null, (null === xm || void 0 === xm ? void 0 : xm.module) === mm && !(0, Va.j)(mm)) try {
+         if (this.held = null, (null === ED || void 0 === ED ? void 0 : ED.module) === DD && !(0, Fc.h)(DD)) try {
```

#### 977. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9337` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9462) · [Before (L9337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9337)

```diff
-       compiler: Ka.d,
+       compiler: Ic.c,
```

#### 978. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9353` → after: `L9478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9478) · [Before (L9353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9353)

```diff
-           } = await Qm.e(161).then((() => Qm(55899)));
+           } = await aD.e(161).then((() => aD(56301)));
```

#### 979. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9377-L9378` → after: `L9502-L9503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9502-L9503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9502-L9503) · [Before (L9377-L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9377-L9378)

```diff
-       Fy = null, qb(), (0, GX.e)();
-       const em = (0, rX.gb)("wasm", SV);
+       Vy = null, ZF(), (0, rm.g)();
+       const yD = (0, Km.fb)("wasm", Hj);
```

#### 980. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9386` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9511) · [Before (L9386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9386)

```diff
-           kind: "bQ"
+           kind: "ka"
```

#### 981. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9391` → after: `L9516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9516) · [Before (L9391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9391)

```diff
-         if (bm = performance.now(), !cm()) oV(null !== (Dm = null === (um = mm.target.session) || void 0 === um ? void 0 : um.gameNameWithVariation) && void 0 !== Dm ? Dm : null);
+         if (CD = performance.now(), !sD()) Kj(null !== (jD = null === (VD = DD.target.session) || void 0 === VD ? void 0 : VD.gameNameWithVariation) && void 0 !== jD ? jD : null);
```

#### 982. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9398` → after: `L9523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9523) · [Before (L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9398)

```diff
-             kind: "bQ"
+             kind: "ka"
```

#### 983. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9404` → after: `L9529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9529) · [Before (L9404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9404)

```diff
-           Bm(), mm || dm || null !== rm && "ok" !== rm || (dm = !0, (0, Vm.db)("wasm_boot_wait", performance.now(), `${Tm}:${xm()}:${(0,tm.f)()}`)), fm++;
+           LD(), DD || KD || null !== tD && "ok" !== tD || (KD = !0, (0, FD.hb)("wasm_boot_wait", performance.now(), `${GD}:${ED()}:${(0,bD.f)()}`)), rD++;
```

#### 984. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9419` → after: `L9544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmPlay.js#L9544) · [Before (L9419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/wasmPlay.js#L9419)

```diff
-             if (Jm.c.markGameEngineConstructed(), Sm) return;
+             if (WD.b.markGameEngineConstructed(), ND) return;
```
