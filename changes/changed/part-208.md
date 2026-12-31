# Changed — Bundle Modifications Report (Part 208 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `208 / 210` (**247** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 207](part-207.md) · [Part 209 →](part-209.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23584-L23698` → after: `L90450-L90553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90450-L90553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90450-L90553) · [Before (L23584-L23698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23584-L23698)

```diff
- 
-           function Cm(mm) {
-             var xm, Qm;
-             const am = null !== (xm = null === (Qm = Gm()) || void 0 === Qm ? void 0 : Qm.recoveredGuestId) && void 0 !== xm ? xm : null;
-             return null !== am && lm(mm) === am ? am : null
-           }
- 
-           function Rm() {
-             return Pm(null), null === Em() && Hm(), sm() && (Ym.f.setItem(Zm, `${Im()}.`), Ym.b.removeItem(km, Am), jm()), Ym.b.removeItem(Vm, Am), Ym.b.removeItem(Jm, Am), Ym.f.removeItem(Dm), Ym.f.removeItem(tm), ax.keep(null)
-           }
- 
-           function Hm() {
-             Ym.b.removeItem(bm), Ym.b.removeItem(tm)
-           }
- 
-           function mx(mm) {
- ... (99 more removed lines; see GitHub link above)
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
+ ... (88 more added lines; see GitHub link above)
```

#### 863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23700-L23723` → after: `L90555-L90736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90555-L90736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90555-L90736) · [Before (L23700-L23723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23700-L23723)

```diff
-                   this.changed()
-                 }
-               }
-               holds(mm) {
-                 const xm = this.held;
-                 return void 0 === xm || null === mm || null === xm ? xm === mm : xm.token === mm.token && xm.fromRecovery === mm.fromRecovery && xm.accountId === mm.accountId
-               }
-               take(mm) {
-                 this.read = !0, this.held = mm;
-                 const xm = null === mm ? null : this.page.idOf(mm.token);
-                 null !== mm && null === xm && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
-                 const Qm = null === mm || null === xm ? null : {
-                     ...mm,
-                     accountId: xm
-                   },
-                   am = this.page.stored();
- ... (8 more removed lines; see GitHub link above)
+                 }]
+               }]
+             }]
+           }]
+         },
+         [ya]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "Td",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "fd",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "Wd",
+             [fc(rc[82])]: fc(rc[108])
+ ... (166 more added lines; see GitHub link above)
```

#### 864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23725-L23726` → after: `L90738-L90761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90738-L90761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90738-L90761) · [Before (L23725-L23726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23725-L23726)

```diff
-               changed() {
-                 for (const mm of this.listeners) mm()
+             }
+           }, {
+             [fc(rc[87])]: "eE",
+             [fc(rc[82])]: [{
+               [fc(rc[82])]: fc(rc[50]),
+               [fc(rc[83])]: {
+                 [fc(rc[82])]: fc(rc[85]),
+                 [fc(rc[86])]: [{
+                   [fc(rc[87])]: rc[153],
+                   [fc(rc[69]) + rc[89]]: rc[54],
+                   [fc(rc[82])]: [fc(rc[90]), fc(rc[94])]
+                 }, {
+                   [fc(rc[87])]: "QE",
+                   [fc(rc[69]) + rc[89]]: rc[54],
+                   [fc(rc[82])]: [fc(rc[90]), Rc]
+                 }, {
+ ... (8 more added lines; see GitHub link above)
```

#### 865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23728-L23780` → after: `L90763-L90830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90763-L90830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90763-L90830) · [Before (L23728-L23780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23728-L23780)

```diff
-             }((async () => (await Promise.resolve().then((() => Qm(2345)))).appBridge), {
-               stored: () => {
-                 const mm = Bm();
-                 return null === mm ? null : Lm(mm)
-               },
-               restore: mm => {
-                 let {
-                   token: xm,
-                   fromRecovery: Qm
-                 } = mm;
-                 qm(xm, Qm)
-               },
-               idOf: lm
-             }, Qx, xx && null === Qx && (0, Om.g)(), xx ? (0, Om.i)() : void 0),
-             Xx = null === Bm(),
-             Ox = sm() ? null !== Em() : null,
- ... (37 more removed lines; see GitHub link above)
+             }]
+           }, {
+             [fc(rc[87])]: "yE",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "kE",
+             [fc(rc[82])]: Rc
+           }, {
+             [fc(rc[87])]: "oE",
+             [fc(rc[82])]: Rc
+           }, {
+             [fc(rc[87])]: "gE",
+             [fc(rc[82])]: Rc
+           }, {
+             [fc(rc[87])]: "mE",
+             [fc(rc[82])]: Rc
+ ... (52 more added lines; see GitHub link above)
```

#### 866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23782-L23801` → after: `L90832-L90895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90832-L90895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90832-L90895) · [Before (L23782-L23801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23782-L23801)

```diff
- 
-           function nm(mm, xm, Qm) {
-             return Om(mm, xm) && Xm(xm, Qm)
-           }
-           Qm.d(xm, {
-             b: () => Xm,
-             e: () => nm,
-             h: () => am,
-             i: () => Om
-           })
-         }, , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Om,
-             i: () => Xm,
-             l: () => am,
-             m: () => nm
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

#### 867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23803-L23819` → after: `L90897-L90929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90897-L90929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90897-L90929) · [Before (L23803-L23819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23803-L23819)

```diff
-           class Xm extends Error {}
-           class Om {
-             constructor(mm, xm) {
-               let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
-               this.ms = mm, this.onExpired = xm, this.hidden = Qm, this.left = 0, this.last = 0, this.visible = !0, this.timer = null, this.restart()
-             }
-             restart() {
-               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
-                 this.Py()
-               }), 250)
-             }
-             elapsedMs() {
-               const mm = null !== this.timer && this.visible && !this.hidden() ? Math.min(performance.now() - this.last, 1e3) : 0;
-               return this.ms - this.left + mm
-             }
-             stop() {
- ... (1 more removed lines; see GitHub link above)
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

#### 868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23821-L23824` → after: `L90931-L91158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90931-L91158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90931-L91158) · [Before (L23821-L23824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23821-L23824)

```diff
-             Py() {
-               const mm = performance.now(),
-                 xm = this.visible;
-               this.visible = !this.hidden(), xm && this.visible && (this.left -= Math.min(mm - this.last, 1e3)), this.last = mm, this.left <= 0 && (this.stop(), this.onExpired())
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

#### 869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23826-L23920` → after: `L91160-L91211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91160-L91211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91160-L91211) · [Before (L23826-L23920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23826-L23920)

```diff
-           }
- 
-           function nm(mm, xm, Qm) {
-             let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
-               gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am;
-             return new Promise(((am, Ym) => {
-               let cm = !1;
-               const Km = new Om(xm, (() => {
-                 cm = !0, Ym(new Xm(Qm))
-               }), gm);
-               mm.then((mm => {
-                 Km.stop(), cm ? nm(mm) : (cm = !0, am(mm))
-               }), (mm => {
-                 Km.stop(), cm || (cm = !0, Ym(mm))
-               }))
-             }))
- ... (79 more removed lines; see GitHub link above)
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
+ ... (36 more added lines; see GitHub link above)
```

#### 870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23922-L23938` → after: `L91213-L91380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91213-L91380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91213-L91380) · [Before (L23922-L23938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23922-L23938)

```diff
-               }(Fm())
-           }
- 
-           function Jm() {
-             document.documentElement.clientWidth === um && Vm(document.activeElement) || tm()
-           }
- 
-           function Am(mm) {
-             Vm(mm.relatedTarget) || setTimeout((() => {
-               Vm(document.activeElement) || tm()
-             }), Dm)
-           }
- 
-           function Zm() {
-             if (null === Km) {
-               if (!ym()) return Km = !1, !1;
- ... (1 more removed lines; see GitHub link above)
+               }, {
+                 [fc(rc[87])]: fc(rc[158]) + fc(rc[101]),
+                 [fc(rc[82])]: [fc(rc[90]), {
+                   [fc(rc[87])]: "lX",
+                   [fc(rc[82])]: fc(rc[85]),
+                   [fc(rc[86])]: [{
+                     [fc(rc[87])]: rc[164],
+                     [fc(rc[82])]: [fc(rc[90]), fc(rc[108])],
+                     [fc(rc[69]) + rc[89]]: rc[54]
+                   }, {
+                     [fc(rc[87])]: "FX",
+                     [fc(rc[82])]: fc(rc[108])
+                   }, {
+                     [fc(rc[87])]: "PX",
+                     [fc(rc[82])]: fc(rc[108])
+                   }, {
+ ... (152 more added lines; see GitHub link above)
```

#### 871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23940-L23950` → after: `L91382-L91405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91382-L91405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91382-L91405) · [Before (L23940-L23950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23940-L23950)

```diff
-             return Km
-           }
- 
-           function km(mm) {
-             var xm;
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm()) && null !== (xm = mm.cameraFOVPortrait) && void 0 !== xm ? xm : mm.cameraFOV
-           }
- 
-           function om(mm) {
-             return Zm(), Pm.add(mm), () => {
-               Pm.delete(mm)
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

#### 872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23952-L24018` → after: `L91407-L91549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91407-L91549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91407-L91549) · [Before (L23952-L24018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23952-L24018)

```diff
-           }
- 
-           function Sm(mm) {
-             return Math.min(Xm * mm / 100, Om)
-           }
- 
-           function Tm(mm) {
-             const xm = Sm(km(mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm()));
-             return mm.touchscreenSensitivity * Math.tan(xm / 2) / Math.tan(Sm(nm) / 2)
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Am,
-             f: () => Zm,
-             g: () => um,
-             i: () => Pm,
- ... (51 more removed lines; see GitHub link above)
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

#### 873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24020-L24044` → after: `L91551-L91604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91551-L91604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91551-L91604) · [Before (L24020-L24044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24020-L24044)

```diff
-           }
- 
-           function om(mm) {
-             const [xm, Qm] = (0, am.useState)((() => Zm(mm))), nm = (0, am.useRef)(null === bm ? null : Vm), gm = (0, am.useRef)(mm);
-             gm.current = mm;
-             const cm = (0, am.useRef)(xm);
-             return cm.current = xm, (0, am.useEffect)((() => {
-               const mm = () => {
-                   const mm = Zm(gm.current);
-                   mm !== cm.current && (cm.current = mm, Qm(mm))
-                 },
-                 xm = null === bm;
-               return xm && (Km = Zm(um), ym = 0, bm = km(Jm)), Ym.add(mm), xm || nm.current !== Vm ? mm() : function(mm) {
-                 if (null !== Dm) return void Dm.add(mm);
-                 const xm = new Set([mm]);
-                 Dm = xm, (0, Om.c)().then((() => {
- ... (9 more removed lines; see GitHub link above)
+           }, {
+             [fc(rc[87])]: rc[175],
+             [fc(rc[82])]: {
+               [fc(rc[82])]: fc(rc[50]),
+               [fc(rc[83])]: Pc
+             }
+           }]
+         },
+         [ka]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: rc[157],
+             [fc(rc[69]) + rc[89]]: rc[54],
+             [fc(rc[82])]: [fc(rc[90]), fc(rc[84])]
+           }]
+         },
+ ... (38 more added lines; see GitHub link above)
```

#### 874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24046-L24067` → after: `L91606-L91619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91606-L91619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91606-L91619) · [Before (L24046-L24067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24046-L24067)

```diff
-             }), []), xm
-           }
-         }, , , (mm, xm, Qm) => {
-           function am() {
-             return new Promise((mm => {
-               requestAnimationFrame((() => {
-                 setTimeout(mm, 0)
-               })), setTimeout((() => {
-                 setTimeout(mm, 100)
-               }), 0)
-             }))
-           }
- 
-           function Xm(mm, xm) {
-             let Qm = !1;
-             requestAnimationFrame((() => {
- ... (6 more removed lines; see GitHub link above)
+               return pU
+             }, console.log(UU[rc[1]]))
+           }(), UU[rc[29]] = UU[rc[2]][UU[rc[13]]], UU[rc[29]] === rc[18]) {
+           function pU(...UU) {
+             for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = '6bJBOoF1vHZ,flm!/QpN#sC:|~8i43aK2)^U{.<&@dVuLEgzcRh]w%7"TyPA9$=GMIj`}X0?*DYek+x[r(nt>S_5W;q', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[rc[19]] = UU[rc[1]].length, UU[rc[14]] = [], UU[rc[35]] = rc[2], UU[rc[8]] = rc[2], UU[-rc[178 … [truncated]
+               if (UU[rc[177]] = UU[rc[0]].indexOf(UU[rc[1]][UU[rc[10]]]), UU[rc[177]] !== -rc[0])
+                 if (UU[-rc[178]] < rc[2]) UU[-rc[178]] = UU[rc[177]];
+                 else {
+                   ic(UU[-rc[178]] += UU[rc[177]] * rc[34], UU[rc[35]] |= UU[-rc[178]] << UU[rc[8]], UU[rc[8]] += (UU[-rc[178]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                   do {
+                     ic(UU[rc[14]].push(UU[rc[35]] & rc[11]), UU[rc[35]] >>= rc[10], UU[rc[8]] -= rc[10])
+                   } while (UU[rc[8]] > rc[26]);
+                   UU[-rc[178]] = -rc[0]
+                 } return UU[-rc[178]] > -rc[0] && UU[rc[14]].push((UU[rc[35]] | UU[-rc[178]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[14]])
```

#### 875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24070-L24085` → after: `L91622-L91650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91622-L91650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91622-L91650) · [Before (L24070-L24085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24070-L24085)

```diff
-           function Om(mm) {
-             let xm, Qm, am = !1;
-             const Xm = () => {
-                 am = !0, cancelAnimationFrame(nm), clearTimeout(xm), clearTimeout(Qm), clearTimeout(gm)
-               },
-               Om = () => {
-                 am || (Xm(), mm())
-               },
-               nm = requestAnimationFrame((() => {
-                 xm = setTimeout(Om, 0)
-               })),
-               gm = setTimeout((() => {
-                 Qm = setTimeout(Om, 250)
-               }), 0);
-             return () => {
-               am || Xm()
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

#### 876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24101-L24111` → after: `L91653-L91654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91653-L91654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91653-L91654) · [Before (L24101-L24111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24101-L24111)

```diff
-           function Xm(mm) {
-             return "undefined" !== typeof window && window.matchMedia(mm).matches
-           }
- 
-           function Om(mm, xm) {
-             const Qm = window.matchMedia(mm),
-               am = () => {
-                 xm(Qm.matches)
-               };
-             return Qm.addEventListener("change", am), () => {
-               Qm.removeEventListener("change", am)
+             function XU(...UU) {
+               return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = cU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
```

#### 877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24149-L24211` → after: `L91657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91657) · [Before (L24149-L24211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24149-L24211)

```diff
-           function ym(mm, xm, Qm) {
-             const am = mm.cameraFOV !== xm.cameraFOV,
-               nm = !Ym() && am;
-             nm && !Qm && Xm.f.setItem(Om, !0), (mm.cameraFOVPortrait !== xm.cameraFOVPortrait || nm) && (mm.cameraFOVPortrait === cm() ? Xm.f.removeItem("cameraFOVPortrait") : Xm.f.setItem("cameraFOVPortrait", mm.cameraFOVPortrait))
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Om,
-             d: () => nm
-           });
-           var am = Qm(32);
-           const Xm = "purchaseProtectionPending";
- 
-           function Om() {
-             return am.f.getItem(Xm)
-           }
- ... (47 more removed lines; see GitHub link above)
+             function dU() {
```

#### 878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24213` → after: `L91659-L91663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91659-L91663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91659-L91663) · [Before (L24213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24213)

```diff
-               Qm.disconnect(), null === (mm = xm) || void 0 === mm || mm()
+               ic(UU = function(...pU) {
+                 return ic(pU[rc[12]] = rc[26], pU[rc[29]] = rc[139]), pU[rc[45]] >= pU[rc[13]].length ? rc[209] : pU[rc[24]]["" + pU[rc[31]] + pU[rc[16]] + pU[rc[45]]] !== rc[18] ? pU[rc[24]]["" + pU[rc[31]] + pU[rc[16]] + pU[rc[45]]] : (pU[rc[13]][pU[rc[45]]] === pU[rc[2]][pU[rc … [truncated]
+               }, console.log((function(...pU) {
+                 return ic(pU[rc[12]] = rc[31], pU[rc[31]] = {}), pU[rc[13]].length !== pU[rc[2]].length + pU[rc[0]].length ? rc[139] : UU(pU[rc[2]], pU[rc[0]], pU[rc[13]], rc[2], rc[2], rc[2], pU[rc[31]])
+               })))
```

#### 879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24215-L24269` → after: `L91665-L91676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91665-L91676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91665-L91676) · [Before (L24215-L24269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24215-L24269)

```diff
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => rm,
-             e: () => om
-           });
-           var am = Qm(1165),
-             Xm = Qm(1161),
-             Om = Qm(89),
-             nm = Qm(23),
-             gm = Qm(32);
-           const Ym = ["log", "info", "warn", "error", "debug"],
-             cm = 1e3,
-             Km = "devConsoleCapture",
-             ym = 6e4;
-           let em = !1,
- ... (39 more removed lines; see GitHub link above)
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
```

#### 880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24274-L24290` → after: `L91679-L91681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91679-L91681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91679-L91681) · [Before (L24274-L24290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24274-L24290)

```diff
-           function km() {
-             em = !1, um = [], Pm = 0, window.removeEventListener("error", Jm), window.removeEventListener("unhandledrejection", Am);
-             for (const [mm, {
-                 original: xm,
-                 wrapper: Qm
-               }] of bm) console[mm] === Qm && (console[mm] = xm);
-             bm.clear()
-           }
- 
-           function om() {
-             const mm = [...um.slice(Pm), ...um.slice(0, Pm)];
-             return Vm = !0, km(), mm
-           }
- 
-           function Sm() {
-             return ((0, Om.isMobile)() || (0, Om.isMobileApp)()) && !("VConsole" in window)
- ... (1 more removed lines; see GitHub link above)
+               function sU(...UU) {
+                 return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = HU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+               }
```

#### 881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24292-L24294` → after: `L91683-L91687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91683-L91687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91683-L91687) · [Before (L24292-L24294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24292-L24294)

```diff
-           function Tm(mm) {
-             if (null !== mm.type) return (0, Xm.g)(mm) ? (Fm = !0, !0 !== gm.f.getItem(Km) && gm.f.setItem(Km, !0), Dm = !0, void(Sm() && Zm())) : void((mm.type !== am.b.ANONYMOUS || Fm) && (Fm = !1, Dm && (Dm = !1, gm.f.removeItem(Km)), em && km()))
-           }
+               function hU(...UU) {
+                 ic(UU[rc[12]] = rc[2], UU[rc[183]] = function(...UU) {
+                   function pU(...UU) {
+                     return UU[rc[12]] = rc[13], dU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])))
+                   }
```

#### 882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24296-L24306` → after: `L91689-L91691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91689-L91691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91689-L91691) · [Before (L24296-L24306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24296-L24306)

```diff
-           function rm() {
-             Dm = !0 === gm.f.getItem(Km), Dm && Sm() && (Zm(), setTimeout((() => {
-               Fm || km()
-             }), ym)), nm.k.subscribe("userContextUpdated", Tm)
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am,
-             g: () => Xm
-           });
-           const am = !1;
+                   function aU(...UU) {
+                     return UU[rc[12]] = rc[31], HU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])), UU[rc[13]])
+                   }
```

#### 883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24308-L24350` → after: `L91693-L91695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91693-L91695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91693-L91695) · [Before (L24308-L24350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24308-L24350)

```diff
-           function Xm(mm) {
-             return am || mm.playerHasRank("developer")
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => am,
-             f: () => Ym,
-             j: () => gm,
-             k: () => nm,
-             m: () => Xm,
-             q: () => Om
-           });
-           let am = function(mm) {
-             return mm.ANONYMOUS = "ANONYMOUS", mm.GOOGLE = "FIREBASE", mm.DISCORD = "DISCORD", mm.CRAZY_GAMES = "CRAZY_GAMES", mm.APPLE = "APPLE", mm.MICROSOFT = "MICROSOFT", mm.MSN = "MSN", mm.PLAY_GAMES = "PLAY_GAMES", mm.GAME_CENTER = "GAME_CENTER", mm
-           }({});
-           const Xm = [am.GOOGLE, am.APPLE, am.MICROSOFT],
- ... (27 more removed lines; see GitHub link above)
+                   function EU(...UU) {
+                     return UU[rc[12]] = rc[0], DU(rU(hU(UU[rc[2]]), UU[rc[2]].length * rc[10]))
+                   }
```

#### 884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24352-L24377` → after: `L91697-L91717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91697-L91717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91697-L91717) · [Before (L24352-L24377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24352-L24377)

```diff
-           function gm(mm) {
-             return mm.visible || void 0 !== mm.pageAgeS && mm.pageAgeS <= 60
-           }
-           const Ym = "undefined" === typeof window ? null : function() {
-             const mm = (0, nm.s)(),
-               xm = (0, nm.U)(3e5).filter(gm),
-               {
-                 pathname: Qm,
-                 search: am,
-                 hash: Om
-               } = window.location,
-               Ym = function(mm) {
-                 var xm, Qm;
-                 return mm.toLowerCase().startsWith(Xm.c) ? null : null !== (xm = null === (Qm = /^\/play\/([^/]+)/i.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
-               }(Qm);
-             if (null === mm || !gm(mm) || xm.length < 2 || null === Ym) return null;
- ... (10 more removed lines; see GitHub link above)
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

#### 885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24379-L24382` → after: `L91719-L91731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91719-L91731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91719-L91731) · [Before (L24379-L24382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24379-L24382)

```diff
-           function ym() {
-             var mm;
-             return null !== (mm = (0, Om.d)()) && void 0 !== mm ? mm : 0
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

#### 886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24384-L24388` → after: `L91733-L91744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91733-L91744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91733-L91744) · [Before (L24384-L24388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24384-L24388)

```diff
-           function em() {
-             if (null === cm || ym() !== Km) return null;
-             const mm = cm;
-             return cm = null, mm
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

#### 887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24390-L24416` → after: `L91746-L91747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91746-L91747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91746-L91747) · [Before (L24390-L24416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24390-L24416)

```diff
-           function Fm(mm) {
-             var xm;
-             const Qm = Date.now();
-             return {
-               game: mm.game,
-               killsInWindow: String(mm.kills.length),
-               kills: mm.kills.map((mm => {
-                 const xm = void 0 === mm.pageAgeS ? "?" : String(mm.pageAgeS);
-                 return `${mm.client}_${mm.visible?"visible":"hidden"}_${Math.round((Qm-mm.at)/1e3)}sago_age${xm}s`
-               })).join(","),
-               navigation: null !== (xm = (0, nm.F)()) && void 0 !== xm ? xm : "unknown"
-             }
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Ym,
- ... (11 more removed lines; see GitHub link above)
+                   function dU(pU) {
+                     var aU, EU, cU, XU;
```

#### 888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24418-L24443` → after: `L91749-L91760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91749-L91760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91749-L91760) · [Before (L24418-L24443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24418-L24443)

```diff
-           function cm(mm) {
-             return mm = function(mm, xm) {
-               var Qm, am;
-               const Xm = new URLSearchParams(xm),
-                 Om = Xm.get("lobby"),
-                 gm = Xm.get("vm"),
-                 Ym = null !== (Qm = Om) && void 0 !== Qm ? Qm : mm.lobbyName,
-                 cm = void 0 === Ym ? void 0 : null !== (am = Xm.get(nm.q)) && void 0 !== am ? am : void 0,
-                 Km = null !== gm && void 0 !== gm ? gm : mm.directJoinVmUrl;
-               if (Ym === mm.lobbyName && Km === mm.directJoinVmUrl && cm === mm.review) return mm;
-               return {
-                 ...mm,
-                 lobbyName: Ym,
-                 directJoinVmUrl: Km,
-                 review: cm
-               }
- ... (10 more removed lines; see GitHub link above)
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

#### 889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24445-L24447` → after: `L91762-L91775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91762-L91775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91762-L91775) · [Before (L24445-L24447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24445-L24447)

```diff
-           function Km(mm, xm, Qm) {
-             return null === Qm || mm !== Ym && xm !== Qm.getLobbyName() ? null : Qm
-           }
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

#### 890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24449-L24490` → after: `L91777-L91787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91777-L91787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91777-L91787) · [Before (L24449-L24490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24449-L24490)

```diff
-           function ym(mm) {
-             return (0, am.i)(null !== mm && void 0 !== mm ? mm : "") !== Xm.b.STANDARD
-           }
-           async function em(mm, xm) {
-             const Qm = await xm.getActivitySdk(),
-               {
-                 channelId: am,
-                 guildId: Xm
-               } = Qm.getCurrentChannelAndGuild();
-             if (mm !== function(mm, xm) {
-                 return null !== xm ? Om.k.lobbyNameOf(xm) : Om.i.lobbyNameOf(mm)
-               }(am, Xm)) return {
-               next: "joinByName"
-             };
-             if (null !== Xm) {
-               if (!(await xm.getUserContext()).isLoggedIn()) return {
- ... (26 more removed lines; see GitHub link above)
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

#### 891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24492-L24563` → after: `L91789-L91793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91789-L91793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91789-L91793) · [Before (L24492-L24563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24492-L24563)

```diff
-           function Xm(mm, xm) {
-             const Qm = am();
-             return null === Qm || "PUSH" !== xm || window.history.state.key === mm.key ? Qm : Qm + 1
-           }
-           Qm.d(xm, {
-             d: () => am,
-             g: () => Xm
-           })
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             C: () => Em,
-             F: () => Hm,
-             I: () => yx,
-             L: () => tx,
-             M: () => ex,
-             N: () => tm,
- ... (56 more removed lines; see GitHub link above)
+                   function sU(UU) {
+                     var pU, aU, EU, cU = "";
+                     for (pU = -rc[0]; ++pU < UU.length;) ic(aU = UU.charCodeAt(pU), EU = pU + rc[0] < UU.length ? UU.charCodeAt(pU + rc[0]) : rc[2]), 55296 <= aU && aU <= 56319 && 56320 <= EU && EU <= 57343 && ic(aU = 65536 + ((aU & rc[199]) << rc[185]) + (EU & rc[199]), pU++), a … [truncated]
+                     return cU
+                   }
```

#### 892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24565-L24577` → after: `L91795-L91799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91795-L91799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91795-L91799) · [Before (L24565-L24577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24565-L24577)

```diff
-           function Um(mm, xm) {
-             const Qm = Im(mm, xm);
-             Mm();
-             const am = {
-               startedAt: Qm.startedAt,
-               endedAt: null
-             };
-             return km.push(am), {
-               end: () => {
-                 Am === Qm && pm(), km = km.filter((mm => mm !== am))
-               }
-             }
-           }
+                   function hU(...UU) {
+                     for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = Array(UU[rc[2]].length >> rc[13])), UU[rc[1]] = rc[2]; UU[rc[1]] < UU[rc[29]].length; UU[rc[1]]++) UU[rc[29]][UU[rc[1]]] = rc[2];
+                     for (UU[rc[1]] = rc[2]; UU[rc[1]] < UU[rc[2]].length * rc[10]; UU[rc[1]] += rc[10]) UU[rc[29]][UU[rc[1]] >> rc[45]] |= (UU[rc[2]].charCodeAt(UU[rc[1]] / rc[10]) & rc[11]) << rc[204] - UU[rc[1]] % rc[205];
+                     return UU[rc[29]]
+                   }
```

#### 893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24579-L24584` → after: `L91801-L91805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91801-L91805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91801-L91805) · [Before (L24579-L24584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24579-L24584)

```diff
-           function Nm(mm) {
-             Sm || (Zm = () => ({
-               ...mm(),
-               afterJoin: om
-             }), null === Am && Im("home", Zm))
-           }
+                   function DU(UU) {
+                     var pU, aU = "";
+                     for (pU = rc[2]; pU < UU.length * rc[205]; pU += rc[10]) aU += String.fromCharCode(UU[pU >> rc[45]] >>> rc[204] - pU % rc[205] & rc[11]);
+                     return aU
+                   }
```

#### 894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24586-L24588` → after: `L91807-L91809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91807-L91809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91807-L91809) · [Before (L24586-L24588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24586-L24588)

```diff
-           function wm() {
-             Sm = !0, Zm = null, im()
-           }
+                   function vU(UU, pU) {
+                     return UU >>> pU | UU << rc[205] - pU
+                   }
```

#### 895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24590-L24608` → after: `L91811-L91813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91811-L91813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91811-L91813) · [Before (L24590-L24608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24590-L24608)

```diff
-           function Im(mm, xm) {
-             ! function() {
-               if (rm) return;
-               rm = !0, document.addEventListener("visibilitychange", bx), window.addEventListener("pagehide", (() => {
-                 Tm = !0, Fx()
-               })), window.addEventListener("pageshow", (mm => {
-                 Tm = !1, mm.persisted && null !== Am && (kx(), bx())
-               }))
-             }(), im();
-             const Qm = {
-               client: mm,
-               snapshot: xm,
-               startedAt: Date.now(),
-               beat: setInterval(bx, Fm),
-               appCopy: gx(),
-               hiddenAt: null
- ... (3 more removed lines; see GitHub link above)
+                   function AU(...UU) {
+                     return UU[rc[12]] = rc[13], UU[rc[2]] >>> UU[rc[0]]
+                   }
```

#### 896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24610-L24615` → after: `L91815-L91817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91815-L91817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91815-L91817) · [Before (L24610-L24615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24610-L24615)

```diff
-           function Em() {
-             return null === Am ? null : {
-               client: Am.client,
-               snapshot: Px(Am)
-             }
-           }
+                   function nU(...UU) {
+                     return UU[rc[12]] = rc[31], UU[rc[2]] & UU[rc[0]] ^ ~UU[rc[2]] & UU[rc[13]]
+                   }
```

#### 897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24617-L24619` → after: `L91819-L91821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91819-L91821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91819-L91821) · [Before (L24617-L24619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24617-L24619)

```diff
-           function Bm() {
-             bx()
-           }
+                   function MU(...UU) {
+                     return UU[rc[12]] = rc[31], UU[rc[2]] & UU[rc[0]] ^ UU[rc[2]] & UU[rc[13]] ^ UU[rc[0]] & UU[rc[13]]
+                   }
```

#### 898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24621-L24623` → after: `L91823-L91825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91823-L91825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91823-L91825) · [Before (L24621-L24623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24621-L24623)

```diff
-           function pm() {
-             Mm(), null !== Am && "home" !== Am.client && (im(), om = !0, null !== Zm && Im("home", Zm))
-           }
+                   function KU(UU) {
+                     return vU(UU, rc[13]) ^ vU(UU, rc[39]) ^ vU(UU, rc[75])
+                   }
```

#### 899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24625-L24629` → after: `L91827-L91829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91827-L91829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91827-L91829) · [Before (L24625-L24629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24625-L24629)

```diff
-           function lm() {
-             var mm;
-             const xm = km.at(-1);
-             return void 0 === xm ? null : Math.max(0, Math.round(((null !== (mm = xm.endedAt) && void 0 !== mm ? mm : Date.now()) - xm.startedAt) / 1e3))
-           }
+                   function VU(...UU) {
+                     return UU[rc[12]] = rc[0], vU(UU[rc[2]], rc[24]) ^ vU(UU[rc[2]], 11) ^ vU(UU[rc[2]], 25)
+                   }
```

#### 900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24631-L24634` → after: `L91831-L91833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91831-L91833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91831-L91833) · [Before (L24631-L24634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24631-L24634)

```diff
-           function Mm() {
-             const mm = km.at(-1);
-             void 0 !== mm && (mm.endedAt ??= Date.now())
-           }
+                   function bU(...UU) {
+                     return UU[rc[12]] = rc[0], vU(UU[rc[2]], rc[26]) ^ vU(UU[rc[2]], rc[203]) ^ AU(UU[rc[2]], rc[31])
+                   }
```

#### 901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24636-L24638` → after: `L91835-L91837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91835-L91837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91835-L91837) · [Before (L24636-L24638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24636-L24638)

```diff
-           function im() {
-             null !== Am && (clearInterval(Am.beat), Am = null, Fx())
-           }
+                   function CU(UU) {
+                     return vU(UU, 17) ^ vU(UU, rc[193]) ^ AU(UU, rc[185])
+                   }
```

#### 902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24640-L24647` → after: `L91839-L91846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91839-L91846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91839-L91846) · [Before (L24640-L24647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24640-L24647)

```diff
-           function Wm(mm) {
-             let {
-               client: xm,
-               visibleOnly: Qm = !1
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const am = Date.now() - mm;
-             return qm().filter((mm => mm.at >= am && (void 0 === xm || mm.client === xm) && (!Qm || mm.visible)))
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

#### 903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24649-L24653` → after: `L91848-L91883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91848-L91883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91848-L91883) · [Before (L24649-L24653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24649-L24653)

```diff
-           function jm(mm) {
-             return Wm(Vm, {
-               client: mm,
-               visibleOnly: !0
-             })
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

#### 904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24655-L24664` → after: `L91885-L91922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91885-L91922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91885-L91922) · [Before (L24655-L24664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24655-L24664)

```diff
- 
-           function qm() {
-             if (null === sm) {
-               const mm = vx();
-               if (null !== mm && !Rm()) {
-                 const xm = Cm(mm, Date.now());
-                 Gm = "reload" === Hm() ? xm : {
-                   ...xm,
-                   unconfirmed: !0
-                 }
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
+ ... (22 more added lines; see GitHub link above)
```

#### 905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24666` → after: `L91924-L92188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R91924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L91924-L92188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L91924-L92188) · [Before (L24666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24666)

```diff
-               sm = [...Kx(), ...null === Gm ? [] : [Gm]]
+           }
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
+ ... (249 more added lines; see GitHub link above)
```

#### 906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24670-L24672` → after: `L92578-L92600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R92578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L92578-L92600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L92578-L92600) · [Before (L24670-L24672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24670-L24672)

```diff
- 
-           function zm() {
-             return qm(), Gm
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

#### 907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24674-L24678` → after: `L92602-L92658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R92602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L92602-L92658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L92602-L92658) · [Before (L24674-L24678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24674-L24678)

```diff
- 
-           function Lm() {
-             if (null !== sm && null !== Gm) {
-               const mm = Gm;
-               sm = sm.filter((xm => xm !== mm)), Gm = null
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

#### 908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24681-L24698` → after: `L92679-L92710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R92679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L92679-L92710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L92679-L92710) · [Before (L24681-L24698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24681-L24698)

```diff
- 
-           function Cm(mm, xm) {
-             const Qm = Dx(mm.snapshot),
-               am = mm.visible ? mm.beatAt : xm,
-               {
-                 pageAgeS: Xm
-               } = mm.snapshot;
-             return {
-               at: am,
-               client: mm.client,
-               visible: mm.visible,
-               ...null === Qm ? {} : {
-                 distance: Qm
-               },
-               ..."number" === typeof Xm ? {
-                 pageAgeS: Xm + Math.round((am - mm.beatAt) / 1e3)
- ... (2 more removed lines; see GitHub link above)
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

#### 909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24700-L24702` → after: `L92712-L93079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R92712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L92712-L93079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L92712-L93079) · [Before (L24700-L24702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24700-L24702)

```diff
- 
-           function Rm() {
-             return null !== window.opener && "navigate" === Hm() && 1 === history.length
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

#### 910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24704-L24707` → after: `L93081-L93174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R93081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L93081-L93174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L93081-L93174) · [Before (L24704-L24707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24704-L24707)

```diff
- 
-           function Hm() {
-             var mm;
-             return null === (mm = performance.getEntriesByType("navigation")[0]) || void 0 === mm ? void 0 : mm.type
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
+ ... (78 more added lines; see GitHub link above)
```

#### 911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24711` → after: `L93889-L93928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R93889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L93889-L93928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L93889-L93928) · [Before (L24711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24711)

```diff
-             return "number" === typeof mm.snapshot.msSinceLeaving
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

#### 912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24713-L24729` → after: `L93930-L93948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R93930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L93930-L93948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L93930-L93948) · [Before (L24713-L24729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24713-L24729)

```diff
- 
-           function xx() {
-             if (void 0 === Jm) {
-               const mm = vx(),
-                 xm = null === mm ? nx() : Rm() ? null : mm,
-                 Qm = null !== xm && xm.visible && (!mx(xm) || function(mm) {
-                   const {
-                     msSinceLeaving: xm,
-                     msSinceVideoAd: Qm,
-                     msSinceVideoAdOpened: am
-                   } = mm.snapshot;
-                   return "number" === typeof xm && "number" === typeof Qm && "number" === typeof am && am >= xm && Qm <= xm
-                 }(xm));
-               Jm = Qm && "home" !== xm.client && Date.now() - xm.beatAt <= Vm ? {
-                 client: xm.client,
-                 texturePack: "string" === typeof xm.snapshot.texturePack ? xm.snapshot.texturePack : null
- ... (1 more removed lines; see GitHub link above)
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

#### 913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24731` → after: `L93950-L94350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R93950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L93950-L94350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L93950-L94350) · [Before (L24731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24731)

```diff
-             return Jm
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
+ ... (385 more added lines; see GitHub link above)
```

#### 914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24733-L24734` → after: `L94352-L94599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R94352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L94352-L94599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L94352-L94599) · [Before (L24733-L24734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24733-L24734)

```diff
- 
-           function Qx() {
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
+ ... (232 more added lines; see GitHub link above)
```

#### 915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24737-L24739` → after: `L94608-L94802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R94608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L94608-L94802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L94608-L94802) · [Before (L24737-L24739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24737-L24739)

```diff
- 
-           function ax(mm) {
-             fm(mm)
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

#### 916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24741-L24745` → after: `L94804-L95201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R94804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L94804-L95201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L94804-L95201) · [Before (L24741-L24745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24741-L24745)

```diff
- 
-           function Xx() {
-             qm(), xx();
-             const mm = vx();
-             return gm.i.removeItem(Km), mm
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

#### 917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24747-L24751` → after: `L95203-L95208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95203-L95208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95203-L95208) · [Before (L24747-L24751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24747-L24751)

```diff
- 
-           function Ox() {
-             xx();
-             const mm = nx();
-             return gm.f.removeItem(em), mm
+         },
+         HU = function(UU) {
+           try {
+             return !dU(UU) && (EU.call(UU), !0)
+           } catch (pU) {
+             return !1
```

#### 918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24753-L24764` → after: `L95210-L95418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95210-L95418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95210-L95418) · [Before (L24753-L24764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24753-L24764)

```diff
- 
-           function nx() {
-             if (!gx()) return null;
-             const mm = gm.f.getItem(em);
-             return function(mm) {
-               if (!cx(mm)) return !1;
-               const {
-                 visit: xm,
-                 hiddenAt: Qm
-               } = mm;
-               return Yx(xm) && (null === Qm || "number" === typeof Qm)
-             }(mm) ? mm : null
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
+ ... (193 more added lines; see GitHub link above)
```

#### 919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24767-L24768` → after: `L95422-L95484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95422-L95484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95422-L95484) · [Before (L24767-L24768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24767-L24768)

```diff
-           function gx() {
-             return "mobileAndroid" === nm.siteUsed || "mobileIos" === nm.siteUsed
+         function DU(UU) {
+           if (dU._matchesPrefix(UU.id)) {
+             var pU = hU.concat(UU.payload);
+             try {
+               var aU = eU(rU, pU).head;
+               aU.serverHash && (dU._adapter = dU._getAdapter(aU))
+             } catch (cU) {
+               return void dU.destroy(cU)
+             }
+             var EU = aU.match;
+             AU("handshake match: %s", EU), dU.emit("handshake", XU, aU), "NONE" === EU ? process.nextTick((function() {
+               sU(!0)
+             })) : (AU("successfully connected"), HU && (clearTimeout(HU), HU = null), dU._readable.removeListener("data", DU).on("data", vU), dU._connected = !0, dU.emit("_ready"), XU = null)
+           } else AU("discarding unscoped response %s (still connecting)", UU.id)
+         }
+ 
+ ... (47 more added lines; see GitHub link above)
```

#### 920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24772-L24777` → after: `L95489-L95498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95489-L95498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95489-L95498) · [Before (L24772-L24777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24772-L24777)

```diff
-             return null === mm || "string" === typeof mm && (0, am.hc)(mm)
-           }
- 
-           function vx() {
-             const mm = gm.i.getItem(Km);
-             return cx(mm) ? mm : null
+             if (!cU.destroyed) {
+               if (!cU._writable) return void cU.once("_writable", (function() {
+                 DU(UU)
+               }));
+               cU._writable.write({
+                 id: aU,
+                 payload: [rU.toBuffer(sU), UU]
+               })
+             }
+             cU._writable && cU._endWritable && cU._writable.end()
```

#### 921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24780-L24783` → after: `L95503-L95505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95503-L95505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95503-L95505) · [Before (L24780-L24783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24780-L24783)

```diff
-           function cx(mm) {
-             const xm = mm;
-             return "object" === typeof xm && null !== xm && 1 === xm.v && "string" === typeof xm.page && ("wasm" === xm.client || "js" === xm.client || "home" === xm.client) && "number" === typeof xm.startedAt && "number" === typeof xm.beatAt && "boolean" === typeof xm.visible && … [truncated]
-           }
+         function dU() {
+           cU.destroy()
+         }
```

#### 922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24785-L24787` → after: `L95507-L95539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95507-L95539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95507-L95539) · [Before (L24785-L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24785-L24787)

```diff
-           function Kx() {
-             const mm = gm.i.getItem(ym);
-             return Array.isArray(mm) ? mm : []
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

#### 923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24791` → after: `L95543-L95546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95543-L95546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95543-L95546) · [Before (L24791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24791)

```diff
-             gm.i.setItem(ym, [...Kx(), mm].slice(-bm))
+             cU.destroyed || cU._writable.write({
+               id: pU,
+               payload: [rU.toBuffer(DU), UU]
+             })
```

#### 924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24794-L24804` → after: `L95550-L95557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95550-L95557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95550-L95557) · [Before (L24794-L24804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24794-L24804)

```diff
-           function ex(mm) {
-             return "undefined" === typeof BroadcastChannel ? Promise.resolve(!1) : new Promise((xm => {
-               const Qm = new BroadcastChannel(um),
-                 am = setTimeout((() => {
-                   Qm.close(), xm(!1)
-                 }), Dm);
-               Qm.onmessage = Xm => {
-                 var Om;
-                 (null === (Om = Xm.data) || void 0 === Om ? void 0 : Om.alive) === mm && (clearTimeout(am), Qm.close(), xm(!0))
-               }, Qm.postMessage({
-                 ask: mm
+         function dU(UU) {
+           var pU = UU.id;
+           if (cU._matchesPrefix(pU)) {
+             var aU = hU.concat(UU.payload);
+             cU._receive(aU, cU._adapter, (function(UU, aU) {
+               cU.destroyed || aU || cU._writable.write({
+                 id: pU,
+                 payload: [UU]
```

#### 925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24809-L24812` → after: `L95712-L95714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95712-L95714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95712-L95714) · [Before (L24809-L24812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24809-L24812)

```diff
-           function Fx() {
-             var mm;
-             null === (mm = dm) || void 0 === mm || mm.close(), dm = null, gm.i.removeItem(Km), gm.f.removeItem(em)
-           }
+       function wU(UU) {
+         return UU ? cU.getHash(UU).readInt16BE(0) << 16 : 0
+       }
```

#### 926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24814-L24845` → after: `L95716-L95718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95716-L95718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95716-L95718) · [Before (L24814-L24845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24814-L24845)

```diff
-           function bx() {
-             const mm = Am;
-             if (null === mm || Tm) return;
-             const xm = (0, Ym.s)(),
-               Qm = {
-                 v: 1,
-                 page: tm,
-                 client: mm.client,
-                 startedAt: mm.startedAt,
-                 beatAt: Date.now(),
-                 visible: "visible" === document.visibilityState,
-                 snapshot: {
-                   ...Ax(),
-                   ...Px(mm)
-                 },
-                 visit: xm,
- ... (16 more removed lines; see GitHub link above)
+       function OU(UU, pU) {
+         return (UU ^ pU) >> 16 === 0
+       }
```

#### 927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24847-L24849` → after: `L95720-L95722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95720-L95722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95720-L95722) · [Before (L24847-L24849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24847-L24849)

```diff
-           function Vx() {
-             return null === Am || "home" === Am.client ? null : Dx(Px(Am))
-           }
+       function Up(UU) {
+         return !(!UU || !UU.pipe)
+       }
```

#### 928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24851-L24857` → after: `L95724-L95728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95724-L95728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95724-L95728) · [Before (L24851-L24857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24851-L24857)

```diff
-           function Dx(mm) {
-             let {
-               renderDistance: xm,
-               renderDistanceVertical: Qm
-             } = mm;
-             return "number" === typeof xm && "number" === typeof Qm ? [xm, Qm] : null
-           }
+       function pp(UU, pU) {
+         var aU = UU.message(pU);
+         if (!aU) throw new Error(nU("unknown message: %s", pU));
+         return aU
+       }
```

#### 929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24859-L24873` → after: `L95730-L95732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95730-L95732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95730-L95732) · [Before (L24859-L24873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24859-L24873)

```diff
-           function ux() {
-             const mm = Am;
-             return null === mm ? {
-               client: null,
-               playedS: null,
-               snapshot: Ax()
-             } : {
-               client: mm.client,
-               playedS: Math.round((Date.now() - mm.startedAt) / 1e3),
-               snapshot: {
-                 ...Ax(),
-                 ...Px(mm)
-               }
-             }
-           }
+       function ap(UU) {
+         var pU, aU = [UU.wreq, UU.wres],
+           EU = [];
```

#### 930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24875-L24879` → after: `L95734-L95748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95734-L95748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95734-L95748) · [Before (L24875-L24879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24875-L24879)

```diff
-           function Px(mm) {
-             try {
-               return mm.snapshot()
-             } catch (xm) {
-               return console.warn("Couldn't read the page kill snapshot", xm), {}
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
```

#### 931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24881-L24885` → after: `L95750-L95955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95750-L95955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95750-L95955) · [Before (L24881-L24885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24881-L24885)

```diff
-           }
- 
-           function tx() {
-             return Date.now() - performance.timeOrigin
-           }
+           }))) : UU.onTransition.apply(UU.ctx, aU.concat((function(aU) {
+             HU ? UU.onError(oU("duplicate handler call", aU)) : (HU = !0, pU = aU, process.nextTick(cU))
+           })))
+         }(0)
+       }
+       fU.forSchema = function(UU, pU, aU) {
+         if (aU = aU || {}, !cU.isValidName(UU)) throw new Error(nU("invalid message name: %s", UU));
+         if (!Array.isArray(pU.request)) throw new Error(nU("invalid message request: %s", UU));
+         var EU = nU("%s.%sRequest", MU.namespace, cU.capitalize(UU)),
+           XU = vU.forSchema({
+             name: EU,
+             type: "record",
+             namespace: aU.namespace || "",
+             fields: pU.request
+           }, aU);
+         if (delete aU.dA[EU], !pU.response) throw new Error(nU("invalid message response: %s", UU));
+ ... (190 more added lines; see GitHub link above)
```

#### 932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24887-L24891` → after: `L95957-L95958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95957-L95958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95957-L95958) · [Before (L24887-L24891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24887-L24891)

```diff
-           function Jx() {
-             const mm = performance.memory;
-             return {
-               jsHeapMiB: mm ? Zx(Reflect.get(mm, "usedJSHeapSize")) : null,
-               jsHeapLimitMiB: mm ? Zx(Reflect.get(mm, "jsHeapSizeLimit")) : null
+             function dU(UU, pU) {
+               aU ? aU.call(cU, UU, pU) : UU && EU.emit("error", UU)
```

#### 933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24893-L24901` → after: `L95960-L96267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R95960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L95960-L96267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L95960-L96267) · [Before (L24893-L24901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24893-L24901)

```diff
-           }
- 
-           function Ax() {
-             var mm, xm;
-             return {
-               pageAgeS: Math.round(tx() / 1e3),
-               deviceMemory: null !== (mm = navigator.deviceMemory) && void 0 !== mm ? mm : null,
-               cores: null !== (xm = navigator.hardwareConcurrency) && void 0 !== xm ? xm : null,
-               ...Jx()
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
+             return UU.getName()
+           })),
+           aU = "return function " + UU.name + "(";
+ ... (292 more added lines; see GitHub link above)
```

#### 934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24904-L24906` → after: `L96338-L96421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R96338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L96338-L96421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L96338-L96421) · [Before (L24904-L24906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24904-L24906)

```diff
- 
-           function Zx(mm) {
-             return Math.round(mm / Pm * 10) / 10
+           UU = UU.slice(EU + 4)
+         }
+         this._buf = UU, aU()
+       }, LU.prototype._flush = function(UU) {
+         if (this._buf.length || this._bufs.length) {
+           var pU = this._bufs.slice();
+           pU.unshift(this._buf);
+           var aU = gU("TRAILING_DATA");
+           aU.trailingData = hU.concat(pU).toString(), this.emit("error", aU)
+         }
+         UU()
+       }, sU.inherits(GU, HU.Transform), GU.prototype._transform = function(UU, pU, aU) {
+         var EU, cU, XU, dU = UU.payload;
+         for (EU = 0, cU = dU.length; EU < cU; EU++) XU = dU[EU], this.push(jU(XU.length)), this.push(XU);
+         this.push(jU(0)), aU()
+       }, sU.inherits(SU, HU.Transform), SU.prototype._transform = function(UU, pU, aU) {
+ ... (68 more added lines; see GitHub link above)
```

#### 935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24910-L24932` → after: `L96425-L96893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R96425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L96425-L96893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L96425-L96893) · [Before (L24910-L24932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24910-L24932)

```diff
-             if (null === dm && "undefined" !== typeof BroadcastChannel) try {
-               const mm = new BroadcastChannel(um);
-               mm.onmessage = xm => {
-                 var Qm;
-                 (null === (Qm = xm.data) || void 0 === Qm ? void 0 : Qm.ask) === tm && mm.postMessage({
-                   alive: tm
-                 })
-               }, dm = mm
-             } catch (mm) {
-               console.warn("Couldn't open the page kill channel", mm)
-             }
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => gm,
-             f: () => Zm,
- ... (7 more removed lines; see GitHub link above)
+             "function" === typeof UU.removeListener && UU.removeListener("error", cU), aU([].slice.call(arguments))
+           }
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
+ ... (453 more added lines; see GitHub link above)
```

#### 936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24934-L24944` → after: `L96895-L97021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R96895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L96895-L97021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L96895-L97021) · [Before (L24934-L24944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24934-L24944)

```diff
-           var am = Qm(1108),
-             Xm = Qm(1197),
-             Om = Qm(32),
-             nm = Qm(1203);
-           const gm = 3e5,
-             Ym = 3e4,
-             cm = 3e4,
-             Km = {
-               idStorageKey: "visitSessionId",
-               lastActivityStorageKey: "visitSessionLastActivityMs",
-               expiryMs: gm
+           return this
+         }
+         var dU = oU(pU.pipes, UU);
+         return -1 === dU || (pU.pipes.splice(dU, 1), pU.pipesCount -= 1, 1 === pU.pipesCount && (pU.pipes = pU.pipes[0]), UU.emit("unpipe", this, aU)), this
+       }, FU.prototype.on = function(UU, pU) {
+         var aU = XU.prototype.on.call(this, UU, pU),
+           EU = this._readableState;
+         return "data" === UU ? (EU.readableListening = this.listenerCount("readable") > 0, !1 !== EU.flowing && this.resume()) : "readable" === UU && (EU.endEmitted || EU.readableListening || (EU.readableListening = EU.needReadable = !0, EU.flowing = !1, EU.emittedReadable = !1,  … [truncated]
+       }, FU.prototype.addListener = FU.prototype.on, FU.prototype.removeListener = function(UU, pU) {
+         var aU = XU.prototype.removeListener.call(this, UU, pU);
+         return "readable" === UU && process.nextTick(iU, this), aU
+       }, FU.prototype.GA = function(UU) {
+         var pU = XU.prototype.GA.apply(this, arguments);
+         return "readable" !== UU && void 0 !== UU || process.nextTick(iU, this), pU
+       }, FU.prototype.resume = function() {
+         var UU = this._readableState;
+ ... (111 more added lines; see GitHub link above)
```

#### 937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24946-L24954` → after: `L97023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R97023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L97023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L97023) · [Before (L24946-L24954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24946-L24954)

```diff
-           let ym = null,
-             em = null,
-             Fm = !1;
-           const bm = [];
- 
-           function Vm(mm) {
-             return bm.push(mm), () => {
-               const xm = bm.indexOf(mm); - 1 !== xm && bm.splice(xm, 1)
-             }
+             this.length > 0 ? this.tail.next = pU : this.head = pU, this.tail = pU, ++this.length
```

#### 938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24956-L24960` → after: `L97025-L97051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R97025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L97025-L97051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L97025-L97051) · [Before (L24956-L24960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24956-L24960)

```diff
- 
-           function Dm(mm) {
-             const xm = Vm(((Qm, am) => {
-               xm(), mm(Qm, am)
-             }));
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
+ ... (11 more added lines; see GitHub link above)
```

#### 939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24963-L24976` → after: `L97054-L97058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R97054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L97054-L97058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L97054-L97058) · [Before (L24963-L24976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24963-L24976)

```diff
- 
-           function um() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om.i;
-             const xm = (0, Xm.c)(mm, Km),
-               Qm = null !== xm && (0, Xm.e)(mm, Km),
-               nm = Qm ? xm : (0, am.g)();
-             (0, Xm.k)(mm, Km, nm);
-             const gm = Fm ? "return" : "load";
-             if (Fm = !0, !Qm)
-               for (const am of [...bm]) try {
-                 am(nm, gm)
-               } catch (Ym) {
-                 console.error("Visit started listener failed", Ym)
-               }
+         }, {
+           key: "concat",
+           value: function(UU) {
+             if (0 === this.length) return sU.alloc(0);
+             for (var pU, aU, EU, cU = sU.allocUnsafe(UU >>> 0), XU = this.head, dU = 0; XU;) pU = XU.data, aU = cU, EU = dU, sU.prototype.copy.call(pU, aU, EU), dU += XU.data.length, XU = XU.next;
```

#### 940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24979-L24993` → after: `L97061-L97100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R97061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L97061-L97100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L97061-L97100) · [Before (L24979-L24993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24979-L24993)

```diff
- 
-           function Pm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om.i;
-             const xm = (0, Xm.c)(mm, Km);
-             return null !== xm && (0, Xm.e)(mm, Km) ? xm : null
-           }
- 
-           function tm(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.i;
-             Am(), (0, Xm.i)(xm, Km);
-             const Qm = setInterval((() => {
-               mm() ? (0, Xm.e)(xm, Km) ? (0, Xm.i)(xm, Km) : um(xm) : ym === Qm && Am()
-             }), Ym);
-             return ym = Qm, () => {
-               ym === Qm && Am()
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
+ ... (24 more added lines; see GitHub link above)
```

#### 941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24996-L25002` → after: `L97104-L97110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R97104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L97104-L97110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L97104-L97110) · [Before (L24996-L25002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L24996-L25002)

```diff
- 
-           function Jm() {
-             return null !== ym
-           }
- 
-           function Am() {
-             null !== ym && (clearInterval(ym), ym = null)
+         }, {
+           key: DU,
+           value: function(UU, pU) {
+             return hU(this, cU({}, pU, {
+               depth: 0,
+               customInspect: !1
+             }))
```

#### 942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25005-L25006` → after: `L97171-L97538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R97171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L97171-L97538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L97171-L97538) · [Before (L25005-L25006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25005-L25006)

```diff
-           function Zm() {
-             return em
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

#### 943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25009-L25020` → after: `L98039-L98173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98039-L98173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98039-L98173) · [Before (L25009-L25020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25009-L25020)

```diff
-           function km() {
-             um();
-             const mm = () => {
-               em = performance.now()
-             };
-             let xm = Date.now();
-             const Qm = () => {
-               mm(), Date.now() - xm >= cm && (xm = Date.now(), um())
-             };
-             for (const am of ["pointerdown", "keydown", "wheel"]) window.addEventListener(am, Qm, {
-               capture: !0,
-               passive: !0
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
+ ... (119 more added lines; see GitHub link above)
```

#### 944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25022-L25025` → after: `L98175-L98208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98175-L98208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98175-L98208) · [Before (L25022-L25025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25022-L25025)

```diff
-             (0, nm.e)("pointermove", mm), (0, nm.e)("touchmove", mm), document.addEventListener("visibilitychange", (() => {
-               "visible" === document.visibilityState && um()
-             })), window.addEventListener("pageshow", (mm => {
-               mm.persisted && um()
+             sU = void 0
+           } return pU.next({
+           id: "(eof)"
+         }), EU.length && (XU.types = EU), Object.keys(cU).length && (XU.messages = cU), {
+           protocol: XU,
+           imports: aU
+         }
+       }, hU.prototype._readAnnotations = function(UU) {
+         for (var pU = this._tk; pU.next({
+             val: "@",
+             silent: !0
+           });) {
+           for (var aU = []; !pU.next({
+               val: "(",
+               silent: !0
+             });) aU.push(pU.next().val);
+ ... (18 more added lines; see GitHub link above)
```

#### 945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25027-L25033` → after: `L98210-L98308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98210-L98308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98210-L98308) · [Before (L25027-L25033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25027-L25033)

```diff
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             e: () => Om,
-             i: () => nm,
-             k: () => gm
+             do {
+               aU.request.push(this._readField())
+             } while (!pU.next({
+                 val: ")",
+                 silent: !0
+               }) && pU.next({
+                 val: ","
+               }));
+           var cU = pU.next();
+           switch (cU.val) {
+             case "throws":
+               aU.errors = [];
+               do {
+                 aU.errors.push(this._readType())
+               } while (!pU.next({
+                   val: ";",
+ ... (83 more added lines; see GitHub link above)
```

#### 946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25035-L25056` → after: `L98310-L98319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98310-L98319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98310-L98319) · [Before (L25035-L25056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25035-L25056)

```diff
-           var am = Qm(135);
- 
-           function Xm(mm, xm) {
-             const Qm = mm.getItem(xm.idStorageKey);
-             return "string" === typeof Qm && (0, am.hc)(Qm) ? Qm : null
-           }
- 
-           function Om(mm, xm) {
-             const Qm = mm.getItem(xm.lastActivityStorageKey);
-             return !("number" !== typeof Qm || !Number.isFinite(Qm)) && Date.now() - Qm <= xm.expiryMs
-           }
- 
-           function nm(mm, xm) {
-             mm.setItem(xm.lastActivityStorageKey, Date.now())
-           }
- 
- ... (6 more removed lines; see GitHub link above)
+         return UU.values = this._readType(), pU.next({
+           val: ">",
+           silent: EU
+         }), UU
+       }, hU.prototype._readArray = function(UU) {
+         var pU = this._tk,
+           aU = this._implicitTags,
+           EU = void 0 === pU.next({
+             val: "<",
+             silent: aU
```

#### 947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25058-L25074` → after: `L98321-L98491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98321-L98491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98321-L98491) · [Before (L25058-L25074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25058-L25074)

```diff
-           const am = {
-               capture: !0,
-               passive: !0
-             },
-             Xm = new Map;
- 
-           function Om(mm) {
-             "function" === typeof reportError ? reportError(mm) : setTimeout((() => {
-               throw mm
-             }))
-           }
- 
-           function nm(mm) {
-             for (const am of null !== (xm = Xm.get(mm.type)) && void 0 !== xm ? xm : []) {
-               var xm;
-               if (am.subscribed) try {
- ... (1 more removed lines; see GitHub link above)
+         return UU.items = this._readType(), pU.next({
+           val: ">",
+           silent: EU
+         }), UU
+       }, hU.prototype._readEnum = function(UU, pU) {
+         var aU = this._tk;
+         aU.next({
+           val: "{",
+           silent: !0
+         }) || (UU.name = aU.next({
+           id: "name"
+         }).val, aU.next({
+           val: "{"
+         })), UU.symbols = [];
+         do {
+           UU.symbols.push(aU.next().val)
+ ... (155 more added lines; see GitHub link above)
```

#### 948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25076` → after: `L98493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98493) · [Before (L25076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25076)

```diff
-                 Om(Qm)
+                 return pU
```

#### 949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25080-L25100` → after: `L98497-L98564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98497-L98564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98497-L98564) · [Before (L25080-L25100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25080-L25100)

```diff
- 
-           function gm(mm, xm, Qm) {
-             var Om;
-             if (null !== Qm && void 0 !== Qm && Qm.aborted) return () => {};
-             const gm = {
-                 handler: xm,
-                 subscribed: !0
-               },
-               Ym = null !== (Om = Xm.get(mm)) && void 0 !== Om ? Om : [];
-             0 === Ym.length && window.addEventListener(mm, nm, am), Xm.set(mm, [...Ym, gm]);
-             const cm = () => {
-               var xm;
-               if (!gm.subscribed) return;
-               gm.subscribed = !1, null === Qm || void 0 === Qm || Qm.removeEventListener("abort", cm);
-               const Om = (null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : []).filter((mm => mm !== gm));
-               Xm.set(mm, Om), 0 === Om.length && window.removeEventListener(mm, nm, am)
- ... (5 more removed lines; see GitHub link above)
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
+ ... (52 more added lines; see GitHub link above)
```

#### 950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25102-L25176` → after: `L98566-L98615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98566-L98615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98566-L98615) · [Before (L25102-L25176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25102-L25176)

```diff
-             return null !== (mm = "f61kqq") ? mm : ""
-           }
- 
-           function Xm() {
-             const mm = am();
-             return "" === mm ? {} : {
-               clientBuild: mm
-             }
-           }
-           Qm.d(xm, {
-             b: () => Xm,
-             e: () => am
-           })
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => tm,
- ... (59 more removed lines; see GitHub link above)
+             XU >= 0 ? dU = arguments[XU] : (void 0 === UU && (UU = process.cwd()), dU = UU), pU(dU), 0 !== dU.length && (EU = dU + "/" + EU, cU = 47 === dU.charCodeAt(0))
+           }
+           return EU = aU(EU, !cU), cU ? EU.length > 0 ? "/" + EU : "/" : EU.length > 0 ? EU : "."
+         },
+         normalize: function(UU) {
+           if (pU(UU), 0 === UU.length) return ".";
+           var EU = 47 === UU.charCodeAt(0),
+             cU = 47 === UU.charCodeAt(UU.length - 1);
+           return 0 !== (UU = aU(UU, !EU)).length || EU || (UU = "."), UU.length > 0 && cU && (UU += "/"), EU ? "/" + UU : UU
+         },
+         isAbsolute: function(UU) {
+           return pU(UU), UU.length > 0 && 47 === UU.charCodeAt(0)
+         },
+         join: function() {
+           if (0 === arguments.length) return ".";
+           for (var UU, aU = 0; aU < arguments.length; ++aU) {
+ ... (34 more added lines; see GitHub link above)
```

#### 951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25179-L25221` → after: `L98618-L98637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98618-L98637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98618-L98637) · [Before (L25179-L25221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25179-L25221)

```diff
-               } if (console.log(`Aggregator is ${mm}`), "bloxd.io" === mm && Pm.n) return dm = !0,
-               function(mm) {
-                 const {
-                   topGameGroup: xm
-                 } = mm.availableGameNamesWithVariation, Qm = xm[0];
-                 if (!Qm || 0 === Qm.length) return mm;
-                 const am = new Set(xm.flat(2)),
-                   Om = mm => !am.has(mm) && !(0, bm.F)(Xm.c[mm]) && (am.add(mm), !0),
-                   nm = Qm.map((() => []));
-                 Zm.forEach(((mm, xm) => {
-                   nm[Math.min(xm, Qm.length - 1)].push(...mm.filter(Om))
-                 }));
-                 const gm = Qm.map(((mm, xm) => {
-                     const Qm = nm[xm];
-                     return mm[mm.length - 1] === Sm ? [...mm.slice(0, -1), ...Qm, Sm] : [...mm, ...Qm]
-                   })),
- ... (27 more removed lines; see GitHub link above)
+               }
+             } else XU = !1;
+           return -1 === cU ? EU ? "/" : "." : EU && 1 === cU ? "//" : UU.slice(0, cU)
+         },
+         basename: function(UU, aU) {
+           if (void 0 !== aU && "string" !== typeof aU) throw new TypeError('"ext" argument must be a string');
+           pU(UU);
+           var EU, cU = 0,
+             XU = -1,
+             dU = !0;
+           if (void 0 !== aU && aU.length > 0 && aU.length <= UU.length) {
+             if (aU.length === UU.length && aU === UU) return "";
+             var HU = aU.length - 1,
+               sU = -1;
+             for (EU = UU.length - 1; EU >= 0; --EU) {
+               var hU = UU.charCodeAt(EU);
+ ... (4 more added lines; see GitHub link above)
```

#### 952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25223-L25224` → after: `L98639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98639) · [Before (L25223-L25224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25223-L25224)

```diff
-               }(cm.d);
-               return Qm = cm.d, rm = Qm.homeRowSize + tm, mm
+               } else - 1 === sU && (dU = !1, sU = EU + 1), HU >= 0 && (hU === aU.charCodeAt(HU) ? -1 === --HU && (XU = EU) : (HU = -1, XU = sU))
```

#### 953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25226-L25231` → after: `L98641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98641) · [Before (L25226-L25231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25226-L25231)

```diff
-             var Qm;
-             return xm[mm]
-           }();
- 
-           function Gm() {
-             return dm ? om : Vm.mc
+             return cU === XU ? XU = sU : -1 === XU && (XU = UU.length), UU.slice(cU, XU)
```

#### 954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25233-L25235` → after: `L98643-L98660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R98643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L98643-L98660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L98643-L98660) · [Before (L25233-L25235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25233-L25235)

```diff
- 
-           function fm() {
-             return dm ? 2 : 1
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

#### 955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25238-L25241` → after: `L100247-L100942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R100247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L100247-L100942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L100247-L100942) · [Before (L25238-L25241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25238-L25241)

```diff
-           function hm() {
-             return rm
-           }
-           const Um = null === sm || void 0 === sm ? void 0 : sm.gameConfigOverrides;
+         function vU(UU) {
+           for (let pU = 0; pU < hU; pU++) {
+             if (UU < DU[pU]) return {
+               level: pU,
+               pointsIntoCurrentLevel: UU,
+               totalPointsForNextLevel: DU[pU]
+             };
+             UU -= DU[pU]
+           }
+           return {
+             level: hU,
+             pointsIntoCurrentLevel: UU,
+             totalPointsForNextLevel: 0
+           }
+         }
+         UU.getFriendshipLevelInfo = vU, UU.getFriendshipBarText = function(UU) {
+ ... (680 more added lines; see GitHub link above)
```

#### 956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25243-L25249` → after: `L100944-L101030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R100944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L100944-L101030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L100944-L101030) · [Before (L25243-L25249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25243-L25249)

```diff
-             for (const pm in Um) {
-               const mm = Xm.c[pm];
-               mm && Object.assign(mm, Um[pm])
-             }
- 
-           function Nm() {
-             return sm
+             for (const EU of aU.querySelectorAll("[data-camera-keeper-host]")) EU.style.setProperty("--camera-fade-alpha", String(UU))
+         }
+         setLetterbox(UU, pU) {
+           if (UU === this.letterbox) return;
+           if (!this.elements && !UU) return;
+           const {
+             top: aU,
+             bottom: EU
+           } = this.getElements();
+           this.letterbox = UU;
+           const cU = !pU || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+           aU.style.transition = cU, EU.style.transition = cU, aU.style.transform = UU ? "translateY(0)" : "translateY(-100%)", EU.style.transform = UU ? "translateY(0)" : "translateY(100%)"
+         }
+         clear() {
+           const {
+             elements: UU
+ ... (71 more added lines; see GitHub link above)
```

#### 957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25252` → after: `L101035-L101212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R101035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L101035-L101212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L101035-L101212) · [Before (L25252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25252)

```diff
-           function wm() {
+       function MU(UU) {
+         let pU = 0;
+         for (const EU of UU.querySelectorAll(dU)) {
+           var aU;
+           const UU = null !== (aU = EU.closest(".NotificationToastContainer")) && void 0 !== aU ? aU : EU;
+           pU = Math.max(pU, window.innerWidth - UU.getBoundingClientRect().left)
+         }
+         return pU
+       }
+ 
+       function KU(UU, pU) {
+         sU[UU] !== pU && (sU[UU] = pU, DU())
+       }
+ 
+       function VU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+ ... (162 more added lines; see GitHub link above)
```

#### 958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25254-L25269` → after: `L101214-L101419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R101214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L101214-L101419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L101214-L101419) · [Before (L25254-L25269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25254-L25269)

```diff
-             const xm = null !== (mm = Nm().availableGameNamesWithVariation.categoryGroup) && void 0 !== mm ? mm : [];
-             return (0, Km.k)(xm)
-           }
- 
-           function Im() {
-             const mm = wm();
-             return dm ? function(mm) {
-               return mm.filter((mm => !Tm.has(mm)))
-             }(mm) : mm
-           }
- 
-           function Em() {
-             const mm = (0, ym.e)(Nm());
-             return am.g.filter((xm => mm.includes(xm)))
-           }
- 
+             null === (UU = cU.shift()) || void 0 === UU || UU()
+           }, EU = UU.port2
+         }
+         cU.push(UU), EU.postMessage(null)
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => cU,
+         i: () => sU,
+         k: () => HU
+       });
+       var EU = aU(1832);
+       const cU = [{
+           translationKey: "mmGame:claim"
+         }],
+         XU = 5e3;
+ ... (190 more added lines; see GitHub link above)
```

#### 959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25271-L25278` → after: `L101421-L101505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R101421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L101421-L101505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L101421-L101505) · [Before (L25271-L25278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25271-L25278)

```diff
-             const Qm = mm.trim().toLowerCase();
-             if (!Qm) return [];
-             const Om = new Set((0, Vm.Fc)(Qm)),
-               nm = [...(0, ym.i)(Nm()), ...(0, am.j)(Em())];
-             return [...new Set(nm)].filter((mm => {
-               if ((0, Dm.g)(mm)) return !1;
-               const am = Xm.c[mm];
-               return !(0, bm.F)(am) && (xm(am.title).toLowerCase().includes(Qm) || xm(am.description).toLowerCase().includes(Qm) || Om.has(am.type))
+             var EU;
+             EU = UU.call(this, pU, aU) || this;
+             var cU, XU = aU && !aU.isMounting ? pU.enter : pU.appear;
+             return EU.appearStatus = null, pU.in ? XU ? (cU = MU, EU.appearStatus = KU) : cU = VU : cU = pU.unmountOnExit || pU.mountOnEnter ? nU : MU, EU.state = {
+               status: cU
+             }, EU.nextCallback = null, EU
+           }(0, XU.e)(pU, UU), pU.getDerivedStateFromProps = function(UU, pU) {
+             return UU.in && pU.status === nU ? {
+               status: MU
+             } : null
+           };
+           var aU = pU.prototype;
+           return aU.componentDidMount = function() {
+             this.updateStatus(!0, this.appearStatus)
+           }, aU.componentDidUpdate = function(UU) {
+             var pU = null;
+ ... (69 more added lines; see GitHub link above)
```

#### 960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25280-L25300` → after: `L101507-L101948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R101507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L101507-L101948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L101507-L101948) · [Before (L25280-L25300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25280-L25300)

```diff
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Fm,
-             i: () => um,
-             j: () => ym,
-             l: () => Dm
-           });
-           var am = Qm(1233),
-             Xm = Qm(798),
-             Om = Qm(822),
-             nm = Qm(32);
-           const gm = "cg_first_screen_v1_games",
-             Ym = {
-               hero_bedwars: {
-                 game: "bedwars",
- ... (5 more removed lines; see GitHub link above)
+           }, aU.cancelNextCallback = function() {
+             null !== this.nextCallback && (this.nextCallback.cancel(), this.nextCallback = null)
+           }, aU.safeSetState = function(UU, pU) {
+             pU = this.setNextCallback(pU), this.setState(UU, pU)
+           }, aU.setNextCallback = function(UU) {
+             var pU = this,
+               aU = !0;
+             return this.nextCallback = function(EU) {
+               aU && (aU = !1, pU.nextCallback = null, UU(EU))
+             }, this.nextCallback.cancel = function() {
+               aU = !1
+             }, this.nextCallback
+           }, aU.onTransitionEnd = function(UU, pU) {
+             this.setNextCallback(pU);
+             var aU = this.props.nodeRef ? this.props.nodeRef.current : hU.findDOMNode(this),
+               EU = null == UU && !this.props.addEndListener;
+ ... (426 more added lines; see GitHub link above)
```

#### 961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25303-L25307` → after: `L101951-L102034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R101951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L101951-L102034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L101951-L102034) · [Before (L25303-L25307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25303-L25307)

```diff
-             cm = 3,
-             Km = (0, am.e)("cg_first_screen_v1", (() => (0, am.f)("cg_first_screen_v1"))),
-             ym = Km.joinedThisLoad,
-             em = Km.inCohort ? Xm.e.cg_first_screen_v1 : null,
-             Fm = "eight_tiles" === em;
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
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25309-L25310` → after: `L102036-L102195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R102036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L102036-L102195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L102036-L102195) · [Before (L25309-L25310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25309-L25310)

```diff
-           function bm() {
-             return null !== em && em in Ym ? em : null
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
+             };
+           case "reportActioned":
+             return null
+         }
+       }
+ ... (144 more added lines; see GitHub link above)
```

#### 963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25312-L25315` → after: `L102197-L102345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R102197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L102197-L102345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L102197-L102345) · [Before (L25312-L25315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25312-L25315)

```diff
- 
-           function Vm() {
-             const mm = nm.f.getItem(gm);
-             return "number" === typeof mm && Number.isFinite(mm) ? mm : 0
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

#### 964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25317-L25319` → after: `L102347-L103597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R102347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L102347-L103597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L102347-L103597) · [Before (L25317-L25319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25317-L25319)

```diff
- 
-           function Dm() {
-             null !== bm() && nm.f.setItem(gm, Vm() + 1)
+           case "navigate":
+             return () => {
+               (0, DU.navigatePreserveSearch)(UU.to)
+             };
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
+ ... (1235 more added lines; see GitHub link above)
```

#### 965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25321-L25322` → after: `L103599-L103845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R103599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L103599-L103845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L103599-L103845) · [Before (L25321-L25322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25321-L25322)

```diff
- 
-           function um() {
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
+ ... (231 more added lines; see GitHub link above)
```

#### 966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25324` → after: `L103847-L103937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R103847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L103847-L103937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L103847-L103937) · [Before (L25324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25324)

```diff
-             return null === mm || (0, Om.is99NightsCrazyGamesBundle)() || Vm() >= cm ? null : Ym[mm]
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

#### 967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25326-L25336` → after: `L103939-L104775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R103939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L103939-L104775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L103939-L104775) · [Before (L25326-L25336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25326-L25336)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => em,
-             f: () => Fm
-           });
-           var am = Qm(1238),
-             Xm = Qm(798),
-             Om = Qm(822),
-             nm = Qm(102),
-             gm = Qm(1246),
-             Ym = Qm(32);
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
+ ... (821 more added lines; see GitHub link above)
```

#### 968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25338-L25339` → after: `L104777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R104777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L104777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L104777) · [Before (L25338-L25339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25338-L25339)

```diff
-               cg_first_screen_v1: "cg_first_screen_v1_cohort",
-               classic_home_v1: "classic_home_v1_cohort"
+               ...HU(cU[XU]) ? cU[XU] : {}
```

#### 969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25341-L25347` → after: `L104779-L104975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R104779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L104779-L104975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L104779-L104975) · [Before (L25341-L25347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25341-L25347)

```diff
-             Km = "cg_new_player_split";
-           let ym = null;
- 
-           function em(mm, xm) {
-             if ("undefined" === typeof window || !(0, Xm.k)(mm)) return {
-               inCohort: !1,
-               joinedThisLoad: !1
+             {
+               hudElements: aU,
+               hudLocked: EU
+             } = pU[XU];
+           EU.length > 0 && (UU.hudLocked = [...Array.isArray(UU.hudLocked) ? UU.hudLocked : [], ...EU]), Object.keys(aU).length > 0 && (UU.hudElements = {
+             ...HU(UU.hudElements) ? UU.hudElements : {},
+             ...aU
+           }), cU[XU] = UU
+         }
+         return EU.hudLayouts = cU, EU
+       }
+ 
+       function DU(UU) {
+         const pU = UU => {
+           if (Array.isArray(UU)) {
+             const aU = UU.map(pU);
+ ... (181 more added lines; see GitHub link above)
```

#### 970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25349-L25352` → after: `L104977-L105018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R104977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L104977-L105018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L104977-L105018) · [Before (L25349-L25352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25349-L25352)

```diff
-             const Qm = Ym.f.getItem(cm[mm]);
-             if ("in" === Qm || "out" === Qm) return {
-               inCohort: "in" === Qm,
-               joinedThisLoad: !1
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
+             hudKeyColour: "string" === typeof pU.hudKeyColour && vU.f.test(pU.hudKeyColour) ? pU.hudKeyColour.toLowerCase() : vU.c,
+             hudSnapCentre: !1 !== pU.hudSnapCentre,
+             hudLayouts: {
+               landscape: mU(aU.landscape),
+ ... (26 more added lines; see GitHub link above)
```

#### 971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25354-L25356` → after: `L105020-L105042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R105020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L105020-L105042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L105020-L105042) · [Before (L25354-L25356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25354-L25356)

```diff
-             const am = xm(),
-               Om = Ym.f.setItem(cm[mm], am ? "in" : "out"),
-               nm = am && Om;
+           for (const EU of ["landscape", "portrait"]) {
+             const UU = MU(pU, EU, AU.m);
+             1 !== UU && (aU[EU] = VU(aU[EU], UU))
+           }
+           return {
+             ...UU,
+             hudLayouts: aU
+           }
+         }, CU.g],
+         pp = (UU, pU, aU) => aU.slice(pU).reduce(((UU, pU) => wU(pU(UU))), UU),
+         ap = "touchHudLayoutMigrationsRun",
+         Ep = UU => "number" === typeof UU && Number.isInteger(UU) && UU > 0 ? UU : 0;
+       let cp = {},
+         Xp = 0;
+       const dp = UU => hU(OU(UU), cp),
+         Hp = UU => {
+ ... (7 more added lines; see GitHub link above)
```

#### 972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25358-L25359` → after: `L105044-L105050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R105044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L105044-L105050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L105044-L105050) · [Before (L25358-L25359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25358-L25359)

```diff
-               inCohort: nm,
-               joinedThisLoad: nm
+               layout: pp(aU, pU, Up),
+               migrated: !0
+             }
+           } catch (EU) {
+             return console.error("Touch HUD layout migration failed; kept the layout as stored", EU), {
+               layout: aU,
+               migrated: !1
```

#### 973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25362-L25411` → after: `L105053-L105107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R105053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L105053-L105107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L105053-L105107) · [Before (L25362-L25411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25362-L25411)

```diff
- 
-           function Fm(mm) {
-             var xm;
-             if ("crazygames" !== Om.siteUsed || "true" !== nm.currentUrl.getSearchParam("isFirstSession") || !gm.j || (0, am.g)()) return !1;
-             if ((0, Om.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === mm && "in" !== Ym.f.getItem(cm.classic_home_v1);
-             const Qm = null !== (xm = ym) && void 0 !== xm ? xm : Ym.f.getItem(Km);
-             if ("string" === typeof(em = Qm) && em in cm) return Qm === mm;
-             var em;
-             const Fm = "classic_home_v1" === mm ? "cg_first_screen_v1" : "classic_home_v1";
-             return ! function(mm) {
-               const xm = Ym.f.getItem(cm[mm]);
-               return "in" === xm || "out" === xm
-             }(Fm) && (!(0, Xm.k)(Fm) || (ym = Math.random() < .5 ? mm : Fm, Ym.f.setItem(Km, ym), ym === mm))
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
- ... (34 more removed lines; see GitHub link above)
+         },
+         hp = () => {
+           const UU = dU.g.getItem(LU),
+             pU = Ep(dU.g.getItem(ap)),
+             {
+               layout: aU,
+               migrated: EU
+             } = sp(UU, pU);
+           return cp = sU(UU, fU, bU.c), Xp = EU ? Math.max(pU, Up.length) : pU, null === UU || void 0 === UU ? aU : Xp > pU ? (Hp(aU), aU) : (DU(dp(aU)) !== DU(UU) && (console.warn("Stored touch HUD layout had invalid values; rewrote it without them"), Hp(aU)), aU)
+         },
+         Dp = () => lp,
+         vp = UU => {
+           const pU = wU(UU);
+           return JSON.stringify(pU) !== JSON.stringify(lp) && (lp = pU, Hp(pU), cU.n.Ov(NU, pU), !0)
+         },
+         Ap = (UU, pU, aU) => [...YU(UU.hudLayouts[pU].hudElements, aU)],
+ ... (39 more added lines; see GitHub link above)
```

#### 974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25413-L25507` → after: `L105109-L106369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R105109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L105109-L106369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L105109-L106369) · [Before (L25413-L25507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25413-L25507)

```diff
-               Km = am.k.subscribe("appManagerUpdated|gameState", (mm => {
-                 Ym.includes(mm) ? Xm = !0 : "inGame" !== mm && !Xm && Qm() || Om()
-               }));
-             cm.add(gm)
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           function am(mm) {
-             const xm = mm.toLowerCase();
-             return "/play" === xm || xm.startsWith("/play/")
-           }
-           Qm.d(xm, {
-             d: () => Xm,
-             f: () => am,
-             i: () => Om,
-             j: () => cm,
-             k: () => Ym,
- ... (79 more removed lines; see GitHub link above)
+               portrait: {
+                 hudElements: {},
+                 hudSafe: null,
+                 hudLocked: []
+               }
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
+ ... (1245 more added lines; see GitHub link above)
```

#### 975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25509-L25522` → after: `L106371-L106452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R106371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L106371-L106452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L106371-L106452) · [Before (L25509-L25522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25509-L25522)

```diff
-           const am = {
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
+           return {
+             ...UU,
+             hudLayouts: pU
+           }
+         }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         A: () => DU,
+         d: () => vU,
+         h: () => AU,
+         k: () => HU,
+         m: () => hU,
+         q: () => cU,
+         s: () => sU,
+         u: () => dU,
+         w: () => XU,
+ ... (66 more added lines; see GitHub link above)
```

#### 976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25524` → after: `L106454-L106660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R106454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L106454-L106660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L106454-L106660) · [Before (L25524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25524)

```diff
-             }
+               of aU) UU.classList.add(pU)
+           }
+         }))
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => HU,
+         d: () => DU,
+         g: () => hU,
+         k: () => sU
+       });
+       var EU = aU(1207),
+         cU = aU(5182);
+       const XU = "(orientation: portrait)",
+         dU = UU => UU ? "portrait" : "landscape",
+         HU = () => dU((0, EU.e)(XU)),
+ ... (191 more added lines; see GitHub link above)
```

#### 977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25526-L25546` → after: `L106662-L106722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R106662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L106662-L106722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L106662-L106722) · [Before (L25526-L25546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25526-L25546)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am
-           });
-           const am = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
-                 ]
-               ]
-             },
-             homeRowSize: 6,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
- ... (5 more removed lines; see GitHub link above)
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
+ ... (45 more added lines; see GitHub link above)
```

#### 978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25548-L25552` → after: `L106724-L106959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R106724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L106724-L106959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L106724-L106959) · [Before (L25548-L25552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25548-L25552)

```diff
-               classic_creative: {
-                 thumbnailUseLongRatio: !0,
-                 badges: [{
-                   type: "popular"
-                 }]
+               click: (0, XU.N)(BU, pU),
+               icon: "qrcode"
+             }
+           } : void 0,
+           children: pU && (0, xU.jsxs)(PU.e, {
+             as: "button",
+             type: "button",
+             level: 2,
+             surface: "control",
+             className: "LinksPopupLink LinksPopupInstall",
+             onClick: () => {
+               rU()
+             },
+             children: [(0, xU.jsx)(PU.e, {
+               as: "span",
+               level: 2,
+ ... (220 more added lines; see GitHub link above)
```

#### 979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25554-L25555` → after: `L106961-L107554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R106961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L106961-L107554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L106961-L107554) · [Before (L25554-L25555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25554-L25555)

```diff
-               greenville: {
-                 thumbnailUseLongRatio: !0
+               children: (0, vU.jsx)(XU.d, {
+                 name: pU.icon,
+                 kit: "brands"
+               })
+             }), (0, vU.jsxs)("span", {
+               className: "LinksPopupLinkText",
+               children: [(0, vU.jsx)("span", {
+                 className: "LinksPopupLinkName",
+                 children: pU.name
+               }), pU.handle && (0, vU.jsx)("span", {
+                 className: "LinksPopupLinkHandle",
+                 children: pU.handle
+               })]
+             }), (0, vU.jsx)("span", {
+               className: "LinksPopupLinkArrow",
+               children: (0, vU.jsx)(XU.d, {
+ ... (578 more added lines; see GitHub link above)
```

#### 980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25559-L25561` → after: `L107712-L108776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R107712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L107712-L108776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L107712-L108776) · [Before (L25559-L25561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25559-L25561)

```diff
-         }, , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am
+         }
+       }
+ 
+       function ZU(UU) {
+         return IU(UU, {
+           editName: !0
+         })
+       }
+ 
+       function xU() {
+         (0, cU.useEffect)((() => {
+           (0, vU.g)(bU)
+         }), [])
+       }
+     }, , (UU, pU, aU) => {
+       function EU() {
+ ... (1049 more added lines; see GitHub link above)
```

#### 981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25564-L25577` → after: `L109013-L109091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109013-L109091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109013-L109091) · [Before (L25564-L25577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25564-L25577)

```diff
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   [...Qm(1295).d]
-                 ]
-               ]
-             },
-             homeRowSize: 11
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am,
-             h: () => Om
+             seasonId: aU.seasonId,
+             xp: dU ? Math.max(XU.xp, UU) : UU
+           };
+           null !== this.gameXp ? this.gameXp = sU : this.settledXp = sU
+         }
+         noteConfirmedXp(UU, pU) {
+           var aU;
+           const EU = null !== (aU = this.gameXp) && void 0 !== aU ? aU : this.settledXp,
+             XU = (null === EU || void 0 === EU ? void 0 : EU.seasonId) === pU.seasonId;
+           this.gameXp = {
+             seasonId: pU.seasonId,
+             xp: XU ? Math.max(EU.xp, UU) : UU
+           }, XU && (0, cU.j)(pU, UU) > (0, cU.j)(pU, EU.xp) && this.announce(pU, (0, cU.j)(pU, UU))
+         }
+       }
+     }, , , , , , (UU, pU, aU) => {
+ ... (63 more added lines; see GitHub link above)
```

#### 982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25579-L25585` → after: `L109093-L109176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109093-L109176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109093-L109176) · [Before (L25579-L25585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25579-L25585)

```diff
-           const am = ["schematicTester", "testGym"],
-             Xm = ["brainrotBedwars"],
-             Om = new Set(Xm);
-           new Set([...am, ...Xm])
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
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

#### 983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25587-L25604` → after: `L109178-L109188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109178-L109188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109178-L109188) · [Before (L25587-L25604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25587-L25604)

```diff
-           const am = {
-             title: "staging.bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic_survival", "classic_smp2", "classic_playerSchematic|5o9zUlMHRTPjGY1IoRdPI", "greenville", "oneBlock", "bedwars"],
-                   ["classic", "classic_creative", "classic_survivalDayNight", "buildAFactory2", "luckyBedwars", "skywars", "shooting", "pirates", "luckyBattlegrounds"],
-                   ["ninetyNineNights", "skyIslands", "plots", "classic_survivalGuns", "infection", "skyblock", "frontline", "containmentBreach", "customGames"]
-                 ]
-               ],
-               categoryGroup: ["secretSanta", "carDash", "cooking", "goalRush", "knockout", "heroesvbrainrots", "hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow", "doodle", "luckyTowers", "fishing", "bingo", "rocketParkour", "dressUp", " … [truncated]
-             },
-             openGamesOffHomePage: ["snowballForts"],
-             homeRowSize: 10
-           }
-         }, , , , (mm, xm, Qm) => {
- ... (2 more removed lines; see GitHub link above)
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

#### 984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25606-L25626` → after: `L109190-L109200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109190-L109200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109190-L109200) · [Before (L25606-L25626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25606-L25626)

```diff
-           const am = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic_survival", "classic_smp2", "classic_playerSchematic|5o9zUlMHRTPjGY1IoRdPI", "greenville", "oneBlock", "bedwars"],
-                   ["classic", "classic_creative", "classic_survivalDayNight", "buildAFactory2", "luckyBedwars", "skywars", "shooting", "pirates", "luckyBattlegrounds"],
-                   ["ninetyNineNights", "skyIslands", "plots", "classic_survivalGuns", "infection", "skyblock", "frontline", "containmentBreach", "customGames"]
-                 ]
-               ],
-               categoryGroup: ["secretSanta", "cooking", "goalRush", "knockout", "heroesvbrainrots", "hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow", "doodle", "luckyTowers", "fishing", "bingo", "rocketParkour", "dressUp", "ranked", "l … [truncated]
-             },
-             openGamesOffHomePage: ["snowballForts"],
-             homeRowSize: 10,
-             y8AppId: "634d5cecb4439c4ae71e9d1f"
-           }
- ... (5 more removed lines; see GitHub link above)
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

#### 985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25628-L25652` → after: `L109202-L109538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109202-L109538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109202-L109538) · [Before (L25628-L25652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25628-L25652)

```diff
-           var am = Qm(127),
-             Xm = Qm(1295),
-             Om = Qm(1319),
-             nm = Qm(1327),
-             gm = Qm(463),
-             Ym = Qm(110);
-           const cm = new Set([...nm.f, gm.k]);
-           const Km = function() {
-             const mm = [],
-               xm = new Set;
-             for (const Qm of Object.keys(Ym.c)) {
-               const nm = Qm;
-               if (!cm.has(Qm) || (0, am.g)(nm) || Xm.h.has(nm)) continue;
-               const gm = (0, Om.h)(nm, !0);
-               xm.add(gm), gm === Qm && mm.push(nm)
-             }
- ... (9 more removed lines; see GitHub link above)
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
+ ... (321 more added lines; see GitHub link above)
```

#### 986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25654` → after: `L109540-L109623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109540-L109623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109540-L109623) · [Before (L25654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25654)

```diff
-             return null !== (xm = Km.find((xm => xm === mm))) && void 0 !== xm ? xm : null
+             "default" === (null === (cU = (0, EU.k)(pU, XU)) || void 0 === cU ? void 0 : cU.cosmeticPack) && aU.push(XU)
+           }
+           return UU[pU] = aU, UU
+         }), {}),
+         MU = cU.o.reduce(((UU, pU) => (UU[pU] = Object.keys(EU.e[pU])[0], UU)), {})
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => hU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU);
+       const XU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGP4/9LzPxhf9sHEe/z+M4AYX7//AmOQAAjD+H/WoClAx3AFIAY2SbgCZGORrSNNAcxIGEYowCIJwj9nQzAA8EnUpcd9CJQAAAAASUVORK5CYII=",
+         dU = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQklEQVR4nGP4/9LzPxhf9sHEe/z+M8AYX7//QsEgsT9rkBSAODCMVQG6KTgVwEzBqgAmgczHMAFTAZoDYfjnbAgGACSYyklsvXEwAAAAAElFTkSuQmCC";
+       var HU = aU(1609),
+         sU = aU(1455);
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25656-L25661` → after: `L109625-L110332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R109625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L109625-L110332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L109625-L110332) · [Before (L25656-L25661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25656-L25661)

```diff
- 
-           function em(mm) {
-             const xm = new Set;
-             for (const Qm of mm) {
-               const mm = ym(Qm);
-               mm && xm.add(mm)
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
+ ... (692 more added lines; see GitHub link above)
```

#### 988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25663` → after: `L110334-L110372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110334-L110372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110334-L110372) · [Before (L25663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25663)

```diff
-             return [...xm].sort()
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
+ ... (23 more added lines; see GitHub link above)
```

#### 989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25665-L25677` → after: `L110374-L110375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110374-L110375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110374-L110375) · [Before (L25665-L25677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25665-L25677)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Ym,
-             h: () => gm,
-             i: () => cm
-           });
-           var am = Qm(127),
-             Xm = Qm(135),
-             Om = Qm(463);
-           const nm = ["classic_survivalFactory", "classic_survivalFactoryPersistent"];
- 
-           function gm(mm, xm) {
-             return (0, am.g)(mm) ? Ym((0, am.p)(mm)) : mm !== Om.i || xm ? nm.includes(mm) ? "classic_survivalFactory" : "classic" === (0, Xm.qb)(mm) ? mm : (0, Xm.qb)(mm) : "classic_worlds"
+           setInFlight(UU, pU) {
+             this.getInFlight(UU) !== pU && (this.inFlight.set(UU, pU), this.notify())
```

#### 990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25679-L25681` → after: `L110377-L110378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110377-L110378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110377-L110378) · [Before (L25679-L25681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25679-L25681)

```diff
- 
-           function Ym(mm) {
-             return (0, am.u)(mm)
+           addInFlight(UU, pU) {
+             this.setInFlight(UU, Math.max(0, this.getInFlight(UU) + pU))
```

#### 991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25683-L25686` → after: `L110380-L110383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110380-L110383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110380-L110383) · [Before (L25683-L25686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25683-L25686)

```diff
- 
-           function cm(mm) {
-             const xm = (0, am.p)(mm);
-             return xm && (0, Xm.hc)(xm) ? xm : null
+           subscribe(UU) {
+             return this.listeners.add(UU), () => {
+               this.listeners.delete(UU)
+             }
```

#### 992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25688-L25704` → after: `L110385-L110387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110385-L110387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110385-L110387) · [Before (L25688-L25704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25688-L25704)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Xm,
-             f: () => am
-           });
-           const am = ["arcadeMode", "backrooms", "bedwars", "bedwars_1v1", "bedwars_4v4", "bedwars_4v4v4v4", "bedwars_duo", "bedwars_solo", "bedwars_trio", "bingo", "brainrotBedwars", "bridge", "bridgeBattle", "buildAFactory2", "carDash", "classic", "classic_2d", "classic_anarchy … [truncated]
-             Xm = ["ranked", "customGames", "survivalFactory", "parkourPlace", "holidayPlace"]
-         }, , , (mm, xm, Qm) => {
-           function am(mm) {
-             const xm = [],
-               Qm = mm => {
-                 if (Array.isArray(mm))
-                   for (const xm of mm) Qm(xm);
-                 else xm.push(mm)
-               };
-             for (const am of Object.values(mm.availableGameNamesWithVariation)) am && Qm(am);
- ... (1 more removed lines; see GitHub link above)
+           getLanding(UU) {
+             var pU, aU;
+             return null !== (pU = null === (aU = this.landings.get(UU)) || void 0 === aU ? void 0 : aU.at(-1)) && void 0 !== pU ? pU : null
```

#### 993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25706-L25707` → after: `L110389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110389) · [Before (L25706-L25707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25706-L25707)

```diff
- 
-           function Xm(mm) {
+           getLandings(UU) {
```

#### 994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25709-L25729` → after: `L110391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110391) · [Before (L25709-L25729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25709-L25729)

```diff
-             return [...am(mm), ...null !== (xm = mm.openGamesOffHomePage) && void 0 !== xm ? xm : []]
-           }
-           Qm.d(xm, {
-             e: () => am,
-             i: () => Xm
-           })
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Ym,
-             g: () => Xm,
-             i: () => ym,
-             j: () => em,
-             l: () => Fm,
-             p: () => Km,
-             t: () => Om
-           });
- ... (5 more removed lines; see GitHub link above)
+             return [...null !== (pU = this.landings.get(UU)) && void 0 !== pU ? pU : []].reverse()
```

#### 995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25731-L25803` → after: `L110393-L110395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110393-L110395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110393-L110395) · [Before (L25731-L25803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25731-L25803)

```diff
-           const nm = {
-               parkourPlace: "parkourObby",
-               holidayPlace: "other"
-             },
-             gm = "classic_playerSchematic|dR2m6qyt6euJs6N6nmMpD",
-             Ym = {
-               parkourPlace: [{
-                 id: "coolParkour",
-                 category: "Cool Parkour",
-                 displayTranslationKey: "customGame:coolParkour",
-                 tintColour: "#3478db",
-                 selectedGames: ["classic_playerSchematic|jIfAJMhswKPXQjVMG5Bo4", "classic_playerSchematic|d9obQf6_rqQKEcaT9Tm2a", "classic_playerSchematic|OU880KInxcJrP66zAlGCU", "classic_playerSchematic|EXTuVGBlNOGyBQqNp4zY6"],
-                 maxGames: 4
-               }, {
-                 id: "progressiveParkour",
-                 category: "Progressive Parkour",
- ... (57 more removed lines; see GitHub link above)
+           hasLanding(UU, pU) {
+             var aU, EU;
+             return null !== (aU = null === (EU = this.landings.get(UU)) || void 0 === EU ? void 0 : EU.includes(pU)) && void 0 !== aU && aU
```

#### 996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25805-L25810` → after: `L110397-L110402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110397-L110402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110397-L110402) · [Before (L25805-L25810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25805-L25810)

```diff
- 
-           function ym(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             const Qm = cm[mm],
-               Xm = void 0 === Qm ? 0 : am.f[Qm].startsAt.getTime() - xm;
-             return Xm > 0 ? Xm : null
+           addLanding(UU, pU) {
+             var aU;
+             const EU = null !== (aU = this.landings.get(UU)) && void 0 !== aU ? aU : [];
+             return this.landings.set(UU, [...EU, pU]), this.notify(), () => {
+               this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== pU))), this.notify()
+             }
```

#### 997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25812-L25814` → after: `L110404-L110405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110404-L110405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110404-L110405) · [Before (L25812-L25814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25812-L25814)

```diff
- 
-           function em(mm) {
-             return mm.flatMap((mm => Ym[mm].flatMap((mm => mm.selectedGames))))
+           notify() {
+             for (const UU of this.listeners) UU()
```

#### 998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25817-L25879` → after: `L110410-L110561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110410-L110561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110410-L110561) · [Before (L25817-L25879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25817-L25879)

```diff
-           function Fm(mm, xm) {
-             return mm.filter((mm => nm[mm] === xm))
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => gm,
-             f: () => Om,
-             h: () => nm
-           });
-           const am = new Date("2026-12-26T16:00:00Z"),
-             Xm = {
-               startsAt: new Date("2026-12-11T15:00:00Z"),
-               endsAt: am
-             },
-             Om = {
-               halloween2026: {
- ... (47 more removed lines; see GitHub link above)
+       function dU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         const [XU, dU] = (0, EU.useState)((() => cU.getInFlight(UU)));
+         return (0, EU.useLayoutEffect)((() => {
+           if (!aU) return;
+           const pU = () => {
+             dU(cU.getInFlight(UU))
+           };
+           return pU(), cU.subscribe(pU)
+         }), [UU, aU]), Math.max(0, pU - XU)
+       }
+ 
+       function HU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         (0, EU.useLayoutEffect)((() => {
+           if (aU) return cU.addLanding(UU, pU.current)
+ ... (136 more added lines; see GitHub link above)
```

#### 999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25881-L25896` → after: `L110563-L110582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110563-L110582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110563-L110582) · [Before (L25881-L25896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25881-L25896)

```diff
-                 prizeGoals: [{
-                   board: "holiday_minutes",
-                   target: 100,
-                   labelKey: "gameEvents:festiveKnit2026MinutesGoal"
-                 }]
-               },
-               jollyJim2026: {
-                 gameName: "snowballForts",
-                 ...Xm,
-                 titleKey: "gameEvents:jollyJim2026Title",
-                 descriptionKey: "gameEvents:jollyJim2026Description",
-                 prizePack: "jollyJim2026",
-                 prizeNameKey: "gameEvents:jollyJim2026PrizeName",
-                 leaderboard: {
-                   board: "holiday_round_wins",
-                   titleKey: "gameEvents:jollyJim2026LeaderboardTitle"
+                 children: dU && (0, RU.jsx)(KU.c, {
+                   surface: "socialBar",
+                   bubble: "beside"
+                 })
+               }), null !== fU && "onShopEdge" === uU && (0, RU.jsx)(bU.e, {
+                 deal: fU,
+                 className: "SocialBarShopDealTag",
+                 look: "tag"
+               })]
+             }), null !== fU && "underShop" === uU && (0, RU.jsx)("div", {
+               ref: zU,
+               className: "SocialBarDealChipRow",
+               children: (0, RU.jsx)("button", {
+                 type: "button",
+                 className: "SocialBarDealChipButton",
+                 onClick: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25898-L25902` → after: `L110584-L110787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110584-L110787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110584-L110787) · [Before (L25898-L25902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25898-L25902)

```diff
-                 prizeGoals: [{
-                   board: "holiday_round_wins",
-                   target: 10,
-                   labelKey: "gameEvents:jollyJim2026WinsGoal"
-                 }]
+                 children: (0, RU.jsx)(bU.e, {
+                   deal: fU,
+                   look: "pill"
+                 })
+               })
+             }), YU && (0, RU.jsx)(MU.e, {
+               className: "SocialBarActionButton"
+             })]
+           })
+         })
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => TU
+       });
+       var EU = aU(1423),
+ ... (188 more added lines; see GitHub link above)
```

#### 1001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25904-L25908` → after: `L110789-L110798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110789-L110798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110789-L110798) · [Before (L25904-L25908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25904-L25908)

```diff
-             };
- 
-           function nm(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return xm >= mm.startsAt.getTime() && xm < mm.endsAt.getTime()
+             })
+           })).catch((aU => {
+             (0, fU.j)(aU) ? (0, LU.b)(UU) : console.warn("Buy or gift: the own rank refund preview failed:", aU), pU && cU({
+               key: XU,
+               refund: {
+                 kind: (0, fU.j)(aU) ? "notSold" : "failed"
+               }
+             })
+           })), () => {
+             pU = !1
```

#### 1002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25910-L25911` → after: `L110800-L110905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110800-L110905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110800-L110905) · [Before (L25910-L25911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25910-L25911)

```diff
-           const gm = ["overall", "friends"]
-         }, , , (mm, xm) => {
+         }), [UU, XU]), null === UU ? null : null !== aU && aU.key === XU ? aU.refund : {
+           kind: "loading"
+         }
+       }
+       var SU = aU(6263),
+         iU = aU(6125),
+         jU = aU(5863),
+         eU = aU(6271),
+         QU = aU(1455);
+ 
+       function tU(UU) {
+         return "rankTime" === UU.product.kind ? "superRank" : UU.product.pack
+       }
+ 
+       function JU(UU) {
+         let {
+ ... (90 more added lines; see GitHub link above)
```

#### 1003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25913-L25947` → after: `L110907-L110909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110907-L110909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110907-L110909) · [Before (L25913-L25947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25913-L25947)

```diff
-           ! function() {
-             var am = {}.hasOwnProperty;
- 
-             function Xm() {
-               for (var mm = [], xm = 0; xm < arguments.length; xm++) {
-                 var Qm = arguments[xm];
-                 if (Qm) {
-                   var Om = typeof Qm;
-                   if ("string" === Om || "number" === Om) mm.push(Qm);
-                   else if (Array.isArray(Qm)) {
-                     if (Qm.length) {
-                       var nm = Xm.apply(null, Qm);
-                       nm && mm.push(nm)
-                     }
-                   } else if ("object" === Om)
-                     if (Qm.toString === Object.prototype.toString)
- ... (19 more removed lines; see GitHub link above)
+           if (Mp.current) return;
+           Mp.current = !0, pp({
+             kind: "paying"
```

#### 1004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25949-L26017` → after: `L110911-L111047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R110911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L110911-L111047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L110911-L111047) · [Before (L25949-L26017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L25949-L26017)

```diff
-           var am = Qm(454),
-             Xm = Qm(54),
-             Om = Qm(16),
-             nm = Qm(1358),
-             gm = Qm(23),
-             Ym = Qm(1361),
-             cm = Qm(1363);
-           const Km = new class {
-             constructor(mm) {
-               this.app = mm, this.backHandlers = [], this.dialogGate = null
-             }
-             stack() {
-               return this.app.get("menuStack")
-             }
-             top() {
-               return (0, Ym.M)(this.stack())
- ... (53 more removed lines; see GitHub link above)
+           const cU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.toLowerCase()) && void 0 !== EU ? EU : null,
+             XU = Kp.take(cU, {
+               picks: pU
+             }),
+             {
+               purchaseId: dU,
+               picks: sU
+             } = XU;
+           (0, WU.reportAnalyticsClick)({
+             id: "buy_or_gift.pay",
+             value: `${null!==UU?"gift":"self"}:${tU(aU)}`
+           }), null !== UU && (0, FU.j)("gift.send", fp, sU.giftWrap ? `${aU.id}:${sU.giftWrap}` : aU.id);
+           const hU = await KU.premiumCurrencyWalletStore.purchase(aU.id, UU, sU, jU, dU);
+           if (Kp.settle(cU, XU, hU), Mp.current = !1, hU === HU.h.rankTierNotSold && (0, LU.b)(aU.id), hU) return np.current = !1, Yp((UU => UU + 1)), void(Ap.current && (Ep(hU), pp({
+             kind: "choose"
+           })));
+ ... (121 more added lines; see GitHub link above)
```

#### 1005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26019-L26023` → after: `L111049-L111563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R111049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L111049-L111563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L111049-L111563) · [Before (L26019-L26023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26019-L26023)

```diff
-               return (0, Ym.C)(this.stack()) === mm
-             }
-             close() {
-               let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-               this.write([], mm)
+             } : void 0,
+             onPicks: Rp,
+             onTopUp: "gift" === bp ? UU => {
+               (0, FU.j)("gift.topup", fp, `${aU.id}:${UU}`)
+             } : void 0,
+             logInToBuy: function() {
+               JU(), (0, TU.d)(tU(aU), Sp)
+             },
+             pay: () => {
+               mp()
+             },
+             cancel: () => {
+               "gift" === bp && (0, FU.j)("gift.cancel", fp, aU.id), JU()
+             }
+           })]
+         })
+ ... (499 more added lines; see GitHub link above)
```

#### 1006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26025-L26026` → after: `L111565-L111639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R111565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L111565-L111639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L111565-L111639) · [Before (L26025-L26026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26025-L26026)

```diff
-             toggleFromKey(mm) {
-               this.write(cm.A(this.stack(), mm))
+           })]
+         })
+       }
+ 
+       function Ap(UU) {
+         let {
+           label: pU,
+           price: aU,
+           disabled: EU,
+           padDefaultFocus: cU,
+           onCancel: XU,
+           onBuy: dU,
+           children: HU
+         } = UU;
+         const {
+           t: sU
+ ... (59 more added lines; see GitHub link above)
```

#### 1007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26028-L26029` → after: `L111641-L111651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R111641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L111641-L111651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L111641-L111651) · [Before (L26028-L26029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26028-L26029)

```diff
-             gameStateChanged() {
-               this.inGame() || this.write(cm.u(this.stack()))
+           }), WU > 0 && (0, Up.jsx)(vp, {
+             shortBy: WU,
+             source: dU,
+             onBuy: null === aU ? void 0 : UU => {
+               (0, LU.j)("gift.topup", KU, `${pU.id}:${UU}`)
+             },
+             onClose: () => {
+               vU(null)
+             },
+             logIn: () => {
+               EU(pU, aU)
```

#### 1008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26031-L26033` → after: `L111653-L111694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R111653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L111653-L111694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L111653-L111694) · [Before (L26031-L26033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26031-L26033)

```diff
-             registerDialogGate(mm) {
-               return this.dialogGate = mm, () => {
-                 this.dialogGate === mm && (this.dialogGate = null)
+           }), VU && CU && aU && (0, Up.jsx)(NU.c, {
+             sender: VU,
+             recipientName: aU,
+             picks: CU,
+             onPicks: rU,
+             now: bU
+           }), (0, Up.jsx)(Ap, {
+             label: aU ? `${FU.b} ${nU("general:gift")}` : nU("general:buy"),
+             price: pU.price,
+             disabled: null === fU || WU > 0,
+             padDefaultFocus: null !== VU || null !== sU,
+             onCancel: () => {
+               null !== aU && (0, LU.j)("gift.cancel", KU, pU.id), vU(null)
+             },
+             onBuy: () => {
+               null !== aU && (0, LU.j)("gift.send", KU, CU ? `${pU.id}:${CU.wrap}` : pU.id), vU(TU)
+ ... (26 more added lines; see GitHub link above)
```

#### 1009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26036-L26050` → after: `L111757-L112112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R111757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L111757-L112112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L111757-L112112) · [Before (L26036-L26050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26036-L26050)

```diff
-             registerStepBack(mm) {
-               return this.register({
-                 run: mm,
-                 kind: "stepBack"
-               })
-             }
-             registerHold(mm) {
-               return this.register({
-                 run: mm,
-                 kind: "hold"
-               })
-             }
-             register(mm) {
-               return this.backHandlers.push(mm), () => {
-                 const xm = this.backHandlers.lastIndexOf(mm); - 1 !== xm && this.backHandlers.splice(xm, 1)
+           })]
+         })
+       }
+       async function bp(UU, pU, aU, EU, cU) {
+         return !0 === await (0, YU.e)((XU => (0, Up.jsx)(Vp, {
+           title: UU,
+           card: "function" === typeof pU ? pU((() => {
+             XU(null)
+           })) : pU,
+           price: aU,
+           source: EU,
+           buyLabel: cU,
+           onDecide: XU
+         })), "SuperGemSpendConfirm")
+       }
+     }, , , , , , , (UU, pU, aU) => {
+ ... (340 more added lines; see GitHub link above)
```

#### 1010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26052-L26057` → after: `L112114-L112185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112114-L112185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112114-L112185) · [Before (L26052-L26057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26052-L26057)

```diff
-             }
-             leaveTop(mm) {
-               if (!this.isOpen()) return;
-               if (null !== this.topDialog()) return void this.closeDialog();
-               const xm = () => {
-                 this.leaveTop(mm)
+           }
+         }
+         async restore(UU) {
+           const pU = await this.transport.request("restore", {});
+           if ("dismissed" === pU.status) return {
+             status: "dismissed"
+           };
+           const aU = pU.transactions.flatMap((UU => void 0 === UU ? [] : [UU.proof]));
+           if (0 === aU.length) return {
+             status: "nothingToRestore"
+           };
+           let {
+             customerInfo: EU,
+             heldByCaller: XU,
+             loginRequired: dU
+           } = await UU(aU.slice(0, cU.b));
+ ... (56 more added lines; see GitHub link above)
```

#### 1011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26059-L26064` → after: `L112187-L112194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112187-L112194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112187-L112194) · [Before (L26059-L26064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26059-L26064)

```diff
-               for (let Qm = this.backHandlers.length - 1; Qm >= 0; Qm--) {
-                 const {
-                   run: am,
-                   kind: Xm
-                 } = this.backHandlers[Qm];
-                 if (("hold" === Xm || !mm) && am(xm)) return
+             case "invalidProof":
+               return {
+                 status: "failed", message: `Billing refused ${this.store}'s proof of the purchase`
+               };
+             case "failed":
+             case "refused":
+               return this.intentOfUnrecorded.set(cU, pU), this.drainUnfinished(), {
+                 status: "pending"
```

#### 1012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26066-L26070` → after: `L112196-L112215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112196-L112215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112196-L112215) · [Before (L26066-L26070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26066-L26070)

```diff
-               this.write(cm.y(this.stack()))
-             }
-             holdsMovingUp(mm, xm) {
-               const Qm = this.stack();
-               return (0, Ym.o)(Qm, mm) && (0, Ym.C)(cm.d(Qm)) !== mm && this.askHolds(xm)
+           }
+         }
+         async postReceipt(UU, pU, aU) {
+           const {
+             transactionId: EU
+           } = UU;
+           let cU;
+           try {
+             const {
+               purchasedByCaller: EU,
+               heldByAnother: XU
+             } = await aU.request("receipts", {
+               store: UU.store,
+               proof: UU.proof,
+               intentId: pU
+             });
+ ... (4 more added lines; see GitHub link above)
```

#### 1013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26072-L26078` → after: `L112217-L112227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112217-L112227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112217-L112227) · [Before (L26072-L26078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26072-L26078)

```diff
-             askHolds(mm) {
-               for (let xm = this.backHandlers.length - 1; xm >= 0; xm--) {
-                 const {
-                   run: Qm,
-                   kind: am
-                 } = this.backHandlers[xm];
-                 if ("hold" === am && Qm(mm)) return !0
+           } catch (dU) {
+             const pU = dU instanceof XU.e && "invalidProof" === dU.code;
+             if (!pU || "googlePlay" !== UU.store) {
+               if (pU && "appStore" === UU.store) return console.error(`Billing: billing refused appStore transaction ${EU}'s proof, which Apple signed, so it stays unfinished: billing's App Store setup or policy refuses it`), {
+                 status: "refused"
+               };
+               {
+                 const pU = (0, XU.g)(dU);
+                 return console[pU ? "error" : "warn"](`Billing: ${UU.store} transaction ${EU} stays unfinished, as its receipt wasn't recorded:`, dU), {
+                   status: pU ? "failed" : "refused"
+                 }
```

#### 1014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26082-L26083` → after: `L112230-L112231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112230-L112231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112230-L112231) · [Before (L26082-L26083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26082-L26083)

```diff
-             inGame() {
-               return "inGame" === this.app.get("gameState")
+             console.error(`Billing: billing refused googlePlay transaction ${EU}'s proof, so it is finished unrecorded`), cU = {
+               status: "invalidProof"
```

#### 1015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26085-L26089` → after: `L112233-L112283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112233-L112283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112233-L112283) · [Before (L26085-L26089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26085-L26089)

```diff
-             write(mm) {
-               let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               this.app.set({
-                 ...xm,
-                 menuStack: mm
+           }
+           return this.intentOfUnrecorded.delete(EU), await this.finish(EU), cU
+         }
+         async finish(UU) {
+           try {
+             await this.transport.request("finishTransaction", {
+               transactionId: UU
+             })
+           } catch (pU) {
+             console.error(`Billing: finishing ${this.store} transaction ${UU} failed:`, pU)
+           }
+         }
+       }
+ 
+       function vU(UU) {
+         if ("googlePlay" === UU.store) return UU.proof.productId;
+ ... (35 more added lines; see GitHub link above)
```

#### 1016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26092-L26128` → after: `L112286-L112471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112286-L112471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112286-L112471) · [Before (L26092-L26128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26092-L26128)

```diff
-           }(Om.e);
- 
-           function ym(mm) {
-             (0, nm.e)(mm) && Km.close()
-           }
- 
-           function em() {
-             return (0, Om.s)(["menuStack"]).menuStack
-           }
- 
-           function Fm(mm) {
-             const [xm, Qm] = (0, Xm.useState)((() => mm(Km.stack()))), am = (0, Xm.useRef)(xm);
-             return (0, Xm.useEffect)((() => {
-               const xm = () => {
-                   const xm = mm(Km.stack());
-                   xm !== am.current && (am.current = xm, Qm(xm))
- ... (21 more removed lines; see GitHub link above)
+             case "failed":
+               throw new XU.e("network" === dU.failure ? "networkError" : "serverError", `Billing's ${EU} failed: ${dU.message}`)
+           }
+         }
+       }
+ 
+       function MU(UU) {
+         return "object" !== typeof UU || null === UU || "string" !== typeof UU.code ? null : UU
+       }
+       const KU = /^(?:[A-Za-z][A-Za-z_-]{0,39}\d{0,4}|(?!.*\d{5})(?:PUR|IAP)[-_][A-Za-z0-9_-]{1,36}|0x[0-9A-Fa-f]{8}|-\d{10}|\d{1,5})$/;
+ 
+       function VU(UU) {
+         const pU = "number" === typeof UU ? String(UU) : UU;
+         return "string" === typeof pU && KU.test(pU) ? pU : "unnamed_code"
+       }
+ 
+ ... (170 more added lines; see GitHub link above)
```

#### 1017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26130-L26161` → after: `L112473-L112581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112473-L112581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112473-L112581) · [Before (L26130-L26161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26130-L26161)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           function am(mm) {
-             return 0 === mm.button && !mm.metaKey && !mm.ctrlKey && !mm.shiftKey && !mm.altKey
-           }
-           Qm.d(xm, {
-             e: () => am
-           })
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             B: () => tm,
-             C: () => Ym,
-             D: () => Om,
-             H: () => cm,
-             I: () => Xm,
-             J: () => Dm,
-             M: () => gm,
- ... (16 more removed lines; see GitHub link above)
+         }
+         notePaid(UU, pU) {
+           var aU, EU;
+           this.hold(UU, null !== (aU = null === pU || void 0 === pU ? void 0 : pU.orderId) && void 0 !== aU ? aU : null, "paid", null !== (EU = null === pU || void 0 === pU ? void 0 : pU.orderId) && void 0 !== EU ? EU : "paid " + this.nextUnknownPaid++)
+         }
+         noteSought(UU) {
+           this.hold(UU, null, "sought")
+         }
+         noteRecorded(UU, pU) {
+           for (const {
+               storeId: EU,
+               orderId: cU
+             }
+             of UU) {
+             var aU;
+             if (pU.includes(EU)) {
+ ... (93 more added lines; see GitHub link above)
```

#### 1018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26163-L26168` → after: `L112583-L112586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112583-L112586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112583-L112586) · [Before (L26163-L26168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26163-L26168)

```diff
-               kind: "page",
-               page: mm
-             }
-           }
- 
-           function nm(mm) {
+               kind: UU, code: rU(pU)
+             };
+           case "pending":
+           case "alreadyOwned":
```

#### 1019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26170-L26172` → after: `L112588-L112686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112588-L112686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112588-L112686) · [Before (L26170-L26172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26170-L26172)

```diff
-               kind: "dialog",
-               menu: mm,
-               opt: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null
+               kind: UU
+             }
+         }
+       }
+       const iU = [5e3, 3e4, 12e4, 6e5];
+       class jU {
+         constructor(UU) {
+           this.options = UU, this.store = "msn", this.capabilities = EU.g.msn, this.queue = Promise.resolve(), this.queuedSweep = null, this.receiptsToRepost = new Set, this.heldPacks = new LU, this.maybePaidUnseen = new Set, this.listLacksSignIn = !1, this.queuedSweepExtra = !1, … [truncated]
+         }
+         purchase(UU, pU, aU) {
+           var EU;
+           let {
+             intentId: cU,
+             start: XU
+           } = UU;
+           const dU = this.stepTeller();
+ ... (83 more added lines; see GitHub link above)
```

#### 1020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26175-L26181` → after: `L112723-L112741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112723-L112741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112723-L112741) · [Before (L26175-L26181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26175-L26181)

```diff
- 
-           function gm(mm) {
-             var xm;
-             return null !== (xm = mm.at(-1)) && void 0 !== xm ? xm : null
-           }
- 
-           function Ym(mm) {
+           const dU = await this.postList(pU, {
+             extra: UU,
+             consumable: EU,
+             repostFailed: cU.failed,
+             unconsumed: !1
+           });
+           await this.heldPacks.consume(pU, XU.filter((UU => !dU.includes(UU)))) || this.listLacksSignIn || null !== this.retryTimer || this.sweepSoon()
+         }
+         async postList(UU, pU) {
+           let aU, {
+             extra: EU,
+             consumable: cU,
+             repostFailed: XU,
+             unconsumed: dU
+           } = pU;
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 1021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26183-L26189` → after: `L112743-L112772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112743-L112772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112743-L112772) · [Before (L26183-L26189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26183-L26189)

```diff
-             return "page" === (null === xm || void 0 === xm ? void 0 : xm.kind) ? xm.page : null
-           }
- 
-           function cm(mm) {
-             const xm = gm(mm),
-               Qm = "dialog" === (null === xm || void 0 === xm ? void 0 : xm.kind) ? mm.at(-2) : xm;
-             return "page" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? Qm.page : null
+             return null === UU ? this.takeList([]) : (console.error("Billing: listing MSN Play's unconsumed purchases failed:", AU), this.report("listing", UU)), this.retryAfter(!this.listLacksSignIn || this.receiptsToRepost.size > 0 || this.heldPacks.awaitsList(), EU), []
+           }
+           const HU = NU(aU);
+           if (null !== HU.oddity && (console.error(`Billing: MSN Play listed purchases as this doesn't expect: ${HU.oddity.detail}`), this.report("listing", HU.oddity)), 0 === HU.consumables.length) {
+             const UU = HU.readable ? this.takeList([]) : this.heldPacks.awaitsList();
+             return this.retryAfter(XU || UU || dU, EU || !XU), []
+           }
+           const sU = this.takeList(YU(aU.receipts)),
+             hU = await this.post({
+               signedJson: BU(aU.receipts),
+               signature: aU.receiptSignature
+             }, this.options.billing),
+             DU = "recorded" !== hU.kind || await this.heldPacks.consume(UU, cU(hU.toConsume)),
+             vU = XU || "failed" === hU.kind;
+           return this.retryAfter(vU || sU || dU || !DU, EU || !vU), HU.consumables
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 1022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26191-L26193` → after: `L112774-L112793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112774-L112793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112774-L112793) · [Before (L26191-L26193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26191-L26193)

```diff
- 
-           function Km(mm, xm) {
-             return mm.some((mm => "page" === mm.kind && mm.page === xm))
+           return pU
+         }
+         async listing(UU) {
+           let pU;
+           const aU = new Promise(((UU, aU) => {
+             pU = setTimeout((() => {
+               this.releaseWaiting = () => {
+                 if (0 !== this.waitingPurchases.size)
+                   if ("tryAgain" !== this.options.whenListOverdue) this.failedSweeps = 0, aU(new Error("MSN Play didn't list them within 5000 ms, and a purchase waits"));
+                   else {
+                     for (const UU of this.waitingPurchases) UU();
+                     this.waitingPurchases.clear()
+                   }
+               }, this.releaseWaiting()
+             }), 5e3)
+           }));
+ ... (4 more added lines; see GitHub link above)
```

#### 1023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26195-L26197` → after: `L112795-L112830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112795-L112830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112795-L112830) · [Before (L26195-L26197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26195-L26197)

```diff
- 
-           function ym(mm) {
-             return mm.some((mm => "page" === mm.kind))
+         }
+         async postReceiptsAgain() {
+           const UU = [];
+           let pU = !1;
+           for (const aU of this.receiptsToRepost) {
+             const {
+               storeId: EU,
+               proof: cU,
+               intentId: XU
+             } = aU, dU = await this.post(cU, this.options.billing, XU);
+             "failed" === dU.kind ? pU = !0 : "refused" !== dU.kind && this.receiptsToRepost.delete(aU), "invalidProof" === dU.kind && this.maybePaidUnseen.add(EU), "recorded" === dU.kind && UU.push(...dU.toConsume)
+           }
+           return {
+             toConsume: UU,
+             failed: pU
+           }
+ ... (20 more added lines; see GitHub link above)
```

#### 1024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26199-L26201` → after: `L112832-L112837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112832-L112837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112832-L112837) · [Before (L26199-L26201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26199-L26201)

```diff
- 
-           function em(mm) {
-             return mm.every((mm => "pause" === mm.kind))
+         }
+         report(UU, pU) {
+           try {
+             this.options.reportFailure(UU, pU)
+           } catch (aU) {
+             console.error(`Billing: reporting MSN Play's ${UU} failure ${pU.code} threw:`, aU)
```

#### 1025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26203-L26204` → after: `L112839-L112896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112839-L112896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112839-L112896) · [Before (L26203-L26204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26203-L26204)

```diff
- 
-           function Fm(mm) {
+         }
+         purchaseFailure(UU, pU, aU) {
+           var EU;
+           const cU = MU(UU);
+           if ("IAP_PURCHASE_RECEIPT_FAILURE" === (null === cU || void 0 === cU ? void 0 : cU.code)) return aU(), {
+             status: "pending"
+           };
+           if ("PUR-UserAlreadyOwnsContent" === CU(UU)) return {
+             status: "alreadyOwned"
+           };
+           const XU = null !== (EU = null === cU || void 0 === cU ? void 0 : cU.description) && void 0 !== EU ? EU : "";
+           return /dismissed/i.test(XU) ? {
+             status: "Fp"
+           } : /popup/i.test(XU) ? {
+             status: "blocked"
+           } : (console.error(`Billing: MSN Play's purchase failed for intent ${pU}:`, UU), bU(UU) || this.report("purchase", WU(UU)), {
+ ... (42 more added lines; see GitHub link above)
```

#### 1026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26206-L26219` → after: `L112898-L112906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112898-L112906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112898-L112906) · [Before (L26206-L26219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26206-L26219)

```diff
-             return "pause" === (null === (xm = gm(mm)) || void 0 === xm ? void 0 : xm.kind)
-           }
- 
-           function bm(mm) {
-             return mm.some((mm => "pause" === mm.kind))
-           }
- 
-           function Vm(mm) {
-             return mm.some((mm => "dialog" !== mm.kind))
-           }
- 
-           function Dm(mm) {
-             const xm = gm(mm);
-             return "dialog" === (null === xm || void 0 === xm ? void 0 : xm.kind) ? xm : null
+             EU(UU) && (cU.created = UU, null === (pU = cU.onCreated) || void 0 === pU || pU.call(cU))
+           })).catch((UU => (console.warn("Billing: not listening for Discord's ENTITLEMENT_CREATE, so a purchase reads its entitlements instead:", UU), () => {})));
+         let dU = !1;
+         const HU = async () => {
+           try {
+             const pU = (await UU.getEntitlements()).find(EU);
+             return dU = !1, pU
+           } catch (pU) {
+             return console.warn("Billing: reading Discord's entitlements after a purchase failed:", pU), void(dU = !0)
```

#### 1027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26221-L26222` → after: `L112908-L112914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112908-L112914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112908-L112914) · [Before (L26221-L26222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26221-L26222)

```diff
- 
-           function um(mm) {
+         };
+         try {
+           var sU, hU, DU, vU;
+           const aU = await QU(UU.startPurchase(pU));
+           let XU = null !== (sU = null !== (hU = "answered" === aU.kind ? null === (DU = aU.entitlements) || void 0 === DU ? void 0 : DU.find(EU) : void 0) && void 0 !== hU ? hU : cU.created) && void 0 !== sU ? sU : await HU();
+           const nU = "rejected" === aU.kind || "answered" === aU.kind && null === aU.entitlements;
+           if (void 0 === XU && nU) {
```

#### 1028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26224-L26230` → after: `L112916-L112995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112916-L112995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112916-L112995) · [Before (L26224-L26230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26224-L26230)

```diff
-             switch (mm.kind) {
-               case "pause":
-                 return "PAUSE";
-               case "page":
-                 return "number" === typeof mm.page ? null !== (xm = am.r[mm.page]) && void 0 !== xm ? xm : String(mm.page) : mm.page;
-               case "dialog":
-                 return mm.menu
+             let UU;
+             await new Promise((pU => {
+               UU = setTimeout(pU, 5e3), cU.onCreated = pU, void 0 !== cU.created && pU()
+             })), clearTimeout(UU), XU = null !== (AU = cU.created) && void 0 !== AU ? AU : await HU()
+           }
+           return {
+             entitlement: null !== (vU = XU) && void 0 !== vU ? vU : null,
+             modal: aU,
+             mayHavePaidUnseen: void 0 === XU && nU && dU
+           }
+         } finally {
+           XU()
+         }
+       }
+       async function QU(UU) {
+         let pU;
+ ... (64 more added lines; see GitHub link above)
```

#### 1029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26233-L26325` → after: `L112998-L113002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R112998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L112998-L113002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L112998-L113002) · [Before (L26233-L26325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26233-L26325)

```diff
- 
-           function Pm(mm) {
-             return um(mm).toLowerCase()
-           }
- 
-           function tm(mm) {
-             var xm, Qm;
-             return null !== (xm = null === (Qm = Dm(mm)) || void 0 === Qm ? void 0 : Qm.menu) && void 0 !== xm ? xm : null
-           }
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             A: () => um,
-             d: () => Fm,
-             h: () => em,
-             k: () => Km,
-             n: () => cm,
- ... (77 more removed lines; see GitHub link above)
+           const dU = Date.now();
+           if (EU.some((UU => UU.sku_id === XU && !this.recorded.has(UU.id) && tU(UU, dU)))) return this.drainUnfinished(), {
+             status: "alreadyOwned"
+           };
+           const HU = new Set(EU.map((UU => {
```

#### 1030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26327` → after: `L113004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113004) · [Before (L26327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26327)

```diff
-               className: xm
+               id: pU
```

#### 1031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26329-L26331` → after: `L113006-L113066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113006-L113066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113006-L113066) · [Before (L26329-L26331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26329-L26331)

```diff
-             return (0, Om.jsx)("div", {
-               className: Xm()("ChristmasSnowfall", xm),
-               "aria-hidden": "true"
+             return pU
+           })));
+           let sU;
+           this.ungranted.delete(XU), this.skusUnderWay.add(XU);
+           try {
+             sU = await this.buy(XU, HU, cU, pU, aU)
+           } finally {
+             this.skusUnderWay.delete(XU)
+           }
+           return "completed" !== sU.status && this.drainUnfinished(), sU
+         }
+         drainUnfinished() {
+           return this.followGrants(), this.drain.run()
+         }
+         followGrants() {
+           this.followingGrants || (this.followingGrants = !0, this.transport.onEntitlementCreated((() => {
+ ... (45 more added lines; see GitHub link above)
```

#### 1032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26334-L26342` → after: `L113069-L113085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113069-L113085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113069-L113085) · [Before (L26334-L26342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26334-L26342)

```diff
-         }, , , , (mm, xm, Qm) => {
-           mm.exports = Qm(1384)
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm(59);
-           var am = Qm(54),
-             Xm = 60103;
-           if (xm.Fragment = 60107, "function" === typeof Symbol && Symbol.for) {
-             var Om = Symbol.for;
-             Xm = Om("react.element"), xm.Fragment = Om("react.fragment")
+         }
+         async postReceipt(UU, pU, aU) {
+           const EU = {
+             entitlementId: UU
+           };
+           await aU.request("receipts", {
+             store: this.store,
+             proof: EU,
+             intentId: pU
+           }), this.recorded.add(UU), this.intentOfUnrecorded.delete(UU)
+         }
+         async drainOnce() {
+           let UU;
+           try {
+             UU = await this.transport.getEntitlements()
+           } catch (aU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 1033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26344-L26366` → after: `L113087-L113153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113087-L113153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113087-L113153) · [Before (L26344-L26366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26344-L26366)

```diff
-           var nm = am.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
-             gm = Object.prototype.hasOwnProperty,
-             Ym = {
-               key: !0,
-               ref: !0,
-               __self: !0,
-               __source: !0
-             };
- 
-           function cm(mm, xm, Qm) {
-             var am, Om = {},
-               cm = null,
-               Km = null;
-             for (am in void 0 !== Qm && (cm = "" + Qm), void 0 !== xm.key && (cm = "" + xm.key), void 0 !== xm.ref && (Km = xm.ref), xm) gm.call(xm, am) && !Ym.hasOwnProperty(am) && (Om[am] = xm[am]);
-             if (mm && mm.defaultProps)
-               for (am in xm = mm.defaultProps) void 0 === Om[am] && (Om[am] = xm[am]);
- ... (7 more removed lines; see GitHub link above)
+           let pU = !1;
+           for (const EU of UU) {
+             const {
+               id: UU,
+               sku_id: cU
+             } = EU;
+             if (!this.recorded.has(UU) && !this.skusUnderWay.has(cU) && tU(EU, Date.now())) try {
+               await this.postReceipt(UU, this.intentOf(EU), this.billing)
+             } catch (aU) {
+               const EU = (0, XU.g)(aU);
+               console[EU ? "error" : "warn"](`Billing: Discord entitlement ${UU} of SKU ${cU} wasn't recorded:`, aU), pU ||= EU
+             }
+           }
+           return pU
+         }
+         intentOf(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 1034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26369-L26393` → after: `L113156-L113168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113156-L113168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113156-L113168) · [Before (L26369-L26393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26369-L26393)

```diff
-           xm.jsx = cm, xm.jsxs = cm
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Xm
-           });
-           var am = Qm(89);
- 
-           function Xm() {
-             const mm = am.featureFlags.useChristmasTheme;
-             return {
-               theme: mm,
-               motion: mm && !("ios" === (0, am.getOperatingSystem)() && !(0, am.isMobileApp)())
-             }
-           }
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
- ... (9 more removed lines; see GitHub link above)
+           dU.init({
+             access_token: EU,
+             sandbox: cU,
+             iframeOnly: !0,
+             lightbox: {
+               closeByClick: !1,
+               closeByKeyboard: !1
+             },
+             ...null === XU ? {} : {
+               queryParams: {
+                 parent_domain: XU
+               }
+             }
```

#### 1035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26395-L26427` → after: `L113170-L113180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113170-L113180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113170-L113180) · [Before (L26395-L26427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26395-L26427)

```diff
-           var am = Qm(1136);
- 
-           function Xm(mm, xm) {
-             return xm >= mm
-           }
-           const Om = 600;
- 
-           function nm(mm, xm) {
-             return xm >= mm && mm <= Om
-           }
-           const gm = 820;
- 
-           function Ym(mm, xm) {
-             return nm(mm, xm) && xm <= gm
-           }
-           const cm = `(orientation: portrait) and (max-width: ${Om}px)`,
- ... (17 more removed lines; see GitHub link above)
+           const HU = new Promise((UU => {
+             this.openCheckout = {
+               payment: "none",
+               resolve: UU,
+               listeners: pU
+             }
+           }));
+           try {
+             dU.open()
+           } catch (hU) {
+             throw this.openCheckout = null, hU
```

#### 1036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26429-L26449` → after: `L113182-L113190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113182-L113190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113182-L113190) · [Before (L26429-L26449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26429-L26449)

```diff
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Fm
-           });
-           var am = Qm(54),
-             Xm = Qm(63),
-             Om = Qm(23),
-             nm = Qm(1397);
-           let gm = {
-             userContext: nm.NULL_USER_CONTEXT,
-             isUserContextUpdating: !0
-           };
-           const Ym = new Set;
-           let cm = !1,
-             Km = 0,
-             ym = null;
- ... (5 more removed lines; see GitHub link above)
+           this.showing = !0, Up(window.history.state) || window.history.pushState({
+             ...window.history.state,
+             [gU]: mU
+           }, "");
+           try {
+             var sU;
+             null === (sU = pU.onOpened) || void 0 === sU || sU.call(pU)
+           } catch (hU) {
+             console.error("Billing: a Pay Station opened listener threw:", hU)
```

#### 1037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26451-L26469` → after: `L113192-L113347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113192-L113347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113192-L113347) · [Before (L26451-L26469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26451-L26469)

```diff
- 
-           function Fm() {
-             const [mm, xm] = (0, am.useState)(gm);
-             return (0, am.useEffect)((() => (cm || (cm = !0, Om.k.subscribe("userContextUpdated", (mm => {
-               Km++, em({
-                 userContext: mm,
-                 isUserContextUpdating: mm === nm.NULL_USER_CONTEXT
-               })
-             })), Om.k.subscribe("userContextIsUpdating", (() => {
-               Km++, gm.isUserContextUpdating || em({
-                 ...gm,
-                 isUserContextUpdating: !0
-               })
-             }))), Ym.add(xm), xm(gm), (gm.isUserContextUpdating || gm.userContext.hasExpired()) && function() {
-               const mm = Km;
-               ym !== mm && (ym = mm, nm.userContextManager.getCurrentUserContext().then((xm => {
- ... (3 more removed lines; see GitHub link above)
+           return HU
+         }
+         close() {
+           var UU;
+           this.showing && (null === (UU = this.widget) || void 0 === UU || UU.close())
+         }
+         closed() {
+           return this.showing ? new Promise((UU => {
+             this.closeWaiters.push(UU)
+           })) : Promise.resolve()
+         }
+         load() {
+           return this.widgetLoad ??= new Promise(((UU, pU) => {
+             const aU = document.createElement("script"),
+               EU = UU => {
+                 clearTimeout(cU), aU.remove(), pU(new Error(`${oU} ${UU}`))
+ ... (140 more added lines; see GitHub link above)
```

#### 1038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26471-L26532` → after: `L113349-L113423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113349-L113423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113349-L113423) · [Before (L26471-L26532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26471-L26532)

```diff
-               })).catch((mm => {
-                 console.warn("Failed to get user context", mm)
-               })).finally((() => {
-                 ym === mm && (ym = null)
-               })))
-             }(), () => {
-               Ym.delete(xm)
-             })), []), mm
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.r(xm), Qm.d(xm, {
-             HttpPayloadType: () => Va,
-             LoginFailError: () => ma,
-             NULL_USER_CONTEXT: () => GQ,
-             SetUserContextOp: () => tQ,
-             currentPageGame: () => rQ,
- ... (46 more removed lines; see GitHub link above)
+               },
+               onFirstPaint: () => {
+                 HU && !sU && (sU = !0, this.options.onPayStationProgress({
+                   step: "firstPaint"
+                 }))
+               },
+               onPageOpened: UU => {
+                 HU && (HU = !1, this.options.onPayStationProgress({
+                   step: "ready",
+                   page: UU
+                 }))
+               },
+               onError: UU => {
+                 hU && (hU = !1, this.options.onPayStationProgress({
+                   step: "error",
+                   code: UU
+ ... (59 more added lines; see GitHub link above)
```

#### 1039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26534-L26537` → after: `L113425-L113428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113425-L113428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113425-L113428) · [Before (L26534-L26537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26534-L26537)

```diff
-                 if ("classic" === mm && xm && !(0, Dm.w)(xm)) return {
-                   type: "bloxd",
-                   gameNameWithVariation: "classic_worlds",
-                   recentLobbies: []
+               case "failed":
+                 return cU ? dp(UU, aU) : {
+                   status: "failed",
+                   message: "billing marked the intent failed"
```

#### 1040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26539-L26543` → after: `L113430-L113439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113430-L113439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113430-L113439) · [Before (L26539-L26543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26539-L26543)

```diff
-                 const am = null === (Qm = bm.c[mm]) || void 0 === Qm ? void 0 : Qm.recentlyPlayedAs;
-                 return {
-                   type: "bloxd",
-                   gameNameWithVariation: null !== am && void 0 !== am ? am : mm,
-                   recentLobbies: []
+               case "abandoned":
+                 return cU ? dp(UU, aU) : {
+                   status: "Fp"
+                 };
+               case "pending":
+                 XU();
+                 break;
+               case "open":
+                 if (!cU) return {
+                   status: "Fp"
```

#### 1041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26545-L26558` → after: `L113441-L113538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113441-L113538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113441-L113538) · [Before (L26545-L26558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26545-L26558)

```diff
-               }(xm, Qm);
-             return function(mm, xm, Qm) {
-               const am = mm.find((mm => Fm(mm, xm)));
-               let Xm = am ? am.recentLobbies : [];
-               if (Qm && Qm.length <= 256) {
-                 Xm = Xm.filter((mm => mm !== Qm)), Xm.unshift(Qm);
-                 const mm = "bloxd" === xm.type && "classic_worlds" === xm.gameNameWithVariation ? 20 : 5;
-                 Xm = Xm.slice(0, mm)
-               }
-               let Om = {
-                 ...xm,
-                 recentLobbies: Xm
-               };
-               "custom" === Om.type && 0 === Om.name.length && "custom" === (null === am || void 0 === am ? void 0 : am.type) && am.name.length > 0 && (Om = {
+             }
+             if (30 === dU) return cU ? {
+               status: "pending"
+             } : {
+               status: "Fp"
+             }
+           }
+           await kU()
+         }
+       }
+ 
+       function dp(UU, pU) {
+         return console.error(`Billing: billing marked intent ${UU} ${pU} after its payment`), {
+           status: "pending"
+         }
+       }
+ ... (82 more added lines; see GitHub link above)
```

#### 1042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26560-L26566` → after: `L113540-L113549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113540-L113549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113540-L113549) · [Before (L26560-L26566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26560-L26566)

```diff
-                 name: am.name
-               });
-               const nm = mm.filter((mm => !Fm(mm, xm)));
-               nm.unshift(Om);
-               const gm = {
-                 bloxd: 0,
-                 custom: 0
+                 hostInput: {
+                   ...pU.hostInput,
+                   [cU.k]: "1"
+                 }
+               }).then((UU => UU.start.store !== this.store ? (console.error(`Billing: an intent created ahead sells through ${UU.start.store}, but the provider pays at ${this.store}`), null) : UU), (UU => (console.warn("Billing: creating an intent ahead of its purchase failed, so … [truncated]
+               EU = {
+                 askedAt: dU,
+                 answer: aU,
+                 settled: null,
+                 standby: null !== HU && null !== HU.settled && null !== HU.settled.answer ? HU : null
```

#### 1043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26568-L26575` → after: `L113551-L113558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113551-L113558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113551-L113558) · [Before (L26568-L26575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26568-L26575)

```diff
-               return nm.filter((mm => "bloxd" === mm.type && "classic_worlds" === mm.gameNameWithVariation || (gm[mm.type]++, gm[mm.type] <= 10)))
-             }(mm, Om, !!Qm && (0, Dm.i)(Qm) === em.b.STANDARD && !Xm ? Qm : void 0)
-           }
-           var Pm = Qm(23),
-             tm = Qm(1407);
-           class Jm extends Error {
-             constructor(mm) {
-               super(mm), this.name = "TimeoutError"
+             aU.then((UU => {
+               EU.settled = {
+                 answer: UU
+               }, EU.standby = null
+             })), this.prefetched.delete(XU), this.prefetched.set(XU, EU);
+             for (const UU of this.prefetched.keys()) {
+               if (this.prefetched.size <= 3) break;
+               this.prefetched.delete(UU)
```

#### 1044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26578-L26580` → after: `L113562-L113571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113562-L113571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113562-L113571) · [Before (L26578-L26580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26578-L26580)

```diff
-           class Am extends Error {
-             constructor(mm) {
-               super(), this.name = "AbortError", this.message = mm
+           this.holders.set(XU, (null !== (EU = this.holders.get(XU)) && void 0 !== EU ? EU : 0) + 1);
+           let hU = !1;
+           return {
+             asked: sU,
+             release: () => {
+               var UU;
+               if (hU) return;
+               hU = !0;
+               const pU = (null !== (UU = this.holders.get(XU)) && void 0 !== UU ? UU : 1) - 1;
+               pU > 0 ? this.holders.set(XU, pU) : (this.holders.delete(XU), this.prefetched.delete(XU))
```

#### 1045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26583-L26596` → after: `L113574-L113792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113574-L113792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113574-L113792) · [Before (L26583-L26596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26583-L26596)

```diff
-           const Zm = mm => void 0 === globalThis.DOMException ? new Am(mm) : new DOMException(mm),
-             km = mm => {
-               const xm = void 0 === mm.reason ? Zm("This operation was aborted.") : mm.reason;
-               return xm instanceof Error ? xm : Zm(xm)
-             };
-           class om {
-             #mm = [];
-             enqueue(mm, xm) {
-               const Qm = {
-                 priority: (xm = {
-                   priority: 0,
-                   ...xm
-                 }).priority,
-                 run: mm
+         }
+         dropAll() {
+           this.prefetched.clear()
+         }
+         intentFor(UU, pU) {
+           var aU, EU;
+           const cU = Ap(UU, pU);
+           this.lastPurchase = cU;
+           const XU = async () => ({
+             source: "asked",
+             intent: await this.ask(UU, pU)
+           }), dU = this.prefetched.get(cU);
+           if (void 0 === dU || !np(dU, Date.now(), Dp)) return this.prefetched.delete(cU), XU();
+           if (null !== dU.settled) {
+             this.prefetched.delete(cU);
+             const {
+ ... (203 more added lines; see GitHub link above)
```

#### 1046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26598-L26801` → after: `L113794-L113956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113794-L113956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113794-L113956) · [Before (L26598-L26801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26598-L26801)

```diff
-               if (this.size && this.#mm[this.size - 1].priority >= xm.priority) return void this.#mm.push(Qm);
-               const am = function(mm, xm, Qm) {
-                 let am = 0,
-                   Xm = mm.length;
-                 for (; Xm > 0;) {
-                   const Om = Math.trunc(Xm / 2);
-                   let nm = am + Om;
-                   Qm(mm[nm], xm) <= 0 ? (am = ++nm, Xm -= Om + 1) : Xm = Om
-                 }
-                 return am
-               }(this.#mm, Qm, ((mm, xm) => xm.priority - mm.priority));
-               this.#mm.splice(am, 0, Qm)
-             }
-             dequeue() {
-               const mm = this.#mm.shift();
-               return mm?.run
- ... (188 more removed lines; see GitHub link above)
+             case "pending":
+               throw new XU.e("pending", `Billing hasn't recorded intent ${AU} yet`, {
+                 storeOrder: MU.storeOrder,
+                 intentId: AU,
+                 awaitingApproval: !0 === MU.awaitingApproval
+               });
+             case "Fp":
+               throw new XU.e("Fp", `The player left ${HU.store} without paying for intent ${AU}`);
+             case "failed":
+               throw new XU.e("purchaseFailed", `${HU.store} couldn't take the payment for intent ${AU}: ${MU.message}`);
+             case "blocked":
+               throw new XU.e("checkoutBlocked", `The browser blocked ${HU.store}'s checkout for intent ${AU}, so it took no payment yet`, {
+                 intentId: AU
+               });
+             case "busy":
+               throw new XU.e("storeBusy", `${HU.store}'s checkout is up for another purchase, so intent ${AU} took no payment`);
+ ... (147 more added lines; see GitHub link above)
```

#### 1047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26803-L26806` → after: `L113958-L113964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113958-L113964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113958-L113964) · [Before (L26803-L26806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26803-L26806)

```diff
-             async #om(mm, xm) {
-               return new Promise((Qm => {
-                 const am = () => {
-                   xm && !xm() || (this.off(mm, am), Qm())
+             return cU
+           } catch (cU) {
+             if (cU instanceof xp.e && "busy" === cU.code) {
+               if (Np(UU) || "restore" === UU) {
+                 const aU = Np(UU) ? pU : {
+                   store: this.store,
+                   productId: "restore"
```

#### 1048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26808-L26860` → after: `L113966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113966) · [Before (L26808-L26860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26808-L26860)

```diff
-                 this.on(mm, am)
-               }))
-             }
-             get size() {
-               return this.#mm.size
-             }
-             sizeBy(mm) {
-               return this.#mm.filter(mm).length
-             }
-             get pending() {
-               return this.#Km
-             }
-             get isPaused() {
-               return this.#em
-             }
-           }
- ... (37 more removed lines; see GitHub link above)
+                 this.report(aU, "busy", EU, cU.message)
```

#### 1049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26862-L26876` → after: `L113968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113968) · [Before (L26862-L26876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26862-L26876)

```diff
-               return am = !0 === Qm.deleted ? this.deletedReplacement(mm) : null, null === am ? Qm : await xm(am, (() => {}))
-             }
-             refusedReplacement(mm, xm) {
-               if (!(mm instanceof nm.d && 401 === mm.httpCode)) return null;
-               const Qm = (0, Cm.e)();
-               if (Qm !== xm) return Qm;
-               const am = (0, Cm.m)(xm),
-                 Xm = null === am ? null : this.freshGuest("refusedRecovery");
-               return null !== Xm && (console.error(`guest_token_fallback: the index refused recovered guest ${am}'s token, so the page plays as a fresh guest`), (0, Rm.e)((0, Cm.f)(Xm))), Xm
-             }
-             deletedReplacement(mm) {
-               const xm = (0, Cm.e)();
-               if (xm !== mm) return xm;
-               const Qm = "none" === Cm.c.state() ? null : this.freshGuest("deleted");
-               return null !== Qm && console.warn(`guest_token_fallback: the page's guest ${(0,Cm.f)(mm)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Qm
+               throw new dU(cU.message)
```

#### 1050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26878-L26879` → after: `L113970-L114057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R113970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L113970-L114057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L113970-L114057) · [Before (L26878-L26879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26878-L26879)

```diff
-             freshGuest(mm) {
-               return this.fellBack.has(mm) ? null : (this.fellBack.add(mm), (0, Cm.A)())
+             if (Np(UU)) {
+               const UU = `error_${cU instanceof xp.e?cU.code:"thrown"}`;
+               this.report(pU, UU, EU, cU instanceof Error ? cU.message : String(cU))
+             }
+             throw cU
+           }
+         }
+         report(UU, pU, aU, EU) {
+           let {
+             store: cU,
+             productId: XU
+           } = UU;
+           this.onUnpaidPurchase({
+             store: cU,
+             productId: XU,
+             status: pU,
+ ... (72 more added lines; see GitHub link above)
```

#### 1051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26881-L26892` → after: `L114059-L114060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114059-L114060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114059-L114060) · [Before (L26881-L26892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26881-L26892)

```diff
-           };
-           var mx = Qm(2457),
-             xx = Qm(1685);
-           let Qx = null;
-           var ax = Qm(1518),
-             Xx = Qm(2272),
-             Ox = Qm(2466),
-             nx = Qm(2244);
-           let gx = null;
- 
-           function Yx(mm) {
-             return mm instanceof nm.d && 435 === mm.httpCode ? mm.responseBody : null
+           } catch (XU) {
+             return ep(XU)
```

#### 1052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26894-L26907` → after: `L114062-L114142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114062-L114142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114062-L114142) · [Before (L26894-L26907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26894-L26907)

```diff
-           async function vx(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {},
-               Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             for (let Xm = 1;; Xm++) try {
-               return await mm()
-             } catch (am) {
-               const mm = Yx(am);
-               if (3 === Xm || null === mm) throw am;
-               if (!0 === mm.guestAccountDeleted) xm();
-               else {
-                 if (void 0 === mm.pendingAccountDeletion || !Qm) throw am;
-                 await cx(mm.pendingAccountDeletion) && xm()
-               }
-             }
+         }
+       }
+ 
+       function ep(UU) {
+         if (UU instanceof bp.c) return 435 === UU.httpCode ? {
+           kind: "refused",
+           body: UU.responseBody
+         } : {
+           kind: "failed",
+           failure: "server",
+           message: UU.message
+         };
+         return {
+           kind: "failed",
+           failure: UU instanceof TypeError || UU instanceof Zp.f ? "network" : "server",
+           message: String(UU)
+ ... (65 more added lines; see GitHub link above)
```

#### 1053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26909-L26915` → after: `L114144-L114151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114144-L114151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114144-L114151) · [Before (L26909-L26915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26909-L26915)

```diff
-           async function cx(mm) {
-             gx ??= {
-               asked: mm,
-               purged: Kx(mm).finally((() => {
-                 gx = null
-               }))
-             };
+         }), tp)
+       }
+       let mp = null,
+         wp = () => {};
+ 
+       function Op() {
+         return mp ??= new jU({
+           iap: async () => {
```

#### 1054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26917-L26918` → after: `L114153-L114163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114153-L114163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114153-L114163) · [Before (L26917-L26918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26917-L26918)

```diff
-               asked: xm,
-               purged: Qm
+               bloxdSdkManager: UU
+             } = await Promise.resolve().then((() => aU(1832))), pU = await UU.msn();
+             if (null === pU) throw new Error("MSN Play's SDK is unavailable");
+             return await pU.iap()
+           },
+           billing: new nU(new jp),
+           whenListOverdue: "tryAgain",
+           reportFailure: (UU, pU) => {
+             let {
+               code: aU,
+               detail: EU
```

#### 1055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26920-L26944` → after: `L114165-L114214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114165-L114214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114165-L114214) · [Before (L26920-L26944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26920-L26944)

```diff
-             return await Qm && xm.name === mm.name && xm.purgeAt === mm.purgeAt
-           }
-           async function Kx(mm) {
-             const xm = (0, ax.b)(mm.name, !Lm.featureFlags.canSeeRealPlayerNames),
-               Qm = new Date(mm.purgeAt).toLocaleDateString();
-             for (;;) {
-               const am = await Bm.NotificationProvider.showPromptPopup({
-                 title: "accountDeletion:pendingTitle",
-                 subtitle: "accountDeletion:pendingSubtitle",
-                 textOpts: {
-                   title: {
-                     playerName: xm
-                   },
-                   subtitle: {
-                     date: Qm
-                   }
- ... (9 more removed lines; see GitHub link above)
+             op("msn_purchase", `MSN Play's ${UU} held ${EU}`, `${UU}_${aU}`.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64), "purchase" === UU ? 1 / 0 : void 0)
+           },
+           onPurchaseStep: (UU, pU) => {
+             wp(), "opened" === UU.kind && (0, Pp.e)(new Promise((UU => {
+               wp = UU
+             }))), Ip.n.Ov("msnPurchaseStep", {
+               step: UU,
+               sinceMs: pU
+             })
+           }
+         }), mp
+       }
+ 
+       function Ua(UU) {
+         return Jp.add(UU), () => {
+           Jp.delete(UU)
+ ... (34 more added lines; see GitHub link above)
```

#### 1056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26946-L26963` → after: `L114216-L114615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114216-L114615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114216-L114615) · [Before (L26946-L26963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26946-L26963)

```diff
-               if (!0 !== await Bm.NotificationProvider.showPromptPopup({
-                   title: "accountDeletion:deleteNowTitle",
-                   subtitle: "accountDeletion:deleteNowWarning",
-                   textOpts: {
-                     title: {
-                       playerName: xm
-                     }
-                   },
-                   confirmText: "auth:deleteAccount",
-                   cancelText: "general:cancel",
-                   tone: "destructive",
-                   typedConfirm: (0, Wm.u)(Mm.g.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
-                     playerName: xm
-                   })
-                 }).getResult()) continue;
-               const Xm = await yx("/index/account-deletion/delete-now", mm.restoreToken);
- ... (2 more removed lines; see GitHub link above)
+             });
+             return pU
+           },
+           testStore: () => new sp({
+             checkout: Qp
+           }),
+           appStore: gp,
+           googlePlay: gp,
+           discord: aa,
+           msn: Op
+         };
+       class da {
+         constructor(UU) {
+           this.sources = UU, this.guestsMayBuy = !1, this.onGuestsMayBuy = (UU, pU) => {
+             pU !== Cp.e && (this.guestsMayBuy = UU)
+           }
+ ... (384 more added lines; see GitHub link above)
```

#### 1057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26965-L27005` → after: `L114617-L114870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114617-L114870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114617-L114870) · [Before (L26965-L27005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L26965-L27005)

```diff
-           async function yx(mm, xm) {
-             let Qm;
-             try {
-               const am = await (0, Ox.retryTransientHttpFailures)(mm, (async () => {
-                 const Qm = await (0, Xx.g)(`${pm.clientSideServerUrls.indexUrl}${mm}`, {
-                   restoreToken: xm
-                 });
-                 if (Qm.status >= 500) throw new nm.d(Qm.status, `${Qm.status} ${mm}`, null, null, null, (0, nx.e)(Qm));
-                 return Qm
-               }));
-               if (am.ok) return await am.json();
-               Qm = 435 === am.status ? (await am.json()).errorMessageForUser : "accountDeletion:promptExpired"
-             } catch (am) {
-               console.error(`Failed to post ${mm}:`, am), Qm = "accountDeletion:failed"
-             }
-             return await Bm.NotificationProvider.showAlertPopup({
- ... (25 more removed lines; see GitHub link above)
+         },
+         lU = EU.n(["loginRequired", "storeUnavailable", "unknownPlacement", "unknownPackage", "unknownIntent", "invalidProof", "refusedByHost", "alreadySubscribed", "unknownSubscription", "subscriptionActionUnavailable", "planChangedToday", "promoCodeRefused"]),
+         RU = EU.E({
+           billingError: EU.E({
+             code: lU
+           })
+         })
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => nU,
+         g: () => MU,
+         j: () => AU,
+         l: () => HU,
+         o: () => vU
+       });
+       var EU = aU(882),
+ ... (238 more added lines; see GitHub link above)
```

#### 1058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27007` → after: `L114872-L114977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114872-L114977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114872-L114977) · [Before (L27007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27007)

```diff
-           async function Sx(mm) {
+         }
+       }
+       var BU = aU(5784),
+         uU = aU(5676);
+ 
+       function YU(UU) {
+         return UU.isLoggedIn() && UU.hasLogin()
+       }
+ 
+       function NU() {
+         var UU, pU;
+         let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bU.d;
+         const {
+           userContext: WU
+         } = (0, sU.d)(), qU = (0, fU.b)(), [lU, RU] = (0, EU.useState)(!1), FU = (0, dU.b)(), [PU, IU] = (0, EU.useState)(null), {
+           linking: ZU,
+ ... (90 more added lines; see GitHub link above)
```

#### 1059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27009-L27015` → after: `L114979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114979) · [Before (L27009-L27015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27009-L27015)

```diff
-               const {
-                 token: mm
-               } = await (0, tx.b)(kx);
-               return {
-                 method: "appCheck",
-                 token: mm
-               }
+               VU = await (0, nU.v)((0, uU.getBillingClient)(), UU, sU, aU, JU, null === pU || void 0 === pU ? void 0 : pU.picks, (0, BU.h)(WU))
```

#### 1060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27017-L27020` → after: `L114981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114981) · [Before (L27017-L27020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27017-L27020)

```diff
-               const Qm = function(mm) {
-                 return mm instanceof Dx.c && "failed" === mm.code ? "failed" : mm instanceof Dx.c && "timeout" === mm.code ? "timeout" : "error"
-               }(xm);
-               return mm.reason = Qm, "failed" === Qm ? console.warn("The app couldn't get an App Check token:", xm) : console.error("Failed to get an App Check token:", xm), ox(Qm, xm), null
+               throw null === AU || void 0 === AU || AU.cancel(), qU
```

#### 1061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27022-L27025` → after: `L114983-L114985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114983-L114985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114983-L114985) · [Before (L27022-L27025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27022-L27025)

```diff
-           }
-           let Tx = null;
- 
-           function rx() {
+             "completed" !== VU.kind && (null === AU || void 0 === AU || AU.cancel()), cU.n.Ov("purchaseEnded", {
+               outcome: VU.kind
+             });
```

#### 1062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27027` → after: `L114987-L114988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114987-L114988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114987-L114988) · [Before (L27027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27027)

```diff
-                 reason: null
+                 kind: "info",
+                 key: "msn" === (0, vU.getBillingStore)() ? "payments:earlierPurchaseFinishing" : "payments:earlierPurchaseUnfinished"
```

#### 1063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27029-L27035` → after: `L114990-L114997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114990-L114997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114990-L114997) · [Before (L27029-L27035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27029-L27035)

```diff
-               xm = {
-                 token: Sx(mm),
-                 failure: mm,
-                 askedAt: Date.now(),
-                 gaveNoToken: !1,
-                 posted: !1,
-                 holders: 0
+               rU = null === pU ? {
+                 awaitingApproval: "payments:purchaseAwaitingApproval",
+                 processing: "payments:purchasePending",
+                 alreadyOwned: bU
+               } : {
+                 awaitingApproval: "payments:giftPending",
+                 processing: "payments:giftPending",
+                 alreadyOwned: bU
```

#### 1064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27037-L27094` → after: `L114999-L115020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R114999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L114999-L115020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L114999-L115020) · [Before (L27037-L27094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27037-L27094)

```diff
-             return xm.token.then((mm => {
-               xm.gaveNoToken = null === mm
-             })), xm
-           }
-           let dx = !1;
- 
-           function sx() {
-             if (null === Tx || Tx.gaveNoToken || Tx.posted || Tx.holders > 0) return null;
-             const mm = Date.now() - Tx.askedAt;
-             return mm >= 0 && mm < 18e4 ? Tx : null
-           }
-           async function Gx(mm, xm) {
-             let Qm = null;
-             const am = () => (null === Qm && ((0, xx.i)("appCheck_b"), Qm = async function() {
-               try {
-                 return {
- ... (42 more removed lines; see GitHub link above)
+             IU((0, nU.o)(VU, rU));
+             const TU = {
+                 kind: "superGems",
+                 tier: UU.tier,
+                 amount: UU.amount
+               },
+               fU = Promise.resolve(null !== HU && void 0 !== HU ? HU : null).then((pU => {
+                 var aU, EU;
+                 return {
+                   amount: UU.amount,
+                   bonus: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.bonusGems) && void 0 !== aU ? aU : 0,
+                   bonusTrack: null !== (EU = null === pU || void 0 === pU ? void 0 : pU.track) && void 0 !== EU ? EU : null,
+                   tier: UU.tier
+                 }
+               }));
+             switch (VU.kind) {
+ ... (6 more added lines; see GitHub link above)
```

#### 1065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27096-L27104` → after: `L115022-L115029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115022-L115029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115022-L115029) · [Before (L27096-L27104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27096-L27104)

```diff
-                     trafficCode: Qm
-                   } = await ua(`${pm.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
-                     appCheckToken: mm
-                   }, {
-                     retries: 0
-                   }, xm);
-                   return Qm
-                 } catch (Qm) {
-                   return console.error("The index didn't take the App Check token:", Qm), ox("refused", Qm), null
+                     intentId: pU
+                   } = VU;
+                   fU.then((aU => {
+                     (0, MU.followOwnPendingPack)(WU, pU, UU.sku, aU)
+                   })), (0, CU.f)(WU, {
+                     intentId: VU.intentId,
+                     item: TU
+                   })
```

#### 1066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27106-L27108` → after: `L115031-L115037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115031-L115037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115031-L115037) · [Before (L27106-L27108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27106-L27108)

```diff
-               }(Km.token, mm);
-               if (null !== Qm) return (0, Px.n)("appCheck"), Qm;
-               Ym = !0, xm.refused = !0
+                 if (!dU) break;
+                 kU(VU.intentId, (() => {
+                   null === pU ? hU.premiumCurrencyWalletStore.refresh() : pU.onSent(pU.recipientName)
+                 }));
+                 break;
+               case "loginRequired":
+                 oU(UU.sku, sU)
```

#### 1067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27128-L27183` → after: `L115040-L115067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115040-L115067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115040-L115067) · [Before (L27128-L27183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27128-L27183)

```diff
-           }
-           var hx = Qm(2564),
-             Ux = Qm(1123),
-             Nx = Qm(2567),
-             wx = Qm(2181),
-             Ix = Qm(135),
-             Ex = Qm(2574),
-             Bx = Qm(1595),
-             px = Qm(896),
-             lx = Qm(1977),
-             Mx = Qm(1989),
-             ix = Qm(1985),
-             Wx = Qm(1717);
-           let jx = 0,
-             qx = Wx.e;
- 
- ... (40 more removed lines; see GitHub link above)
+           },
+           subscribe: async function(UU, pU, aU, EU, dU) {
+             var HU, sU;
+             IU(null);
+             const DU = null !== (HU = EU.pack) && void 0 !== HU ? HU : null;
+             LU(null), SU(null);
+             const bU = wU(EU);
+             if (null !== bU) return OU(EU), bU.outcome;
+             if (Up(EU)) return {
+               kind: "loginRequired"
+             };
+             const rU = gU(EU.item, null);
+             if ("boolean" === typeof rU ? rU : await rU) return {
+               kind: "loginRequired"
+             };
+             if (!pU) return {
+ ... (12 more added lines; see GitHub link above)
```

#### 1068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27185-L27189` → after: `L115069-L115081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115069-L115081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115069-L115081) · [Before (L27185-L27189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27185-L27189)

```diff
-             async logInOnHomepage(mm) {
-               if (await this.appVersionPolicySettled, (0, nQ.e)()) return void await this.logIn(mm);
-               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.held) return void(this.held.latest = mm);
-               const xm = {
-                 latest: mm
+             "completed" !== qU.kind && (null === fU || void 0 === fU || fU.cancel()), cU.n.Ov("purchaseEnded", {
+               outcome: qU.kind
+             });
+             const lU = "discord" === (0, vU.getBillingStore)() ? nU.I : nU.E,
+               RU = null === DU ? {
+                 awaitingApproval: "payments:subscriptionAwaitingApproval",
+                 processing: null === dU ? "payments:subscriptionPending" : "payments:upgradePending",
+                 alreadyOwned: lU
+               } : {
+                 awaitingApproval: "payments:purchaseAwaitingApproval",
+                 processing: "payments:purchasePending",
+                 alreadyOwned: lU,
+                 alreadySubscribed: "gemPackSubs:alreadySubscribed"
```

#### 1069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27191-L27204` → after: `L115083-L115115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115083-L115115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115083-L115115) · [Before (L27191-L27204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27191-L27204)

```diff
-               this.held = xm, (0, nQ.i)((() => {
-                 this.held = null, this.logIn(xm.latest)
-               }))
-             }
-             async logIn(mm) {
-               const xm = this.dropReason(mm.accountId);
-               if (null === xm) {
-                 try {
-                   await mm.renewIfStale()
-                 } catch (Qm) {
-                   return void console.warn("Dropping a late Game Center sign-in: no fresh identity for its player:", Qm)
-                 }
-                 await this.logInLate(mm)
-               } else console.log(`Dropping a late Game Center sign-in: ${xm}`)
+             IU((0, nU.o)(qU, RU));
+             const PU = EU.purchasedItem,
+               ZU = pU => {
+                 null !== DU && (0, MU.followOwnPendingPack)(WU, pU, "productId" in UU.storeProduct ? UU.storeProduct.productId : UU.productId, DU)
+               },
+               xU = () => {
+                 (0, VU.d)(), eU((UU => UU + 1)), null !== DU && hU.premiumCurrencyWalletStore.refresh()
+               };
+             switch (qU.kind) {
+               case "completed":
+                 null === DU ? (0, CU.h)(WU, PU) : (hU.premiumCurrencyWalletStore.refresh(), (0, CU.h)(WU, PU, (0, MU.creditedOwnCheckout)(DU, fU)));
+                 break;
+               case "pending": {
+                 ZU(qU.intentId), (0, CU.f)(WU, {
+                   intentId: qU.intentId,
+                   item: PU
+ ... (17 more added lines; see GitHub link above)
```

#### 1070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27206-L27207` → after: `L115117-L115401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115117-L115401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115117-L115401) · [Before (L27206-L27207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27206-L27207)

```diff
-             dropReason(mm) {
-               return (0, XQ.t)(this.bridge, Ym.b.GAME_CENTER) ? null !== Fx.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, YQ.k)(mm) ? "the player kept playing as a guest" : null !== Fx.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+             return qU
+           },
+           askLoginToSubscribe: Up,
+           subscriptionHeld: function(UU) {
+             return null !== wU(UU) && (OU(UU), !0)
+           },
+           subscriptionsRecordedLater: jU
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => XU,
+         e: () => hU,
+         g: () => DU,
+         k: () => vU
+       });
+ ... (269 more added lines; see GitHub link above)
```

#### 1071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27210-L27213` → after: `L115404-L115405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115404-L115405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115404-L115405) · [Before (L27210-L27213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27210-L27213)

```diff
-           const KQ = {
-             credential: null,
-             asked: !1
-           };
+         }
+       }
```

#### 1072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27215-L27239` → after: `L115407-L115720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115407-L115720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115407-L115720) · [Before (L27215-L27239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27215-L27239)

```diff
-           function yQ(mm) {
-             return mm.currentType() === Ym.b.ANONYMOUS && (0, nQ.e)()
-           }
-           class eQ {
-             constructor(mm, xm, Qm) {
-               let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-               this.runLoginJob = mm, this.bridge = xm, this.appVersionPolicySettled = Qm, this.appIosMajor = am, this.refresh = void 0, this.silentLink = void 0, this.refresh = new nQ.c(xm, {
-                 runLoginJob: mm,
-                 postRefresh: (mm, xm, Qm, am) => this.logInInQueue((Qm => Qm.logIn(mm, xm, {
-                   onlyExisting: !0
-                 })), {
-                   showUpdating: !1,
-                   shouldProceed: am,
-                   sameAccountAs: Qm
-                 }),
-                 signOut: mm => {
- ... (9 more removed lines; see GitHub link above)
+       function WU(UU) {
+         hU.n.Ov("checkoutIntentReady", UU)
+       }
+       async function qU(UU, pU, aU, EU, cU) {
+         let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {},
+           dU = arguments.length > 6 ? arguments[6] : void 0;
+         try {
+           var HU;
+           const {
+             storeOrder: hU
+           } = await UU.purchasePackage(pU.package, {
+             hostInput: (0, MU.d)(EU, aU, XU),
+             language: sU.f.get().getCurrentLanguageCode(),
+             promoCode: null === (HU = pU.discount) || void 0 === HU ? void 0 : HU.promoCode,
+             scope: dU,
+             onConfirmingPayment: cU,
+ ... (298 more added lines; see GitHub link above)
```

#### 1073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27241-L27260` → after: `L115722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115722) · [Before (L27241-L27260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27241-L27260)

```diff
-                 await this.bridge.ready;
-                 const Qm = (0, XQ.g)(this.bridge);
-                 if (null === Qm || (0, XQ.l)()) return !1;
-                 this.runLoginJob((mm => mm.loadGuest())).catch((mm => {
-                   console.error("Failed to load the guest user context:", mm)
-                 }));
-                 const am = this.signInSilently(Qm, (() => !xm || (0, nQ.e)())).then((mm => {
-                     let {
-                       credential: xm
-                     } = mm;
-                     return null !== xm && (0, YQ.k)(xm.accountId) ? (console.log(`Not logging in with ${Qm}: the player kept playing as a guest`), null) : xm
-                   })),
-                   Xm = await Promise.race([am, new Promise((Qm => {
-                     mm = setTimeout((() => {
-                       xm = !0, Qm("timedOut")
-                     }), 6e3)
- ... (4 more removed lines; see GitHub link above)
+                 UU()
```

#### 1074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27262-L27293` → after: `L115724-L115788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115724-L115788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115724-L115788) · [Before (L27262-L27293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27262-L27293)

```diff
-                 return console.error("Game account autologin failed:", Qm), !1
-               } finally {
-                 clearTimeout(mm)
-               }
-             }
-             async logInFromPlayerAction(mm, xm) {
-               const Qm = XQ.f[mm];
-               if (await this.appVersionPolicySettled, !(0, XQ.t)(this.bridge, mm)) throw new Cx.m("unavailable");
-               await this.logInInQueue((async am => {
-                 const Xm = await this.bridge.request(`${Qm}.signIn`, {});
-                 if ((0, vQ.j)(Qm, Xm), "reason" in Xm) throw new Cx.m(Xm.reason);
-                 const Om = (0, OQ.c)(this.bridge, Xm);
-                 if (xm) try {
-                   return await am.link(mm, Om)
-                 } catch (gm) {
-                   throw "linkedElsewhere" === (0, xQ.E)(gm) && (0, YQ.n)(Om.accountId, !1), gm
- ... (16 more removed lines; see GitHub link above)
+                 console.error("CrazyGames settings listener failed:", aU)
+               }
+             }))
+           } catch (pU) {
+             console.error("Failed to add the CrazyGames settings listener:", pU)
+           }
+         }
+         getApplicationType() {
+           return this.isDirectTraffic ? this.sdk.user.systemInfo.applicationType : window.CrazyGames.SDK.user.systemInfo.applicationType
+         }
+         partyUpdatedOnHomescreenCallback(UU) {
+           this.isDirectTraffic || (null === UU ? (this.homepageInvitePartyCode = null, console.log("CrazyGames SDK: leftRoom (party cleared on homescreen)"), WU(window.CrazyGames.SDK.game.leftRoom(), "leftRoom failed")) : this.homepageInvitePartyCode !== UU.partyCode && (this.hom … [truncated]
+             roomId: `party__${UU.partyCode}`,
+             isJoinable: !0,
+             inviteParams: {
+               partyCode: UU.partyCode
+ ... (49 more added lines; see GitHub link above)
```

#### 1075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27295-L27306` → after: `L115790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115790) · [Before (L27295-L27306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27295-L27306)

```diff
-                 if (await this.appVersionPolicySettled, !(0, XQ.t)(this.bridge, mm)) return console.log(`Not signing in with ${mm}: the app version policy switches ${Qm} off`), KQ;
-                 if (mm === Ym.b.GAME_CENTER && (am = this.bridge.appHello, Xm = this.appIosMajor, "ios" === (null === am || void 0 === am ? void 0 : am.platform) && (0, aQ.f)(am.appVersion, "1.6.0") >= 0 && (null === Xm || Xm < 26) && !(0, vQ.c)())) return console.log(`Not signin … [truncated]
-                 if (null !== Fx.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${mm}: the app must update first`), KQ;
-                 if (!xm()) return console.log(`Not signing in with ${mm}: the player left the homepage or signed out while the app version policy loaded`), KQ;
-                 const Om = await this.bridge.request(`${Qm}.signInSilently`, {});
-                 return (0, vQ.j)(Qm, Om), "reason" in Om ? (console.log(`No silent ${mm} sign-in: ${Om.reason}`), "dismissed" === Om.reason && (0, XQ.p)(), {
-                   credential: null,
-                   asked: (0, vQ.i)(Om)
-                 }) : {
-                   credential: (0, OQ.c)(this.bridge, Om),
-                   asked: !0
-                 }
+                 UU(pU)
```

#### 1076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27308` → after: `L115792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115792) · [Before (L27308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27308)

```diff
-                 return console.warn(`The app's silent ${mm} sign-in failed:`, Om), KQ
+                 console.error("CrazyGames auth listener failed:", aU)
```

#### 1077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27310-L27312` → after: `L115794-L115975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115794-L115975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115794-L115975) · [Before (L27310-L27312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27310-L27312)

```diff
-               var am, Xm
-             }
-             async logInInQueue(mm, xm) {
+             }))
+           } catch (pU) {
+             console.error("Failed to add the CrazyGames auth listener:", pU)
+           } else console.warn("CrazyGames SDK has no auth listener")
+         }
+         async doesUserWantToTieExistingAccount() {
+           return "yes" === (await this.sdk.user.showAccountLinkPrompt()).response
+         }
+       }
+ 
+       function FU(UU) {
+         var pU, aU, EU;
+         null !== (pU = window.CrazyGames) && void 0 !== pU && null !== (aU = pU.SDK) && void 0 !== aU && null !== (EU = aU.analytics) && void 0 !== EU && EU.trackOrder ? WU(window.CrazyGames.SDK.analytics.trackOrder("xsolla", UU), "trackOrder failed") : console.error("CrazyGames  … [truncated]
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (166 more added lines; see GitHub link above)
```

#### 1078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27314-L27316` → after: `L115977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115977) · [Before (L27314-L27316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27314-L27316)

```diff
-                 showUpdating: Qm,
-                 shouldProceed: am,
-                 sameAccountAs: Xm
+                 outcome: cU
```

#### 1079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27318-L27388` → after: `L115979-L116221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R115979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L115979-L116221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L115979-L116221) · [Before (L27318-L27388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27318-L27388)

```diff
-               return !0 === await this.runLoginJob((async xm => {
-                 const Om = () => void 0 === am || am(xm);
-                 if (!Om()) return !1;
-                 const nm = xm.currentType(),
-                   gm = () => {
-                     Qm && xm.switchTo(nm)
-                   };
-                 let Ym;
-                 Qm && xm.showUpdating();
-                 try {
-                   Ym = await mm(xm)
-                 } catch (cm) {
-                   throw gm(), cm
-                 }
-                 if (!Om()) return gm(), !1;
-                 if (void 0 !== Xm && Ym.whamm !== Xm) throw new Cx.e(`The ${Ym.type} login now goes to another account`);
- ... (55 more removed lines; see GitHub link above)
+               const XU = pU.lastPurchaseWas(UU.pkg, {
+                 hostInput: UU.hostInput,
+                 language: CU,
+                 scope: rU
+               });
+               "completed" !== cU && "pending" !== cU || !XU ? bU.current || document.hidden || HU() : (bU.current = !0, clearTimeout(aU))
+             }));
+           return HU(), document.addEventListener("visibilitychange", KU), () => {
+             clearTimeout(aU), document.removeEventListener("visibilitychange", KU), sU.n.unsubscribe(TU), setTimeout(EU, 0)
+           }
+         }), [pU, TU, CU, rU])
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.r(pU), aU.d(pU, {
+         creditedOwnCheckout: () => FU,
+         followOwnPendingPack: () => PU,
+ ... (227 more added lines; see GitHub link above)
```

#### 1080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27390-L27413` → after: `L116223-L116500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116223-L116500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116223-L116500) · [Before (L27390-L27413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27390-L27413)

```diff
-           function PQ(mm, xm) {
-             mm.addAuthListener(function(mm) {
-               let xm = !1;
-               const Qm = () => {
-                 mm.whenOnHomepage((() => {
-                   mm.logInGuestWithCrazyGames(mm.isOnHomepage).then((xm => {
-                     "offHomepage" === xm ? Qm() : "loggedIn" === xm && mm.reportLoggedIn()
-                   })).catch((mm => {
-                     console.error("Failed to log in with the account logged in on CrazyGames:", mm)
-                   }))
-                 }))
-               };
-               return am => {
-                 null !== am && void 0 !== am && am.username && !xm && (xm = !0, mm.isOnHomepage() || console.log("CrazyGames login during a game: logging in back on the homepage"), Qm())
-               }
-             }({
- ... (8 more removed lines; see GitHub link above)
+           function dU(UU) {
+             clearTimeout(EU), cU(), aU(UU)
+           }
+         }))
+       }
+ 
+       function AU() {
+         const UU = (0, EU.o)() ? hU() : null;
+         let pU = !1,
+           aU = 0,
+           cU = () => {};
+         return null !== UU && (cU = XU.premiumCurrencyWalletStore.subscribe((() => {
+           const EU = DU(UU);
+           null !== EU && (pU = !0, aU = sU(EU), cU())
+         }))), {
+           before: UU,
+ ... (262 more added lines; see GitHub link above)
```

#### 1081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27417-L27506` → after: `L116590-L116630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116590-L116630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116590-L116630) · [Before (L27417-L27506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27417-L27506)

```diff
-           let tQ = function(mm) {
-             return mm[mm.LOGIN = 0] = "LOGIN", mm[mm.LINK = 1] = "LINK", mm
-           }({});
-           let JQ = null;
-           async function AQ(mm) {
-             const xm = SQ.whenWanted(mm),
-               Qm = mm.captchaPostLoginWait();
-             await Promise.race([xm, (0, Zx.c)("recaptcha_at_join_v1", {
-               maxAgeMs: 3e4
-             }).then((mm => mm ? null !== Qm && void 0 !== Qm ? Qm : void 0 : xm))])
-           }
-           async function ZQ() {
-             return sm.e.getRecaptchaToken().catch((mm => (console.error("Failed to get token via method B:", mm), null)))
-           }
-           async function kQ(mm, xm, Qm) {
-             const am = mm.getMetricsCookies();
- ... (74 more removed lines; see GitHub link above)
+         }), [DU, bU]);
+         let TU = hU;
+ 
+         function fU(UU) {
+           var pU, aU;
+           if (null === DU) return Promise.resolve(null);
+           if ((null === vU || void 0 === vU ? void 0 : vU.accountId) === DU) return Promise.resolve(null !== (aU = TU.get(UU)) && void 0 !== aU ? aU : null);
+           const EU = rU.current;
+           return (null === EU || void 0 === EU ? void 0 : EU.accountId) !== DU || null !== (pU = KU.get(DU)) && void 0 !== pU && pU.has(UU) ? Promise.resolve(null) : EU.held.then((pU => {
+             var aU;
+             return null !== (aU = null === pU || void 0 === pU ? void 0 : pU.get(UU)) && void 0 !== aU ? aU : null
+           }))
+         }
+         null !== DU && null !== vU && vU.accountId === DU && (TU = new Map([...vU.held].filter((UU => {
+           var pU;
+           let [aU] = UU;
+ ... (25 more added lines; see GitHub link above)
```

#### 1082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27508-L27514` → after: `L116632-L116810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116632-L116810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116632-L116810) · [Before (L27508-L27514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27508-L27514)

```diff
-               }((Qm => (0, Ox.retryTransientHttpFailures)("Traffic code fetch", (() => kQ(mm, xm, Qm))))).then((mm => ({
-                 trafficCode: mm,
-                 createdAt: Date.now()
-               }))), null)
-             }
-             static loadFromStorage(mm) {
-               return new oQ(Promise.resolve(mm), mm)
+                 CU((UU => UU + 1))
+               }
+             }))
+           },
+           heldBonusOf: fU,
+           loading: WU
+         }
+       }
+     }, , , (UU, pU, aU) => {
+       function EU(UU, pU) {
+         const aU = UU.findIndex((UU => UU.amount >= pU));
+         return -1 === aU ? {
+           suggested: UU.slice(-1),
+           covers: !1
+         } : {
+           suggested: UU.slice(aU, aU + 2),
+ ... (163 more added lines; see GitHub link above)
```

#### 1083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27516-L27517` → after: `L116812-L116860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116812-L116860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116812-L116860) · [Before (L27516-L27517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27516-L27517)

```diff
-             async getTrafficCode() {
-               return this.prom.then((mm => (this.isStored && (0, Px.n)("cached"), mm.trafficCode)))
+           }
+           return {
+             groupName: cU,
+             cosmetics: sU
+           }
+         }))
+       }
+       const cp = 200;
+ 
+       function Xp(UU, pU) {
+         const aU = {};
+         for (const [XU, dU] of Object.entries(pU)) {
+           var EU, cU;
+           const pU = null !== (EU = null === (cU = (0, HU.k)(XU, dU)) || void 0 === cU ? void 0 : cU.colourGroup) && void 0 !== EU ? EU : null,
+             sU = pU ? (0, HU.g)(dU) : null;
+           sU && (aU[`${UU}_${XU}_${pU}`] = Number(sU[1]))
+ ... (33 more added lines; see GitHub link above)
```

#### 1084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27519-L27520` → after: `L116862-L116927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116862-L116927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116862-L116927) · [Before (L27519-L27520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27519-L27520)

```diff
-             settledTimestampedTrafficCode() {
-               return this.settled
+           }
+           return {
+             ...Mp
+           }
+         })), bp = (0, EU.useRef)(Kp), Cp = void 0 !== Mp && Kp === bp.current, [rp, Tp] = (0, EU.useState)((() => Mp ? Xp(lU, Mp) : {})), [fp, Wp] = (0, EU.useState)(!1), [qp] = (0, EU.useState)(gU.l), [lp, Rp] = (0, EU.useState)(!1), [Fp, Pp] = (0, EU.useState)(!1), Ip = () => {
+           Rp(!0)
+         };
+         (0, EU.useEffect)((() => {
+           if (!lp || Fp) return;
+           let UU = requestAnimationFrame((() => {
+             UU = requestAnimationFrame((() => {
+               Pp(!0)
+             }))
+           }));
+           return () => {
+             cancelAnimationFrame(UU)
+ ... (50 more added lines; see GitHub link above)
```

#### 1085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27522-L27527` → after: `L116929-L116931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116929-L116931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116929-L116931) · [Before (L27522-L27527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27522-L27527)

```diff
-             async doOneTimeCleanupIfStale(mm) {
-               if (this.hasDoneOneTimeCleanup) return !0;
-               const {
-                 createdAt: xm
-               } = await this.prom;
-               return !!(0, hm.g)(xm, Date.now()) && (mm(), this.hasDoneOneTimeCleanup = !0, !0)
+             return {
+               ...aU,
+               [UU]: pU
```

#### 1086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27530-L27541` → after: `L116955-L117130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R116955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L116955-L117130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L116955-L117130) · [Before (L27530-L27541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27530-L27541)

```diff
-           const SQ = new class {
-             constructor() {
-               this.storageKey = void 0, this.cache = {}, this.wanted = new Map, this.pagePlayer = new Map, this.hadFreshCodeAtBoot = void 0, this.hadAccountCodeAtBoot = void 0, this.storageKey = "trafficCode_cache";
-               let mm = null;
-               try {
-                 var xm;
-                 const Qm = JSON.parse(null !== (xm = dm.f.getItem(this.storageKey)) && void 0 !== xm ? xm : "{}");
-                 mm = Qm;
-                 for (const mm in Qm) {
-                   const xm = oQ.loadFromStorage(Qm[mm]);
-                   this.cache[mm] = xm, xm.doOneTimeCleanupIfStale((() => {
-                     delete this.cache[mm], this.onCacheUpdated()
+         }
+ 
+         function ha(UU, pU) {
+           if (Cp && UU === Mp) return Vp({
+             ...UU
+           }), void(pU && (Np ? (zp({
+             id: pU,
+             ofCharacter: !0
+           }), Ip()) : (xp.current = !0, tp(pU))));
+           const aU = !Ha(UU);
+           if (sa(UU), Np) {
+             const UU = Zp.current;
+             aU && pU ? zp({
+               id: pU,
+               ofCharacter: !0
+             }) : aU ? Yp() : null !== UU && UU.id === pU && zp(null)
+ ... (160 more added lines; see GitHub link above)
```

#### 1087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27544-L27574` → after: `L117261-L117291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R117261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L117261-L117291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L117261-L117291) · [Before (L27544-L27574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27544-L27574)

```diff
-               } catch (Qm) {
-                 console.error("Failed to load traffic code cache from storage:", Qm)
-               }
-               this.hadFreshCodeAtBoot = !(0, hm.d)(mm, Date.now()), this.hadAccountCodeAtBoot = (0, hm.b)(mm), bx.c || (0, hm.h)() && (this.hadFreshCodeAtBoot || (0, fm.e)()) || sm.e.preload()
-             }
-             async getTrafficCode(mm, xm) {
-               var Qm;
-               const am = this.getCacheKey(mm);
-               let Xm = null !== (Qm = this.cache[am]) && void 0 !== Qm ? Qm : null;
-               if (null === Xm) {
-                 const Qm = oQ.create(mm, xm);
-                 Xm = Qm, this.cache[am] = Qm, Qm.getTrafficCode().then((() => {
-                   this.onCacheUpdated()
-                 }), (() => {
-                   this.cache[am] === Qm && delete this.cache[am]
-                 }))
- ... (15 more removed lines; see GitHub link above)
+               }), qp && va && (0, wU.jsxs)("button", {
+                 ref: Lp,
+                 type: "button",
+                 className: XU()("CosmeticShopDetailPreview3dCue", {
+                   CosmeticShopDetailPreview3dCueLoading: Aa
+                 }),
+                 "aria-disabled": Aa,
+                 onClick: Ip,
+                 children: [(0, wU.jsx)(SU.d, {
+                   name: "arrows-rotate",
+                   spin: Aa
+                 }), (0, wU.jsx)("span", {
+                   "aria-live": "polite",
+                   children: NU(Aa ? "homePage:loading3d" : "homePage:viewIn3d")
+                 })]
+               }), na && (0, wU.jsx)(TU.c, {
+ ... (15 more added lines; see GitHub link above)
```

#### 1088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27576-L27605` → after: `L117293-L117374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R117293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L117293-L117374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L117293-L117374) · [Before (L27576-L27605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27576-L27605)

```diff
-               }(), mm.set(Qm, am)), am
-             }
-             whenWanted(mm) {
-               return this.signalFor(this.wanted, mm).promise
-             }
-             markWanted(mm) {
-               this.signalFor(this.wanted, mm).resolve()
-             }
-             whenPagePlayer(mm) {
-               return this.signalFor(this.pagePlayer, mm).promise
-             }
-             markPagePlayer(mm) {
-               this.signalFor(this.pagePlayer, mm).resolve()
-             }
-             getCacheKey(mm) {
-               return null === mm.whamm ? null : (0, hm.n)(mm.whamm, mm.type)
- ... (14 more removed lines; see GitHub link above)
+               })]
+             })]
+           }), !ba && (0, wU.jsx)("div", {
+             className: XU()("CosmeticShopDetailFooter", {
+               CosmeticShopDetailCtaHighlight: Ca
+             }),
+             children: Ta
+           })]
+         })
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => hU
+       });
+       var EU = aU(76),
+         cU = aU(5641),
+ ... (66 more added lines; see GitHub link above)
```

#### 1089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27610-L27611` → after: `L118055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118055) · [Before (L27610-L27611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27610-L27611)

```diff
-             var mm, xm;
-             return null !== (mm = null === (xm = TQ) || void 0 === xm ? void 0 : xm[1]) && void 0 !== mm ? mm : null
+             dU.current && clearTimeout(dU.current), dU.current = void 0
```

#### 1090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27614-L27620` → after: `L118058-L118059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118058-L118059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118058-L118059) · [Before (L27614-L27620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27614-L27620)

```diff
-           function dQ(mm) {
-             if (null === TQ) return;
-             const xm = dm.f.getItem("pendingRecentlyPlayedJoin");
-             if (null === xm || null !== xm[3] || xm[1] !== TQ[1] || xm[2] !== TQ[2]) return;
-             const Qm = Date.now(),
-               am = [xm[0], xm[1], xm[2], mm ? Qm : null, Qm];
-             dm.f.setItem("pendingRecentlyPlayedJoin", am)
+           function hU() {
+             dU.current = void 0
```

#### 1091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27622-L27732` → after: `L118061-L118091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118061-L118091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118061-L118091) · [Before (L27622-L27732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27622-L27732)

```diff
-           setInterval((() => {
-             dQ(!1)
-           }), 6e4), Pm.k.subscribe("leaveGame", (() => {
-             dQ(!0), TQ = null
-           }));
-           class sQ {
-             constructor(mm, xm, Qm, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm) {
-               let Am = arguments.length > 20 && void 0 !== arguments[20] ? arguments[20] : null,
-                 Zm = arguments.length > 21 && void 0 !== arguments[21] ? arguments[21] : null,
-                 km = arguments.length > 22 && void 0 !== arguments[22] && arguments[22],
-                 om = arguments.length > 23 && void 0 !== arguments[23] && arguments[23];
-               if (this.type = mm, this.loggedInInfo = xm, this.playerName = Qm, this.cosmetics = Xm, this.ranks = Om, this.requiresTrafficCode = cm, this.totalPlayMinutes = Vm, this.countryCode = Dm, this.appTrafficCodeOn = um, this.ranksMayChange = Pm, this.deleted = Jm, this.tr … [truncated]
-                   ...nm
-                 }, this._newPlayerDeal = tm, this._gifting = Am, this._nps = Zm, this.whamm = null !== gm && void 0 !== gm ? gm : function(mm) {
-                   var xm;
-                   return mm["3PSIDMC"] ? null === (xm = (0, am.b)(mm["3PSIDMC"])) || void 0 === xm ? void 0 : xm.x : null
- ... (95 more removed lines; see GitHub link above)
+           return EU.useEffect((() => sU), HU), EU.useCallback((function() {
+             const UU = arguments,
+               {
+                 current: EU
+               } = dU;
+             if (void 0 === EU && aU) return dU.current = setTimeout(hU, pU), XU.current.apply(null, UU);
+             EU && clearTimeout(EU), dU.current = setTimeout((() => {
+               dU.current = void 0, XU.current.apply(null, UU)
+             }), pU)
+           }), HU)
+         },
+         dU = (UU, pU, aU) => {
+           const cU = EU.useState(UU);
+           return [cU[0], XU(cU[1], pU, aU)]
+         },
+         HU = EU["undefined" !== typeof document && void 0 !== document.createElement ? "useLayoutEffect" : "useEffect"];
+ ... (15 more added lines; see GitHub link above)
```

#### 1092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27734` → after: `L118093-L118163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118093-L118163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118093-L118163) · [Before (L27734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27734)

```diff
-             setRanks(mm) {
+             aU.addEventListener(pU, cU);
+             const HU = dU.current;
+             return () => {
+               EU = 1, aU.removeEventListener(pU, cU), HU && HU()
+             }
+           }), [UU, pU])
+         },
+         hU = {},
+         DU = "undefined" === typeof window ? null : window,
+         vU = () => [document.documentElement.clientWidth, document.documentElement.clientHeight],
+         AU = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hU;
+           const {
+             wait: pU,
+             leading: aU,
+             initialWidth: EU = 0,
+ ... (55 more added lines; see GitHub link above)
```

#### 1093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27736-L27737` → after: `L118165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118165) · [Before (L27736-L27737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27736-L27737)

```diff
-                 ranks: xm,
-                 superRankInfo: Qm
+                 productId: aU
```

#### 1094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27739-L27826` → after: `L118167-L118258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118167-L118258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118167-L118258) · [Before (L27739-L27826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27739-L27826)

```diff
-               Om()(xm, this.ranks) && Om()(Qm, this._superRankInfo) || (this.ranks = xm, this._superRankInfo = Qm, this.publishUpdateIfCurrent())
-             }
-             playerHasRank(mm) {
-               return this.ranks.includes(mm)
-             }
-             getOwnedCosmeticPacks() {
-               return this._ownedCosmeticPacks
-             }
-             addOwnedCosmeticPack(mm) {
-               this._ownedCosmeticPacks.includes(mm) || (this._ownedCosmeticPacks = [...this._ownedCosmeticPacks, mm], this.publishUpdateIfCurrent())
-             }
-             get dailyDrop() {
-               return this._dailyDrop
-             }
-             get newPlayerDeal() {
-               return this._newPlayerDeal
- ... (72 more removed lines; see GitHub link above)
+               return aU === UU.package.productId
+             }));
+             return MU(UU, pU, aU)
+           })) : UU,
+           KU = sU && null !== hU && !hU.some((UU => {
+             let {
+               discount: pU
+             } = UU;
+             return pU
+           })),
+           VU = KU && null !== XU && XU.length > 0;
+         return (0, EU.useEffect)((() => {
+           VU && DU.j.removeItem(AU)
+         }), [VU]), {
+           bundles: hU,
+           unavailable: KU,
+ ... (76 more added lines; see GitHub link above)
```

#### 1095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27828-L27832` → after: `L118260-L118409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118260-L118409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118260-L118409) · [Before (L27828-L27832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27828-L27832)

```diff
- 
-           function NQ(mm) {
-             Im.bloxdSdkManager.firebase().then((xm => null === xm || void 0 === xm ? void 0 : xm.signOut(mm))).catch((mm => {
-               console.error("Failed to sign out of Firebase:", mm), (0, Bx.zD)(new Error("Failed to sign out of Firebase"), {
-                 cause: String(mm)
+         }), [UU, pU]), pU ? aU : {
+           kind: "hidden"
+         }
+       }
+ 
+       function kU(UU) {
+         let {
+           bundle: pU,
+           price: aU,
+           heldBonusGems: EU = 0,
+           onDecide: cU
+         } = UU;
+         const {
+           t: XU,
+           selectedLanguage: dU
+         } = (0, lU.J)(), HU = yU(pU.sku), sU = null === EU, hU = null !== EU && void 0 !== EU ? EU : 0, DU = pU.amount.toLocaleString(), vU = (pU.amount + hU).toLocaleString();
+ ... (134 more added lines; see GitHub link above)
```

#### 1096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27834` → after: `L118411-L118432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118411-L118432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118411-L118432) · [Before (L27834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27834)

```diff
-             }))
+             }), (0, tU.jsx)(jU.c, {}), (0, tU.jsx)("div", {
+               className: "GemPackSubTerms",
+               children: XU("gemPackSubs:terms", {
+                 amount: DU
+               })
+             })]
+           })]
+         })
+       }
+ 
+       function oU(UU) {
+         let {
+           heldBonusGems: pU,
+           ...aU
+         } = UU;
+         const [cU, XU] = (0, EU.useState)(null);
+ ... (6 more added lines; see GitHub link above)
```

#### 1097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27836-L27850` → after: `L118434-L118634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118434-L118634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118434-L118634) · [Before (L27836-L27850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27836-L27850)

```diff
-           const wQ = {
-               [Ym.b.GOOGLE]: () => {
-                 NQ(Ym.b.GOOGLE)
-               },
-               [Ym.b.DISCORD]: () => {
-                 Im.bloxdSdkManager.discord().then((mm => {
-                   null !== mm && mm.signOut()
-                 }))
-               },
-               [Ym.b.CRAZY_GAMES]: () => {},
-               [Ym.b.APPLE]: () => {
-                 NQ(Ym.b.APPLE)
-               },
-               [Ym.b.MICROSOFT]: () => {
-                 NQ(Ym.b.MICROSOFT)
+         }), [pU]), (0, tU.jsx)(kU, {
+           ...aU,
+           heldBonusGems: cU
+         })
+       }
+ 
+       function gU(UU, pU, aU) {
+         return (0, BU.e)((EU => (0, tU.jsx)(oU, {
+           bundle: UU,
+           price: pU,
+           heldBonusGems: aU,
+           onDecide: EU
+         })), "GemPackSubPopup", {
+           exitButton: !0
+         })
+       }
+ ... (185 more added lines; see GitHub link above)
```

#### 1098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27852-L27854` → after: `L118636-L118640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118636-L118640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118636-L118640) · [Before (L27852-L27854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27852-L27854)

```diff
-               [Ym.b.MSN]: () => {},
-               [Ym.b.PLAY_GAMES]: () => {
-                 pQ().signOut(Ym.b.PLAY_GAMES)
+               pack: {
+                 amount: UU.amount,
+                 bonus: 0,
+                 bonusTrack: null,
+                 tier: UU.tier
```

#### 1099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27856-L27865` → after: `L118642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118642) · [Before (L27856-L27865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27856-L27865)

```diff
-               [Ym.b.GAME_CENTER]: () => {
-                 pQ().signOut(Ym.b.GAME_CENTER)
-               }
-             },
-             IQ = {
-               [Ym.b.GOOGLE]: "/index/google/login",
-               [Ym.b.APPLE]: "/index/apple/login",
-               [Ym.b.MICROSOFT]: "/index/microsoft/login",
-               [Ym.b.GAME_CENTER]: "/index/game-center/login",
-               [Ym.b.PLAY_GAMES]: "/index/play-games/login"
+               requiresLogin: !0
```

#### 1100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27867-L27878` → after: `L118644-L118651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118644-L118651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118644-L118651) · [Before (L27867-L27878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27867-L27878)

```diff
-           let EQ = null;
-           const BQ = new class {
-             constructor() {
-               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.hadCrazyGamesToken = !1, this.shouldPublishUpdate = !1, this.onFirstU … [truncated]
-                 this.onFirstUserContext = mm
-               })), this.pQueue = new Sm({
-                 concurrency: 1,
-                 timeout: void 0
-               }).on("next", (() => {
-                 if (0 === this.pQueue.sizeBy({
-                     priority: fQ.SET
-                   }) && this.shouldPublishUpdate) {
+             try {
+               await OU({
+                 bundle: UU,
+                 popupOn: gU,
+                 appStoreName: AU("store:superGemsAmount", {
+                   amount: UU.amount.toLocaleString()
+                 }),
+                 heldBonusGems: async () => {
```

#### 1101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27880-L27909` → after: `L118653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118653) · [Before (L27880-L27909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27880-L27909)

```diff
-                   const Qm = null !== (mm = this.userContexts.get(this.currentUserContextType)) && void 0 !== mm ? mm : GQ;
-                   SQ.markPagePlayer(Qm), Qm.prefetchDeferredTrafficCode(), (0, Mx.setClientAnalyticsUserContext)(null !== (xm = this.userContexts.get(this.currentUserContextType)) && void 0 !== xm ? xm : null), Qm.isLoggedIn() && (0, qm.i)(Qm.whamm), Pm.k.LK("userContextUpdated", … [truncated]
-                     null !== mm && mm.setUserProperties({
-                       loggedIn: Qm.isLoggedIn()
-                     })
-                   }))
-                 }
-               })), this.loginJobContexts = {
-                 currentType: () => this.currentUserContextType,
-                 current: () => {
-                   var mm;
-                   return null !== (mm = this.userContexts.get(this.currentUserContextType)) && void 0 !== mm ? mm : null
-                 },
-                 loadGuest: () => this.getOrCreateUserContext(Ym.b.ANONYMOUS, tQ.LOGIN),
-                 showUpdating: () => {
-                   this.onCurrentUserContextIsUpdating()
- ... (14 more removed lines; see GitHub link above)
+                   return null !== (pU = null === (aU = await Ep(UU.sku)) || void 0 === aU ? void 0 : aU.bonusGems) && void 0 !== pU ? pU : 0
```

#### 1102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27911-L27912` → after: `L118655-L118662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118655-L118662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118655-L118662) · [Before (L27911-L27912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27911-L27912)

```diff
-                 switchToContext: mm => {
-                   this.userContexts.set(mm.type, mm), this.onFirstUserContext(mm), dm.f.setItem("recentlyPlayedGames", mm.getRecentlyPlayedGames()), this.updateCurrentUserContext(mm.type)
+                 subscriptionHeld: () => oU(pU),
+                 loginFirst: () => kU(pU),
+                 buyOnce: async () => {
+                   Dp.current = !1;
+                   const pU = await JU(UU, null, (0, uU.j)(), {
+                     heldBonus: Ep(UU.sku)
+                   });
+                   jU(UU, pU), wU(UU.sku, pU)
```

#### 1103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27914-L27922` → after: `L118664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118664) · [Before (L27914-L27922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27914-L27922)

```diff
-                 switchTo: mm => {
-                   this.updateCurrentUserContext(mm)
-                 }
-               }, this.onCurrentUserContextIsNull()
-             }
-             async synchronize(mm, xm) {
-               return this.pQueue.add(mm, {
-                 priority: xm,
-                 throwOnTimeout: !0
+                 subscribe: UU => (Dp.current = !1, yU(UU, !0, (0, uU.j)(), pU, null))
```

#### 1104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27925-L27959` → after: `L118669-L118689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118669-L118689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118669-L118689) · [Before (L27925-L27959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27925-L27959)

```diff
-             onCurrentUserContextIsUpdating() {
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Pm.k.LK("userContextIsUpdating"))
-             }
-             onCurrentUserContextIsNull() {
-               this.currentUserContextIsSetPromise = new Promise((mm => {
-                 this.onCurrentUserContextIsSet = mm
-               }))
-             }
-             updateCurrentUserContext(mm) {
-               mm !== this.currentUserContextType && null === mm && this.onCurrentUserContextIsNull(), this.currentUserContextType = mm, this.shouldPublishUpdate = !0
-             }
-             async setCurrentUserContext(mm, xm, Qm) {
-               let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-               return this.synchronize((() => this.setCurrentUserContextNow(mm, xm, Qm, am)), fQ.SET)
-             }
-             async logInGuestWithCrazyGames(mm) {
- ... (19 more removed lines; see GitHub link above)
+             return
+           }
+           if ((0, WU.isDiscordClient)()) return void qU.NotificationProvider.showAlertPopup({
+             title: dU.h.discordGift,
+             confirmText: "general:ok",
+             unlockPointerKey: "DiscordGiftRefused"
+           });
+           const {
+             recipientName: pU
+           } = aU;
+           if (!pU) return void aU.onNeedRecipient();
+           const EU = (0, YU.c)(nU);
+           let cU = {};
+           if ("gifting" === (null === EU || void 0 === EU ? void 0 : EU.arm)) {
+             const {
+               wrap: UU,
+ ... (5 more added lines; see GitHub link above)
```

#### 1105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27961-L27965` → after: `L118691-L118749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118691-L118749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118691-L118749) · [Before (L27961-L27965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27961-L27965)

```diff
-             async signOutToGuest(mm) {
-               let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-               await this.synchronize((async () => {
-                 const Qm = this.currentAccountId(),
-                   am = null === Qm || Qm === mm;
+           }
+           if (TU.pageBilling.isAccountAndPlatformBillingEligible(nU)) {
+             if (Dp.current) return;
+             Dp.current = !0;
+             const aU = await (0, BU.i)({
+               name: pU,
+               price: Cp(UU.package),
+               checkout: {
+                 bundle: UU,
+                 source: (0, uU.j)()
+               }
+             });
+             if (Dp.current = !1, !aU) return;
+             cU = aU
+           }
+           const XU = cU;
+ ... (43 more added lines; see GitHub link above)
```

#### 1106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27967-L28002` → after: `L118751-L118758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118751-L118758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118751-L118758) · [Before (L27967-L28002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L27967-L28002)

```diff
-                 if (am && this.onCurrentUserContextIsUpdating(), xm || (0, zm.d)() !== mm ? xm || null === mm || (0, Cm.p)(mm) : await (0, Cm.n)(), !am) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Xm  … [truncated]
-                 await this.setCurrentUserContextNow(Ym.b.ANONYMOUS, !0, tQ.LOGIN, !1);
-                 for (let mm = 0; mm < 2 && this.userContexts.get(Ym.b.ANONYMOUS).hasLogin(); mm++) await (0, Cm.n)(), await this.setCurrentUserContextNow(Ym.b.ANONYMOUS, !0, tQ.LOGIN, !1)
-               }), fQ.SET)
-             }
-             signOutReturnsToStoredGuest() {
-               const mm = this.userContexts.get(Ym.b.ANONYMOUS);
-               return (null === mm || void 0 === mm ? void 0 : mm.whamm) === (0, zm.d)() && mm.whamm !== this.currentAccountId() && !mm.hasLogin()
-             }
-             currentAccountId() {
-               var mm, xm;
-               return null !== (mm = null === (xm = this.userContexts.get(this.currentUserContextType)) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
-             }
-             async getCurrentUserContext() {
-               let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-               await this.currentUserContextIsSetPromise;
- ... (20 more removed lines; see GitHub link above)
+                 aU ? nU = AU("store:bundleGiftLabel", {
+                   amount: vU,
+                   price: hU,
+                   name: null !== (MU = aU.recipientName) && void 0 !== MU ? MU : "\u2026"
+                 }) : HU && (nU = AU("superGemBonuses:buyLabel", {
+                   amount: vU,
+                   price: hU,
+                   bonus: HU.bonusGems.toLocaleString()
```

#### 1107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28004-L28189` → after: `L118760-L118791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118760-L118791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118760-L118791) · [Before (L28004-L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28004-L28189)

```diff
-                 if (mm) return mm;
-                 console.warn("Failed to get current user context on attempt", am, "of", 3)
-               }
-               throw new Error("Failed to get current user context after 3 attempts")
-             }
-             async logInAgain() {
-               await this.currentUserContextIsSetPromise, await this.synchronize((async () => {
-                 this.onCurrentUserContextIsUpdating(), await this.keepingUserContext(this.currentUserContextType, (() => this.createUserContext(this.currentUserContextType, tQ.LOGIN))).finally((() => {
-                   this.updateCurrentUserContext(this.currentUserContextType)
-                 }))
-               }), fQ.GET)
-             }
-             async getEarliestUserContext() {
-               var mm;
-               const xm = this.peekCurrentUserContext();
-               if (null !== xm) return xm;
- ... (170 more removed lines; see GitHub link above)
+                 return (0, tU.jsx)(ZU.b, {
+                   bundle: UU,
+                   bonusPercent: UU.bonusPercent,
+                   heldBonus: HU,
+                   discount: (null === dU || void 0 === dU ? void 0 : dU.discount) && {
+                     usualPrice: Cp(dU.discount.usual),
+                     percent: dU.discount.percent
+                   },
+                   className: XU()({
+                     PremiumCurrencyBundleBestValue: pU,
+                     PremiumCurrencyBundleHighlight: UU.sku === cU
+                   }),
+                   children: (0, tU.jsx)("div", {
+                     className: "PremiumCurrencyBundleBuyArea",
+                     onClick: hp ? () => {
+                       (0, Kp.o)(), aU.onNeedRecipient()
+ ... (16 more added lines; see GitHub link above)
```

#### 1108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28191-L28212` → after: `L118793-L118795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118793-L118795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118793-L118795) · [Before (L28191-L28212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28191-L28212)

```diff
-                     })).catch((mm => {
-                       console.error("Failed to report a CrazyGames login's new account:", mm)
-                     })), Dm
-                   }
-                   case Ym.b.MSN: {
-                     const [mm, am] = await Promise.all([ca(Qm), Om()]), Xm = {
-                       msnPlayerInformation: JSON.stringify(mm.playerInformation),
-                       msnSignature: mm.signature
-                     }, nm = (await Ka(Ym.b.MSN, "/index/msn/context", Xm, am)).includes(Ym.b.ANONYMOUS);
-                     return await ya(Ym.b.MSN, "/index/msn/login", {
-                       ...Xm,
-                       preferMsnName: await Cm.i && !nm,
-                       onlyLink: xm === tQ.LINK
-                     }, am, xm)
-                   }
-                   default:
- ... (6 more removed lines; see GitHub link above)
+                     })
+                   })
+                 }, UU.sku)
```
