# Changed — Bundle Modifications Report (Part 016 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `16 / 210` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (646 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 450. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11765-L11885` → after: `L6862-L6868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6862-L6868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6862-L6868) · [Before (L11765-L11885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11765-L11885)

```diff
-           aD = VD ? {
-             ...ED,
-             call: VD
-           } : ED;
-         KD.add(HD(aD)), qD(aD)
-       },
-       rD = [],
-       qD = DD => {
-         const ED = HD(DD);
-         rD.length < Sc && !rD.some((DD => HD(DD) === ED)) && rD.push(DD)
-       },
-       BD = [],
-       JD = [],
-       RD = [],
-       XD = new Map,
-       oD = new Map,
- ... (105 more removed lines; see GitHub link above)
+           setItem: async (pU, aU) => {
+             if (!await dU()) return UU.setItem(pU, aU);
+             try {
+               const UU = await XU("readwrite");
+               return UU.objectStore(ya).put(aU, pU), await ka(UU), !0
+             } catch {
+               return !1
```

#### 451. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11887-L11934` → after: `L6870-L6880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6870-L6880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6870-L6880) · [Before (L11887-L11934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11887-L11934)

```diff
-           return yD + DD.slice(SD)
-         }(ID, kD, TD, ED) : null) && void 0 !== mD ? mD : ID.slice(0, ED.from) + uD + ID.slice(ED.to), FD.add(DD), LD(DD, vD, uD), !0
-       };
-     let dD;
-     const DE = (0, Ja.k)(DD, ED),
-       EE = DE.reduce(((DD, ED) => DD.replace(ED.source, "")), DD),
-       aE = 1 === DE.filter((DD => !(0, oE.f)(DD.name))).length,
-       mE = (DD, ED) => {
-         var cD;
-         if (function(DD) {
-             return MD.test(DD) || cE.test(wE(DD))
-           }(EE) || function(DD) {
-             return void 0 !== DD && bD.test(DD)
-           }(ED)) return !0;
-         if (void 0 === DD || !aE) return !1;
-         const mD = ND(DD),
- ... (32 more removed lines; see GitHub link above)
+           },
+           update: async (pU, aU) => {
+             if (!await dU()) throw new Error("No IndexedDB: read and write localforage instead");
+             const EU = await UU.getItem(pU).catch((() => null)),
+               cU = await XU("readwrite"),
+               HU = cU.objectStore(ya);
+             let sU;
+             const hU = HU.get(pU);
+             return hU.onsuccess = () => {
+               sU = aU(void 0 === hU.result ? EU : hU.result), HU.put(sU, pU)
+             }, await ka(cU), sU
```

#### 452. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11936-L11952` → after: `L6882-L6924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6882-L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6882-L6924) · [Before (L11936-L11952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11936-L11952)

```diff
-         } : mD,
-         {
-           path: nD,
-           content: ID,
-           code: uD
-         } = ED.args,
-         yD = (0, oE.e)(ED.name),
-         jD = `${ED.name}\n${JSON.stringify({...ED.args,why:void 0})}`,
-         bD = xD.has(jD);
-       if (yD.annotations.idempotentHint && bD) WD = WD.replace(ED.source, "");
-       else {
-         if (xD.add(jD), (0, oE.f)(ED.name)) {
-           const DD = Object.fromEntries(Object.entries(ED.args).flatMap((DD => {
-             let [ED, aD] = DD;
-             return void 0 === aD || "" === aD.trim() ? [] : [
-               [ED, aD.trim()]
- ... (1 more removed lines; see GitHub link above)
+         }
+       }(Ja.f),
+       uX = new class {
+         constructor(UU, pU) {
+           this.store = UU, this.signal = pU, this.pA = new Map
+         }
+         watch(UU, pU) {
+           var aU, EU;
+           return null !== (aU = null === (EU = this.signal) || void 0 === EU ? void 0 : EU.listen((aU => {
+             if (aU !== UU) return;
+             const EU = this.load(UU).then((async pU => pE(pU, await this.read(UU))));
+             this.pA.set(UU, EU), EU.then(pU)
+           }))) && void 0 !== aU ? aU : () => {}
+         }
+         list(UU) {
+           return this.load(UU)
+ ... (27 more added lines; see GitHub link above)
```

#### 453. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11954-L11975` → after: `L6926-L6929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6926-L6929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6926-L6929) · [Before (L11954-L11975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11954-L11975)

```diff
-           qD({
-             name: ED.name,
-             args: Qc(ED.name, DD),
-             call: VD
-           })
-         } else if ("add_world_code" === ED.name) {
-           if (void 0 === sD) continue;
-           void 0 !== uD ? ZD(uD) : eD(ED.name, null, "missingArgs")
-         } else if ("use_prefab" === ED.name) {
-           const DD = void 0 !== nD && "" !== nD.trim() ? ND(nD) : void 0 === sD ? null !== vD && void 0 !== vD ? vD : "index.js" : null;
-           if (void 0 === ED.args.name || "" === ED.args.name.trim()) eD(ED.name, DD, "missingArgs");
-           else if (null !== DD && GD(DD)) {
-             var yE;
-             pD(DD, ED.args.name, null !== (yE = ED.args.settings) && void 0 !== yE ? yE : "", ED.args.why)
-           } else eD(ED.name, DD, "prefab", {
-             detail: "A prefab goes in World Code, not in a code block."
- ... (6 more removed lines; see GitHub link above)
+           const {
+             snapshots: HU,
+             isSaved: sU
+           } = await dU;
```

#### 454. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11977-L11981` → after: `L6931-L6948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6931-L6948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6931-L6948) · [Before (L11977-L11981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11977-L11981)

```diff
-           const DD = (0, kD.e)(null !== (CE = ED.args.note) && void 0 !== CE ? CE : "");
-           null !== DD && 0 === hD.length && hD.push(DD)
-         } else if ("export_game" === ED.name || "switch_to_world_code" === ED.name) {
-           if ("switch_to_world_code" === ED.name && void 0 === sD) continue;
-           const DD = "export_game" === ED.name ? "exportGame" : "switchToWorldCode";
+           sU && (null === (hU = this.signal) || void 0 === hU || hU.post(UU));
+           return HU
+         }
+         async relabel(UU, pU, aU) {
+           const EU = this.load(UU).then((async EU => this.save(UU, (UU => pE(EU, UU).map((UU => UU.id === pU ? {
+             ...UU,
+             label: aU
+           } : UU))))));
+           this.pA.set(UU, EU.then((UU => {
+             let {
+               snapshots: pU
+             } = UU;
+             return pU
+           })));
+           const {
+             snapshots: cU,
+ ... (2 more added lines; see GitHub link above)
```

#### 455. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11983-L12004` → after: `L6950-L6957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6950-L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6950-L6957) · [Before (L11983-L12004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11983-L12004)

```diff
-           if (!JD.some((ED => ED.kind === DD))) JD.push("export_game" === ED.name ? {
-             kind: "exportGame"
-           } : {
-             kind: "switchToWorldCode",
-             request: (null === (FE = ED.args.request) || void 0 === FE ? void 0 : FE.trim()) || null
-           })
-         } else if ("write_file" === ED.name) {
-           var jE, VE;
-           if ((0, Ja.f)(ED)) {
-             if (void 0 !== ID && ("" === ID.trim() && !mE(nD, ED.args.why) || Wc(Kc(ID), void 0 === nD ? "" : null !== (jE = CD[ND(nD)]) && void 0 !== jE ? jE : ""))) eD(ED.name, void 0 === nD ? null : ND(nD), "placeholder");
-             else if (void 0 !== nD && void 0 !== ID && UD(nD, ID)) ZD(ID);
-             else if (void 0 !== nD && tD(ND(nD)) && "" !== (null !== (VE = aD[ND(nD)]) && void 0 !== VE ? VE : "").trim()) eD(ED.name, ND(nD), "unread", void 0 === ID ? void 0 : {
-               code: Hc(ID)
-             }), QD(ND(nD));
-             else if (void 0 !== nD && void 0 !== ID) {
-               const DD = ND(nD),
- ... (6 more removed lines; see GitHub link above)
+           XU && (null === (dU = this.signal) || void 0 === dU || dU.post(UU));
+           return cU
+         }
+         async save(UU, pU) {
+           if (this.store.update) try {
+             return {
+               snapshots: await this.store.update(this.storeKey(UU), (UU => pU(Oa(UU) ? UU : null))),
+               isSaved: !0
```

#### 456. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12006-L12058` → after: `L6959-L6963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6959-L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6959-L6963) · [Before (L12006-L12058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12006-L12058)

```diff
-           } else eD(ED.name, void 0 === nD ? null : ND(nD), "missingArgs")
-         } else if ("replace_function" === ED.name || "insert_code" === ED.name) {
-           var eE, ME, GE;
-           const DD = void 0 === nD ? null : ND(nD),
-             aD = "replace_function" === ED.name ? ED.args.name : ED.args.after,
-             cD = void 0 === aD ? void 0 : (0, NE.e)(aD),
-             mD = null === DD ? "" : null !== (eE = CD[DD]) && void 0 !== eE ? eE : "",
-             kD = void 0 === uD ? "" : Kc(uD),
-             TD = null === DD ? void 0 : zD.get(DD),
-             vD = "replace_function" === ED.name && void 0 !== TD && void 0 !== cD && Nc.test(cD) && (0, PE.z)(TD.prefab.code).has(cD),
-             sD = null === DD || void 0 === uD || void 0 === aD ? null : vD ? null !== (ME = null === (GE = (0, PE.i)(mD, kD, {
-               owner: "extra",
-               runsLast: !0
-             })) || void 0 === GE ? void 0 : GE.text) && void 0 !== ME ? ME : null : "replace_function" === ED.name ? (0, NE.I)(mD, aD, kD) : (0, NE.v)(mD, aD, kD);
-           null === DD || null === sD ? eD(ED.name, DD, (0, Ja.f)(ED) ? "brokenCode" : "missingArgs") : Wc(kD, mD) ? eD(ED.name, DD, "placeholder") : "replace_function" === ED.name && tD(DD) && (0, NE.K)(mD, null !== aD && void 0 !== aD ? aD : "", kD) ? (eD(ED.name, DD, "unread",  … [truncated]
-             code: Hc(kD)
- ... (37 more removed lines; see GitHub link above)
+           } catch {}
+           const aU = pU(await this.read(UU));
+           return {
+             snapshots: aU,
+             isSaved: await this.store.setItem(this.storeKey(UU), aU).catch((() => !1))
```

#### 457. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12061-L12081` → after: `L6966-L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6966-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6966-L6967) · [Before (L12061-L12081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12061-L12081)

```diff
-         WD = WD.replace(ED.source, "")
-       }
-     }
-     if (dD && 1 === jD.length && !FD.has(dD.filePath)) {
-       var qE;
-       const {
-         filePath: DD,
-         search: ED,
-         replace: cD,
-         why: mD
-       } = dD, kD = function(DD, ED, aD) {
-         const cD = ED.replace(pE, ""),
-           mD = aD.replace(pE, ""),
-           kD = cD.split("\n"),
-           TD = ED.split("\n").some(((DD, ED) => "" !== DD.trim() && DD === kD[ED]));
-         if (cD === ED || !TD || /^n/m.test(mD)) return null;
- ... (5 more removed lines; see GitHub link above)
+         read(UU) {
+           return this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : null)).catch((() => null))
```

#### 458. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12083-L12117` → after: `L6969-L6971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6969-L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6969-L6971) · [Before (L12083-L12117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12083-L12117)

```diff
-       }(null !== (qE = aD[DD]) && void 0 !== qE ? qE : "", ED, cD);
-       kD && OD(DD, kD.range, {
-         searched: kD.search,
-         written: kD.replace,
-         why: mD
-       }) && jD.pop()
-     }
-     if (VD = void 0, WD = lE((0, Ja.o)(WD), DE.length > 0), 0 === DE.length) {
-       var BE, JE;
-       const ED = [...DD.matchAll(Mc)],
-         aD = 1 === ED.length ? ED[0][1] : null,
-         cD = null !== (BE = null !== sD && void 0 !== sD ? sD : vD) && void 0 !== BE ? BE : "index.js",
-         mD = null !== (JE = CD[cD]) && void 0 !== JE ? JE : "";
-       if (null !== aD && UD(null, aD)) ZD(aD), WD = WD.replace(ED[0][0], "");
-       else if (null !== aD && tc.test(aD) && !Wc(aD, mD) && ! function(DD, ED) {
-           const aD = wc(ED);
- ... (19 more removed lines; see GitHub link above)
+         load(UU) {
+           let pU = this.pA.get(UU);
+           return pU || (pU = this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : [])).catch((() => [])), this.pA.set(UU, pU)), pU
```

#### 459. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12119-L12136` → after: `L6973-L6974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6973-L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6973-L6974) · [Before (L12119-L12136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12119-L12136)

```diff
-         const aD = Object.values(CD).some((DD => /\brequire\s*\(/.test(DD)));
-         CD[kD] = uc(Ic(aD ? CD[kD] : Jc(CD[kD])), ED);
-         const cD = new Set(DD.flatMap((DD => [...(0, PE.z)(DD)]))),
-           mD = (0, yc.e)(CD[kD], cD);
-         CD[kD] = mD.text, fD.push(...mD.added)
-       }
-       const vD = ID(Bc(qc(CD[kD])), GD(kD) ? nD : [], ED);
-       if (CD[kD] = vD.code, GD(kD)) {
-         CD[kD] = Na(CD[kD], ED, TD);
-         const aD = CD[kD],
-           cD = XE(ca(aD, ED, TD), ED, TD),
-           vD = DD => (0, mD.ab)(Ia(DD, ED, TD), ED, TD),
-           nD = vD(cD),
-           sD = jD.length > 0 ? nD.split("\n") : OE(KE(Ba(wa(nD, ED, TD, DD), ED, TD, DD), ED, TD), ED, TD),
-           ID = sD.join("\n");
-         for (const DD of null !== (xE = oD.get(kD)) && void 0 !== xE ? xE : []) {
- ... (2 more removed lines; see GitHub link above)
+         storeKey(UU) {
+           return `worldCodeAiHistory:${UU}`
```

#### 460. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12138-L12144` → after: `L6976-L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6976-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6976-L6986) · [Before (L12138-L12144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12138-L12144)

```diff
-         const uD = [...Object.entries(CD).flatMap((DD => {
-           let [ED, aD] = DD;
-           return ED === kD ? [] : [aD]
-         })), ...BD];
-         CD[kD] = jD.length > 0 ? ID : mc(ID, ED, TD, uD)
-       }
-       RD.push(...vD.renames)
+       }(BX, wa("bloxd-worldCodeAiHistory")),
+       YX = new hE.b(BX, wa("bloxd-worldCodeAiNotes"));
+ 
+     function NX(UU) {
+       const pU = [...new Set(UU.flatMap((UU => {
+         var pU;
+         return null !== (pU = UU.why) && void 0 !== pU ? pU : []
+       })))];
+       if (0 === pU.length) return;
+       const aU = pU.map(((UU, pU) => 0 === pU ? UU.charAt(0).toUpperCase() + UU.slice(1) : UU.charAt(0).toLowerCase() + UU.slice(1))).join(", ");
+       return aU.length > 400 ? `${aU.slice(0,400).trimEnd()}\u2026` : aU
```

#### 461. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12146-L12149` → after: `L6988-L6991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6988-L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6988-L6991) · [Before (L12146-L12149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12146-L12149)

```diff
-     for (const cD of iD) {
-       const DD = cD.problems.length > 0 ? ` Kept as it was: ${cD.problems.join("; ")}.` : "",
-         ED = cD.fixed.length > 0 ? ` Names changed to real ones: ${cD.fixed.join(", ")}.` : "";
-       WD += `\n\nThis uses the ready-made ${cD.title}.${ED}${DD}${cD.setup?` ${cD.setup}`:""}`
+ 
+     function LX(UU) {
+       const pU = UU.replace(/\s+/g, " ").trim();
+       return `Before "${pU.length>200?`${pU.slice(0,200).trimEnd()}\u2026`:pU}"`
```

#### 462. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12151-L12171` → after: `L6993-L7028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6993-L7028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6993-L7028) · [Before (L12151-L12171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12151-L12171)

```diff
-     for (const {
-         from: cD,
-         to: mD
-       }
-       of RD) WD += `\n\nI renamed \`${cD}\` to \`${mD}\`, the name World Code calls.`;
-     const iE = [];
-     for (const cD of FD) {
-       var zE;
-       const DD = null !== (zE = aD[cD]) && void 0 !== zE ? zE : "";
-       if (CD[cD] !== DD) {
-         const ED = XD.get(cD);
-         iE.push(ED ? {
-           path: cD,
-           before: DD,
-           after: CD[cD],
-           why: ED,
- ... (5 more removed lines; see GitHub link above)
+     const GX = ["Next in line", "2nd in line", "3rd in line"];
+ 
+     function SX(UU) {
+       return void 0 === UU || "free" === UU ? "botXd" : "object" === typeof UU && !0 === UU.isSuperBot ? "superBotXd" : null
+     }
+ 
+     function iX(UU, pU) {
+       return UU ? {
+         status: UU,
+         store: Dp.V,
+         resetsAt: UU.isSuper ? UU.resetsAt : null
+       } : "ok" === (null === pU || void 0 === pU ? void 0 : pU.availability) || "noUsageLeft" === (null === pU || void 0 === pU ? void 0 : pU.availability) ? {
+         status: pU,
+         store: np.m,
+         resetsAt: pU.resetsAt
+       } : null
+ ... (20 more added lines; see GitHub link above)
```

#### 463. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12175-L12287` → after: `L7033-L7039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7033-L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7033-L7039) · [Before (L12175-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12175-L12287)

```diff
-     const fE = "direct" === uD && iE.length > 0,
-       YE = iE.length > 0 || BD.length > 0;
-     return {
-       text: WD.replace(/\n{3,}/g, "\n\n").trim(),
-       changes: iE,
-       failedEdits: jD,
-       leavesCodeSame: DE.length > 0 && FD.size > 0 && 0 === iE.length,
-       renamedCallbacks: RD,
-       worldCode: BD,
-       inPlace: fE,
-       actions: JD,
-       question: YE ? null : lD,
-       notes: hD,
-       plan: YE ? [] : YD,
-       lookups: YE ? rD.filter((DD => KD.has(HD(DD)))) : null !== lD || YD.length > 0 ? [] : rD,
-       prefabs: iD,
- ... (97 more removed lines; see GitHub link above)
+     const QX = ["Welcome players when they join", "Give everyone a sword when they join", "Make a /spawn command", "Show a timer on the screen"],
+       tX = ["Give me a diamond sword", "Teleport me onto this block", "Make me jump really high", "Tell everyone I clicked it"],
+       JX = ["Explain these changes", "Make it simpler"],
+       yX = "Nothing was changed.",
+       kX = ["Make the change"],
+       oX = ["Explain how it works", "Add a sound or effect", "Make it harder to play"],
+       gX = ["It didn't work: nothing happened in my world.", "It didn't work: an error showed up.", "It didn't work: it did something different from what I asked."];
```

#### 464. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12289-L12291` → after: `L7041-L7044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7041-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7041-L7044) · [Before (L12289-L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12289-L12291)

```diff
-   function uD(DD, ED) {
-     return ED ? mD().createSourceFile("worldCode.ts", DD, mD().ScriptTarget.Latest, !0, mD().ScriptKind.TS) : mD().createSourceFile("worldCode.js", DD, mD().ScriptTarget.Latest, !0, mD().ScriptKind.JS)
-   }
+     function mX(UU) {
+       const pU = UU.replace(/^It didn't work: /, "").replace(/\.$/, "");
+       return pU.charAt(0).toUpperCase() + pU.slice(1)
+     }
```

#### 465. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12293-L12363` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7046) · [Before (L12293-L12363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12293-L12363)

```diff
-   function yD(DD) {
-     const {
-       parseDiagnostics: ED = []
-     } = DD;
-     let aD = null;
-     for (const cD of ED) aD = null === aD ? cD.start : Math.min(aD, cD.start);
-     return aD
-   }
- 
-   function SD(DD) {
-     return null !== yD(DD)
-   }
- 
-   function CD(DD) {
-     const ED = mD().createSourceFile("worldCode.js", DD, mD().ScriptTarget.Latest, !1, mD().ScriptKind.JS),
-       aD = [],
- ... (55 more removed lines; see GitHub link above)
+     function wX(UU) {
```

#### 466. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12365-L12366` → after: `L7048-L7049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7048-L7049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7048-L7049) · [Before (L12365-L12366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12365-L12366)

```diff
-         functions: nD,
-         hasErrors: sD
+         requests: pU,
+         onPick: aU
```

#### 467. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12368-L12489` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7051) · [Before (L12368-L12489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12368-L12489)

```diff
-       const ID = null === (TD = WD(kD)) || void 0 === TD ? void 0 : TD.statement;
-       if (sD || !ID || !mD().isFunctionDeclaration(ID) || (null === (vD = ID.name) || void 0 === vD ? void 0 : vD.text) !== aD.name || aD.name !== jD(cD)) return [];
-       const uD = new Set(wD(kD)),
-         yD = nD.filter((DD => DD.topLevel && !DD.isProperty && DD.name === aD.name)),
-         SD = yD.filter((DD => DD.isDeclaration));
-       if (SD.length < 2 || SD.length !== yD.length || SD.at(-1) !== aD) return [];
-       const CD = [];
-       for (const mD of SD.slice(0, -1)) {
-         const ED = wD(DD.slice(mD.from, mD.to));
-         if (!ED) return [];
-         ED.every((DD => uD.has(DD))) && CD.push(mD)
-       }
-       return CD
-     }(DD, cD, TD, ED, aD).reduceRight(((DD, ED) => function(DD, ED) {
-       var aD, cD;
-       const mD = DD.slice(ED.commentFrom, ED.from),
- ... (106 more removed lines; see GitHub link above)
+       const cU = (0, EU.useRef)(null);
```

#### 468. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12491-L12513` → after: `L7053-L7061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7053-L7061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7053-L7061) · [Before (L12491-L12513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12491-L12513)

```diff
-       const mD = ED,
-         kD = function(DD, ED) {
-           let aD = "`" === ED ? "`" : null,
-             cD = "/*" === ED,
-             mD = !1;
-           for (let kD = 0; kD < DD.length; kD++) {
-             const ED = DD[kD];
-             if (cD) "*" === ED && "/" === DD[kD + 1] && (cD = !1, kD++);
-             else if (null !== aD) "\\" === ED ? kD++ : ED === aD && (aD = null);
-             else if ('"' === ED || "'" === ED || "`" === ED) aD = ED;
-             else {
-               if ("/" === ED && "/" === DD[kD + 1]) return {
-                 commentAt: kD,
-                 hasSlashBeforeComment: mD,
-                 open: null
-               };
- ... (7 more removed lines; see GitHub link above)
+       return XU = cU, (0, EU.useLayoutEffect)((() => {
+         const UU = XU.current,
+           pU = null === UU || void 0 === UU ? void 0 : UU.closest(".WorldCodeAiMessages");
+         if (!UU || !pU) return;
+         const aU = () => {
+           const aU = pU.getBoundingClientRect().bottom;
+           for (const pU of Array.from(UU.children)) {
+             const UU = pU.getBoundingClientRect();
+             pU.style.visibility = UU.top < aU && UU.bottom > aU + 1 ? "hidden" : ""
```

#### 469. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12560-L12564` → after: `L7064-L7069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7064-L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7064-L7069) · [Before (L12560-L12564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12560-L12564)

```diff
-         const aD = DD[mD + ED.length - 1];
-         cD = {
-           from: DD[mD].from,
-           to: aD.from + aD.text.length,
-           start: mD
+         aU(), pU.addEventListener("scroll", aU, {
+           passive: !0
+         });
+         const EU = "function" === typeof ResizeObserver ? new ResizeObserver(aU) : null;
+         return null === EU || void 0 === EU || EU.observe(pU), null === EU || void 0 === EU || EU.observe(UU), () => {
+           pU.removeEventListener("scroll", aU), null === EU || void 0 === EU || EU.disconnect()
```

#### 470. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12566` → after: `L7071-L7082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7071-L7082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7071-L7082) · [Before (L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12566)

```diff
-       }
+       }), [XU]), (0, dU.jsx)("div", {
+         ref: cU,
+         className: "WorldCodeAiChips WorldCodeAiFollowUps",
+         children: pU.map((UU => (0, EU.createElement)("button", {
+           ...pa.f,
+           key: UU,
+           className: "WorldCodeAiChip",
+           onClick: () => {
+             aU(UU)
+           }
+         }, mX(UU))))
+       })
```

#### 471. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12568-L12596` → after: `L7084-L7092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7084-L7092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7084-L7092) · [Before (L12568-L12596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12568-L12596)

```diff
-     return cD ? {
-       ...cD,
-       isOnly: !0
-     } : null
-   }
- 
-   function uD(DD, ED) {
-     var aD;
-     if ("" === ED.trim()) return null;
-     const cD = TD(DD),
-       uD = function(DD) {
-         return DD.split("\n").map((DD => DD.trim())).filter(((DD, ED, aD) => "" !== DD || ED > 0 && ED < aD.length - 1))
-       }(ED),
-       yD = ID(cD, uD, (DD => DD.trim()));
-     if (null !== yD) return {
-       from: yD.from,
- ... (13 more removed lines; see GitHub link above)
+ 
+     function OX(UU) {
+       let {
+         useFree: pU,
+         retryOf: aU,
+         isAutoFix: EU,
+         lookupOf: cU
+       } = UU;
+       return !0 !== pU && (void 0 !== aU || !0 !== EU && void 0 === cU)
```

#### 472. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12598-L12606` → after: `L7094-L7096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7094-L7096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7094-L7096) · [Before (L12598-L12606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12598-L12606)

```diff
-     const FD = DD.indexOf(ED);
-     if (-1 !== FD) {
-       var jD, VD, eD;
-       const aD = /\w/.test(ED[0]) && /\w/.test(null !== (jD = DD[FD - 1]) && void 0 !== jD ? jD : "") || /\w/.test(null !== (VD = ED.at(-1)) && void 0 !== VD ? VD : "") && /\w/.test(null !== (eD = DD[FD + ED.length]) && void 0 !== eD ? eD : "");
-       return {
-         from: FD,
-         to: FD + ED.length,
-         isLoose: aD || -1 !== DD.indexOf(ED, FD + 1)
-       }
+ 
+     function Ud(UU, pU, aU) {
+       return `They asked: "${UU}"\nYour last answer wrote this for ${pU}, but you hadn't seen that file, so it didn't go in. ${pU} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${aU.repla … [truncated]
```

#### 473. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12608-L12697` → after: `L7098-L7112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7098-L7112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7098-L7112) · [Before (L12608-L12697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12608-L12697)

```diff
-     const bD = cD.filter((DD => "" !== vD(DD.text))),
-       WD = ED.split("\n"),
-       wD = DD => ID(bD, WD.map(DD).filter(Boolean), vD),
-       MD = null !== (aD = wD(vD)) && void 0 !== aD ? aD : (() => {
-         const DD = WD.flatMap((DD => Array.from(vD(DD).matchAll(nD), (DD => `"${DD[2]}":`))));
-         return DD.length > 0 && bD.every((ED => {
-           const aD = vD(ED.text).replace(/\\+"/g, '"');
-           return DD.every((DD => !aD.includes(DD)))
-         }))
-       })() ? wD(sD) : null;
-     if (null !== MD) return {
-       from: MD.from,
-       to: MD.to,
-       isLoose: !0
-     };
-     const AD = kD(uD),
- ... (74 more removed lines; see GitHub link above)
+ 
+     function pd(UU, pU) {
+       return `In a code block, they asked: "${UU}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never defined twic … [truncated]
+     }
+ 
+     function Ed(UU) {
+       return `In a code block, they asked for this in World Code, which is open now: ${UU}`
+     }
+ 
+     function cd() {
+       return "The world's blocks can't be seen from here."
+     }
+ 
+     function Xd() {
+       return "The world can't be seen from here."
```

#### 474. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12699-L12700` → after: `L7114-L7122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7114-L7122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7114-L7122) · [Before (L12699-L12700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12699-L12700)

```diff
-     let mD = 0;
-     for (const TD of ED) {
+     const dd = "Try the missing change again",
+       Hd = 1e4;
+ 
+     function sd(UU) {
+       return UU ? "Apply this change first, then press Switch to World Code." : "Apply this change first, then ask me again to go to World Code."
+     }
+     const hd = 1500;
+ 
+     function Dd(UU, pU) {
```

#### 475. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12702-L12732` → after: `L7124-L7128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7124-L7128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7124-L7128) · [Before (L12702-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12702-L12732)

```diff
-       const DD = null !== (kD = aD.get(TD)) && void 0 !== kD ? kD : 0;
-       DD > 0 && (aD.set(TD, DD - 1), mD++)
-     }
-     return mD
-   }
- 
-   function VD(DD) {
-     return {
-       text: DD,
-       pieces: Array.from({
-         length: DD.length - 1
-       }, ((ED, aD) => DD.slice(aD, aD + 2)))
-     }
-   }
-   const eD = .5;
- 
- ... (15 more removed lines; see GitHub link above)
+       return Object.entries(null !== (aU = UU.leftFiles) && void 0 !== aU ? aU : {}).every((UU => {
+         var aU;
+         let [EU, cU] = UU;
+         return (null !== (aU = pU[EU]) && void 0 !== aU ? aU : "") === cU
+       }))
```

#### 476. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12787-L12789` → after: `L7131-L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7131-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7131-L7140) · [Before (L12787-L12789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12787-L12789)

```diff
-   function SD(DD) {
-     return (0, kD.e)(DD.name).inputSchema.required.every((ED => void 0 !== DD.args[ED]))
-   }
+     function vd(UU) {
+       let pU = 0,
+         aU = 0;
+       for (const EU of (0, wp.d)(UU.before, UU.after)) "added" === EU.kind ? pU++ : "removed" === EU.kind && aU++;
+       return {
+         added: pU,
+         removed: aU
+       }
+     }
+     const Ad = "Check your code: go through my request part by part and play it in your head as each player, from the start: what do they see and when, and what happens the first time, the last time, and with things that shouldn't count? Only something that stops my request worki … [truncated]
```

#### 477. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12791-L12796` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7142-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7142-L7144) · [Before (L12791-L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12791-L12796)

```diff
-   function CD(DD, ED) {
-     const aD = (0, cD.n)(DD),
-       mD = (0, cD.g)(ED);
-     return null === aD || null === mD ? null : {
-       name: aD,
-       args: mD
+     function nd(UU) {
+       const pU = [...new Set(UU)];
+       return pU.length > 0 ? `${Ad} These names were checked against the game and are right, so keep them: ${pU.map((UU=>`"${UU}"`)).join(", ")}.` : Ad
```

#### 478. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12800-L12803` → after: `L7147-L7150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7147-L7150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7147-L7150) · [Before (L12800-L12803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12800-L12803)

```diff
-   function FD(DD) {
-     const ED = (0, cD.n)(DD);
-     return null !== ED && yD[ED] <= yD.edit_code_in_place
-   }
+     function Md(UU) {
+       var pU;
+       return (0, Ua.r)(null !== (pU = UU.warnings) && void 0 !== pU ? pU : [], UU.changes.map((UU => UU.after)))
+     }
```

#### 479. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12805-L12808` → after: `L7152-L7153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7152-L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7152-L7153) · [Before (L12805-L12808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12805-L12808)

```diff
-   function jD(DD, ED) {
-     const aD = [];
-     for (const kD of (0, mD.f)(ED)) aD.push(...kD((0, cD.d)(DD, aD)));
-     return aD.map((DD => {
+     function Kd(UU) {
+       var pU, aU, cU, sU, hU, DU, vU;
```

#### 480. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12810` → after: `L7155-L7170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7155-L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7155-L7170) · [Before (L12810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12810)

```diff
-         call: ED
+         entry: AU,
+         isOutOfDate: MU = !1,
+         canEdit: KU,
+         onApply: VU,
+         onUndo: bU,
+         onTryIt: CU,
+         isLatest: rU,
+         canUndo: TU,
+         onFixWarnings: fU,
+         onCheck: WU,
+         busy: qU,
+         checkPicked: lU,
+         onPickedChange: RU,
+         request: FU,
+         elsewhere: PU,
+         defaultOpen: IU
```

#### 481. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12812-L12826` → after: `L7172-L7426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7172-L7426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7172-L7426) · [Before (L12812-L12826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12812-L12826)

```diff
-       return ED
-     }))
-   }
- 
-   function VD(DD, ED) {
-     return jD(DD, ED).sort(((DD, ED) => yD[DD.name] - yD[ED.name]))
-   }
- 
-   function eD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-     const cD = new Map;
-     for (const nD of jD(DD, ED)) {
-       const DD = Object.values(nD.args).some((DD => void 0 !== DD && aD.includes(DD.trim())));
-       var mD, TD, vD;
-       if ("export_game" !== nD.name && "switch_to_world_code" !== nD.name && !(0, kD.f)(nD.name) && !DD) cD.set(`${nD.name} ${null!==(mD=nD.args.path)&&void 0!==mD?mD:""} ${null!==(TD=nD.args.search)&&void 0!==TD?TD:""} ${null!==(vD=nD.args.name)&&void 0!==vD?vD:""}`, nD.source)
+       const ZU = "offered" === AU.status && MU ? "stale" : AU.status,
+         [xU, zU] = (0, EU.useState)(IU),
+         [BU, uU] = (0, EU.useState)(!1),
+         YU = null !== (pU = AU.warnings) && void 0 !== pU ? pU : [],
+         NU = rU && ("offered" === ZU || "applied" === ZU) && KU && YU.length > 0 && !AU.warningsSentBack,
+         LU = "applied" === ZU,
+         GU = null !== (aU = null === (cU = AU.swappedTo) || void 0 === cU ? void 0 : cU[0]) && void 0 !== aU ? aU : NU ? null !== (sU = null === (hU = /"([^"]+)"/.exec(YU[0])) || void 0 === hU ? void 0 : hU[1]) && void 0 !== sU ? sU : null === (DU = /^api\.[\w$]+/.exec(YU[0])) || … [truncated]
+         SU = YU.every((UU => /never true|no block is ever called that/.test(UU))),
+         iU = (0, EU.useMemo)((() => {
+           var UU;
+           const [pU] = AU.changes;
+           return new Map((null !== (UU = AU.warnings) && void 0 !== UU ? UU : []).map((UU => [UU, 1 === AU.changes.length && pU ? (0, RX.D)(UU, pU) : void 0])))
+         }), [AU.warnings, AU.changes]),
+         jU = new Set(YU.map((UU => {
+           var pU, aU;
+           return null !== (pU = null === (aU = iU.get(UU)) || void 0 === aU ? void 0 : aU.line) && void 0 !== pU ? pU : UU
+ ... (239 more added lines; see GitHub link above)
```

#### 482. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12831-L13493` → after: `L7429-L7432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7429-L7432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7429-L7432) · [Before (L12831-L13493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L12831-L13493)

```diff
-   function bD(DD) {
-     return function(DD) {
-       const ED = [...DD.matchAll(ID)],
-         aD = [];
-       let cD = 0;
-       for (; cD < ED.length;) {
-         const mD = ED[cD],
-           kD = ED.at(cD + 1);
-         void 0 !== kD && "```" === kD[0] ? (uD.test(DD.slice(mD.index + mD[0].length, kD.index)) && aD.push({
-           from: mD.index,
-           to: kD.index + kD[0].length
-         }), cD += 2) : (aD.push({
-           from: mD.index,
-           to: mD.index + mD[0].length
-         }), cD++)
-       }
- ... (647 more removed lines; see GitHub link above)
+     function Vd(UU) {
+       let {
+         target: pU,
+         isOpen: aU
```

#### 483. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13495-L13497` → after: `L7434-L7442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7434-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7434-L7442) · [Before (L13495-L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13495-L13497)

```diff
-     return {
-       file: aD,
-       hasErrors: (null !== (ED = null === cD || void 0 === cD ? void 0 : cD.length) && void 0 !== ED ? ED : 0) > 0
+       return (0, dU.jsxs)("div", {
+         className: XU()("WorldCodeAiTargetLabel", aU && "WorldCodeAiTargetLabel-open"),
+         children: [(0, dU.jsx)("span", {
+           children: pU.label
+         }), aU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiTargetLabelNote",
+           children: "Open now"
+         })]
+       })
```

#### 484. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13501-L13516` → after: `L7445-L7490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7445-L7490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7445-L7490) · [Before (L13501-L13516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13501-L13516)

```diff
-   function ID(DD) {
-     return void 0 !== DD && (mD().isFunctionExpression(DD) || mD().isArrowFunction(DD))
-   }
- 
-   function uD(DD) {
-     if (mD().isFunctionDeclaration(DD) && DD.name) return {
-       fn: DD,
-       nameNode: DD.name
-     };
-     if (mD().isVariableStatement(DD) && 1 === DD.declarationList.declarations.length) {
-       const ED = DD.declarationList.declarations[0],
-         aD = ED.initializer && yD(ED.initializer);
-       if (mD().isIdentifier(ED.name) && ID(aD)) return {
-         fn: aD,
-         nameNode: ED.name
-       }
+     function bd(UU) {
+       let {
+         code: pU,
+         onSwitch: aU,
+         defaultOpen: cU,
+         isElsewhere: XU
+       } = UU;
+       const [sU, hU] = (0, EU.useState)(!1), DU = (0, EU.useMemo)((() => ({
+         path: "World Code",
+         before: "",
+         after: pU
+       })), [pU]);
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiToolCard WorldCodeAiWorldCodePart",
+         children: [(0, dU.jsx)(HU, {
+           className: "WorldCodeAiChangeLog",
+ ... (30 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13518-L13686` → after: `L7492-L7493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7492-L7493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7492-L7493) · [Before (L13518-L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13518-L13686)

```diff
-     const ED = SD(DD),
-       aD = ED && yD(ED.value);
-     return ED && ID(aD) ? {
-       fn: aD,
-       nameNode: ED.name
-     } : null
-   }
- 
-   function yD(DD) {
-     return mD().isParenthesizedExpression(DD) ? yD(DD.expression) : DD
-   }
- 
-   function SD(DD) {
-     return mD().isExpressionStatement(DD) && mD().isBinaryExpression(DD.expression) && DD.expression.operatorToken.kind === mD().SyntaxKind.EqualsToken && mD().isIdentifier(DD.expression.left) ? {
-       name: DD.expression.left,
-       value: DD.expression.right
- ... (153 more removed lines; see GitHub link above)
+ 
+     function Cd(UU) {
```

#### 486. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13688-L13698` → after: `L7495-L7531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7495-L7531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7495-L7531) · [Before (L13688-L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13688-L13698)

```diff
-       const DD = FD[mD];
-       if (void 0 !== DD && null !== (MD = yD.parameters[mD]) && void 0 !== MD && MD.dotDotDotToken) {
-         jD.push(null === DD ? "undefined" : `...${DD}`);
-         break
-       }
-       if (void 0 !== DD) {
-         jD.push(null !== DD && void 0 !== DD ? DD : "undefined");
-         continue
-       }
-       const ED = WD(vD, mD);
-       wD.push(ED), jD.push(ED)
+       let {
+         failed: aU,
+         nothingChanged: EU,
+         onRetry: cU,
+         defaultOpen: XU,
+         isElsewhere: sU
+       } = UU;
+       const hU = null === (pU = aU.find((UU => null !== UU.closest))) || void 0 === pU ? void 0 : pU.closest;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiFailedEdits",
+         children: [(0, dU.jsxs)(HU, {
+           title: EU ? "That change didn't work, so your code is the same." : 1 === aU.length ? "One part didn't work, so it's left out." : `${aU.length} parts didn't work, so they're left out.`,
+           defaultOpen: XU,
+           isElsewhere: sU,
+           children: [hU && (0, dU.jsxs)(dU.Fragment, {
+             children: [(0, dU.jsx)("p", {
+ ... (21 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13700-L13718` → after: `L7533-L7556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7533-L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7533-L7556) · [Before (L13700-L13718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13700-L13718)

```diff
-     if (wD.length > 0) {
-       const DD = yD.getChildren(ED).find((DD => DD.kind === mD().SyntaxKind.CloseParenToken)),
-         aD = DD ? DD.getStart(ED) : -1;
-       if (-1 === aD) {
-         const DD = yD.parameters[0];
-         if (!DD) return [];
-         CD.push({
-           from: DD.getStart(ED),
-           to: DD.getEnd(),
-           text: `(${[DD.getText(ED),...wD].join(", ")})`
-         })
-       } else {
-         const DD = yD.parameters.hasTrailingComma ? " " : yD.parameters.length > 0 ? ", " : "";
-         CD.push({
-           from: aD,
-           to: aD,
- ... (3 more removed lines; see GitHub link above)
+ 
+     function rd(UU) {
+       let {
+         lookups: pU,
+         words: aU,
+         defaultOpen: EU,
+         isElsewhere: cU
+       } = UU;
+       return (0, dU.jsxs)(HU, {
+         title: FX,
+         isCalm: !0,
+         isElsewhere: cU,
+         defaultOpen: EU,
+         children: [aU && (0, dU.jsx)("p", {
+           children: aU
+         }), (0, dU.jsx)("p", {
+ ... (8 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13720-L13768` → after: `L7558-L7565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7558-L7565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7558-L7565) · [Before (L13720-L13768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13720-L13768)

```diff
-     const PD = `${kD}(${jD.join(", ")})`,
-       GD = WD(`${AD(sD)}Result`, 2),
-       QD = nD[cD],
-       rD = vD.has(cD) ? [PD] : QD ? [`const ${GD} = ${PD}`, `if (${QD.stopsWhen(GD)}) return ${GD}`] : [`const ${GD} = ${PD}`],
-       qD = !vD.has(cD) && (null === (ID = null === QD || void 0 === QD ? void 0 : QD.passedOn) || void 0 === ID || ID);
-     if (qD && mD().isBlock(SD)) {
-       const aD = function(DD, ED) {
-           const aD = new Set;
-           for (const cD of DD.statements) {
-             const DD = mD().isVariableStatement(cD) ? cD.declarationList.declarations[0] : void 0;
-             DD && mD().isIdentifier(DD.name) && DD.initializer && tD(DD.initializer, ED) && aD.add(DD.name.text)
-           }
-           return aD
-         }(SD, cD),
-         kD = DD => {
-           if (!mD().isFunctionLike(DD) && ! function(DD, ED, aD) {
- ... (33 more removed lines; see GitHub link above)
+     const Td = {
+       busy: "Not answered: Super Bot.xd was busy.",
+       tooLong: "Not answered: not enough Super Bot.xd usage left.",
+       tooLarge: "Not answered: too large for Super Bot.xd."
+     };
+ 
+     function fd(UU) {
+       return UU.keyNotice ? da(UU.keyNotice) : UU.isCalm ? UU.text : UU.superBotXdPassed ? Td[UU.superBotXdPassed] : void 0 !== UU.retryAt ? "Not answered: Bot.xd was busy." : UU.isCheckUnavailable ? "Not answered: the safety check wasn't available." : UU.isFreeUnavailable ? "Not … [truncated]
```

#### 489. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13770-L13798` → after: `L7567-L7570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7567-L7570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7567-L7570) · [Before (L13770-L13798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13770-L13798)

```diff
-     const BD = mD().isBlock(SD) ? [...SD.statements] : [],
-       JD = BD.findIndex((DD => ! function(DD, ED) {
-         return mD().isExpressionStatement(DD) && tD(DD.expression, ED)
-       }(DD, cD))),
-       RD = BD[(-1 === JD ? BD.length : JD) - 1];
-     if (uD && vD.has(cD) && RD) CD.push({
-       from: RD.getEnd(),
-       to: RD.getEnd(),
-       text: `\n${bD(DD,RD.getStart(ED))}${PD}`
-     });
-     else if (mD().isBlock(SD)) {
-       const aD = SD.statements[0],
-         cD = aD ? bD(DD, aD.getStart(ED)) : `${DD.slice(eD(DD,yD.getStart(ED)),yD.getStart(ED)).replace(/\S.*$/,"")}\t`,
-         mD = SD.getStart(ED) + 1,
-         kD = void 0 !== aD && !DD.slice(mD, aD.getStart(ED)).includes("\n");
-       CD.push({
- ... (13 more removed lines; see GitHub link above)
+     const Wd = "Notes can't be saved right now. Try again in a moment.";
+ 
+     function qd(UU) {
+       return `Add this to my World Code:\n\`\`\`js\n${UU.join("\n").replace(/\s*$/,"\n")}\`\`\``
```

#### 490. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13803-L13805` → after: `L7573-L7576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7573-L7576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7573-L7576) · [Before (L13803-L13805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13803-L13805)

```diff
-   function tD(DD, ED) {
-     return mD().isCallExpression(DD) && mD().isIdentifier(DD.expression) && DD.expression.text.endsWith(MD(ED)) && DD.expression.text !== MD(ED)
-   }
+     function ld(UU) {
+       const pU = Math.ceil(UU / 1e3);
+       return `${Math.floor(pU/60)}:${String(pU%60).padStart(2,"0")}`
+     }
```

#### 491. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13807-L13809` → after: `L7578-L7580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7578-L7580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7578-L7580) · [Before (L13807-L13809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13807-L13809)

```diff
-   function KD(DD, ED) {
-     return mD().isIdentifier(DD) ? ED.has(DD.text) ? DD : null : mD().isConditionalExpression(DD) ? KD(DD.whenFalse, ED) : null
-   }
+     function Rd(UU) {
+       return UU.playingThrough && "writing" !== UU.phase && "screening" !== UU.phase ? "Playing your code through as each player\u2026" : null
+     }
```

#### 492. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13811-L13850` → after: `L7582-L7583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7582-L7583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7582-L7583) · [Before (L13811-L13850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13811-L13850)

```diff
-   function HD(DD) {
-     const ED = [],
-       aD = DD => {
-         mD().isIdentifier(DD) && ED.push(DD.text), mD().forEachChild(DD, aD)
-       };
-     return aD(DD), ED
-   }
- 
-   function QD(DD, ED, aD) {
-     var cD, mD;
-     return (0, kD.g)(null !== (cD = null === (mD = DD.body) || void 0 === mD ? void 0 : mD.getText(ED)) && void 0 !== cD ? cD : "", new RegExp(`${aD}\\s*\\(`), kD.l).length > 0
-   }
- 
-   function rD(DD, ED, aD) {
-     var cD;
-     const {
- ... (24 more removed lines; see GitHub link above)
+     function Fd(UU, pU, aU) {
+       return UU.keyModel ? `${UU.keyModel} is answering with your key.` : UU.isSuperBot ? `${Dp.F} is answering from your usage.` : pU - UU.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : UX(aU, UU.model)
```

#### 493. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13852-L13891` → after: `L7585-L7713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7585-L7713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7585-L7713) · [Before (L13852-L13891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13852-L13891)

```diff
-     const ID = sD(DD),
-       yD = sD(ED);
-     if (ID.hasErrors || yD.hasErrors) return null;
-     const SD = jD(DD, ID.file),
-       CD = jD(ED, yD.file),
-       bD = new Set(SD.flatMap((DD => DD.names))),
-       tD = new Set(bD),
-       KD = [],
-       HD = [],
-       rD = [],
-       qD = [];
-     let BD = [];
-     const JD = CD.find((DD => "config" === DD.kind)),
-       RD = SD.find((DD => "config" === DD.kind));
-     if (JD) {
-       const aD = FD(JD.node),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Pd(UU) {
+       let {
+         busy: pU
+       } = UU;
+       const aU = "screening" === (EU = pU.phase) ? 2 : "writing" === EU ? 1 : 0;
+       var EU, cU;
+       return (0, dU.jsx)("ol", {
+         className: "WorldCodeAiSteps",
+         children: (cU = !pU.skipsSafetyCheck, cU ? Fc : Fc.filter((UU => "Safety check" !== UU))).map(((UU, pU) => (0, dU.jsx)("li", {
+           className: XU()(pU < aU && "WorldCodeAiStep-done", pU === aU && "WorldCodeAiStep-current"),
+           children: pU < aU ? `\u2713 ${UU}` : UU
+         }, UU)))
+       })
+     }
+     const Id = (0, EU.memo)((function(UU) {
+ ... (113 more added lines; see GitHub link above)
```

#### 494. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13915-L13942` → after: `L7746-L7755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7746-L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7746-L7755) · [Before (L13915-L13942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13915-L13942)

```diff
-           const FD = void 0 !== CD && !aD.properties.hasTrailingComma,
-             jD = eD(DD, SD),
-             bD = DD.slice(jD, SD);
-           if ("" === bD.trim()) return FD && sD.push({
-             from: CD.getEnd(),
-             to: CD.getEnd(),
-             text: ","
-           }), sD.push({
-             from: jD,
-             to: jD,
-             text: `${uD.join("\n")}\n`
-           }), {
-             edits: sD,
-             settings: ID
-           };
-           const wD = jD + bD.trimEnd().length,
- ... (12 more removed lines; see GitHub link above)
+         }), [OU]), (0, EU.useEffect)((() => {
+           let UU = !0;
+           YX.list(OU).then((pU => {
+             UU && Np(pU)
+           })).catch((UU => {
+             console.error("World Code AI: couldn't read the notes about the game", UU)
+           }));
+           const pU = YX.watch(OU, Np);
+           return () => {
+             UU = !1, pU()
```

#### 495. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13944-L13996` → after: `L7757-L7812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7757-L7812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7757-L7812) · [Before (L13944-L13996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13944-L13996)

```diff
-         }(DD, ID.file, cD, ED, yD.file, aD, nD);
-         KD.push(...kD.edits), BD = kD.settings
-       } else if (aD) {
-         if (tD.has("CONFIG")) return null;
-         const cD = function(DD, ED) {
-             const aD = ED.statements[0];
-             return aD ? eD(DD, aD.getStart(ED)) : DD.length
-           }(DD, ID.file),
-           mD = cD > 0 && "\n" !== DD[cD - 1] ? "\n" : "";
-         KD.push({
-           from: cD,
-           to: cD,
-           text: `${mD}${ED.slice(JD.from,JD.to)}\n\n`
-         }), BD = aD.properties.flatMap((DD => {
-           const ED = VD(DD);
-           return null === ED ? [] : [ED]
- ... (37 more removed lines; see GitHub link above)
+         }), [OU]);
+         const xE = null !== (cU = null === (nU = qp.findLast((UU => UU.target.key === gU.key))) || void 0 === nU ? void 0 : nU.retryAt) && void 0 !== cU ? cU : 0,
+           zE = null !== Pp || xE > Sa;
+         (0, EU.useEffect)((() => {
+           if (!zE) return;
+           const UU = setInterval((() => {
+             ia(Date.now())
+           }), 1e3);
+           return () => {
+             clearInterval(UU)
+           }
+         }), [zE]);
+         const BE = QU > xa && GU.length > 0 ? GU[GU.length - 1] : null,
+           uE = (0, EU.useMemo)((() => BE ? xX(BE, xU) : {
+             text: ""
+           }), [BE, xU]),
+ ... (40 more added lines; see GitHub link above)
```

#### 496. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13998-L16073` → after: `L7814-L11005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7814-L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7814-L11005) · [Before (L13998-L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L13998-L16073)

```diff
-         QD(TD.fn, ID.file, nD) || (KD.push(...GD(DD, ID.file, TD, ED, nD, FD, kD, !0 === aD.runsLast)), qD.push(ED));
-         continue
-       }
-       const TD = sD.names.filter((DD => !tD.has(DD)));
-       if ("other" === sD.kind || sD.names.length > 0 && TD.length === sD.names.length) {
-         oD(cD, mD), rD.push(...TD);
-         for (const DD of TD) tD.add(DD)
-       }
-     }
-     let LD = wD(DD, KD);
-     if (HD.length > 0) {
-       const DD = LD.replace(/\s*$/, "");
-       LD = `${""===DD?"":`${DD}\n\n`}${TD?`${TD}\n`:""}${HD.join("")}\n`
-     }
-     return sD(LD).hasErrors ? null : {
-       text: LD,
- ... (2060 more removed lines; see GitHub link above)
+         const QE = UU => {
+             !Qp && eE((() => {
+               UU(!1)
+             }), (0, KX.c)({
+               hasKey: null !== Id
+             }) ? () => {
+               UU(!0)
+             } : void 0) || UU(!1)
+           },
+           tE = UU => ({
+             request: UU,
+             files: CE.current,
+             activePath: BU,
+             codeBlock: bp,
+             canChangeWorldCode: Mc(Rc(aa.current))
+           }),
+ ... (3176 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16075-L16078` → after: `L11007-L13201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR11007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L11007-L13201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L11007-L13201) · [Before (L16075-L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16075-L16078)

```diff
-       key: "streakBonus",
-       kind: "number",
-       value: "10",
-       about: "extra coins for each day in a row a player comes back (0: none)"
+       method: "api.updateEntityNodeMeshAttachment",
+       typeAt: 2
+     }];
+ 
+     function da(UU) {
+       return Xa.flatMap((pU => {
+         let {
+           method: aU,
+           typeAt: EU
+         } = pU;
+         return (0, cU.g)(UU, aU).flatMap((UU => {
+           const [pU, aU] = UU.arguments.slice(EU);
+           if (!pU || !Pp().isStringLiteralLike(pU) || "BloxdBlock" !== pU.text || !aU || !Pp().isObjectLiteralExpression(aU)) return [];
+           const cU = aU.properties.map(Ip.j);
+           return !cU.includes("blockName") || cU.includes(null) || cU.includes("size") ? [] : [aU]
+         }))
+ ... (2179 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16080-L16083` → after: `L13203-L13218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13203-L13218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13203-L13218) · [Before (L16080-L16083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16080-L16083)

```diff
-       key: "hoursBetween",
-       kind: "number",
-       value: "24",
-       about: "hours a player waits between daily rewards"
+       group: "countdown",
+       code: '// Ready-made countdown: startCountdown(seconds, onDone) shows the seconds left big in the middle of everyone\'s screen,\n// then "Go!", then runs onDone. cancelCountdown() stops it. Its timers are vars, so it can be called from the top of the\n// file, above this co … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "startCountdown",
+         category: "rounds",
+         signature: "startCountdown(seconds, onDone)",
+         about: 'Shows the seconds left big in the middle of everyone\'s screen (3, 2, 1, "Go!"), then runs onDone.',
+         example: "startCountdown(10, () => startRound())"
+       }, {
+         name: "cancelCountdown",
+         category: "rounds",
+         signature: "cancelCountdown()",
+         about: "Stops the countdown before it ends, e.g. when a player leaves and too few are left.",
+         example: "cancelCountdown()"
+       }]
```

#### 499. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16085-L16088` → after: `L13220-L13241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13220-L13241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13220-L13241) · [Before (L16085-L16088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16085-L16088)

```diff
-       key: "giveOnJoin",
-       kind: "boolean",
-       value: "true",
-       about: "true: the reward is given by itself when a player joins, if it is ready"
+       group: "rounds",
+       code: 'const CONFIG = {\n\tminPlayers: 2, // players needed before a round starts\n\tcountdownSeconds: 10, // countdown before each round\n\troundSeconds: 180, // longest a round lasts, in seconds (0: no limit)\n\tbreakSeconds: 5, // pause after a round before the next coun … [truncated]
+       uses: ["startCountdown", "announce", "runLater"],
+       helpers: [{
+         name: "endRound",
+         category: "rounds",
+         signature: "endRound(message)",
+         about: "Ends the round now, announcing message to everyone. Rounds start by themselves: once CONFIG.minPlayers are in, a countdown runs, then your beginRound() is called; endRound (or CONFIG.roundSeconds running out) calls your finishRound(), and the next countdown follow … [truncated]
+         example: 'endRound(api.getEntityName(winner) + " wins!")'
+       }, {
+         name: "isRoundRunning",
+         category: "rounds",
+         signature: "isRoundRunning()",
+         about: "Whether a round is being played (not waiting, counting down or between rounds).",
+         example: "if (!isRoundRunning()) return"
+       }, {
+ ... (6 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16090-L16112` → after: `L13243-L13251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13243-L13251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13243-L13251) · [Before (L16090-L16112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16090-L16112)

```diff
-       key: "saveCoins",
-       kind: "boolean",
-       value: "true",
-       about: "true: coins are kept after a player leaves"
-     }],
-     code: '// Daily reward: /daily gives coins once a day, and joining gives them too when they are ready. Coming back day after\n// day builds a streak worth more coins. The time of the last reward is saved, so leaving doesn\'t reset it.\nfunction onPlayerJoin(playerId) {\n\tif  … [truncated]
-     changeable: [{
-       name: "giveDailyReward",
-       about: "what the daily reward gives for a streak of days (coins, items, a kit...)"
-     }]
-   }, {
-     name: "luckyBlocks",
-     kind: "feature",
-     title: "Lucky blocks",
-     category: "world",
-     summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
- ... (7 more removed lines; see GitHub link above)
+       group: "announce",
+       code: '// Ready-made announce: announce(text, color) tells everyone in chat and big on their screen for a few seconds.\n// The screen text is queued, so it waits for text the world queued there itself instead of wiping it. Each player\'s\n// queued announcement is in a var  … [truncated]
+       helpers: [{
+         name: "announce",
+         category: "screen",
+         signature: "announce(text, color)",
+         about: 'Tells everyone, in chat and as text in the middle of their screen for 4 seconds (after any text your code queued there first). color is optional, e.g. "lime".',
+         example: 'announce("Round 2 starts now!", "orange")'
+       }]
```

#### 501. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16114-L16118` → after: `L13253-L13267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13253-L13267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13253-L13267) · [Before (L16114-L16118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16114-L16118)

```diff
-       key: "rewardItems",
-       kind: "list",
-       names: "item",
-       value: '[["Diamond", 3], ["Iron Sword", 1], ["Bread", 5], ["Gold Bar", 4]]',
-       about: "items it may give, each [item, how many] ([] for none)"
+       group: "sidebar",
+       code: '// Ready-made sidebar: setSidebar(playerId, label, value) shows "label: value" on the right of a player\'s screen,\n// one line per label, so coins, kills and time can all show at once. removeSidebar(playerId, label) takes a line away.\nconst sidebarLines = {}\n\nfun … [truncated]
+       helpers: [{
+         name: "setSidebar",
+         category: "screen",
+         signature: "setSidebar(playerId, label, value)",
+         about: 'Shows "label: value" on the right of a player\'s screen, one line per label, so several values show at once.',
+         example: 'setSidebar(playerId, "Kills", kills[playerId])'
+       }, {
+         name: "removeSidebar",
+         category: "screen",
+         signature: "removeSidebar(playerId, label)",
+         about: "Takes a setSidebar line away from a player's screen.",
+         example: 'removeSidebar(playerId, "Kills")'
+       }]
```

#### 502. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16120-L16123` → after: `L13269-L13295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13269-L13295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13269-L13295) · [Before (L16120-L16123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16120-L16123)

```diff
-       key: "rewardCoins",
-       kind: "number",
-       value: "25",
-       about: "coins it may give (0: never coins)"
+       group: "coins",
+       code: 'const CONFIG = {\n\tstartCoins: 0, // coins a new player starts with\n\tsaveCoins: false, // true: coins are kept after a player leaves\n}\n\n// Ready-made coins: getCoins(playerId), addCoins(playerId, amount) and spendCoins(playerId, amount), which takes the\n// coi … [truncated]
+       helpers: [{
+         name: "addCoins",
+         category: "economy",
+         signature: "addCoins(playerId, amount)",
+         about: "Gives a player coins, shown at the top of their screen. CONFIG.startCoins and CONFIG.saveCoins set how many they start with and whether coins are kept after leaving. Returns the coins given, setCoinMultiplier's times over.",
+         example: "addCoins(attackingPlayer, 5)"
+       }, {
+         name: "setCoinMultiplier",
+         category: "economy",
+         signature: "setCoinMultiplier(times)",
+         about: "Every coin addCoins gives counts this many times over, for everyone, until it is set back to 1: 2 is double coins.",
+         example: 'randomEvents(300, [["Double coins", () => setCoinMultiplier(2), () => setCoinMultiplier(1)]])'
+       }, {
+         name: "spendCoins",
+ ... (11 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16125-L16129` → after: `L13297-L13323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13297-L13323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13297-L13323) · [Before (L16125-L16129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16125-L16129)

```diff
-       key: "rewardMobs",
-       kind: "list",
-       names: "mob",
-       value: '["Cow", "Draugr Zombie"]',
-       about: "mobs that may jump out, one at a time ([] for none; mobs must be allowed)"
+       group: "scores",
+       code: 'const CONFIG = {\n\tscoreName: "Score", // what the score is called on the leaderboard\n}\n\n// Ready-made scores: addScore(playerId, amount), getScore(playerId), and resetScores() for a new round. Scores show in\n// a leaderboard column, and bestPlayer() is who has  … [truncated]
+       helpers: [{
+         name: "addScore",
+         category: "players",
+         signature: "addScore(playerId, amount)",
+         about: "Adds to a player's score, shown in a leaderboard column (CONFIG.scoreName). Returns the new score.",
+         example: "addScore(attackingPlayer, 1)"
+       }, {
+         name: "getScore",
+         category: "players",
+         signature: "getScore(playerId)",
+         about: "A player's score.",
+         example: 'if (getScore(playerId) >= 10) announce(api.getEntityName(playerId) + " wins!")'
+       }, {
+         name: "resetScores",
+ ... (11 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16131-L16134` → after: `L13325-L13357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13325-L13357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13325-L13357) · [Before (L16131-L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16131-L16134)

```diff
-       key: "rewardEffects",
-       kind: "list",
-       value: '["Speed", "Jump Boost", "Slowness"]',
-       about: 'effects it may give, like "Speed", "Jump Boost", "Invisible", "Slowness" ([] for none)'
+       group: "teams",
+       code: 'const CONFIG = {\n\tteamNames: ["Red", "Blue"], // the teams, in order\n}\n\n// Ready-made teams: joinSmallestTeam(playerId) puts a player in the team with fewest players and returns its name;\n// getTeam(playerId), teamMembers(team) and sameTeam(playerA, playerB). s … [truncated]
+       helpers: [{
+         name: "joinSmallestTeam",
+         category: "teams",
+         signature: "joinSmallestTeam(playerId)",
+         about: "Puts a player in the team with the fewest players (CONFIG.teamNames) and returns the team's name.",
+         example: "const team = joinSmallestTeam(playerId)"
+       }, {
+         name: "setTeam",
+         category: "teams",
+         signature: "setTeam(playerId, team)",
+         about: "Puts a player in the team called team (any name; one in CONFIG.teamNames is matched whatever the capitals), without telling them. null takes them out of their team. Works with getTeam, teamMembers and sameTeam. Returns the team's name.",
+         example: 'setTeam(playerId, "Red")'
+       }, {
+         name: "getTeam",
+ ... (17 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16136-L16159` → after: `L13359-L13367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13359-L13367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13359-L13367) · [Before (L16136-L16159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16136-L16159)

```diff
-       key: "effectSeconds",
-       kind: "number",
-       value: "15",
-       about: "how long an effect lasts, in seconds"
-     }],
-     code: '// Lucky blocks: breaking a lucky block gives a random reward (items, coins, a mob or an effect) and says what it was.\nfunction luckyRewards() {\n\tconst rewards = []\n\tfor (const entry of CONFIG.rewardItems) {\n\t\trewards.push({ kind: "item", name: entry[0], amount … [truncated]
-     changeable: [{
-       name: "giveLuckyReward",
-       about: "what each kind of reward does and what the player is told"
-     }],
-     setup: "Put lucky blocks in your world; for mob rewards, mobs must be allowed in the world settings."
-   }, {
-     name: "jumpPads",
-     kind: "feature",
-     title: "Jump pads and speed pads",
-     category: "parkour",
- ... (8 more removed lines; see GitHub link above)
+       group: "kit",
+       code: '// Ready-made kit: giveKit(playerId, items) empties the player\'s inventory and gives each [item, amount], e.g.\n// giveKit(playerId, [["Diamond Sword", 1], ["Bread", 5]]).\nfunction giveKit(playerId, items) {\n\tapi.clearInventory(playerId)\n\tfor (const entry of it … [truncated]
+       helpers: [{
+         name: "giveKit",
+         category: "players",
+         signature: "giveKit(playerId, items)",
+         about: "Empties a player's inventory, then gives each [item, amount] in items.",
+         example: 'giveKit(playerId, [["Iron Sword", 1], ["Bread", 5]])'
+       }]
```

#### 506. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16161-L16164` → after: `L13369-L13389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13369-L13389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13369-L13389) · [Before (L16161-L16164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16161-L16164)

```diff
-       key: "launchPower",
-       kind: "number",
-       value: "20",
-       about: "how hard a pad launches a player upwards (a normal jump is about 9)"
+       group: "random",
+       code: "// Ready-made random picks: randomInt(min, max) (both included), pickRandom(list) and shuffleList(list), which returns\n// a shuffled copy.\nfunction randomInt(min, max) {\n\treturn min + Math.floor(Math.random() * (max - min + 1))\n}\n\nfunction pickRandom(list) {\n … [truncated]
+       helpers: [{
+         name: "randomInt",
+         category: "world",
+         signature: "randomInt(min, max)",
+         about: "A random whole number from min to max, both included.",
+         example: "const reward = randomInt(1, 10)"
+       }, {
+         name: "pickRandom",
+         category: "world",
+         signature: "pickRandom(list)",
+         about: "One random entry of a list.",
+         example: 'api.giveItem(playerId, pickRandom(["Apple", "Bread", "Diamond"]), 1)'
+       }, {
+         name: "shuffleList",
+ ... (5 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16166-L16169` → after: `L13391-L13405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13391-L13405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13391-L13405) · [Before (L16166-L16169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16166-L16169)

```diff
-       key: "forwardPower",
-       kind: "number",
-       value: "10",
-       about: "how hard a pad pushes a player forwards, the way they face (0: straight up)"
+       group: "teleport",
+       code: "// Ready-made teleports: teleportEveryone(position) sends every player to [x, y, z], and randomSpot(center, radius)\n// gives a random [x, y, z] up to radius blocks from center, to spread players out.\nfunction teleportEveryone(position) {\n\tfor (const playerId of a … [truncated]
+       helpers: [{
+         name: "teleportEveryone",
+         category: "players",
+         signature: "teleportEveryone(position)",
+         about: "Sends every player to [x, y, z].",
+         example: "teleportEveryone([0, 20, 0])"
+       }, {
+         name: "randomSpot",
+         category: "world",
+         signature: "randomSpot(center, radius)",
+         about: "A random [x, y, z] up to radius blocks from center (same y), to spread players or mobs out.",
+         example: "const spot = randomSpot([0, 10, 0], 15); api.setPosition(playerId, spot[0], spot[1], spot[2])"
+       }]
```

#### 508. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16171-L16174` → after: `L13407-L13427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13407-L13427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13407-L13427) · [Before (L16171-L16174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16171-L16174)

```diff
-       key: "speedBlock",
-       kind: "block",
-       value: '"Block of Lapis Lazuli"',
-       about: "standing on this block gives a speed boost"
+       group: "eliminations",
+       code: '// Ready-made eliminations: eliminate(playerId) makes a player a spectator who watches the rest, playersLeft() lists\n// those still in, and bringEveryoneBack() makes everyone a player again for a new round.\n// Each knocked-out player\'s game mode before, to give ba … [truncated]
+       helpers: [{
+         name: "eliminate",
+         category: "rounds",
+         signature: "eliminate(playerId)",
+         about: "Takes a player out of the round: they become a spectator who watches the rest.",
+         example: "eliminate(killedPlayer)"
+       }, {
+         name: "playersLeft",
+         category: "rounds",
+         signature: "playersLeft()",
+         about: "The ids of the players not eliminated.",
+         example: 'if (playersLeft().length === 1) announce(api.getEntityName(playersLeft()[0]) + " wins!")'
+       }, {
+         name: "bringEveryoneBack",
+ ... (5 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16176-L16179` → after: `L13429-L13449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13429-L13449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13429-L13449) · [Before (L16176-L16179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16176-L16179)

```diff
-       key: "speedSeconds",
-       kind: "number",
-       value: "5",
-       about: "how long a speed boost lasts, in seconds"
+       group: "stopwatch",
+       code: '// Ready-made stopwatch: startStopwatch(playerId) starts timing a player, stopStopwatch(playerId) stops it and returns\n// the seconds it ran (null if it wasn\'t running), and formatTime(seconds) writes it like 1:05.3.\nconst stopwatchStarts = {}\n\nfunction startSto … [truncated]
+       helpers: [{
+         name: "startStopwatch",
+         category: "parkour",
+         signature: "startStopwatch(playerId)",
+         about: "Starts timing a player.",
+         example: "startStopwatch(playerId)"
+       }, {
+         name: "stopStopwatch",
+         category: "parkour",
+         signature: "stopStopwatch(playerId)",
+         about: "Stops timing a player and returns the seconds it ran, or null if it wasn't running.",
+         example: "const seconds = stopStopwatch(playerId)"
+       }, {
+         name: "formatTime",
+ ... (5 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16181-L16184` → after: `L13451-L13471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13451-L13471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13451-L13471) · [Before (L16181-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16181-L16184)

```diff
-       key: "speedLevel",
-       kind: "number",
-       value: "2",
-       about: "how strong a speed boost is (1 to 5)"
+       group: "mobs",
+       code: "// Ready-made mobs: spawnMobs(mobType, count, position, spread) spawns mobs around [x, y, z] and returns their ids,\n// mobsAlive() counts those still alive, and removeAllMobs() takes them all away. Mobs must be allowed in the world.\nconst spawnedMobs = []\n\nfuncti … [truncated]
+       helpers: [{
+         name: "spawnMobs",
+         category: "survival",
+         signature: "spawnMobs(mobType, count, position, spread)",
+         about: "Spawns count mobs around [x, y, z], up to spread blocks away, and returns their ids. Mobs must be allowed in the world.",
+         example: 'spawnMobs("Draugr Zombie", 5, [0, 10, 0], 8)'
+       }, {
+         name: "mobsAlive",
+         category: "survival",
+         signature: "mobsAlive()",
+         about: "How many mobs spawned with spawnMobs are still alive.",
+         example: "if (mobsAlive() === 0) startNextWave()"
+       }, {
+         name: "removeAllMobs",
+ ... (5 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16186-L16194` → after: `L13473-L13487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13473-L13487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13473-L13487) · [Before (L16186-L16194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16186-L16194)

```diff
-       key: "cooldownSeconds",
-       kind: "number",
-       value: "1",
-       about: "seconds before the same kind of pad works again for a player"
-     }],
-     code: '// Jump pads: standing on a pad block launches you up, and forwards the way you face. Standing on a speed block\n// makes you run faster for a few seconds. Each pad waits a moment before it works again for the same player.\nconst padLastUsed = {}\n\nfunction onBlockSta … [truncated]
-     changeable: [{
-       name: "launchPlayer",
-       about: "what a jump pad does to a player: how high and which way they fly"
+       group: "boxes",
+       code: "// Ready-made boxes: isInBox(playerId, corner1, corner2) says whether a player is inside the box between two corners\n// [x, y, z], and playersInBox(corner1, corner2) lists who is.\nfunction isInBox(playerId, corner1, corner2) {\n\tconst position = api.getPosition(pl … [truncated]
+       helpers: [{
+         name: "isInBox",
+         category: "world",
+         signature: "isInBox(playerId, corner1, corner2)",
+         about: "Whether a player is inside the box between two corners [x, y, z], e.g. a finish area or a safe zone.",
+         example: 'if (isInBox(playerId, [10, 0, 10], [14, 5, 14])) announce("Someone reached the finish!")'
+       }, {
+         name: "playersInBox",
+         category: "world",
+         signature: "playersInBox(corner1, corner2)",
+         about: "The ids of the players inside the box between two corners.",
+         example: "const onHill = playersInBox([-3, 5, -3], [3, 9, 3])"
+       }]
```

#### 512. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16196-L16212` → after: `L13489-L13504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13489-L13504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13489-L13504) · [Before (L16196-L16212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16196-L16212)

```diff
-       name: "giveSpeedBoost",
-       about: "what a speed block gives a player: the effect, how long, the message"
-     }],
-     setup: "Put pad blocks and speed blocks where players should be launched or sped up."
-   }, {
-     name: "abilities",
-     kind: "feature",
-     title: "Player abilities",
-     category: "players",
-     summary: "Powers every player has from joining and after respawning: double jump, higher jumps, low gravity, speed, more health, no fall damage, always night and flying",
-     keywords: ["abilities", "ability", "powers", "power", "perks", "perk", "super powers", "superpowers", "double jump", "doublejump", "double jumps", "triple jump", "air jump", "moon jump", "moon gravity", "low gravity", "lowgravity", "less gravity", "jump higher", "high jump",  … [truncated]
-     howItPlays: "Every player gets the same abilities when they join, and again after each respawn. doubleJump is how many extra jumps they get in the air. jumpBoost makes jumps higher and speedBoost makes them run faster (1 is normal for both). lowGravity below 1 makes them fall … [truncated]
-     settings: [{
-       key: "doubleJump",
-       kind: "number",
-       value: "1",
- ... (1 more removed lines; see GitHub link above)
+       group: "building",
+       code: '// Ready-made building: fillBox(corner1, corner2, blockName) fills the box between two corners [x, y, z] (use "Air" to\n// clear it), and buildPlatform(center, radius, blockName) lays a square floor around [x, y, z]. Big boxes are filled in\n// parts of 7 x 7 x 7, as … [truncated]
+       uses: ["whenWorldLoaded"],
+       helpers: [{
+         name: "fillBox",
+         category: "building",
+         signature: "fillBox(corner1, corner2, blockName)",
+         about: 'Fills the box between two corners [x, y, z] with a block ("Air" clears it), however big.',
+         example: 'fillBox([0, 0, 0], [20, 0, 20], "Red Wool")'
+       }, {
+         name: "buildPlatform",
+         category: "building",
+         signature: "buildPlatform(center, radius, blockName)",
+         about: "Lays a square floor of a block around [x, y, z], radius blocks out each way.",
+         example: 'buildPlatform([0, 50, 0], 10, "Glass")'
+       }]
```

#### 513. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16214-L16217` → after: `L13506-L13514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13506-L13514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13506-L13514) · [Before (L16214-L16217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16214-L16217)

```diff
-       key: "jumpBoost",
-       kind: "number",
-       value: "1.5",
-       about: "how high players jump: 1 is normal, 1.5 higher, 2 super high"
+       group: "worldReady",
+       code: '// Ready-made world loading: whenWorldLoaded(position, fn) runs fn once the blocks at [x, y, z] have loaded, the first\n// time it can: blocks can\'t be read or built until then (at the start the world may not be loaded yet). The list is\n// a var made on first use,  … [truncated]
+       helpers: [{
+         name: "whenWorldLoaded",
+         category: "building",
+         signature: "whenWorldLoaded(position, fn)",
+         about: "Runs fn once the blocks at [x, y, z] have loaded. Build or read blocks at the start of a game inside it: before then nothing can be built.",
+         example: 'whenWorldLoaded([0, 50, 0], () => buildPlatform([0, 50, 0], 10, "Glass"))'
+       }]
```

#### 514. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16219-L16222` → after: `L13516-L13536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13516-L13536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13516-L13536) · [Before (L16219-L16222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16219-L16222)

```diff
-       key: "speedBoost",
-       kind: "number",
-       value: "1.3",
-       about: "how fast players run: 1 is normal, 2 twice as fast"
+       group: "saved",
+       code: "// Ready-made saved values: getSaved(playerId, key, fallback) reads a number or text kept after the player leaves\n// (fallback if never saved), setSaved(playerId, key, value) keeps one, and addSaved(playerId, key, amount) adds to a\n// saved number and returns the n … [truncated]
+       helpers: [{
+         name: "getSaved",
+         category: "economy",
+         signature: "getSaved(playerId, key, fallback)",
+         about: "A number or text saved for a player, kept after they leave; fallback if nothing was saved.",
+         example: 'const wins = getSaved(playerId, "wins", 0)'
+       }, {
+         name: "setSaved",
+         category: "economy",
+         signature: "setSaved(playerId, key, value)",
+         about: "Saves a number or text for a player, kept after they leave.",
+         example: 'setSaved(playerId, "level", 3)'
+       }, {
+         name: "addSaved",
+ ... (5 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16224-L16227` → after: `L13538-L13546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13538-L13546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13538-L13546) · [Before (L16224-L16227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16224-L16227)

```diff
-       key: "lowGravity",
-       kind: "number",
-       value: "1",
-       about: "how hard gravity pulls: 1 is normal, 0.4 is like the moon (floaty jumps and slow falls)"
+       group: "health",
+       code: '// Ready-made health: healFully(playerId) gives a player full health.\nfunction healFully(playerId) {\n\tapi.setHealth(playerId, api.getClientOption(playerId, "maxHealth"))\n}',
+       helpers: [{
+         name: "healFully",
+         category: "players",
+         signature: "healFully(playerId)",
+         about: "Gives a player full health.",
+         example: "healFully(playerId)"
+       }]
```

#### 516. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16229-L16232` → after: `L13548-L13556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13548-L13556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13548-L13556) · [Before (L16229-L16232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16229-L16232)

```diff
-       key: "maxHealth",
-       kind: "number",
-       value: "100",
-       about: "how much health each player has (100 is normal, 200 is double)"
+       group: "commands",
+       code: '// Ready-made commands: addCommand(name, fn) makes /name a chat command; fn(playerId, args) gets the words typed after\n// it as a list. Commands it doesn\'t know are left to your own playerCommand, then the game\'s own (/spawn), so it\n// returns nothing for them: a … [truncated]
+       helpers: [{
+         name: "addCommand",
+         category: "players",
+         signature: "addCommand(name, fn)",
+         about: "Makes /name a chat command: when a player types it, fn(playerId, args) runs, args being the words typed after it as a list. Several commands can be added, from anywhere, even the top of the file; ones it doesn't know go to your own playerCommand, then the game's o … [truncated]
+         example: 'addCommand("spawn", (playerId, args) => api.setPosition(playerId, 0, 10, 0))'
+       }]
```

#### 517. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16234-L16237` → after: `L13558-L13573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13558-L13573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13558-L13573) · [Before (L16234-L16237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16234-L16237)

```diff
-       key: "noFallDamage",
-       kind: "boolean",
-       value: "false",
-       about: "true: players never take damage from falling"
+       group: "areas",
+       code: '// Ready-made areas: protectArea(corner1, corner2) stops everyone breaking or placing blocks in the box between two\n// corners [x, y, z], and noPvpZone(corner1, corner2) stops players hurting each other in one.\nvar protectedAreas\nvar noPvpAreas\n\nfunction protect … [truncated]
+       uses: ["isInBox"],
+       helpers: [{
+         name: "protectArea",
+         category: "building",
+         signature: "protectArea(corner1, corner2)",
+         about: "Stops every player, those who join later too, breaking or placing blocks in the box between two corners [x, y, z]. Can be called at the top of the file. Returns nothing.",
+         example: "protectArea([-10, 0, -10], [10, 20, 10])"
+       }, {
+         name: "noPvpZone",
+         category: "pvp",
+         signature: "noPvpZone(corner1, corner2)",
+         about: "Makes the box between two corners [x, y, z] a safe zone: a player inside it can't hurt or be hurt by other players. Can be called at the top of the file. Returns nothing.",
+         example: "noPvpZone([-5, 0, -5], [5, 10, 5])"
+       }]
```

#### 518. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16239-L16242` → after: `L13575-L13584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13575-L13584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13575-L13584) · [Before (L16239-L16242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16239-L16242)

```diff
-       key: "alwaysNight",
-       kind: "boolean",
-       value: "false",
-       about: "true: the world is dark and blue like night for every player"
+       group: "decay",
+       code: '// Ready-made disappearing blocks: removeBlockLater(position, seconds, restoreAfterSeconds) turns the block at\n// [x, y, z] into air after some seconds, and puts it back restoreAfterSeconds later (0: never).\nvar blocksToRemove\n\nfunction removeBlockLater(position, … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "removeBlockLater",
+         category: "building",
+         signature: "removeBlockLater(position, seconds, restoreAfterSeconds)",
+         about: "Turns the block at [x, y, z] into air after some seconds, and puts it back restoreAfterSeconds after that (0: never), e.g. floors that fall away under players. Does nothing if that block is already waiting to go, so calling it from onBlockStand every tick is fine. … [truncated]
+         example: "removeBlockLater([x, y, z], 0.5, 5)"
+       }]
```

#### 519. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16244-L16247` → after: `L13586-L13600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13586-L13600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13586-L13600) · [Before (L16244-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16244-L16247)

```diff
-       key: "canFly",
-       kind: "boolean",
-       value: "false",
-       about: "true: every player can fly from the moment they join"
+       group: "abilities",
+       code: '// Ready-made abilities: setAbility(playerId, ability, value) changes how a player moves or how much health they have\n// (doubleJump, maxHealth, speed, jump, fallDamage), and applyBoost(playerId, effect, seconds, level) gives an effect\n// like "Speed" or "Jump Boos … [truncated]
+       helpers: [{
+         name: "setAbility",
+         category: "players",
+         signature: "setAbility(playerId, ability, value)",
+         about: 'Changes a player until they leave. ability is "doubleJump" (true, or how many jumps in the air), "maxHealth" (a number; their health is filled to it), "speed" (1 normal, 2 twice as fast), "jump" (1 normal, 1.5 higher), "fallDamage" (true or false), "gravity" (1 no … [truncated]
+         example: 'setAbility(playerId, "doubleJump", true)'
+       }, {
+         name: "applyBoost",
+         category: "players",
+         signature: "applyBoost(playerId, effect, seconds, level)",
+         about: 'Gives a player an effect for some seconds, shown as an icon: "Speed", "Jump Boost", "Damage", "Damage Reduction", "Health Regen", "Invisible", "Slowness", "Double Jump" and more. level is optional (1 is normal, higher is stronger). Returns nothing.',
+         example: 'applyBoost(playerId, "Speed", 10, 2)'
+       }]
```

#### 520. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16249-L16272` → after: `L13602-L13617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13602-L13617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13602-L13617) · [Before (L16249-L16272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16249-L16272)

```diff
-       key: "flyCommand",
-       kind: "boolean",
-       value: "false",
-       about: "true: a player can type /fly to switch their own flying on or off"
-     }],
-     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
-     changeable: [{
-       name: "giveAbilities",
-       about: "which abilities a player gets and how strong: the setAbility and client option lines"
-     }],
-     setup: "Nothing to build."
-   }, {
-     name: "serverBasics",
-     kind: "feature",
-     title: "Server basics",
-     category: "players",
- ... (8 more removed lines; see GitHub link above)
+       group: "loot",
+       code: '// Ready-made loot chests: fillChest(position, lootTable) empties the chest at [x, y, z] and puts in each [item, min,\n// max] of the table, a random amount from min to max; refillChestsEvery(seconds, positions, lootTable) fills chests\n// now and again every few sec … [truncated]
+       uses: ["repeatEvery"],
+       helpers: [{
+         name: "fillChest",
+         category: "survival",
+         signature: "fillChest(position, lootTable)",
+         about: "Empties the chest at [x, y, z] (placing a Chest there if there is none), then puts in each [item, min, max] of lootTable, a random amount from min to max. Returns true, or false when that part of the world isn't loaded yet: it is then filled once it is.",
+         example: 'fillChest([10, 5, 10], [["Bread", 2, 5], ["Iron Sword", 0, 1], ["Arrow", 5, 15]])'
+       }, {
+         name: "refillChestsEvery",
+         category: "survival",
+         signature: "refillChestsEvery(seconds, positions, lootTable)",
+         about: "Fills every chest in positions (a list of [x, y, z]) with fillChest now, then again every few seconds. Can be called at the top of the file. Returns an id for cancelTimer.",
+         example: 'refillChestsEvery(60, [[10, 5, 10], [-10, 5, -10]], [["Bread", 2, 5], ["Iron Sword", 0, 1]])'
+       }]
```

#### 521. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16274-L16277` → after: `L13619-L13628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13619-L13628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13619-L13628) · [Before (L16274-L16277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16274-L16277)

```diff
-       key: "welcomeMessage",
-       kind: "string",
-       value: '"Welcome to the server! Have fun!"',
-       about: "the message a player gets when they join"
+       group: "votes",
+       code: '// Ready-made votes: startVote(options, seconds, onDone) asks everyone to vote with /vote and a number or name, then\n// tells everyone the winner and runs onDone(winner). A tie is picked at random from the tied options.\nvar currentVote\n\nfunction startVote(options … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "startVote",
+         category: "rounds",
+         signature: "startVote(options, seconds, onDone)",
+         about: "Tells everyone the options and lets them vote for some seconds with /vote and a number or name (a new vote replaces one still running). Then it tells everyone the winner (a tie or no votes picks at random) and runs onDone(winner), winner being the option's text. R … [truncated]
+         example: 'startVote(["Desert", "Snow", "Jungle"], 20, (winner) => announce(winner + " map next!"))'
+       }]
```

#### 522. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16279-L16282` → after: `L13630-L13650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13630-L13650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13630-L13650) · [Before (L16279-L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16279-L16282)

```diff
-       key: "rules",
-       kind: "list",
-       value: '["Be kind to everyone", "No griefing other people\'s builds", "No spamming the chat"]',
-       about: "the rules, one text each, shown when a player joins and with /rules ([] for none)"
+       group: "items",
+       code: '// Ready-made items: whenItemUsed(itemName, fn, cooldownSeconds) runs fn(playerId, x, y, z, targetId) when a player\n// clicks or taps holding that item; x, y, z is the block they aim at (undefined if none) and targetId the player or\n// mob they clicked (null if non … [truncated]
+       helpers: [{
+         name: "whenItemUsed",
+         category: "players",
+         signature: "whenItemUsed(itemName, fn, cooldownSeconds)",
+         about: "Runs fn(playerId, x, y, z, targetId) each time a player clicks or taps while holding that item: x, y, z is the block they aim at (undefined if none), targetId the player or mob they clicked (null if none). cooldownSeconds is optional (0.25 if left out): how long b … [truncated]
+         example: 'whenItemUsed("Gold Bar", (playerId) => api.applyEffect(playerId, "Speed", 5000, { inbuiltLevel: 1 }))'
+       }, {
+         name: "dropItem",
+         category: "world",
+         signature: "dropItem(position, itemName, amount)",
+         about: "Drops amount of an item at [x, y, z] (or at a player, given their id) for players to pick up. Returns the drop's id, or null when the world has too many drops.",
+         example: 'dropItem(api.getPosition(playerId), "Diamond", 3)'
+       }, {
+         name: "itemRain",
+ ... (5 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16284-L16287` → after: `L13652-L13672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13652-L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13652-L13672) · [Before (L16284-L16287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16284-L16287)

```diff
-       key: "spawnPosition",
-       kind: "position",
-       value: "[0, 10, 0]",
-       about: "where /spawn sends players, and the middle of spawn protection"
+       group: "projectiles",
+       code: '// Ready-made projectiles: shootProjectile(playerId, options) shoots a real projectile from a player\'s eyes the way they\n// look; options (each optional) are item (any throwable: "Arrow", "Snowball", "Fireball"...), speed and gravity (1 is\n// normal), damage (what … [truncated]
+       helpers: [{
+         name: "shootProjectile",
+         category: "pvp",
+         signature: "shootProjectile(playerId, options)",
+         about: 'Shoots a real projectile from the player\'s eyes where they look. options (all optional): item (a throwable: "Arrow" (default), "Snowball", "Fireball", "Iceball"...), speed and gravity (1 normal, 2 twice as much, 0 gravity flies straight), damage (what a hit does  … [truncated]
+         example: 'shootProjectile(playerId, { item: "Fireball", speed: 2, damage: 20 })'
+       }, {
+         name: "pullTowards",
+         category: "players",
+         signature: "pullTowards(playerId, position, strength)",
+         about: "Flings a player towards [x, y, z] (or towards another player or mob, given their id), strength being the speed (20 if left out), with no fall damage when they land, e.g. for a grappling hook or a launch pad. Returns nothing.",
+         example: "pullTowards(playerId, [10, 20, 10], 25)"
+       }, {
+         name: "aimedBlock",
+ ... (5 more added lines; see GitHub link above)
```

#### 524. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16289-L16292` → after: `L13674-L13683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13674-L13683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13674-L13683) · [Before (L16289-L16292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16289-L16292)

```diff
-       key: "allowTpa",
-       kind: "boolean",
-       value: "true",
-       about: "true: /tpa <name> asks to teleport to a player, who says yes with /tpaccept"
+       group: "fall",
+       code: "// Ready-made falling: whenFallBelow(y, onFall) calls onFall(playerId) when a player's height drops below y, once: again\n// only after they have been back above y. One timer checks everyone a few times a second, however many whenFallBelow\n// there are. The list is  … [truncated]
+       uses: ["repeatEvery"],
+       helpers: [{
+         name: "whenFallBelow",
+         category: "players",
+         signature: "whenFallBelow(y, onFall)",
+         about: "Runs onFall(playerId) when a player's height drops below y (they fell off the map or into the void): once, and again only after they were back above y, e.g. after you teleported them. Players who join below y count too. It checks a few times a second, so it is che … [truncated]
+         example: "whenFallBelow(0, (playerId) => api.setPosition(playerId, 0, 10, 0))"
+       }]
```

#### 525. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16294-L16297` → after: `L13685-L13694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13685-L13694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13685-L13694) · [Before (L16294-L16297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16294-L16297)

```diff
-       key: "adminCommands",
-       kind: "boolean",
-       value: "true",
-       about: "true: admins get /kick, /tp, /tphere and /announce"
+       group: "enterBox",
+       code: "// Ready-made zones: whenEnterBox(corner1, corner2, onEnter, onLeave) calls onEnter(playerId) when a player comes into\n// the box between two corners, and onLeave(playerId) (if given) when they go out of it. One timer checks everyone a few\n// times a second, howeve … [truncated]
+       uses: ["repeatEvery", "isInBox"],
+       helpers: [{
+         name: "whenEnterBox",
+         category: "world",
+         signature: "whenEnterBox(corner1, corner2, onEnter, onLeave)",
+         about: "Runs onEnter(playerId) when a player comes into the box between two corners, and onLeave(playerId) (optional) when they go out of it: for zones, teleporter pads, AFK zones, shop or safe areas, a finish line. Not called for a player leaving the game. It checks a fe … [truncated]
+         example: "whenEnterBox([10, 0, 10], [12, 3, 12], (playerId) => api.setPosition(playerId, 100, 20, 100))"
+       }]
```

#### 526. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16299-L16302` → after: `L13696-L13704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13696-L13704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13696-L13704) · [Before (L16299-L16302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16299-L16302)

```diff
-       key: "friendsOnly",
-       kind: "list",
-       value: "[]",
-       about: "names allowed in; anyone else is kicked when they join ([]: everyone can join)"
+       group: "findPlayer",
+       code: '// Ready-made findPlayer(nameStart): the id of the player whose name is, or else starts with, the text (capitals don\'t\n// matter, a leading @ is ignored), or null if nobody\'s does. For commands like /tp name.\nfunction findPlayer(nameStart) {\n\tlet wanted = Strin … [truncated]
+       helpers: [{
+         name: "findPlayer",
+         category: "players",
+         signature: "findPlayer(nameStart)",
+         about: "The id of the player whose name is, or else starts with, the text (capitals don't matter, a leading @ is ignored), or null if there is none, so always check for null. For commands like /tp name and /give name.",
+         example: 'addCommand("tp", (playerId, args) => { const friend = findPlayer(args[0]); if (friend) api.setPosition(playerId, ...api.getPosition(friend)) })'
+       }]
```

#### 527. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16304-L16307` → after: `L13706-L13721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13706-L13721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13706-L13721) · [Before (L16304-L16307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16304-L16307)

```diff
-       key: "spawnProtectRadius",
-       kind: "number",
-       value: "10",
-       about: "blocks around spawnPosition that only admins can break or place (0: none)"
+       group: "randomEvents",
+       code: '// Ready-made random events: randomEvents(everySeconds, events) picks one of the events every few seconds (never the one\n// just before) and announces it. An event is { name, start, end, seconds }: start() runs when it begins, end() (if any)\n// when it is over, sec … [truncated]
+       uses: ["repeatEvery", "runLater", "announce"],
+       helpers: [{
+         name: "randomEvents",
+         category: "world",
+         signature: "randomEvents(everySeconds, events)",
+         about: 'Every few seconds picks one of the events (not the one just before), announces "Event: name!" and runs it. events is a list of { name, start, end, seconds }: start() runs when it begins; end() (optional) when it is over; seconds (optional) is how long it lasts, 30 … [truncated]
+         example: 'randomEvents(120, [{ name: "Double coins", seconds: 60, start: () => setCoinMultiplier(2), end: () => setCoinMultiplier(1) }, { name: "Meteor shower", start: () => itemRain(["Diamond"], 20, [0, 10, 0], 10) }, { name: "Low gravity", seconds: 30, start: () => { fo … [truncated]
+       }, {
+         name: "isEventOn",
+         category: "world",
+         signature: "isEventOn(name)",
+         about: "Whether the random event with that name (capitals don't matter) is on now; isEventOn() with no name says whether any is. Use it in your own code, e.g. in onPlayerJoin to give a player who joins during \"Low gravity\" its low gravity. An event that calls setCoinMul … [truncated]
+         example: 'if (isEventOn("Low gravity")) setAbility(playerId, "gravity", true)'
+       }]
```

#### 528. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16309-L16312` → after: `L13723-L13738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13723-L13738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13723-L13738) · [Before (L16309-L16312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16309-L16312)

```diff
-       key: "killFeed",
-       kind: "boolean",
-       value: "false",
-       about: 'true: everyone is told who killed who, e.g. "Alice killed Bob", and when a player dies'
+       group: "leaderboard",
+       code: '// Ready-made leaderboard: showLeaderboard(title, getValue, count) shows the top players on everyone\'s sidebar, best\n// first, and a line for the player themselves if they are further down; getValue(playerId) gives a number. It updates\n// by itself every second, b … [truncated]
+       uses: ["setSidebar", "repeatEvery", "runLater"],
+       helpers: [{
+         name: "showLeaderboard",
+         category: "screen",
+         signature: "showLeaderboard(title, getValue, count)",
+         about: 'Shows the top count players (5 if left out, at most 10) for getValue(playerId), a number, best first, on everyone\'s sidebar under title, with a line "You: #7 ..." for a player further down. It keeps itself up to date every second and sits beside your other setSid … [truncated]
+         example: 'showLeaderboard("Top coins", (playerId) => getCoins(playerId), 5)'
+       }, {
+         name: "hideLeaderboard",
+         category: "screen",
+         signature: "hideLeaderboard(title)",
+         about: "Takes a leaderboard made with showLeaderboard off everyone's sidebar and stops updating it.",
+         example: 'hideLeaderboard("Top coins")'
+       }]
```

#### 529. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16314-L16317` → after: `L13740-L13749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13740-L13749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13740-L13749) · [Before (L16314-L16317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16314-L16317)

```diff
-       key: "pvp",
-       kind: "string",
-       value: '"on"',
-       about: '"on": players can hurt each other; "off": they can\'t, anywhere'
+       group: "selling",
+       code: '// Ready-made selling: sellItems(playerId, prices) takes every one of each item in prices from the player\'s inventory and\n// gives coins for it, returning the coins earned (0 if they had none to sell). prices is { "Wheat": 5 } or [["Wheat", 5]],\n// coins for each  … [truncated]
+       uses: ["addCoins"],
+       helpers: [{
+         name: "sellItems",
+         category: "economy",
+         signature: "sellItems(playerId, prices)",
+         about: 'Takes every one of each item in prices from the player\'s inventory and gives coins (addCoins) for them: prices is { "Wheat": 5, "Carrot": 3 } or [["Wheat", 5]], the coins for each item. Returns the coins earned, 0 if they had nothing to sell, so tell the player.' … [truncated]
+         example: 'const earned = sellItems(playerId, { Wheat: 5, Carrot: 3 }); api.sendMessage(playerId, "Sold for " + earned + " coins")'
+       }]
```

#### 530. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16319-L16322` → after: `L13751-L16046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13751-L16046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13751-L16046) · [Before (L16319-L16322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16319-L16322)

```diff
-       key: "respawnProtectSeconds",
-       kind: "number",
-       value: "0",
-       about: "seconds after respawning that other players can't hurt a player; Bloxd already gives 5, so use more (0: just those 5)"
+       group: "lava",
+       code: '// Ready-made rising lava: risingLava(corner1, corner2, everySeconds, block) fills the box between two corners [x, y, z]\n// one layer at a time from its lowest y, a new layer every few seconds (the first after the first few seconds), with\n// Lava unless another blo … [truncated]
+       uses: ["repeatEvery", "cancelTimer", "fillBox", "whenWorldLoaded"],
+       helpers: [{
+         name: "risingLava",
+         category: "world",
+         signature: "risingLava(corner1, corner2, everySeconds, block)",
+         about: 'Fills the box between two corners [x, y, z] one layer at a time from its lowest y, a new layer every everySeconds (the first one after the first everySeconds), with block ("Lava" if left out): rising lava, a flood. It only fills empty spots, so a parkour or buildi … [truncated]
+         example: "const lava = risingLava([0, 10, 0], [30, 40, 30], 8)"
+       }, {
+         name: "stopLava",
+         category: "world",
+         signature: "stopLava(handle, clear)",
+         about: "Stops a risingLava (the handle it returned). With clear true it also takes away the blocks it placed, and only those, e.g. for the next round. Returns nothing.",
+         example: "stopLava(lava, true)"
+       }]
+ ... (2280 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16324-L16327` → after: `L16048-L16305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16048-L16305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16048-L16305) · [Before (L16324-L16327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16324-L16327)

```diff
-       key: "noHostileMobs",
-       kind: "boolean",
-       value: "false",
-       about: "true: mobs that attack on sight don't spawn by themselves (mobs the code spawns still do)"
+       name: "progression",
+       kind: "feature",
+       title: "XP and levels",
+       category: "players",
+       summary: "Players earn XP (and coins for mobs) for kills, mobs, mining and time played, level up (each level needs more XP) and get a rank like [Pro] before their name in chat; /stats shows level, XP, kills and deaths",
+       keywords: ["xp", "exp", "experience", "level up", "levelup", "leveling", "levelling", "lvl", "progression", "rank", "ranks", "ranked", "rank up", "rankup", "chat tag", "chat tags", "tag in chat", "rank tag", "prefix", "bronze silver gold", "stats", "statistics", "kills and  … [truncated]
+       howItPlays: "Players get XP: xpPerKill for beating a player, xpPerMobKill for a mob (and coinsPerMobKill coins on top), xpPerBlockBroken for each block they break and xpPerMinutePlayed each minute. Level 1 needs levelXpBase XP to level up, and each level after needs levelXp … [truncated]
+       settings: [{
+         key: "xpPerKill",
+         kind: "number",
+         value: "20",
+         about: "XP for beating another player (0: none)"
+       }, {
+         key: "xpPerMobKill",
+         kind: "number",
+         value: "10",
+ ... (242 more added lines; see GitHub link above)
```

#### 532. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16329-L16337` → after: `L16307-L16438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16307-L16438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16307-L16438) · [Before (L16329-L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16329-L16337)

```diff
-       key: "payCommand",
-       kind: "boolean",
-       value: "false",
-       about: "true: /pay <name> <amount> gives some of a player's coins to another player (coins another prefab or addCoins gives; a world without coins says so)"
-     }],
-     code: '// Server basics: a welcome message and the rules when a player joins, /rules, /spawn, /tpa to visit a friend, admin\n// commands (/kick, /tp, /tphere, /announce) for the names in admins, a friends-only list, and spawn protection.\nconst tpaRequests = {}\n// When each  … [truncated]
-     changeable: [{
-       name: "isAdmin",
-       about: "who counts as an admin, e.g. also players with a saved VIP value"
+       name: "kitSelector",
+       kind: "feature",
+       title: "Kit selector",
+       category: "players",
+       summary: "Players pick a kit (Archer, Tank, Mage...) with /kit <name>, /kits lists them, and they get it when they join and each time they respawn, armour put on. Kits can cost coins or need a level to unlock, and a wait between picks can be set",
+       keywords: ["battlegrounds", "kit selector", "kitselector", "kit select", "select kit", "choose kit", "choose a kit", "pick kit", "pick a kit", "kits", "kit", "classes", "class", "clases", "roles", "loadout", "loadouts", "archer", "tank", "mage", "wizard", "warrior", "kit pv … [truncated]
+       howItPlays: "Each kit in kits is a name and its items. /kits lists them; /kit Tank picks one (by name or number). Every player starts with defaultKit and gets their kit when they join and each time they respawn, armour in it put on them, replacing what they had. With change … [truncated]
+       settings: [{
+         key: "kits",
+         kind: "list",
+         names: "item",
+         value: '[["Archer", [["Iron Bow", 1], ["Arrow", 32], ["Stone Sword", 1], ["Bread", 5]]], ["Tank", [["Iron Sword", 1], ["Diamond Chestplate", 1], ["Diamond Leggings", 1], ["Iron Helmet", 1], ["Bread", 5]]], ["Mage", [["Stone Sword", 1], ["Splash Instant Damage Potion", 4], … [truncated]
+         about: 'the kits, each [kit name, [[item, amount], ...]]; armour in a kit is put on. A kit can end with what unlocks it: { cost: 100 } coins to buy it once, { level: 5 } a level to reach (from the XP and levels prefab), or both: ["Tank", [["Iron Sword", 1]], { cost: 100,  … [truncated]
+       }, {
+         key: "defaultKit",
+         kind: "string",
+ ... (116 more added lines; see GitHub link above)
```

#### 533. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16339-L16382` → after: `L16440-L16714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16440-L16714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16440-L16714) · [Before (L16339-L16382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16339-L16382)

```diff
-       name: "adminCommand",
-       about: "the admin commands and what each does: add /heal, /give or /fly"
-     }],
-     setup: "Put your own Bloxd name in admins to get the admin commands, and set spawnPosition to where players should start."
-   }];
-   var mD = aD(55793),
-     kD = aD(55714),
-     TD = aD(55606),
-     vD = aD.n(TD);
- 
-   function nD(DD) {
-     const {
-       file: ED,
-       hasErrors: aD
-     } = (0, kD.l)(`(${DD})`), cD = ED.statements[0];
-     if (aD || 1 !== ED.statements.length || !cD || !vD().isExpressionStatement(cD)) return null;
- ... (28 more removed lines; see GitHub link above)
+       name: "luckyBlocks",
+       kind: "feature",
+       title: "Lucky blocks",
+       category: "world",
+       summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
+       keywords: ["mystery box", "lucky", "lucky block", "lucky blocks", "luckyblock", "luck", "luky", "surprise", "mystery block", "loot", "chance", "gamble", "prize"],
+       howItPlays: "Breaking a luckyBlock gives one random reward, every one equally likely: one of rewardItems, rewardCoins coins, one of rewardMobs appearing on the spot, or one of rewardEffects for effectSeconds. The player is told what they got. The block drops nothing else.",
+       settings: [{
+         key: "luckyBlock",
+         kind: "block",
+         value: '"Lucky Block"',
+         about: "breaking this block gives a random reward"
+       }, {
+         key: "rewardItems",
+         kind: "list",
+         names: "item",
+ ... (259 more added lines; see GitHub link above)
```

#### 534. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16391-L16406` → after: `L16723-L16754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16723-L16754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16723-L16754) · [Before (L16391-L16406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16391-L16406)

```diff
-     }(ED.startsWith("{") ? ED : `{${ED}}`);
-     if (aD) return aD;
-     const cD = [];
-     let mD = null,
-       kD = 0;
-     const TD = ED.startsWith("{") ? ED.replace(/^\{/, "").replace(/\}\s*$/, "") : ED;
-     for (const vD of TD.split("\n")) {
-       var sD, ID, uD, SD;
-       const DD = /\/\//.exec(vD.replace(yD, (DD => " ".repeat(DD.length)))),
-         ED = (DD ? vD.slice(0, DD.index) : vD).trim();
-       if ("" === ED) continue;
-       if (mD && kD > 0) mD[1] += `\n${ED}`;
-       else {
-         const DD = /^["']?([A-Za-z_$][\w$]*)["']?\s*[:=]\s*(.*)$/.exec(ED.replace(/^[-*\u2022]\s*/, ""));
-         if (!DD) continue;
-         mD = [DD[1], DD[2]], cD.push(mD)
+     }
+     const MU = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
+ 
+     function KU(UU) {
+       const pU = UU.trim();
+       if ("" === pU) return [];
+       if (pU.startsWith("{")) try {
+         const UU = JSON.parse(pU);
+         if (UU && "object" === typeof UU && !Array.isArray(UU)) return Object.entries(UU).map((UU => {
+           let [pU, aU] = UU;
+           return [pU, JSON.stringify(aU)]
+         }))
+       } catch {}
+       const aU = nU(pU.startsWith("{") ? pU : `{${pU}}`);
+       if (aU) return aU;
+       const EU = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 535. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16408-L16409` → after: `L16756-L16759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16756-L16759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16756-L16759) · [Before (L16408-L16409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16408-L16409)

```diff
-       const aD = ED.replace(yD, "");
-       kD = Math.max(0, kD + (null !== (sD = null === (ID = aD.match(/[[{(]/g)) || void 0 === ID ? void 0 : ID.length) && void 0 !== sD ? sD : 0) - (null !== (uD = null === (SD = aD.match(/[\]})]/g)) || void 0 === SD ? void 0 : SD.length) && void 0 !== uD ? uD : 0))
+       return EU.map((UU => {
+         let [pU, aU] = UU;
+         return [pU, aU.trim().replace(/[,;]\s*$/, "")]
+       }))
```

#### 536. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16411-L16439` → after: `L16761-L16804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16761-L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16761-L16804) · [Before (L16411-L16439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16411-L16439)

```diff
-     return cD.map((DD => {
-       let [ED, aD] = DD;
-       return [ED, aD.trim().replace(/[,;]\s*$/, "")]
-     }))
-   }
- 
-   function CD(DD, ED, aD) {
-     const cD = "string" === DD.kind || "block" === DD.kind || "item" === DD.kind || "mob" === DD.kind;
-     let mD = nD(ED),
-       kD = ED;
-     var TD;
-     if (mD && sD(mD) || !cD || (TD = ED, kD = JSON.stringify(TD.replace(/^["'`]|["'`]$/g, "")), mD = nD(kD)), !mD || !sD(mD)) return {
-       problem: `${DD.key} must be a plain value like ${DD.value}, not ${ED}`
-     };
-     if ("number" === DD.kind && !ID(mD)) return {
-       problem: `${DD.key} must be a number, like ${DD.value}`
- ... (13 more removed lines; see GitHub link above)
+ 
+     function VU(UU, pU, aU) {
+       const EU = "string" === UU.kind || "block" === UU.kind || "item" === UU.kind || "mob" === UU.kind;
+       let cU = sU(pU),
+         XU = pU;
+       var dU;
+       if (cU && hU(cU) || !EU || (dU = pU, XU = JSON.stringify(dU.replace(/^["'`]|["'`]$/g, "")), cU = sU(XU)), !cU || !hU(cU)) return {
+         problem: `${UU.key} must be a plain value like ${UU.value}, not ${pU}`
+       };
+       if ("number" === UU.kind && !DU(cU)) return {
+         problem: `${UU.key} must be a number, like ${UU.value}`
+       };
+       if ("boolean" === UU.kind && cU.kind !== HU().SyntaxKind.TrueKeyword && cU.kind !== HU().SyntaxKind.FalseKeyword) return {
+         problem: `${UU.key} must be true or false`
+       };
+       if ("position" === UU.kind && !vU(cU) && (cU.kind !== HU().SyntaxKind.NullKeyword || "null" !== UU.value)) return {
+ ... (28 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16465` → after: `L16830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16830) · [Before (L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16465)

```diff
-             TD = kD ? SD.get(null !== (ED = uD(kD.initializer)) && void 0 !== ED ? ED : "") : void 0;
+             dU = XU ? nU.get(null !== (pU = AU(XU.initializer)) && void 0 !== pU ? pU : "") : void 0;
```

#### 538. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16474` → after: `L16839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16839) · [Before (L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16474)

```diff
-         const DD = null !== (FD = uD(vD)) && void 0 !== FD ? FD : "",
+         const UU = null !== (KU = AU(HU)) && void 0 !== KU ? KU : "",
```

#### 539. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16478-L16480` → after: `L16843-L16845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16843-L16845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16843-L16845) · [Before (L16478-L16480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16478-L16480)

```diff
-           const ED = mD.named ? `item: ${JSON.stringify(mD.item)}` : `item: ${JSON.stringify(mD.item)}, name: ${JSON.stringify(DD)}`;
-           ID.unshift(`"${DD}" isn't an item, so it is a ${mD.item}${mD.named?"":` named "${DD}"`}`), sD = `${sD.slice(0,mD.property.getStart()-nD)}${ED}${sD.slice(mD.property.getEnd()-nD)}`
-         } else null === ED ? yD.unshift(`"${DD}"`) : ED !== DD && (ID.unshift(`"${DD}" is "${ED}"`), sD = `${sD.slice(0,vD.getStart()-nD)}${JSON.stringify(ED)}${sD.slice(vD.getEnd()-nD)}`)
+           const pU = cU.named ? `item: ${JSON.stringify(cU.item)}` : `item: ${JSON.stringify(cU.item)}, name: ${JSON.stringify(UU)}`;
+           DU.unshift(`"${UU}" isn't an item, so it is a ${cU.item}${cU.named?"":` named "${UU}"`}`), hU = `${hU.slice(0,cU.property.getStart()-sU)}${pU}${hU.slice(cU.property.getEnd()-sU)}`
+         } else null === pU ? vU.unshift(`"${UU}"`) : pU !== UU && (DU.unshift(`"${UU}" is "${pU}"`), hU = `${hU.slice(0,HU.getStart()-sU)}${JSON.stringify(pU)}${hU.slice(HU.getEnd()-sU)}`)
```

#### 540. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16482-L16485` → after: `L16847-L16849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16847-L16849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16847-L16849) · [Before (L16482-L16485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16482-L16485)

```diff
-       if (yD.length > 0) return {
-         problem: `${yD.join(", ")} ${1===yD.length?"item"===aD?"isn't an":"isn't a":"aren't"} ${aD} name${1===yD.length?"":"s"}, so ${DD.key} kept ${DD.value}`
-       };
-       return {
+       return vU.length > 0 ? {
+         problem: `${vU.join(", ")} ${1===vU.length?"item"===aU?"isn't an":"isn't a":"aren't"} ${aU} name${1===vU.length?"":"s"}, so ${UU.key} kept ${UU.value}`
+       } : {
```

#### 541. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16491-L16505` → after: `L16855-L17358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16855-L17358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16855-L17358) · [Before (L16491-L16505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16491-L16505)

```diff
-     }(DD, mD, DD.names, aD);
-     if (cD) {
-       const ED = uD(mD);
-       if (null === ED) return {
-         problem: `${DD.key} must be text in quotes, like ${DD.value}`
-       };
-       if (("block" === DD.kind || "item" === DD.kind || "mob" === DD.kind) && aD) {
-         const cD = aD(DD.kind, ED);
-         if (null === cD) return {
-           problem: `"${ED}" isn't ${"item"===DD.kind?"an":"a"} ${DD.kind} name, so ${DD.key} kept ${DD.value}`
-         };
-         if (cD !== ED) return {
-           value: JSON.stringify(cD),
-           fixed: `"${ED}" is "${cD}"`
-         }
+     }
+ 
+     function CU(UU, pU, aU) {
+       const EU = new Map,
+         cU = [],
+         XU = [],
+         dU = new Map(UU.settings.map((UU => [UU.key.toLowerCase(), UU])));
+       for (const [HU, sU] of KU(pU)) {
+         const pU = dU.get(HU.toLowerCase());
+         if (!pU) {
+           cU.push(`${UU.name} has no setting ${HU}`);
+           continue
+         }
+         if (/^CONFIG\.\w+$/.test(sU.trim())) continue;
+         const hU = VU(pU, sU, aU);
+         "problem" in hU ? cU.push(hU.problem) : (EU.set(pU.key, hU.value), hU.fixed && XU.push(hU.fixed))
+ ... (488 more added lines; see GitHub link above)
```

#### 542. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16508-L16529` → after: `L17361-L17371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17361-L17371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17361-L17371) · [Before (L16508-L16529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16508-L16529)

```diff
-     return {
-       value: mD.getText()
-     }
-   }
-   const FD = cD,
-     jD = new Map([
-       ["parkour", "parkour, obbies and races to a finish"],
-       ["pvp", "fighting other players: arenas, kills, last one standing"],
-       ["teams", "teams against each other"],
-       ["survival", "surviving mobs, zombies and waves"],
-       ["tag", "tag, infection, hide and seek: one side chases the other"],
-       ["economy", "coins, shops, upgrades and saved progress"],
-       ["rounds", "lobbies, countdowns and rounds that start and end"],
-       ["building", "building and changing blocks"],
-       ["world", "places, areas and random picks in the world"],
-       ["players", "players' items, health, scores and teleports"],
- ... (6 more removed lines; see GitHub link above)
+   },
+   55962: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => HU,
+       f: () => sU,
+       h: () => hU
+     });
+     const EU = 5,
+       cU = 90,
+       XU = /\b(?:game|minigame|tycoon|rpg|simulator|obby|shop|store|upgrades?|levels?|rounds?|teams?|quests?|leaderboards?|lobby|economy|inventory|bosse?s?|waves?|missions?)\b/gi,
+       dU = /,|\band\b|\bthen\b|\bplus\b|\bwith\b|\balso\b/gi;
```

#### 543. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16531-L16535` → after: `L17373-L17379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17373-L17379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17373-L17379) · [Before (L16531-L16535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16531-L16535)

```diff
-   function eD(DD) {
-     var ED;
-     const aD = VD(DD);
-     return null !== (ED = FD.find((DD => VD(DD.name) === aD || VD(DD.title) === aD))) && void 0 !== ED ? ED : null
-   }
+     function HU(UU) {
+       var pU, aU;
+       const EU = UU.trim().split(/\s+/).length,
+         cU = new Set((null !== (pU = UU.match(XU)) && void 0 !== pU ? pU : []).map((UU => UU.toLowerCase().replace(/s$/, "")))).size,
+         HU = (null !== (aU = UU.match(dU)) && void 0 !== aU ? aU : []).length;
+       return cU >= 2 && HU >= 2 || EU >= 30 && HU >= 3
+     }
```

#### 544. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16537-L16540` → after: `L17381-L17384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17381-L17384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17381-L17384) · [Before (L16537-L16540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16537-L16540)

```diff
-   function bD(DD) {
-     var ED;
-     return null !== (ED = mD.d.find((ED => ED.name === DD))) && void 0 !== ED ? ED : null
-   }
+     function sU(UU) {
+       const pU = UU.split(/\n|\|/).map((UU => UU.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((UU => "" !== UU)).slice(0, EU).map((UU => UU.length > cU ? `${UU.slice(0,cU-1).trimEnd()}\u2026` : UU));
+       return pU.length >= 2 ? pU : []
+     }
```

#### 545. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16542-L16549` → after: `L17386-L17429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17386-L17429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17386-L17429) · [Before (L16542-L16549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16542-L16549)

```diff
-   function WD(DD) {
-     let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-     const aD = function(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-       return 0 === DD.length ? "" : `const CONFIG = {\n${DD.map((DD=>{var aD;return`\t${DD.key}: ${null!==(aD=ED.get(DD.key))&&void 0!==aD?aD:DD.value}, // ${DD.about}`})).join("\n")}\n}`
-     }(DD.settings, ED);
-     return `${""===aD?"":`${aD}\n\n`}${DD.code.trim()}\n`
-   }
+     function hU(UU, pU) {
+       const aU = UU.map(((UU, aU) => `${aU+1}. ${UU}${aU<pU?" (built)":""}`)).join("\n");
+       return `Build step ${pU+1} of our plan now: ${UU[pU]}\nThe whole plan:\n${aU}\nBuild only step ${pU+1}, keeping what earlier steps built, so I can try it before the next.`
+     }
+   },
+   55904: (UU, pU, aU) => {
+     aU.d(pU, {
+       A: () => lU,
+       d: () => BU,
+       h: () => PU,
+       j: () => xU,
+       m: () => WU,
+       q: () => VU,
+       t: () => FU,
+       u: () => RU,
+       w: () => rU
+ ... (28 more added lines; see GitHub link above)
```

#### 546. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16551-L16590` → after: `L17431-L17447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17431-L17447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17431-L17447) · [Before (L16551-L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16551-L16590)

```diff
-   function wD(DD) {
-     const ED = [],
-       aD = new Set,
-       cD = DD => {
-         const mD = bD(DD);
-         if (mD && !aD.has(mD.group)) {
-           aD.add(mD.group);
-           for (const DD of null !== (kD = mD.uses) && void 0 !== kD ? kD : []) {
-             var kD;
-             cD(DD)
-           }
-           ED.push(mD)
-         }
-       };
-     for (const mD of DD) cD(mD);
-     return ED
- ... (24 more removed lines; see GitHub link above)
+     function TU(UU, pU, aU) {
+       const XU = UU.some((UU => "fetch_url" === UU.name)),
+         dU = {
+           view_file: `To see another of their files from the list, before you change it:\n${pU("view_file",{path:"shop.js"})}`,
+           view_world_code: `To see World Code, so you can change it yourself:\n${pU("view_world_code",{})}`,
+           view_chunk: `To see the blocks around the player (or give a position "x y z" for another chunk near them):\n${pU("view_chunk",{})}`,
+           view_game_state: `To see where the player is, their health, what they hold and carry, and the players and mobs near them:\n${pU("view_game_state",{})}`,
+           fetch_url: `To read the docs: ${EU.l} lists every docs page with its link. Read it, then the page you need (for a long page, the part that has it):\n${pU("fetch_url",{url:EU.l})}`,
+           get_docs: XU ? `Or, for a name you already know, read its docs in full, or list every api method, callback or client option by name (${sU.h}):\n${pU("get_docs",{name:"setClientOption"})}\n${pU("get_docs",{list:"callbacks"})}` : `To read the full docs of an api method, c … [truncated]
+           find_names: `To find the exact names of blocks, items or mobs:\n${pU("find_names",{words:"gold sword"})}`,
+           view_errors: `To see all the errors their world showed, not only the newest:\n${pU("view_errors",{})}`,
+           list_prefabs: `To see the prefabs for one kind of game, and the ready-made functions for it:\n${pU("list_prefabs",{category:"pvp"})}`,
+           view_prefab: `To see one prefab in full, every setting and the functions to replace to change it, before you use it:\n${pU("view_prefab",{name:"parkour"})}`
+         },
+         HU = UU.flatMap((UU => {
+           const pU = dU[UU.name];
+ ... (1 more added lines; see GitHub link above)
```

#### 547. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16592-L16600` → after: `L17449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17449) · [Before (L16592-L16600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16592-L16600)

```diff
-       let vD = !1;
-       for (const ED of wD(TD)) {
-         const nD = (0, kD.i)(aD, ED.code, {
-           owner: ED.group,
-           chainCallbacks: !0
-         });
-         nD && nD.text !== aD && (aD = nD.text, vD = !0, DD.has(ED.name) || cD.push(...mD.d.filter((DD => DD.group === ED.group && TD.includes(DD.name))).map((DD => DD.name))))
-       }
-       if (!vD) break
+       return 0 === HU.length ? aU ? "\nYou have looked things up as many times as you can: answer now with what you found." : "" : `\nIf you need to see something before you can answer well, look it up first: answer with only look-up calls, no other words and no code, and you are … [truncated]
```

#### 548. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16602-L16604` → after: `L17451-L17537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17451-L17537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17451-L17537) · [Before (L16602-L16604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16602-L16604)

```diff
-     return {
-       text: aD,
-       added: [...new Set(cD)]
+     const fU = `You looked at World Code: its files are below, their paths starting ${XU.i}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${X … [truncated]
+ 
+     function WU(UU, pU, aU, EU) {
+       var cU, dU, sU, hU;
+       let {
+         hasWorldCodeFiles: vU,
+         hasLookedUp: AU,
+         movesToWorldCode: nU,
+         listedPrefabs: KU,
+         guidesToPrefabs: VU,
+         callStyle: bU = (0, HU.t)(aU),
+         fencesCalls: rU = !1,
+         entryPath: WU = "index.js"
+       } = EU;
+       const qU = pU ? XU.d : WU,
+         lU = pU ? `${XU.i}index.js` : qU,
+ ... (71 more added lines; see GitHub link above)
```

#### 549. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16608-L16611` → after: `L17540-L17542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17540-L17542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17540-L17542) · [Before (L16608-L16611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16608-L16611)

```diff
-   function tD(DD, ED, aD, cD) {
-     const mD = eD(ED);
-     return mD ? rD(DD, mD, aD, cD) : {
-       error: `There is no prefab called ${ED}. The prefabs are: ${FD.map((DD=>DD.name)).join(", ")}.`
+     function ZU(UU) {
+       var pU;
+       return null !== (pU = UU.prefabs) && void 0 !== pU ? pU : hU.c
```

#### 550. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16615-L16620` → after: `L17545-L17547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17545-L17547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17545-L17547) · [Before (L16615-L16620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16615-L16620)

```diff
-   function KD(DD, ED) {
-     const aD = [...(0, kD.z)(ED.code)].filter((DD => "CONFIG" !== DD && !(0, kD.h)(DD)));
-     if (0 === aD.length) return DD.includes(ED.code.trim().slice(0, 80));
-     const cD = (0, kD.x)(DD) ? (0, kD.z)(DD) : new Set;
-     return 2 * aD.filter((DD => cD.has(DD))).length >= aD.length
-   }
+     function xU(UU, pU) {
+       return "deepseek" === pU ? (0, HU.d)(!0 === UU.codeBlock) : (0, HU.p)(IU(UU))
+     }
```

#### 551. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16622-L16635` → after: `L17549-L17557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17549-L17557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17549-L17557) · [Before (L16622-L16635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16622-L16635)

```diff
-   function HD(DD) {
-     const ED = /^const CONFIG = \{\n([\s\S]*?)\n\}/m.exec(DD.code);
-     return ED ? ED[1].split("\n").flatMap((DD => {
-       const ED = /^\t(\w+): (.+?), \/\/ (.*)$/.exec(DD);
-       if (!ED) return [];
-       const [, aD, cD, mD] = ED;
-       return [{
-         key: aD,
-         kind: /^-?\d/.test(cD) ? "number" : "true" === cD || "false" === cD ? "boolean" : cD.startsWith("[") ? "list" : "string",
-         value: cD,
-         about: mD
-       }]
-     })) : []
-   }
+     function zU(UU, pU) {
+       var aU, EU;
+       const cU = IU(UU),
+         XU = !0 === cU.canLookUp,
+         dU = (null !== (aU = null === (EU = UU.lookups) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0) > 0,
+         HU = !0 === cU.hasWorldCodeFiles,
+         sU = [cU.hasCode ? "" : "No open file has code, so don't call edit_code_in_place.", cU.hasBigFile ? "" : "Every file is short, so change them with write_file or replace_function, not edit_file.", XU ? "" : dU ? "You have looked things up as many times as you can: answer n … [truncated]
+       return sU.length > 0 ? `\n\nFor this request: ${sU.join(" ")}` : ""
+     }
```

#### 552. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16637-L16681` → after: `L17559-L17673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17559-L17673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17559-L17673) · [Before (L16637-L16681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16637-L16681)

```diff
-   function QD(DD) {
-     const ED = new Set(DD.settings.map((DD => DD.key))),
-       aD = new Map;
-     for (const cD of wD((0, kD.t)(DD.code)))
-       for (const DD of HD(cD)) ED.has(DD.key) || aD.set(DD.key, DD);
-     return [...aD.values()]
-   }
- 
-   function rD(DD, ED, aD, cD) {
-     const mD = QD(ED),
-       TD = function(DD, ED, aD) {
-         const cD = new Map,
-           mD = [],
-           kD = [],
-           TD = new Map(DD.settings.map((DD => [DD.key.toLowerCase(), DD])));
-         for (const [vD, nD] of SD(ED)) {
- ... (29 more removed lines; see GitHub link above)
+     function BU(UU, pU) {
+       var aU, EU, cU, XU, dU, sU;
+       let MU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vU,
+         {
+           docsInTurn: VU = !1,
+           jM: CU = !1
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const rU = "deepseek" === MU.format,
+         TU = Object.values(pU.files).join("\n"),
+         fU = pU.history.slice(-2).map((UU => UU.text)).join("\n"),
+         qU = `${pU.request}\n${fU}\n${pU.errors.join("\n")}`,
+         lU = !0 === pU.looksUpDocs,
+         RU = lU && !0 === pU.canLookUp ? [] : UU.find(qU, TU, AU),
+         FU = UU.matchItemAndBlockNames(qU, nU),
+         BU = !0 === pU.codeBlock,
+         uU = BU ? "myId" : "playerId",
+ ... (99 more added lines; see GitHub link above)
```

#### 553. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16683-L16972` → after: `L17675-L17678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17675-L17678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17675-L17678) · [Before (L16683-L16972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16683-L16972)

```diff
-     const sD = GD(nD.text);
-     return {
-       prefab: ED,
-       text: sD.text,
-       problems: TD.problems,
-       fixed: TD.fixed,
-       chained: nD.chained,
-       helpers: sD.added
-     }
-   }
- 
-   function qD(DD) {
-     return `- ${DD.name}: ${DD.summary}. Settings: ${DD.settings.map((DD=>DD.key)).join(", ")}`
-   }
- 
-   function BD(DD) {
- ... (274 more removed lines; see GitHub link above)
+ 
+     function vU(UU) {
+       const pU = DU[UU ? "codeBlock" : "worldCode"];
+       return XU.k.filter((UU => pU.has(UU.name)))
```

#### 554. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16974-L16975` → after: `L17680-L17682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17680-L17682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17680-L17682) · [Before (L16974-L16975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16974-L16975)

```diff
-     list(DD) {
-       return this.load(DD)
+ 
+     function AU(UU, pU, aU) {
+       return EU.e[UU].formatCall(pU, aU)
```

#### 555. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16977-L16978` → after: `L17684-L17686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17684-L17686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17684-L17686) · [Before (L16977-L16978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16977-L16978)

```diff
-     add(DD, ED) {
-       return this.update(DD, (DD => DD.includes(ED) || DD.length >= mD ? DD : [...DD, ED]))
+ 
+     function nU(UU, pU, aU, cU) {
+       return EU.e[aU].declareTools(UU, pU, cU)
```

#### 556. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16980-L16981` → after: `L17688-L17690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17688-L17690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17688-L17690) · [Before (L16980-L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16980-L16981)

```diff
-     remove(DD, ED) {
-       return this.update(DD, (DD => DD.filter((DD => DD !== ED))))
+ 
+     function MU(UU) {
+       return EU.e[UU].callStyle
```

#### 557. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16983-L17388` → after: `L17692-L17734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17692-L17734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17692-L17734) · [Before (L16983-L17388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L16983-L17388)

```diff
-     async update(DD, ED) {
-       var aD;
-       const cD = this.load(DD).then((async aD => {
-         var cD;
-         if (this.store.update) try {
-           return await this.store.update(this.storeKey(DD), (DD => ED(FD(DD) ? DD.slice(0, mD) : aD)))
-         } catch {}
-         const kD = ED(null !== (cD = await this.read(DD)) && void 0 !== cD ? cD : aD);
-         return await this.store.setItem(this.storeKey(DD), kD).catch((() => !1)), kD
-       }));
-       this.Dy.set(DD, cD);
-       const kD = await cD;
-       return null === (aD = this.signal) || void 0 === aD || aD.post(DD), kD
-     }
-     read(DD) {
-       return this.store.getItem(this.storeKey(DD)).then((DD => FD(DD) ? DD.slice(0, mD) : null)).catch((() => null))
- ... (390 more removed lines; see GitHub link above)
+ 
+     function KU(UU, pU) {
+       return UU.map((UU => EU.e[pU].lookupResult(UU.tool, UU.about, UU.text))).join("\n\n")
+     }
+ 
+     function VU(UU, pU, aU, cU) {
+       return pU.map((pU => EU.e[cU].fileResult(pU, UU[pU], pU === aU))).join("\n\n")
+     }
+ 
+     function bU(UU) {
+       const pU = null === UU.path ? UU.tool : `${UU.tool} ${UU.path}`;
+       var aU;
+       if ("prefab" === UU.reason) return `${pU}: ${null!==(aU=UU.detail)&&void 0!==aU?aU:"the prefab couldn't go in."} Nothing changed.`;
+       if ("missingArgs" === UU.reason) return `${pU}: the call was missing an argument it needs, so nothing changed.`;
+       if ("placeholder" === UU.reason) return "write_file" === UU.tool ? `${pU}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${pU}: the code had a line standing in for code left out ("// ... exi … [truncated]
+       if ("unread" === UU.reason) return `${pU}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==UU.path&&(0,cU.g)(UU.path)?"view_world_code":"view_file"} shows.`;
+ ... (27 more added lines; see GitHub link above)
```

#### 558. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17390-L17392` → after: `L17736-L17738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17736-L17738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17736-L17738) · [Before (L17390-L17392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17390-L17392)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
+       HU = {
+         readOnlyHint: !0,
+         destructiveHint: !1,
```

#### 559. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17395-L17410` → after: `L17741-L17757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17741-L17757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17741-L17757) · [Before (L17395-L17410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17395-L17410)

```diff
-       }
-     }, {
-       name: "edit_file",
-       title: "Change part of a file",
-       description: "Changes one part of a file: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
-           },
-           why: TD,
-           search: {
-             type: "string",
-             description: "Lines to find, copied exactly from the current file"
+       },
+       sU = [{
+         name: "write_file",
+         title: "Write a file",
+         description: "Replaces a file with new code, or makes a new file",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+             },
+             why: dU,
+             content: {
+               type: "string",
+               description: "The whole new file"
+ ... (1 more added lines; see GitHub link above)
```

#### 560. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17412-L17415` → after: `L17759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17759) · [Before (L17412-L17415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17412-L17415)

```diff
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
+           required: ["path", "content"]
```

#### 561. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17417-L17434` → after: `L17761-L17786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17761-L17786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17761-L17786) · [Before (L17417-L17434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17417-L17434)

```diff
-         required: ["path", "search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "replace_function",
-       title: "Replace a function",
-       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "edit_file",
+         title: "Change part of a file",
+         description: "Changes one part of a file: the lines in search become the lines in replace",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+ ... (10 more added lines; see GitHub link above)
```

#### 562. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17436-L17438` → after: `L17788-L17815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17788-L17815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17788-L17815) · [Before (L17436-L17438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17436-L17438)

```diff
-           name: {
-             type: "string",
-             description: "The function's or callback's name, e.g. onPlayerJoin"
+           required: ["path", "search", "replace"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !1,
+           openWorldHint: !1
+         }
+       }, {
+         name: "replace_function",
+         title: "Replace a function",
+         description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+ ... (12 more added lines; see GitHub link above)
```

#### 563. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17440-L17444` → after: `L17817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17817) · [Before (L17440-L17444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17440-L17444)

```diff
-           why: TD,
-           code: {
-             type: "string",
-             description: "The whole new function"
-           }
+           required: ["path", "name", "code"]
```

#### 564. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17446-L17463` → after: `L17819-L17844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17819-L17844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17819-L17844) · [Before (L17446-L17463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17446-L17463)

```diff
-         required: ["path", "name", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "insert_code",
-       title: "Add new code",
-       description: "Adds new code to a file without changing any code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "insert_code",
+         title: "Add new code",
+         description: "Adds new code to a file without changing any code already there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+ ... (10 more added lines; see GitHub link above)
```

#### 565. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17465-L17467` → after: `L17846-L17873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17846-L17873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17846-L17873) · [Before (L17465-L17467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17465-L17467)

```diff
-           after: {
-             type: "string",
-             description: 'Where it goes: "top", "end", or the name of the function to put it after'
+           required: ["path", "after", "code"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !1,
+           openWorldHint: !1
+         }
+       }, {
+         name: "use_prefab",
+         title: "Use a ready-made game",
+         description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             name: {
+ ... (12 more added lines; see GitHub link above)
```

#### 566. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17469-L17473` → after: `L17875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17875) · [Before (L17469-L17473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17469-L17473)

```diff
-           why: TD,
-           code: {
-             type: "string",
-             description: "Only the new code"
-           }
+           required: ["name"]
```

#### 567. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17475-L17492` → after: `L17877-L17893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17877-L17893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17877-L17893) · [Before (L17475-L17492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17475-L17492)

```diff
-         required: ["path", "after", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "add_world_code",
+         title: "Add to World Code",
+         description: "For a code block: the part of the request that needs World Code, which the creator adds there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             code: {
+               type: "string",
+               description: "Only the World Code to add"
+ ... (1 more added lines; see GitHub link above)
```

#### 568. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17494-L17496` → after: `L17895-L17918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17895-L17918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17895-L17918) · [Before (L17494-L17496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17494-L17496)

```diff
-           settings: {
-             type: "string",
-             description: 'The settings to change, one per line as key: value, e.g. finishBlock: "Block of Gold"'
+           required: ["code"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "edit_code_in_place",
+         title: "Change my code now",
+         description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
+         inputSchema: {
+           type: "object",
+           properties: {
+             why: dU,
+ ... (8 more added lines; see GitHub link above)
```

#### 569. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17498-L17500` → after: `L17920-L17956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17920-L17956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17920-L17956) · [Before (L17498-L17500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17498-L17500)

```diff
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
+           required: ["search", "replace"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !1,
+           openWorldHint: !1
+         },
+         _meta: {
+           appliesAtOnce: !0
+         }
+       }, {
+         name: "export_game",
+         title: "Save my game",
+         description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
+         inputSchema: {
+ ... (21 more added lines; see GitHub link above)
```

#### 570. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17502` → after: `L17958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17958) · [Before (L17502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17502)

```diff
-           why: TD
+           required: []
```

#### 571. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17504-L17522` → after: `L17960-L17986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17960-L17986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17960-L17986) · [Before (L17504-L17522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17504-L17522)

```diff
-         required: ["name"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "ask_creator",
+         title: "Ask you a question",
+         description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
+         inputSchema: {
+           type: "object",
+           properties: {
+             question: {
+               type: "string",
+               description: "One short question"
+ ... (11 more added lines; see GitHub link above)
```

#### 572. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17524-L17542` → after: `L17988-L18004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17988-L18004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17988-L18004) · [Before (L17524-L17542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17524-L17542)

```diff
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: TD,
- ... (3 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !0,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "plan",
+         title: "Plan a big request in steps",
+         description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
+         inputSchema: {
+           type: "object",
+           properties: {
+             steps: {
+               type: "string",
+               description: "2 to 5 short steps, one per line, each small enough to build and try on its own"
+ ... (1 more added lines; see GitHub link above)
```

#### 573. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17544-L17547` → after: `L18006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18006) · [Before (L17544-L17547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17544-L17547)

```diff
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
+           required: ["steps"]
```

#### 574. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17549-L17585` → after: `L18008-L18026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18008-L18026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18008-L18026) · [Before (L17549-L17585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17549-L17585)

```diff
-         required: ["search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       },
-       _meta: {
-         appliesAtOnce: !0
-       }
-     }, {
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
- ... (21 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !0,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "remember",
+         title: "Remember something about your game",
+         description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
+         inputSchema: {
+           type: "object",
+           properties: {
+             note: {
+               type: "string",
+               description: "One short sentence about the game, under 120 characters"
+ ... (3 more added lines; see GitHub link above)
```

#### 575. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17587-L17604` → after: `L18028-L18044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18028-L18044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18028-L18044) · [Before (L17587-L17604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17587-L17604)

```diff
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "view_file",
+         title: "Look at a file",
+         description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. shop.js"
+ ... (1 more added lines; see GitHub link above)
```

#### 576. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17606-L17608` → after: `L18046-L18075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18046-L18075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18046-L18075) · [Before (L17606-L17608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17606-L17608)

```diff
-           choices: {
-             type: "string",
-             description: "2 to 4 short answers, one per line"
+           required: ["path"]
+         },
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_world_code",
+         title: "Look at World Code",
+         description: "For a code block: shows every World Code file, so the answer can change World Code itself",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
+         },
+         annotations: HU,
+ ... (14 more added lines; see GitHub link above)
```

#### 577. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17610-L17613` → after: `L18077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18077) · [Before (L17610-L17613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17610-L17613)

```diff
-           allow_other: {
-             type: "string",
-             description: '"true" to let them type their own answer too, "false" if the choices are all there is'
-           }
+           required: []
```

#### 578. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17615-L17633` → after: `L18079-L18090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18079-L18090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18079-L18090) · [Before (L17615-L17633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17615-L17633)

```diff
-         required: ["question", "choices"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_game_state",
+         title: "Look at the game",
+         description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
```

#### 579. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17635-L17653` → after: `L18092-L18108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18092-L18108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18092-L18108) · [Before (L17635-L17653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17635-L17653)

```diff
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "fetch_url",
+         title: "Read a docs page",
+         description: `Reads a page of Bloxd's docs as Markdown. ${EU.l} lists every page with its link; then read the page, or the part of a long page, you need`,
+         inputSchema: {
+           type: "object",
+           properties: {
+             url: {
+               type: "string",
+               description: `${EU.l}, or a page it links to`
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 580. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17655-L17673` → after: `L18110-L18130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18110-L18130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18110-L18130) · [Before (L17655-L17673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17655-L17673)

```diff
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "get_docs",
+         title: "Read the docs",
+         description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
+         inputSchema: {
+           type: "object",
+           properties: {
+             list: {
+               type: "string",
+               description: `${XU}, to list every one of them`
+             },
+             name: {
+ ... (5 more added lines; see GitHub link above)
```

#### 581. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17675-L17704` → after: `L18132-L18148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18132-L18148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18132-L18148) · [Before (L17675-L17704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17675-L17704)

```diff
-         required: ["path"]
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: vD,
- ... (14 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "find_names",
+         title: "Look up block and item names",
+         description: "Finds the exact block, item and mob names that match some words",
+         inputSchema: {
+           type: "object",
+           properties: {
+             words: {
+               type: "string",
+               description: "A few words, e.g. gold sword"
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 582. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17706-L17735` → after: `L18150-L18166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18150-L18166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18150-L18166) · [Before (L17706-L17735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17706-L17735)

```diff
-         required: []
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: vD,
- ... (14 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "list_prefabs",
+         title: "Look at ready-made games",
+         description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             category: {
+               type: "string",
+               description: "The kind of game, e.g. pvp; left out, every prefab"
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 583. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17737-L17752` → after: `L18168-L18182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18168-L18182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18168-L18182) · [Before (L17737-L17752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17737-L17752)

```diff
-         required: ["url"]
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${kD}, to list every one of them`
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_prefab",
+         title: "Look at a ready-made game",
+         description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             name: {
+               type: "string",
+               description: "The prefab's name, e.g. parkour"
+             }
```

#### 584. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17754-L17757` → after: `L18184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18184) · [Before (L17754-L17757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17754-L17757)

```diff
-           name: {
-             type: "string",
-             description: "One exact name to show in full, e.g. setClientOption, onPlayerJoin or RightInfoText"
-           }
+           required: ["name"]
```

#### 585. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17759-L17775` → after: `L18186-L18197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18186-L18197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18186-L18197) · [Before (L17759-L17775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17759-L17775)

```diff
-         required: []
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
- ... (1 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_errors",
+         title: "Look at errors",
+         description: "Shows every error their world showed recently, not only the newest few",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
```

#### 586. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17777-L17781` → after: `L18199-L18240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18199-L18240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18199-L18240) · [Before (L17777-L17781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17777-L17781)

```diff
-         required: ["words"]
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }];
+ 
+     function hU(UU) {
+       return sU.some((pU => pU.name === UU))
+     }
+ 
+     function DU(UU) {
+       var pU;
+       return !0 === (null === (pU = vU(UU)._meta) || void 0 === pU ? void 0 : pU.isLookup)
+     }
+ 
+     function vU(UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 587. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17783-L17799` → after: `L18242-L18285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18242-L18285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18242-L18285) · [Before (L17783-L17799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17783-L17799)

```diff
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
-           }
-         },
-         required: []
-       },
-       annotations: vD,
-       _meta: {
- ... (1 more removed lines; see GitHub link above)
+     }
+ 
+     function sU(UU, pU) {
+       let aU = UU;
+       try {
+         const pU = JSON.parse(UU),
+           EU = pU.error && "object" === typeof pU.error ? pU.error.message : void 0,
+           cU = [pU.error, EU, pU.message].find((UU => "string" === typeof UU));
+         aU = "string" === typeof cU ? cU : UU
+       } catch {}
+       const EU = pU.reduce(((UU, pU) => DU(UU, pU)), aU.replace(/\s+/g, " ").trim()).slice(0, 200);
+       return "" === EU ? void 0 : EU
+     }
+ 
+     function hU(UU) {
+       const pU = [];
+ ... (28 more added lines; see GitHub link above)
```

#### 588. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17801-L17817` → after: `L18287-L18312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18287-L18312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18287-L18312) · [Before (L17801-L17817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17801-L17817)

```diff
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           }
-         },
-         required: ["name"]
-       },
-       annotations: vD,
-       _meta: {
- ... (1 more removed lines; see GitHub link above)
+     }
+     const AU = 16,
+       nU = 48,
+       MU = 240;
+ 
+     function KU(UU, pU) {
+       var aU, EU;
+       const cU = pU.trimStart(),
+         XU = UU.trimStart();
+       if (XU.length >= AU && cU.startsWith(XU.slice(0, MU))) return cU;
+       const dU = null !== (aU = null === (EU = UU.match(/```/g)) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0,
+         HU = PU(UU) !== UU.trim() || dU % 2 === 1 ? nU : AU;
+       for (let sU = Math.min(UU.length, cU.length, 4e3); sU >= HU; sU--)
+         if (UU.endsWith(cU.slice(0, sU))) return UU + cU.slice(sU);
+       return UU + pU
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 589. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17819-L17830` → after: `L18314-L18323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18314-L18323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18314-L18323) · [Before (L17819-L17830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17819-L17830)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: vD,
-       _meta: {
-         isLookup: !0
+     }
+ 
+     function CU(UU) {
+       var pU;
+       const aU = UU.at(-1);
+       if (!aU || null !== (0, dU.k)(aU.name, aU.args) || bU(aU.args)) return;
+       const EU = null === (pU = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(aU.args)) || void 0 === pU ? void 0 : pU[1];
+       return {
+         name: aU.name || "write_file",
+         path: EU
```

#### 590. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17832` → after: `L18325-L18328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18325-L18328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18325-L18328) · [Before (L17832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17832)

```diff
-     }];
+     }
+     const rU = 1e4,
+       TU = 3e5,
+       fU = 16e3;
```

#### 591. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17834-L17976` → after: `L18330-L18367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18330-L18367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18330-L18367) · [Before (L17834-L17976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17834-L17976)

```diff
-   function sD(DD) {
-     return nD.some((ED => ED.name === DD))
-   }
- 
-   function ID(DD) {
-     var ED;
-     return !0 === (null === (ED = uD(DD)._meta) || void 0 === ED ? void 0 : ED.isLookup)
-   }
- 
-   function uD(DD) {
-     const ED = nD.find((ED => ED.name === DD));
-     if (!ED) throw new Error(`No AI Helper tool ${DD}`);
-     return ED
-   }
- }, 55830: (DD, ED, aD) => {
-   aD.d(ED, {
- ... (127 more removed lines; see GitHub link above)
+     function WU(UU) {
+       const pU = UU.headers.get("retry-after");
+       if (!pU) return;
+       const aU = Number(pU);
+       return Number.isFinite(aU) ? 1e3 * aU : Math.max(0, Date.parse(pU) - Date.now()) || void 0
+     }
+ 
+     function qU(UU, pU, aU) {
+       const EU = !("gemini" === UU && 429 === pU) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(aU);
+       return 401 === pU ? "badKey" : 404 !== pU && 400 !== pU || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(aU) ? 402 === pU || (400 === pU || 403 === pU || 429  … [truncated]
+     }
+     async function lU(UU, pU, aU, EU) {
+       if ("custom" !== UU && !(0, XU.i)(pU)) throw new Error(`AI key request to an unknown host for ${UU}`);
+       const cU = await fetch(pU, {
+         ...aU,
+         credentials: "omit",
+ ... (22 more added lines; see GitHub link above)
```

#### 592. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L17987-L18093` → after: `L18378-L18424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18378-L18424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18378-L18424) · [Before (L17987-L18093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L17987-L18093)

```diff
-     }(DD, ED.index)));
-     return cD && cD.index < ED && (ED = cD.index), DD.slice(0, ED).replace(/```[\w-]*\s*$/, "").trim()
-   }
- 
-   function wD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: kD,
-       reasoning: TD,
-       mED: nD,
-       isCutShort: sD,
-       nativeCalls: SD = []
-     } = ED, FD = kD.replace(/<think>[\s\S]*?<\/think>/g, ""), jD = "" === cD ? FD.trim() : function(DD, ED) {
-       var aD, cD;
-       const mD = ED.trimStart(),
- ... (91 more removed lines; see GitHub link above)
+     }
+ 
+     function PU(UU) {
+       let pU = UU.length;
+       const aU = UU.lastIndexOf("<tool_call"); - 1 === aU || UU.includes("</tool_call>", aU) || (pU = aU);
+       const EU = [...UU.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((pU => null === FU(UU, pU.index)));
+       return EU && EU.index < pU && (pU = EU.index), UU.slice(0, pU).replace(/```[\w-]*\s*$/, "").trim()
+     }
+ 
+     function IU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
+         EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+       const {
+         answer: XU,
+         reasoning: dU,
+         lT: sU,
+ ... (31 more added lines; see GitHub link above)
```

#### 593. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18095-L18116` → after: `L18426-L18530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18426-L18530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18426-L18530) · [Before (L18095-L18116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18095-L18116)

```diff
-       gemini: {
-         fast: [{
-           id: "gemini-3.5-flash-lite",
-           name: "Gemini 3.5 Flash-Lite"
-         }, {
-           id: "gemini-3.1-flash-lite",
-           name: "Gemini 3.1 Flash-Lite"
-         }],
-         smart: [{
-           id: "gemini-3.8-flash",
-           name: "Gemini 3.8 Flash"
-         }, {
-           id: "gemini-3.6-flash",
-           name: "Gemini 3.6 Flash"
-         }],
-         smartest: [{
- ... (6 more removed lines; see GitHub link above)
+       cU = {
+         anthropic: {
+           fast: [{
+             id: "claude-haiku-5-5",
+             name: "Claude Haiku 5.5"
+           }, {
+             id: "claude-haiku-4-5",
+             name: "Claude Haiku 4.5"
+           }],
+           smart: [{
+             id: "claude-sonnet-5-5",
+             name: "Claude Sonnet 5.5"
+           }, {
+             id: "claude-sonnet-5",
+             name: "Claude Sonnet 5"
+           }, {
+ ... (89 more added lines; see GitHub link above)
```

#### 594. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18118-L18142` → after: `L18532-L18563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18532-L18563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18532-L18563) · [Before (L18118-L18142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18118-L18142)

```diff
-       openrouter: {
-         fast: [{
-           id: "anthropic/claude-haiku-5.5",
-           name: "Claude Haiku 5.5"
-         }, {
-           id: "anthropic/claude-haiku-4.5",
-           name: "Claude Haiku 4.5"
-         }],
-         smart: [{
-           id: "anthropic/claude-sonnet-5.5",
-           name: "Claude Sonnet 5.5"
-         }, {
-           id: "anthropic/claude-sonnet-5",
-           name: "Claude Sonnet 5"
-         }, {
-           id: "anthropic/claude-sonnet-4.6",
- ... (9 more removed lines; see GitHub link above)
+       XU = 20;
+ 
+     function dU(UU) {
+       return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(UU) ? "mcp" : "simple"
+     }
+ 
+     function HU(UU, pU) {
+       return "custom" !== UU && /claude-|gpt-|gemini-/.test(pU)
+     }
+ 
+     function sU(UU, pU) {
+       if ("custom" === UU) return [];
+       const aU = new Set(pU.map((UU => UU.id))),
+         EU = cU[UU];
+       return Object.keys(EU).flatMap((cU => {
+         const XU = EU[cU].find((UU => aU.has(UU.id)));
+ ... (16 more added lines; see GitHub link above)
```

#### 595. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18144-L18145` → after: `L18565-L18625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18565-L18625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18565-L18625) · [Before (L18144-L18145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18144-L18145)

```diff
-     },
-     kD = 20;
+     }
+ 
+     function DU(UU, pU) {
+       return "custom" !== UU ? sU(UU, pU) : pU.slice(0, XU).map((aU => hU(UU, aU.id, pU)))
+     }
+ 
+     function vU(UU) {
+       var pU;
+       return null !== (pU = UU.find((UU => "smart" === UU.tier))) && void 0 !== pU ? pU : UU[0]
+     }
+   },
+   56086: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU,
+       h: () => sU,
+       i: () => dU,
+ ... (45 more added lines; see GitHub link above)
```

#### 596. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18147-L18149` → after: `L18627-L18629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18627-L18629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18627-L18629) · [Before (L18147-L18149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18147-L18149)

```diff
-   function TD(DD) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(DD) ? "mcp" : "simple"
-   }
+     function dU(UU) {
+       return XU.has(new URL(UU).host)
+     }
```

#### 597. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18151-L18153` → after: `L18631-L18633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18631-L18633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18631-L18633) · [Before (L18151-L18153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18151-L18153)

```diff
-   function vD(DD, ED) {
-     return "custom" !== DD && /claude-|gpt-|gemini-/.test(ED)
-   }
+     function HU(UU) {
+       return UU.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
+     }
```

#### 598. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18155-L18162` → after: `L18635-L18636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18635-L18636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18635-L18636) · [Before (L18155-L18162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18155-L18162)

```diff
-   function nD(DD, ED, aD) {
-     var cD;
-     const mD = aD.find((DD => DD.id === ED));
-     return {
-       id: ED,
-       name: null !== (cD = null === mD || void 0 === mD ? void 0 : mD.name) && void 0 !== cD ? cD : ED,
-       callFormat: TD(ED),
-       nativeTools: vD(DD, ED)
+     function sU(UU) {
+       return UU.startsWith("sk-or-") ? "openrouter" : UU.startsWith("sk-ant-") ? "anthropic" : UU.startsWith("AIza") ? "gemini" : UU.startsWith("sk-") ? "openai" : null
```

#### 599. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18166-L18262` → after: `L18639-L18644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18639-L18644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18639-L18644) · [Before (L18166-L18262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18166-L18262)

```diff
-   function sD(DD, ED) {
-     return "custom" !== DD ? function(DD, ED) {
-       if ("custom" === DD) return [];
-       const aD = new Set(ED.map((DD => DD.id))),
-         cD = mD[DD];
-       return Object.keys(cD).flatMap((mD => {
-         const kD = cD[mD].find((DD => aD.has(DD.id)));
-         return kD ? [{
-           ...nD(DD, kD.id, ED),
-           name: kD.name,
-           tier: mD
-         }] : []
-       }))
-     }(DD, ED) : ED.slice(0, kD).map((aD => nD(DD, aD.id, ED)))
-   }
- 
- ... (81 more removed lines; see GitHub link above)
+     function hU(UU, pU) {
+       var aU, EU;
+       if ("" === UU) return "no key needed";
+       if (UU.length <= 12) return "\u2022\u2022\u2022\u2022";
+       if ("custom" === pU) return `key \u2026${UU.slice(-4)}`;
+       return `${(null!==(aU=null===(EU=/^[a-zA-Z]+-/.exec(UU))||void 0===EU?void 0:EU[0])&&void 0!==aU?aU:UU.slice(0,4)).slice(0,6)}\u2026${UU.slice(-4)}`
```

#### 600. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18264-L18325` → after: `L18646-L18655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18646-L18655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18646-L18655) · [Before (L18264-L18325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18264-L18325)

```diff
-     const aD = "localhost" === ED.hostname || "127.0.0.1" === ED.hostname;
-     return "https:" !== ED.protocol && ("http:" !== ED.protocol || !aD) || ED.username || ED.password || ED.search ? null : `${ED.origin}${ED.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
- 
-   function uD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === DD && ED ? new URL(ED).host : aD ? cD[DD].shortName : cD[DD].name
-   }
- }, 55823: (DD, ED, aD) => {
-   aD.d(ED, {
-     c: () => ND,
-     f: () => CD,
-     i: () => FD,
-     k: () => AD,
-     o: () => MD,
-     q: () => wD
- ... (46 more removed lines; see GitHub link above)
+ 
+     function DU(UU) {
+       let pU;
+       try {
+         pU = new URL(UU.trim())
+       } catch {
+         return null
+       }
+       const aU = "localhost" === pU.hostname || "127.0.0.1" === pU.hostname;
+       return "https:" !== pU.protocol && ("http:" !== pU.protocol || !aU) || pU.username || pU.password || pU.search ? null : `${pU.origin}${pU.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 601. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18327-L18330` → after: `L18657-L18660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18657-L18660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18657-L18660) · [Before (L18327-L18330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18327-L18330)

```diff
-   }
-   class nD {
-     constructor(DD, ED, aD) {
-       this.provider = DD, this.baseUrl = ED, this.key = aD
+ 
+     function vU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       return "custom" === UU && pU ? new URL(pU).host : aU ? EU[UU].shortName : EU[UU].name
```

#### 602. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18332-L18344` → after: `L18662-L18717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18662-L18717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18662-L18717) · [Before (L18332-L18344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18332-L18344)

```diff
-     async check(DD) {
-       return (0, kD.w)(kD.o, DD, (async DD => {
-         var ED;
-         const aD = await (0, kD.r)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, DD);
-         return {
-           models: (null !== (ED = (await aD.json()).data) && void 0 !== ED ? ED : []).map((DD => ({
-             id: DD.id,
-             name: DD.name
-           })))
-         }
-       }))
+   },
+   56068: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => PU,
+       h: () => MU,
+       k: () => KU,
+       l: () => lU,
+       m: () => qU,
+       p: () => fU
+     });
+     var EU = aU(76),
+       cU = aU(56038),
+       XU = aU(56077),
+       dU = aU(56086);
+ 
+     function HU(UU, pU) {
+ ... (40 more added lines; see GitHub link above)
```

#### 603. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18346-L18374` → after: `L18719-L18733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18719-L18733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18719-L18733) · [Before (L18346-L18374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18346-L18374)

```diff
-     async ask(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, kD.w)(kD.m, aD.signal, (async cD => {
-         var TD;
-         const nD = await (0, kD.r)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: DD,
-             messages: ED,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: kD.t,
-             stream: !0,
-             ...vD("openai", aD)
-           })
-         }, cD);
-         let sD = "",
- ... (13 more removed lines; see GitHub link above)
+     class sU {
+       constructor(UU, pU, aU) {
+         this.provider = UU, this.baseUrl = pU, this.key = aU
+       }
+       async check(UU) {
+         return (0, XU.x)(XU.p, UU, (async UU => {
+           var pU;
+           const aU = await (0, XU.r)(this.provider, `${this.baseUrl}/models`, {
+             headers: this.headers()
+           }, UU);
+           return {
+             models: (null !== (pU = (await aU.json()).data) && void 0 !== pU ? pU : []).map((UU => ({
+               id: UU.id,
+               name: UU.name
+             })))
```

#### 604. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18376-L18377` → after: `L18735-L18772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18735-L18772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18735-L18772) · [Before (L18376-L18377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18376-L18377)

```diff
-           uD ||= "content_filter" === (null === bD || void 0 === bD ? void 0 : bD.finish_reason), yD ||= "length" === (null === bD || void 0 === bD ? void 0 : bD.finish_reason), null === (VD = aD.onProgress) || void 0 === VD || VD.call(aD, {
-             model: DD,
+         }))
+       }
+       async ask(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         return (0, XU.x)(XU.m, aU.signal, (async EU => {
+           var dU;
+           const sU = await (0, XU.r)(this.provider, `${this.baseUrl}/chat/completions`, {
+             method: "POST",
+             headers: this.headers(),
+             body: JSON.stringify({
+               model: UU,
+               messages: pU,
+               ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: XU.s,
+               stream: !0,
+               ...HU("openai", aU)
+             })
+ ... (22 more added lines; see GitHub link above)
```

#### 605. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18379-L18395` → after: `L18774-L18779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18774-L18779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18774-L18779) · [Before (L18379-L18395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18379-L18395)

```diff
-             isCalling: SD.length > 0
-           })
-         })), (0, kD.h)(DD, {
-           answer: sD,
-           reasoning: ID,
-           mED: uD,
-           isCutShort: yD,
-           nativeCalls: SD
-         }, aD.callFormat, aD.continueFrom)
-       }))
-     }
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
- ... (1 more removed lines; see GitHub link above)
+             reasoning: DU,
+             lT: vU,
+             isCutShort: AU,
+             nativeCalls: nU
+           }, aU.callFormat, aU.continueFrom)
+         }))
```

#### 606. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18397-L18428` → after: `L18781-L18786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18781-L18786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18781-L18786) · [Before (L18397-L18428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18397-L18428)

```diff
-     }
-   }
-   class sD {
-     constructor(DD) {
-       this.key = DD, this.chat = void 0, this.chat = new nD("openrouter", TD.s.openrouter.baseUrl, DD)
-     }
-     async check(DD) {
-       return await (0, kD.w)(kD.o, DD, (async DD => (0, kD.r)("openrouter", `${TD.s.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, DD))), this.chat.check(DD)
-     }
-     ask(DD, ED, aD) {
-       return this.chat.ask(DD, ED, aD)
-     }
- ... (16 more removed lines; see GitHub link above)
+       headers() {
+         return "" === this.key ? {
+           "Content-Type": "application/json"
+         } : {
+           Authorization: `Bearer ${this.key}`,
+           "Content-Type": "application/json"
```

#### 607. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18430` → after: `L18788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18788) · [Before (L18430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18430)

```diff
-       }))
+       }
```

#### 608. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18432-L18475` → after: `L18790-L18797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18790-L18797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18790-L18797) · [Before (L18432-L18475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18432-L18475)

```diff
-     async ask(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const cD = ED.filter((DD => "system" === DD.role)).map((DD => DD.content)).join("\n\n"),
-         TD = (0, kD.l)(ED).map((DD => ({
-           role: DD.role,
-           content: DD.content
-         })));
-       return (0, kD.w)(kD.m, aD.signal, (async ED => {
-         var nD;
-         const sD = await (0, kD.r)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: DD,
-             max_tokens: kD.t,
-             system: cD,
- ... (28 more removed lines; see GitHub link above)
+     class hU {
+       constructor(UU) {
+         this.key = UU, this.chat = void 0, this.chat = new sU("openrouter", dU.w.openrouter.baseUrl, UU)
+       }
+       async check(UU) {
+         return await (0, XU.x)(XU.p, UU, (async UU => (0, XU.r)("openrouter", `${dU.w.openrouter.baseUrl}/key`, {
+           headers: {
+             Authorization: `Bearer ${this.key}`
```

#### 609. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18477-L18498` → after: `L18799-L18802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18799-L18802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18799-L18802) · [Before (L18477-L18498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18477-L18498)

```diff
-           null === (mD = aD.onProgress) || void 0 === mD || mD.call(aD, {
-             model: DD,
-             answer: ID,
-             isCalling: CD.size > 0
-           })
-         }));
-         const FD = [...CD.values()];
-         return (0, kD.h)(DD, {
-           answer: ID,
-           reasoning: uD,
-           mED: yD,
-           isCutShort: SD,
-           nativeCalls: FD
-         }, aD.callFormat, aD.continueFrom)
-       }))
-     }
- ... (6 more removed lines; see GitHub link above)
+         }, UU))), this.chat.check(UU)
+       }
+       ask(UU, pU, aU) {
+         return this.chat.ask(UU, pU, aU)
```

#### 610. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18501-L18513` → after: `L18805-L18849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18805-L18849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18805-L18849) · [Before (L18501-L18513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18501-L18513)

```diff
-   }
-   class uD {
-     constructor(DD) {
-       this.key = DD, this.baseUrl = TD.s.gemini.baseUrl
-     }
-     async check(DD) {
-       return (0, kD.w)(kD.o, DD, (async DD => {
-         var ED;
-         const aD = await (0, kD.r)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, DD);
-         return {
-           models: (null !== (ED = (await aD.json()).models) && void 0 !== ED ? ED : []).filter((DD => {
+     class DU {
+       constructor(UU) {
+         this.key = UU, this.baseUrl = dU.w.anthropic.baseUrl
+       }
+       async check(UU) {
+         return (0, XU.x)(XU.p, UU, (async UU => {
+           var pU;
+           const aU = await (0, XU.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+             headers: this.headers()
+           }, UU);
+           return {
+             models: (null !== (pU = (await aU.json()).data) && void 0 !== pU ? pU : []).map((UU => ({
+               id: UU.id,
+               name: UU.display_name
+             })))
+           }
+ ... (29 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18515-L18559` → after: `L18851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18851) · [Before (L18515-L18559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18515-L18559)

```diff
-             return null === (ED = null === (aD = DD.supportedGenerationMethods) || void 0 === aD ? void 0 : aD.includes("generateContent")) || void 0 === ED || ED
-           })).map((DD => ({
-             id: DD.name.replace(/^models\//, ""),
-             name: DD.displayName
-           })))
-         }
-       }))
-     }
-     async ask(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const cD = ED.filter((DD => "system" === DD.role)).map((DD => ({
-           text: DD.content
-         }))),
-         TD = (0, kD.l)(ED).map((DD => ({
-           role: "assistant" === DD.role ? "model" : "user",
-           parts: [{
- ... (29 more removed lines; see GitHub link above)
+             const dU = pU;
```

#### 612. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18561-L18563` → after: `L18853-L18856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18853-L18856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18853-L18856) · [Before (L18561-L18563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18561-L18563)

```diff
-             if (DD.functionCall) CD.push({
-               name: null !== (FD = DD.functionCall.name) && void 0 !== FD ? FD : "",
-               args: JSON.stringify(null !== (jD = DD.functionCall.args) && void 0 !== jD ? jD : {})
+             if ("error" === dU.type) throw new XU.d("overloaded_error" === (null === (HU = dU.error) || void 0 === HU ? void 0 : HU.type) || "rate_limit_error" === (null === (sU = dU.error) || void 0 === sU ? void 0 : sU.type) ? "busy" : "failed");
+             if ("content_block_start" === dU.type && "tool_use" === (null === (EU = dU.content_block) || void 0 === EU ? void 0 : EU.type)) MU.set(null !== (hU = dU.index) && void 0 !== hU ? hU : MU.size, {
+               name: null !== (KU = dU.content_block.name) && void 0 !== KU ? KU : "",
+               args: ""
```

#### 613. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18565-L18568` → after: `L18858-L18861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18858-L18861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18858-L18861) · [Before (L18565-L18568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18565-L18568)

```diff
-             else if (DD.thought) {
-               var VD;
-               uD += null !== (VD = DD.text) && void 0 !== VD ? VD : ""
-             } else {
+             else if ("content_block_delta" === dU.type) {
+               var VU, bU, CU, rU, TU, fU;
+               DU += null !== (VU = null === (bU = dU.delta) || void 0 === bU ? void 0 : bU.text) && void 0 !== VU ? VU : "", vU += null !== (CU = null === (rU = dU.delta) || void 0 === rU ? void 0 : rU.thinking) && void 0 !== CU ? CU : "";
+               const UU = MU.get(null !== (TU = dU.index) && void 0 !== TU ? TU : -1);
```

#### 614. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18570` → after: `L18863-L18866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18863-L18866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18863-L18866) · [Before (L18570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18570)

```diff
-               ID += null !== (eD = DD.text) && void 0 !== eD ? eD : ""
+               if (UU && "input_json_delta" === (null === (fU = dU.delta) || void 0 === fU ? void 0 : fU.type)) UU.args += null !== (WU = dU.delta.partial_json) && void 0 !== WU ? WU : ""
+             } else if ("message_delta" === dU.type) {
+               var qU, lU;
+               AU ||= "refusal" === (null === (qU = dU.delta) || void 0 === qU ? void 0 : qU.stop_reason), nU ||= "max_tokens" === (null === (lU = dU.delta) || void 0 === lU ? void 0 : lU.stop_reason)
```

#### 615. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18573-L18574` → after: `L18912-L18969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18912-L18969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18912-L18969) · [Before (L18573-L18574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18573-L18574)

```diff
-           yD ||= void 0 !== (null === (mD = TD.promptFeedback) || void 0 === mD ? void 0 : mD.blockReason) || "SAFETY" === (null === vD || void 0 === vD ? void 0 : vD.finishReason) || "PROHIBITED_CONTENT" === (null === vD || void 0 === vD ? void 0 : vD.finishReason), SD ||= "MAX_ … [truncated]
-             model: DD,
+         }))
+       }
+       async ask(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const EU = pU.filter((UU => "system" === UU.role)).map((UU => ({
+             text: UU.content
+           }))),
+           dU = (0, XU.j)(pU).map((UU => ({
+             role: "assistant" === UU.role ? "model" : "user",
+             parts: [{
+               text: UU.content
+             }]
+           })));
+         return (0, XU.x)(XU.m, aU.signal, (async pU => {
+           var sU;
+           const hU = await (0, XU.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(UU)}:streamGenerateContent?alt=sse`, {
+ ... (42 more added lines; see GitHub link above)
```

#### 616. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18576-L18585` → after: `L18971-L18983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18971-L18983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18971-L18983) · [Before (L18576-L18585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18576-L18585)

```diff
-             isCalling: CD.length > 0
-           })
-         })), (0, kD.h)(DD, {
-           answer: ID,
-           reasoning: uD,
-           mED: yD,
-           isCutShort: SD,
-           nativeCalls: CD
-         }, aD.callFormat, aD.continueFrom)
-       }))
+             reasoning: vU,
+             lT: AU,
+             isCutShort: nU,
+             nativeCalls: MU
+           }, aU.callFormat, aU.continueFrom)
+         }))
+       }
+       headers() {
+         return {
+           "x-goog-api-key": this.key,
+           "Content-Type": "application/json"
+         }
+       }
```

#### 617. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18624-L18634` → after: `L18986-L18998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18986-L18998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L18986-L18998) · [Before (L18624-L18634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18624-L18634)

```diff
-   function eD(DD, ED) {
-     return DD.id === ED.id || "custom" === DD.provider && "custom" === ED.provider && DD.baseUrl === ED.baseUrl
-   }
- 
-   function bD(DD) {
-     if ("custom" !== DD.provider) return !0;
-     try {
-       var ED;
-       return new URL(null !== (ED = DD.baseUrl) && void 0 !== ED ? ED : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function AU(UU, pU, aU) {
+       switch (UU) {
+         case "openrouter":
+           return new hU(pU);
+         case "anthropic":
+           return new DU(pU);
+         case "gemini":
+           return new vU(pU);
+         case "openai":
+           return new sU("openai", dU.w.openai.baseUrl, pU);
+         case "custom":
+           return new sU("custom", null !== aU && void 0 !== aU ? aU : "", pU)
+       }
```

#### 618. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18636` → after: `L19000-L19001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19000-L19001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19000-L19001) · [Before (L18636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18636)

```diff
-   }
+     var nU = aU(56088);
+     const MU = 30;
```

#### 619. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18638-L18646` → after: `L19003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19003) · [Before (L18638-L18646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18638-L18646)

```diff
-   function WD(DD) {
-     try {
-       return "undefined" === typeof window ? null : window[DD]
-     } catch (ED) {
-       return console.warn(`AI Helper: no ${DD}`, ED), null
-     }
-   }
-   const wD = new class {
-     constructor(DD, ED) {
+     function KU(UU) {
```

#### 620. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18648-L18660` → after: `L19005-L19006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19005-L19006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19005-L19006) · [Before (L18648-L18660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18648-L18660)

```diff
-       this.session = DD, this.local = ED, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), () => {
-         this.listeners.delete(DD)
-       });
-       for (const kD of [DD, ED]) null !== kD && void 0 !== kD && kD.getItem(jD) && !this.read(kD) && kD.removeItem(jD);
-       const cD = this.read(DD),
-         mD = this.read(ED);
-       this.state = null !== cD && void 0 !== cD && cD.remember ? null !== mD && void 0 !== mD && mD.remember ? mD : {
-         ...cD,
-         remember: !1
-       } : null !== (aD = null !== cD && void 0 !== cD ? cD : mD) && void 0 !== aD ? aD : VD, this.ownsRemembered = this.state.remember && null !== mD
-     }
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+       let aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return null !== (pU = UU.name) && void 0 !== pU ? pU : (0, dU.j)(UU.provider, UU.baseUrl, aU)
```

#### 621. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18662-L18669` → after: `L19008-L19016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19008-L19016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19008-L19016) · [Before (L18662-L18669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18662-L18669)

```diff
-     activeKey() {
-       const DD = this.state.selected,
-         ED = DD ? this.state.keys.find((ED => ED.id === DD.keyId)) : void 0,
-         aD = null === ED || void 0 === ED ? void 0 : ED.models.find((ED => ED.id === (null === DD || void 0 === DD ? void 0 : DD.modelId)));
-       return ED && aD ? {
-         ...ED,
-         model: aD
-       } : null
+     const VU = "bloxdAiHelperKeys",
+       bU = {
+         keys: [],
+         selected: null,
+         remember: !1
+       };
+ 
+     function CU(UU, pU) {
+       return UU.id === pU.id || "custom" === UU.provider && "custom" === pU.provider && UU.baseUrl === pU.baseUrl
```

#### 622. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18671-L18714` → after: `L19018-L19026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19018-L19026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19018-L19026) · [Before (L18671-L18714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18671-L18714)

```diff
-     addKey(DD, ED, aD) {
-       var cD, mD, kD;
-       const TD = this.state.keys.find((ED => "custom" === ED.provider && ED.baseUrl === DD.baseUrl)),
-         vD = "custom" !== DD.provider ? DD.provider : null !== (cD = null === TD || void 0 === TD ? void 0 : TD.id) && void 0 !== cD ? cD : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         nD = void 0 === ED ? (0, SD.d)(DD.models) : null !== (mD = DD.models.find((DD => DD.id === ED))) && void 0 !== mD ? mD : DD.models[0],
-         sD = this.state.keys.find((DD => DD.id === vD)),
-         ID = {
-           ...DD,
-           id: vD,
-           usedAt: this.nextUsedAt(),
-           ...nD ? {
-             usedModelId: nD.id
-           } : {},
-           ...null !== sD && void 0 !== sD && sD.name && !DD.name ? {
-             name: sD.name
-           } : {}
- ... (28 more removed lines; see GitHub link above)
+ 
+     function rU(UU) {
+       if ("custom" !== UU.provider) return !0;
+       try {
+         var pU;
+         return new URL(null !== (pU = UU.baseUrl) && void 0 !== pU ? pU : "").protocol.startsWith("http")
+       } catch {
+         return !1
+       }
```

#### 623. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18716-L18726` → after: `L19028-L19034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19028-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19028-L19034) · [Before (L18716-L18726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18716-L18726)

```diff
-     select(DD) {
-       const ED = this.nextUsedAt(),
-         aD = null === DD ? this.state.keys : this.state.keys.map((aD => aD.id === DD.keyId ? {
-           ...aD,
-           usedAt: ED,
-           usedModelId: DD.modelId
-         } : aD));
-       this.update({
-         keys: aD,
-         selected: DD
-       })
+ 
+     function TU(UU) {
+       try {
+         return "undefined" === typeof window ? null : window[UU]
+       } catch (pU) {
+         return console.warn(`AI Helper: no ${UU}`, pU), null
+       }
```

#### 624. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18728-L18733` → after: `L19036-L19068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19036-L19068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19036-L19068) · [Before (L18728-L18733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18728-L18733)

```diff
-     refreshModels(DD, ED, aD) {
-       const cD = this.state.keys.find((ED => ED.id === DD));
-       if (!cD || aD && (cD.key !== aD.key || cD.baseUrl !== aD.baseUrl)) return !1;
-       const mD = [...ED.map((DD => {
-           const ED = cD.models.find((ED => ED.id === DD.id));
-           return {
+     const fU = new class {
+       constructor(UU, pU) {
+         var aU;
+         this.session = UU, this.local = pU, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         });
+         for (const XU of [UU, pU]) null !== XU && void 0 !== XU && XU.getItem(VU) && !this.read(XU) && XU.removeItem(VU);
+         const EU = this.read(UU),
+           cU = this.read(pU);
+         this.state = null !== EU && void 0 !== EU && EU.remember ? null !== cU && void 0 !== cU && cU.remember ? cU : {
+           ...EU,
+           remember: !1
+         } : null !== (aU = null !== EU && void 0 !== EU ? EU : cU) && void 0 !== aU ? aU : bU, this.ownsRemembered = this.state.remember && null !== cU
+       }
+       nextUsedAt() {
+         return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+ ... (17 more added lines; see GitHub link above)
```

#### 625. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18735-L18736` → after: `L19070-L19073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19070-L19073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19070-L19073) · [Before (L18735-L18736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18735-L18736)

```diff
-             ...!1 === (null === ED || void 0 === ED ? void 0 : ED.nativeTools) ? {
-               nativeTools: !1
+             id: HU,
+             usedAt: this.nextUsedAt(),
+             ...sU ? {
+               usedModelId: sU.id
```

#### 626. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18738-L18739` → after: `L19075-L19076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19075-L19076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19075-L19076) · [Before (L18738-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18738-L18739)

```diff
-             ...null !== ED && void 0 !== ED && ED.typed ? {
-               typed: !0
+             ...null !== hU && void 0 !== hU && hU.name && !UU.name ? {
+               name: hU.name
```

#### 627. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18741-L18761` → after: `L19078-L19109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19078-L19109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19078-L19109) · [Before (L18741-L18761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18741-L18761)

```diff
-           }
-         })), ...cD.models.filter((DD => DD.typed && !ED.some((ED => ED.id === DD.id))))],
-         kD = this.state.selected,
-         TD = (null === kD || void 0 === kD ? void 0 : kD.keyId) === DD && !mD.some((DD => DD.id === kD.modelId)),
-         vD = (0, SD.d)(mD);
-       return this.update({
-         keys: this.state.keys.map((ED => ED.id === DD ? {
-           ...ED,
-           models: mD
-         } : ED)),
-         selected: TD ? vD ? {
-           keyId: DD,
-           modelId: vD.id
-         } : null : kD
-       }), !0
-     }
- ... (5 more removed lines; see GitHub link above)
+           },
+           vU = this.state.keys.every((UU => UU.id !== HU)),
+           AU = void 0 !== aU && aU !== HU && this.state.keys.some((UU => UU.id === aU)),
+           MU = AU ? this.state.keys.filter((UU => UU.id !== HU)).map((UU => UU.id === aU ? DU : UU)) : vU ? [...this.state.keys, DU] : this.state.keys.map((UU => UU.id === HU ? DU : UU)),
+           KU = sU ? {
+             keyId: HU,
+             modelId: sU.id
+           } : (null === (XU = this.state.selected) || void 0 === XU ? void 0 : XU.keyId) === aU && AU ? null : this.state.selected;
+         return this.update({
+           keys: MU,
+           selected: KU
+         }), HU
+       }
+       renameKey(UU, pU) {
+         const aU = pU.replace(/\s+/g, " ").trim().slice(0, MU);
+         this.update({
+ ... (16 more added lines; see GitHub link above)
```

#### 628. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18763` → after: `L19111-L19112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19111-L19112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19111-L19112) · [Before (L18763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18763)

```diff
-             nativeTools: !1
+             usedAt: pU,
+             usedModelId: UU.modelId
```

#### 629. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18765` → after: `L19114-L19138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19114-L19138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19114-L19138) · [Before (L18765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18765)

```diff
-           return {
+         this.update({
+           keys: aU,
+           selected: UU
+         })
+       }
+       refreshModels(UU, pU, aU) {
+         const EU = this.state.keys.find((pU => pU.id === UU));
+         if (!EU || aU && (EU.key !== aU.key || EU.baseUrl !== aU.baseUrl)) return !1;
+         const cU = [...pU.map((UU => {
+             const pU = EU.models.find((pU => pU.id === UU.id));
+             return {
+               ...UU,
+               ...!1 === (null === pU || void 0 === pU ? void 0 : pU.nativeTools) ? {
+                 nativeTools: !1
+               } : {},
+               ...null !== pU && void 0 !== pU && pU.typed ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 630. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18768-L18789` → after: `L19141-L19148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19141-L19148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19141-L19148) · [Before (L18768-L18789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18768-L18789)

```diff
-           }
-         }))
-       })
-     }
-     removeKey(DD) {
-       var ED;
-       const aD = this.state,
-         cD = aD.keys.findIndex((ED => ED.id === DD)),
-         mD = aD.keys[cD];
-       if (!mD) return () => {};
-       const kD = aD.keys.filter((ED => ED.id !== DD)),
-         TD = (null === (ED = aD.selected) || void 0 === ED ? void 0 : ED.keyId) === DD ? null : aD.selected;
-       return this.update({
-         keys: kD,
-         selected: TD,
-         remember: kD.length > 0 && aD.remember
- ... (6 more removed lines; see GitHub link above)
+           } : pU)),
+           selected: dU ? HU ? {
+             keyId: UU,
+             modelId: HU.id
+           } : null : XU
+         }), !0
+       }
+       stopNativeTools(UU, pU) {
```

#### 631. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18792-L18793` → after: `L19173-L19197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19173-L19197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19173-L19197) · [Before (L18792-L18793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18792-L18793)

```diff
-           selected: TD ? aD.selected : this.state.selected,
-           remember: this.state.remember || aD.remember
+           selected: dU,
+           remember: XU.length > 0 && aU.remember
+         }), () => {
+           var pU;
+           if (this.state.keys.some((UU => CU(UU, cU)))) return;
+           const XU = [...this.state.keys];
+           XU.splice(Math.min(EU, XU.length), 0, cU);
+           const dU = (null === (pU = aU.selected) || void 0 === pU ? void 0 : pU.keyId) === UU && null === this.state.selected;
+           this.update({
+             keys: XU,
+             selected: dU ? aU.selected : this.state.selected,
+             remember: this.state.remember || aU.remember
+           })
+         }
+       }
+       removeAll() {
+ ... (9 more added lines; see GitHub link above)
```

#### 632. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18797-L18807` → after: `L19251-L19272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19251-L19272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19251-L19272) · [Before (L18797-L18807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18797-L18807)

```diff
-     removeAll() {
-       this.update(VD), this.local && null !== this.local.getItem(jD) && (this.local.setItem(jD, JSON.stringify(VD)), this.local.removeItem(jD))
-     }
-     setRemember(DD) {
-       var ED;
-       const aD = DD && !this.ownsRemembered ? this.read(this.local) : null,
-         cD = (null !== (ED = null === aD || void 0 === aD ? void 0 : aD.keys) && void 0 !== ED ? ED : []).filter((DD => this.state.keys.every((ED => !eD(ED, DD)))));
-       this.update({
-         remember: DD,
-         keys: [...cD, ...this.state.keys]
-       })
+ 
+     function qU() {
+       const UU = WU(),
+         pU = fU.activeKey();
+       return {
+         ...UU,
+         active: pU,
+         isSelected: aU => {
+           return (EU = pU ? UU.selected : null) === (cU = aU) || null !== EU && null !== cU && EU.keyId === cU.keyId && EU.modelId === cU.modelId;
+           var EU, cU
+         },
+         select: UU => {
+           fU.select(UU)
+         },
+         removeKey: UU => fU.removeKey(UU),
+         renameKey: (UU, pU) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 633. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18809` → after: `L19274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19274) · [Before (L18809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18809)

```diff
-     otherTabChanged(DD) {
+     async function lU(UU, pU) {
```

#### 634. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18811-L18819` → after: `L19276-L19302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19276-L19302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19276-L19302) · [Before (L18811-L18819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18811-L18819)

```diff
-       if (!this.state.remember) return;
-       const aD = DD ? this.parse(DD) : null;
-       aD ? (this.state = aD, this.ownsRemembered = aD.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (ED = this.session) || void 0 === ED || ED.setItem(jD, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const DD of this.listeners) DD()
+       let {
+         provider: EU,
+         key: cU,
+         baseUrl: dU,
+         modelName: HU
+       } = UU;
+       const sU = null !== (aU = null === HU || void 0 === HU ? void 0 : HU.trim()) && void 0 !== aU ? aU : "";
+       let hU = [];
+       try {
+         hU = (await AU(EU, cU, dU).check(pU)).models
+       } catch (DU) {
+         if (!("custom" === EU && DU instanceof XU.d && ("failed" === DU.problem || "noModel" === DU.problem))) throw DU
+       }
+       if (null !== pU && void 0 !== pU && pU.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+       return "" !== sU ? [{
+         ...(0, nU.e)(EU, sU, hU),
+ ... (11 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18821-L18825` → after: `L19304-L19310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19304-L19310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19304-L19310) · [Before (L18821-L18825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18821-L18825)

```diff
-     update(DD) {
-       var ED;
-       this.state = {
-         ...this.state,
-         ...DD
+     async function PU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const EU = AU(UU.provider, UU.key, UU.baseUrl);
+       let cU = {
+         ...aU,
+         callFormat: UU.model.callFormat,
+         tools: UU.model.nativeTools ? aU.tools : void 0
```

#### 636. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18827-L18830` → after: `L19312-L19327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19312-L19327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19312-L19327) · [Before (L18827-L18830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18827-L18830)

```diff
-       const aD = JSON.stringify(this.state);
-       var cD;
-       if (null === (ED = this.session) || void 0 === ED || ED.setItem(jD, aD), this.state.remember && this.state.keys.length > 0) null === (cD = this.local) || void 0 === cD || cD.setItem(jD, aD), this.ownsRemembered = !0;
-       else if (this.ownsRemembered) {
+       const dU = async () => {
+         try {
+           return await EU.ask(UU.model.id, pU, cU)
+         } catch (aU) {
+           if (!FU(aU, cU)) throw aU;
+           const XU = {
+               ...cU,
+               tools: void 0
+             },
+             dU = await EU.ask(UU.model.id, pU, XU);
+           return fU.stopNativeTools(UU.id, UU.model.id), cU = XU, dU
+         }
+       };
+       try {
+         return await dU()
+       } catch (nU) {
```

#### 637. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18832-L18833` → after: `L19329-L19338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19329-L19338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19329-L19338) · [Before (L18832-L18833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18832-L18833)

```diff
-         if (0 === this.state.keys.length) null === (kD = this.local) || void 0 === kD || kD.setItem(jD, JSON.stringify(VD));
-         null === (mD = this.local) || void 0 === mD || mD.removeItem(jD), this.ownsRemembered = !1
+         if (!((vU = nU) instanceof XU.d && void 0 !== vU.status && "noCredit" !== vU.problem && (429 === vU.status || 408 === vU.status || vU.status >= 500))) throw nU;
+         return await (hU = Math.min(null !== (HU = null !== (sU = nU.retryAfterMs) && void 0 !== sU ? sU : aU.retryWaitMs) && void 0 !== HU ? HU : 3e3, RU), DU = aU.signal, new Promise(((UU, pU) => {
+           if (null !== DU && void 0 !== DU && DU.aborted) return void pU(new DOMException("The AI key request was stopped", "AbortError"));
+           const aU = setTimeout(UU, hU);
+           null === DU || void 0 === DU || DU.addEventListener("abort", (() => {
+             clearTimeout(aU), pU(new DOMException("The AI key request was stopped", "AbortError"))
+           }), {
+             once: !0
+           })
+         }))), dU()
```

#### 638. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18835` → after: `L19340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19340) · [Before (L18835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18835)

```diff
-       this.notify()
+       var hU, DU, vU
```

#### 639. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18837-L18839` → after: `L19342-L19356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19342-L19356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19342-L19356) · [Before (L18837-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18837-L18839)

```diff
-     read(DD) {
-       const ED = null === DD || void 0 === DD ? void 0 : DD.getItem(jD);
-       return ED ? this.parse(ED) : null
+   },
+   10417: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => vU,
+       f: () => dU,
+       j: () => HU
+     });
+     aU(10415);
+     var EU = aU(76),
+       cU = aU(8644),
+       XU = aU(1455);
+     const dU = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+     function HU(UU, pU) {
+       return UU === pU ? UU : `${UU} (${pU})`
```

#### 640. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18841-L18849` → after: `L19358-L19371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19358-L19371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19358-L19371) · [Before (L18841-L18849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18841-L18849)

```diff
-     parse(DD) {
-       try {
-         const ED = {
-           ...VD,
-           ...JSON.parse(DD)
-         };
-         return Array.isArray(ED.keys) && ED.keys.every(bD) ? ED : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (ED) {
-         return console.warn("AI Helper: saved keys couldn't be read", ED instanceof Error ? ED.name : "error"), null
+ 
+     function sU(UU) {
+       const pU = [];
+       let aU = 0;
+       for (const EU of UU.matchAll(dU)) {
+         EU.index > aU && pU.push(UU.slice(aU, EU.index));
+         const [, cU, dU, sU, hU, DU, vU] = EU;
+         void 0 !== cU ? pU.push(HU(cU, dU)) : void 0 !== sU || void 0 !== hU ? pU.push((0, XU.jsx)("strong", {
+           children: null !== sU && void 0 !== sU ? sU : hU
+         }, EU.index)) : void 0 !== DU ? pU.push((0, XU.jsx)("em", {
+           children: DU
+         }, EU.index)) : pU.push((0, XU.jsx)("code", {
+           children: vU
+         }, EU.index)), aU = EU.index + EU[0].length
```

#### 641. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18854-L18971` → after: `L19376-L19382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19376-L19382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19376-L19382) · [Before (L18854-L18971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18854-L18971)

```diff
-   function MD() {
-     const DD = function() {
-         const [DD, ED] = (0, cD.useState)(wD.getState);
-         return (0, cD.useEffect)((() => (ED(wD.getState()), wD.subscribe((() => {
-           ED(wD.getState())
-         })))), []), DD
-       }(),
-       ED = wD.activeKey();
-     return {
-       ...DD,
-       active: ED,
-       isSelected: aD => {
-         return (cD = ED ? DD.selected : null) === (mD = aD) || null !== cD && null !== mD && cD.keyId === mD.keyId && cD.modelId === mD.modelId;
-         var cD, mD
-       },
-       select: DD => {
- ... (102 more removed lines; see GitHub link above)
+     function hU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       const EU = UU.map(((UU, pU) => (0, XU.jsxs)("li", {
+         children: [sU(UU.text), UU.children.length > 0 && hU(UU.children, !1)]
+       }, pU)));
+       return pU ? (0, XU.jsx)("ol", {
+         start: aU,
```

#### 642. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18973` → after: `L19384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19384) · [Before (L18973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18973)

```diff
-       }, cD.index)) : ED.push((0, kD.jsx)("code", {
+       }) : (0, XU.jsx)("ul", {
```

#### 643. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18975-L19025` → after: `L19386-L19412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19386-L19412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19386-L19412) · [Before (L18975-L19025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L18975-L19025)

```diff
-       }, cD.index)), aD = cD.index + cD[0].length
-     }
-     return aD < DD.length && ED.push(DD.slice(aD)), ED
-   }
- 
-   function sD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const cD = DD.map(((DD, ED) => (0, kD.jsxs)("li", {
-       children: [nD(DD.text), DD.children.length > 0 && sD(DD.children, !1)]
-     }, ED)));
-     return ED ? (0, kD.jsx)("ol", {
-       start: aD,
-       children: cD
-     }) : (0, kD.jsx)("ul", {
-       children: cD
-     })
- ... (35 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function DU(UU, pU) {
+       switch (UU.kind) {
+         case "heading":
+           return UU.level <= 2 ? (0, XU.jsx)("h3", {
+             children: sU(UU.text)
+           }, pU) : (0, XU.jsx)("h4", {
+             children: sU(UU.text)
+           }, pU);
+         case "paragraph":
+           return (0, XU.jsx)("p", {
+             children: sU(UU.text)
+           }, pU);
+         case "list":
+ ... (11 more added lines; see GitHub link above)
```

#### 644. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19027-L19030` → after: `L19414-L19427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19414-L19427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19414-L19427) · [Before (L19027-L19030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L19027-L19030)

```diff
-           }), (0, kD.jsx)("tbody", {
-             children: DD.rows.map(((DD, ED) => (0, kD.jsx)("tr", {
-               children: DD.map(((DD, ED) => (0, kD.jsx)("td", {
-                 children: nD(DD)
+           }, pU);
+         case "table":
+           return (0, XU.jsxs)("table", {
+             children: [(0, XU.jsx)("thead", {
+               children: (0, XU.jsx)("tr", {
+                 children: UU.header.map(((UU, pU) => (0, XU.jsx)("th", {
+                   children: sU(UU)
+                 }, pU)))
+               })
+             }), (0, XU.jsx)("tbody", {
+               children: UU.rows.map(((UU, pU) => (0, XU.jsx)("tr", {
+                 children: UU.map(((UU, pU) => (0, XU.jsx)("td", {
+                   children: sU(UU)
+                 }, pU)))
```

#### 645. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19032-L19056` → after: `L19429-L19500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19429-L19500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19429-L19500) · [Before (L19032-L19056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L19032-L19056)

```diff
-             }, ED)))
-           })]
-         }, ED);
-       case "image":
-         return (0, kD.jsx)("p", {
-           children: DD.alt
-         }, ED);
-       case "rule":
-         return (0, kD.jsx)("hr", {}, ED)
-     }
-   }
- 
-   function uD(DD) {
-     let {
-       markdown: ED
-     } = DD, aD = 0;
- ... (9 more removed lines; see GitHub link above)
+             })]
+           }, pU);
+         case "image":
+           return (0, XU.jsx)("p", {
+             children: UU.alt
+           }, pU);
+         case "rule":
+           return (0, XU.jsx)("hr", {}, pU)
+       }
+     }
+ 
+     function vU(UU) {
+       let {
+         markdown: pU
+       } = UU, aU = 0;
+       return (0, XU.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 646. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19058-L19124` → after: `L19502-L19525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19502-L19525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L19502-L19525) · [Before (L19058-L19124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L19058-L19124)

```diff
-   }
- }, 8605: (DD, ED, aD) => {
-   aD.d(ED, {
-     c: () => vD,
-     e: () => mD,
-     f: () => nD,
-     g: () => TD,
-     k: () => kD
-   });
-   var cD = aD(2166);
-   const mD = {
-       name: "ChatGPT",
-       url: "https://chatgpt.com/?hints=search&q="
-     },
-     kD = {
-       name: "Claude",
- ... (51 more removed lines; see GitHub link above)
+   },
+   56057: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => DU,
+       f: () => HU,
+       i: () => cU,
+       j: () => EU,
+       n: () => hU
+     });
+     const EU = 10,
+       cU = 20,
+       XU = 1e5,
+       dU = 12,
+       HU = 4e5,
+       sU = 1e5;
+ 
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (241 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   14056: (DD, ED, aD) => {
+   14196: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L8-L10)

```diff
-     var cD = aD(1583),
-       mD = aD(1394),
-       kD = aD(1399),
+     var EU = aU(1651),
+       cU = aU(1420),
+       XU = aU(1423),
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L12-L22) · [Before (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L12-L22)

```diff
-       vD = aD(70),
-       nD = aD(2062),
-       sD = aD(5801),
-       ID = aD(1522),
-       uD = aD(3407),
-       yD = aD(2025),
-       SD = aD(3401),
-       CD = aD(5418),
-       FD = aD(5867),
-       jD = aD(1454),
-       VD = aD(1435);
+       HU = aU(76),
+       sU = aU(2056),
+       hU = aU(5915),
+       DU = aU(1609),
+       vU = aU(3455),
+       AU = aU(2027),
+       nU = aU(3450),
+       MU = aU(5548),
+       KU = aU(5980),
+       VU = aU(1482),
+       bU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L35-L107` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L35) · [Before (L35-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L35-L107)

```diff
-       } = (0, ID.H)(), AD = mD.g[aD], [PD, ND] = (0, vD.useState)((() => Date.now() >= AD.endsAt.getTime())), [GD, tD] = (0, vD.useState)("overall"), KD = function(DD, ED) {
-         const {
-           userContext: aD,
-           isUserContextUpdating: cD
-         } = (0, jD.d)(), mD = `${DD}:${ED}`, [kD, TD] = (0, vD.useState)({
-           requestKey: mD,
-           leaderboard: {
-             status: "loading"
-           }
-         });
-         return (0, vD.useEffect)((() => {
-           if (cD) return;
-           let kD, vD = !1;
-           const sD = async () => {
-             if ("visible" === document.visibilityState) try {
-               const cD = await nD.b.getGameEventLeaderboard(aD, {
- ... (57 more removed lines; see GitHub link above)
+       } = (0, DU.J)(), CU = cU.g[aU], [rU, TU] = (0, HU.useState)((() => Date.now() >= CU.endsAt.getTime())), [RU, FU] = (0, HU.useState)("overall"), PU = qU(aU, RU), IU = lU("loaded" === PU.status ? PU.leaderboard : null), ZU = WU(PU), xU = vU.e[`profileEffect_${CU.prizePack}`], … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L110` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L38) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L110)

```diff
-         JD = null !== (ED = null === BD || void 0 === BD ? void 0 : BD.entries) && void 0 !== ED ? ED : null,
+         uU = null !== (pU = null === BU || void 0 === BU ? void 0 : BU.entries) && void 0 !== pU ? pU : null,
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L116` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L44) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L116)

```diff
-         children: (0, VD.jsxs)(cD.c, {
+         children: (0, bU.jsxs)(EU.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L131` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L59) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L131)

```diff
-                 children: [MD("gameEvents:endsIn"), (0, VD.jsx)(CD.c, {
+                 children: [VU("gameEvents:endsIn"), (0, bU.jsx)(MU.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L177` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L105) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L177)

```diff
-               }), (0, VD.jsx)(FD.c, {
+               }), (0, bU.jsx)(KU.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L179` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L107) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L179)

```diff
-                 options: mD.e.map((DD => ({
+                 options: cU.d.map((UU => ({
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L181` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L109) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L181)

```diff
-                   label: MD(`gameEvents:${DD}Scope`)
+                   label: VU(`gameEvents:${UU}Scope`)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L209` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L137) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L209)

```diff
-                     children: (0, VD.jsx)(SD.c, {
+                     children: (0, bU.jsx)(nU.g, {
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L252` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L180) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L252)

```diff
-       } = (0, ID.H)(), mD = null !== aD && ED.prizeGoals.some(((DD, ED) => aD[ED] >= DD.target));
+       } = (0, DU.J)(), cU = null !== aU && pU.prizeGoals.some(((UU, pU) => aU[pU] >= UU.target));
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L279` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L207) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L279)

```diff
-                       width: (null !== mD && void 0 !== mD ? mD : 0) / DD.target * 100 + "%"
+                       width: (null !== cU && void 0 !== cU ? cU : 0) / UU.target * 100 + "%"
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L293` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L299) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L293)

```diff
-   14054: (DD, ED, aD) => {
+   14194: (UU, pU, aU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L297-L308` → after: `L303-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L303-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L303-L314) · [Before (L297-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L297-L308)

```diff
-     var cD = aD(1583),
-       mD = aD(442),
-       kD = aD(6015),
-       TD = aD(5988),
-       vD = aD(6037),
-       nD = aD(7240),
-       sD = aD(1522),
-       ID = aD(44),
-       uD = aD(2478),
-       yD = aD(1883),
-       SD = aD(2012),
-       CD = aD(1399),
+     var EU = aU(1651),
+       cU = aU(467),
+       XU = aU(6115),
+       dU = aU(6086),
+       HU = aU(6123),
+       sU = aU(7324),
+       hU = aU(1609),
+       DU = aU(43),
+       vU = aU(2485),
+       AU = aU(1906),
+       nU = aU(2018),
+       MU = aU(1423),
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L310-L323` → after: `L316-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L316-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L316-L329) · [Before (L310-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L310-L323)

```diff
-       jD = aD(2361),
-       VD = aD(70),
-       eD = aD(85),
-       bD = aD(3274),
-       WD = aD(120),
-       wD = aD(2203),
-       MD = aD(1454),
-       AD = aD(6790),
-       PD = aD(7739),
-       ND = aD(5418),
-       GD = aD(2729),
-       tD = aD(7216),
-       KD = aD(14056),
-       HD = aD(2116),
+       VU = aU(2370),
+       bU = aU(76),
+       CU = aU(89),
+       rU = aU(3328),
+       TU = aU(118),
+       fU = aU(2195),
+       WU = aU(1482),
+       qU = aU(6925),
+       lU = aU(7844),
+       RU = aU(5548),
+       FU = aU(2716),
+       PU = aU(7304),
+       IU = aU(14196),
+       ZU = aU(2105),
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L325-L329` → after: `L331-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L331-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L331-L335) · [Before (L325-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L325-L329)

```diff
-       rD = aD(1380),
-       qD = aD(1178),
-       BD = aD(1283),
-       JD = aD(7207),
-       RD = aD(1435);
+       zU = aU(1409),
+       BU = aU(1203),
+       uU = aU(1304),
+       YU = aU(7295),
+       NU = aU(1455);
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L340` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L346) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L340)

```diff
-           return Promise.all([(0, QD.m)(aD), (0, qD.d)()]).then((ED => {
+           return Promise.all([(0, xU.j)(aU), (0, BU.f)()]).then((pU => {
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L344` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L350) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L344)

```diff
-             console.error(`Failed to load the page copy for ${aD.name}`, DD)
+             console.error(`Failed to load the page copy for ${aU.name}`, UU)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L349-L350` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L355-L356) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L349-L350)

```diff
-       const kD = (0, QD.i)(cD),
-         TD = new Set((0, rD.c)((0, BD.i)()).map((DD => (0, HD.w)(DD)))),
+       const XU = (0, xU.h)(EU),
+         dU = new Set((0, zU.e)((0, uU.q)()).map((UU => (0, ZU.w)(UU)))),
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L413` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L419) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L413)

```diff
-                 children: (0, RD.jsx)(JD.e, {
+                 children: (0, NU.jsx)(YU.d, {
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L495` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L501) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L495)

```diff
-         const TD = null !== (aD = DD[kD].divisions) && void 0 !== aD ? aD : 1,
+         const dU = null !== (aU = UU[XU].divisions) && void 0 !== aU ? aU : 1,
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L497` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L503) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L497)

```diff
-           nD = null !== (cD = null === (mD = DD[kD + 1]) || void 0 === mD ? void 0 : mD.mmr) && void 0 !== cD ? cD : 1 / 0;
+           sU = null !== (EU = null === (cU = UU[XU + 1]) || void 0 === cU ? void 0 : cU.mmr) && void 0 !== EU ? EU : 1 / 0;
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L499` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L505) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L499)

```diff
-           name: 1 === TD ? DD[kD].name : `${DD[kD].name} ${xD[aD]}`,
+           name: 1 === dU ? UU[XU].name : `${UU[XU].name} ${iU[aU]}`,
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L503-L504` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L509-L510) · [Before (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L503-L504)

```diff
-           min: 1 === TD ? vD : Math.round(vD + (nD - vD) * aD / TD),
-           max: 1 === TD ? nD : Math.round(vD + (nD - vD) * (aD + 1) / TD)
+           min: 1 === dU ? HU : Math.round(HU + (sU - HU) * aU / dU),
+           max: 1 === dU ? sU : Math.round(HU + (sU - HU) * (aU + 1) / dU)
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L537` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L543) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L537)

```diff
-           divisions: aD.length > 1 ? aD : []
+           divisions: aU.length > 1 ? aU : []
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L541` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L547) · [Before (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L541)

```diff
-     var fD = aD(148);
+     var QU = aU(153);
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L545-L559` → after: `L551-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L551-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L551-L581) · [Before (L545-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L545-L559)

```diff
-     var YD = aD(1530),
-       UD = aD(1456);
-     var pD = aD(1911),
-       gD = aD(10894),
-       ZD = aD(14060),
-       OD = aD(8025),
-       dD = aD(8046),
-       DE = aD(8052),
-       EE = aD(14063),
-       aE = aD(14072),
-       cE = aD(14074),
-       mE = aD(10236),
-       kE = aD(10243),
-       TE = aD(10250),
-       vE = aD(14076);
+ 
+     function yU(UU) {
+       return JU.includes(UU)
+     }
+     var kU = aU(1577),
+       oU = aU(1484);
+     async function gU(UU, pU) {
+       try {
+         const aU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${kU.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+           variation: pU
+         }, {
+           retries: 1
+         }, UU.getMetricsCookies());
+         return Array.isArray(null === aU || void 0 === aU ? void 0 : aU.standings) ? aU.standings : null
+       } catch (aU) {
+         return console.error("Failed to fetch ranked standing:", aU), null
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L561` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L583) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L561)

```diff
-         "Wood Sword": aD(14084),
+         "Wood Sword": aU(14234),
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L612-L622` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L646) · [Before (L612-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L612-L622)

```diff
-         return function(DD) {
-           let ED = yE.get(DD);
-           return void 0 === ED && (ED = (0, ZD.e)().then((ED => {
-             let {
-               drawBlockIcon: aD
-             } = ED;
-             return aD(DD, IE, uE, (() => sE[DD]))
-           })).then((DD => DD.toDataURL())), yE.set(DD, ED), ED.catch((() => {
-             yE.delete(DD)
-           }))), ED
-         }(ED).then((ED => {
+         return Kp(pU).then((pU => {
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L625` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L649) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L625)

```diff
-           console.error(`Failed to draw the ranked tier icon ${ED}`, aD), DD && kD(!0)
+           console.error(`Failed to draw the ranked tier icon ${pU}`, aU), UU && XU(!0)
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L630` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L654) · [Before (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L630)

```diff
-         url: null !== aD && void 0 !== aD ? aD : mD ? sE[ED].left : void 0,
+         url: null !== aU && void 0 !== aU ? aU : cU ? vp[pU].left : void 0,
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L645` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L669) · [Before (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L645)

```diff
-           backgroundImage: `url("${ED}")`
+           backgroundImage: `url("${pU}")`
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L662` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L686) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L662)

```diff
-           color: (0, gD.i)(aD)
+           color: (0, wU.e)(aU)
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L667-L668` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L691-L692) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L667-L668)

```diff
-     var eE = aD(1870),
-       bE = aD(1642);
+     var fp = aU(1897),
+       Wp = aU(1702);
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L675` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L699) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L675)

```diff
-       return aD === 1 / 0 ? `${ED}+` : `${ED}\u2013${aD-1}`
+       return aU === 1 / 0 ? `${pU}+` : `${pU}\u2013${aU-1}`
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L681` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L705) · [Before (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L681)

```diff
-       } = (0, sD.H)();
+       } = (0, hU.J)();
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L683` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L707) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L683)

```diff
-         children: [(0, RD.jsx)(bE.e, {
+         children: [(0, NU.jsx)(Wp.c, {
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L750` → after: `L774-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L774-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L774-L783) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L750)

```diff
-       return `rankedStandingLines:${DD}`
+       return `rankedStandingLines:${UU}`
+     }
+ 
+     function Zp(UU) {
+       try {
+         const pU = Number(localStorage.getItem(Ip(UU)));
+         return Number.isInteger(pU) && pU >= 0 && pU <= 2 ? pU : 0
+       } catch {
+         return 0
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L766` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L804) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L766)

```diff
-       } = (0, sD.H)(), mD = PE.find((DD => {
+       } = (0, hU.J)(), cU = Pp.find((UU => {
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L774` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L812) · [Before (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L774)

```diff
-         children: [(0, RD.jsx)(pD.e, {
+         children: [(0, NU.jsx)(mU.d, {
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L789` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L827) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L789)

```diff
-           children: null !== (ED = aD.mmr) && void 0 !== ED ? ED : `${Math.min(aD.gamesPlayed,oD)}/${oD}`
+           children: null !== (pU = aU.mmr) && void 0 !== pU ? pU : `${Math.min(aU.gamesPlayed,GU)}/${GU}`
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L800` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L838) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L800)

```diff
-       } = (0, sD.H)(), {
+       } = (0, hU.J)(), {
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L803-L805` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L841) · [Before (L803-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L803-L805)

```diff
-       } = (0, MD.d)(), kD = (0, fD.Ab)(ED), TD = (0, fD.Gb)(ED) === lD && function(DD) {
-         return hD.includes(DD)
-       }(kD), [vD, nD] = (0, VD.useState)(null), ID = `${cD.getPlayerName()}|${ED}`;
+       } = (0, WU.d)(), XU = (0, QU.Gb)(pU), dU = (0, QU.Mb)(pU) === tU && yU(XU), [HU, sU] = (0, bU.useState)(null), DU = `${EU.getPlayerName()}|${pU}`;
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L808-L819` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L844) · [Before (L808-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L808-L819)

```diff
-         return TD && !mD && async function(DD, ED) {
-           try {
-             const aD = await (0, UD.postJsonWithMetricsCookiesAndJsonResponse)(`${YD.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
-               variation: ED
-             }, {
-               retries: 1
-             }, DD.getMetricsCookies());
-             return Array.isArray(null === aD || void 0 === aD ? void 0 : aD.standings) ? aD.standings : null
-           } catch (aD) {
-             return console.error("Failed to fetch ranked standing:", aD), null
-           }
-         }(cD, kD).then((aD => {
+         return dU && !cU && gU(EU, XU).then((aU => {
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L831-L834` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L856) · [Before (L831-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L831-L834)

```diff
-           yD.current && GE(ED, function(DD) {
-             const [ED, aD] = DD.querySelectorAll(".RankedStanding");
-             return void 0 !== aD && aD.offsetTop > ED.offsetTop ? 2 : 1
-           }(yD.current))
+           AU.current && xp(pU, zp(AU.current))
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L837-L844` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L859) · [Before (L837-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L837-L844)

```diff
-         const DD = function(DD) {
-           try {
-             const ED = Number(localStorage.getItem(NE(DD)));
-             return Number.isInteger(ED) && ED >= 0 && ED <= 2 ? ED : 0
-           } catch {
-             return 0
-           }
-         }(ED);
+         const UU = Zp(pU);
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L866-L877` → after: `L881-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L881-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L881-L892) · [Before (L866-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L866-L877)

```diff
-     var HE = aD(7929),
-       QE = aD(104),
-       rE = aD(2062),
-       qE = aD(7871),
-       BE = aD(2302),
-       JE = aD(2092),
-       RE = aD(2079),
-       XE = aD(2201),
-       oE = aD(1411),
-       LE = aD(3242),
-       xE = aD(3401),
-       iE = aD(724),
+     var Np = aU(8060),
+       Lp = aU(106),
+       Gp = aU(2056),
+       Sp = aU(7997),
+       ip = aU(2305),
+       jp = aU(2082),
+       ep = aU(2071),
+       Qp = aU(2189),
+       tp = aU(1432),
+       Jp = aU(3291),
+       yp = aU(3450),
+       kp = aU(783),
```

#### 49. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L879-L891` → after: `L894-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L894-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L894-L906) · [Before (L879-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L879-L891)

```diff
-       fE = aD(1366),
-       lE = aD(2108),
-       hE = aD(1233),
-       YE = aD(1229),
-       UE = aD(25),
-       pE = aD(5210),
-       gE = aD(1357),
-       ZE = aD(128),
-       OE = aD(5191),
-       dE = aD(715),
-       Da = aD(10381),
-       Ea = aD(3166),
-       aa = aD(2025);
+       gp = aU(1398),
+       mp = aU(2097),
+       wp = aU(1250),
+       Op = aU(1247),
+       Ua = aU(28),
+       pa = aU(5347),
+       aa = aU(1395),
+       Ea = aU(125),
+       ca = aU(5328),
+       Xa = aU(768),
+       da = aU(10464),
+       Ha = aU(3212),
+       sa = aU(2027);
```

#### 50. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L898-L899` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L913-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L913-L914) · [Before (L898-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L898-L899)

```diff
-       const cD = null === ED ? null : (0, TD.f)(ED, "small"),
-         mD = (0, kD.h)(null !== cD && void 0 !== cD ? cD : TD.r);
+       const EU = null === pU ? null : (0, dU.g)(pU, "small"),
+         cU = (0, XU.g)(null !== EU && void 0 !== EU ? EU : dU.o);
```

#### 51. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L904` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L919) · [Before (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L904)

```diff
-         children: (0, RD.jsx)(pD.e, {
+         children: (0, NU.jsx)(mU.d, {
```

#### 52. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L908-L909` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L923-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L923-L924) · [Before (L908-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L908-L909)

```diff
-         className: FD()("FeaturedGamesPopupSlotThumbnail", nD.m),
-         style: (0, nD.i)(mD),
+         className: KU()("FeaturedGamesPopupSlotThumbnail", sU.h),
+         style: (0, sU.f)(cU),
```

#### 53. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L912` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L927) · [Before (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L912)

```diff
-         children: (0, RD.jsx)(nD.e, {
+         children: (0, NU.jsx)(sU.b, {
```

#### 54. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L925-L926` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L940-L941) · [Before (L925-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L925-L926)

```diff
-       } = (0, MD.d)(), kD = (0, Ea.e)(), [TD, vD] = (0, VD.useState)(null), [nD, sD] = (0, VD.useState)(null), [ID, uD] = (0, VD.useState)(!1), yD = (0, VD.useCallback)((() => {
-         sD(null), rE.b.getFeaturedGames(cD).then((DD => {
+       } = (0, WU.d)(), XU = (0, Ha.b)(), [dU, HU] = (0, bU.useState)(null), [sU, hU] = (0, bU.useState)(null), [DU, vU] = (0, bU.useState)(!1), AU = (0, bU.useCallback)((() => {
+         hU(null), Gp.e.getFeaturedGames(EU).then((UU => {
```

#### 55. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L936` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L951) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L936)

```diff
-         ID || (uD(!0), rE.b.setFeaturedGame(cD, DD, ED).then((() => {
+         DU || (vU(!0), Gp.e.setFeaturedGame(EU, UU, pU).then((() => {
```

#### 56. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L946` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L961) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L946)

```diff
-         children: [(0, RD.jsx)(bE.e, {
+         children: [(0, NU.jsx)(Wp.c, {
```

#### 57. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L964` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L979) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L964)

```diff
-                 } = mD.V[DD.slotId];
+                 } = cU._[UU.slotId];
```

#### 58. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L974` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L989) · [Before (L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L974)

```diff
-                     children: [(0, mD.ub)(kD), " \xb7 position", " ", (0, mD.X)(DD.slotId, mD.cc) + 1, " of", " ", (0, mD.bc)(kD, mD.cc)]
+                     children: [(0, cU.Gb)(XU), " \xb7 position", " ", (0, cU.$)(UU.slotId, cU.lc) + 1, " of", " ", (0, cU.kc)(XU, cU.lc)]
```

#### 59. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L983` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L998) · [Before (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L983)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 60. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L989` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1004) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L989)

```diff
-                   children: [cD && (0, RD.jsxs)(SD.s, {
+                   children: [EU && (0, NU.jsxs)(nU.m, {
```

#### 61. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L995` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1010) · [Before (L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L995)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 62. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L998` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1013) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L998)

```diff
-                   }), !cD && !aD && (0, RD.jsxs)(SD.Y, {
+                   }), !EU && !aU && (0, NU.jsxs)(nU.V, {
```

#### 63. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1004` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1019) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1004)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 64. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1007` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1022) · [Before (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1007)

```diff
-                   }), !cD && (0, RD.jsxs)(SD.R, {
+                   }), !EU && (0, NU.jsxs)(nU.K, {
```

#### 65. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1013` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1028) · [Before (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1013)

```diff
-                     children: [(0, RD.jsx)(pD.e, {
+                     children: [(0, NU.jsx)(mU.d, {
```

#### 66. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1027-L1028` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1042-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1042-L1043) · [Before (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1027-L1028)

```diff
-     var ka = aD(7925),
-       Ta = aD(7771);
+     var va = aU(8051),
+       Aa = aU(7878);
```

#### 67. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1043` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1058) · [Before (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1043)

```diff
-         return (0, qD.d)().then((() => {
+         return (0, BU.f)().then((() => {
```

#### 68. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1049` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1064) · [Before (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1049)

```diff
-         children: ED.slice(0, kD).map((DD => (0, RD.jsx)(Ta.h, {
+         children: pU.slice(0, XU).map((UU => (0, NU.jsx)(Aa.g, {
```

#### 69. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1057-L1065` → after: `L1072-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1072-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1072-L1095) · [Before (L1057-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1057-L1065)

```diff
-     var Ia = aD(7778),
-       ua = aD(7787),
-       ya = aD(7757),
-       Sa = aD(2221),
-       Ca = aD(7911),
-       Fa = aD(3267),
-       ja = aD(1346),
-       Va = aD(2246);
-     var ea = aD(13861);
+     var Va = aU(7880),
+       ba = aU(7896),
+       Ca = aU(7862),
+       ra = aU(2214),
+       Ta = aU(8034),
+       fa = aU(3322),
+       Wa = aU(1373),
+       qa = aU(2243);
+     var la = aU(14028);
+ 
+     function Ra(UU, pU, aU, EU) {
+       const cU = void 0 === pU || aU ? null : EU("homePage:rejoinLobbyNumber", {
+         number: pU
+       });
+       return UU.length > 0 ? {
+         target: UU,
+ ... (8 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1068` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1098) · [Before (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1068)

```diff
-       skyblock: [aD(14089).c]
+       skyblock: [aU(14237).e]
```

#### 71. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1070` → after: `L1100-L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1100-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1100-L1108) · [Before (L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1070)

```diff
-     var wa = aD(433);
+ 
+     function Ia(UU) {
+       for (const [pU, aU] of Object.entries(Pa)) {
+         const EU = [pU, ...aU.map((UU => (0, QU.Jb)(pU, UU)))];
+         if (EU.includes(UU)) return EU
+       }
+       return null
+     }
+     var Za = aU(455);
```

#### 72. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1073` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1111) · [Before (L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1073)

```diff
-       backgroundImage: TD.r,
+       backgroundImage: dU.o,
```

#### 73. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1090` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1150) · [Before (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1090)

```diff
-       const aD = ZE.f[DD.schematicId];
+       const aU = Ea.j[UU.schematicId];
```

#### 74. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1093` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1153) · [Before (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1093)

```diff
-         backgroundImage: (0, TD.f)(DD, "large"),
+         backgroundImage: (0, dU.g)(UU, "large"),
```

#### 75. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1112-L1118` → after: `L1199-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1199-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1199-L1207) · [Before (L1112-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1112-L1118)

```diff
-       return null !== (ED = null !== (aD = (0, ba.h)() ? function(DD) {
-         for (const [ED, aD] of Object.entries(Wa)) {
-           const cD = [ED, ...aD.map((DD => (0, fD.Cb)(ED, DD)))];
-           if (cD.includes(DD)) return cD
-         }
-         return null
-       }(DD) : null) && void 0 !== aD ? aD : null === (cD = ZE.c[DD]) || void 0 === cD ? void 0 : cD.listedVariations) && void 0 !== ED ? ED : null
+       return null !== (pU = null !== (aU = (0, Fa.i)() ? Ia(UU) : null) && void 0 !== aU ? aU : null === (EU = Ea.e[UU]) || void 0 === EU ? void 0 : EU.listedVariations) && void 0 !== pU ? pU : null
+     }
+ 
+     function Na(UU) {
+       var pU, aU;
+       const EU = Ya(UU);
+       if (!EU || 0 === EU.length || EU.includes(UU)) return UU;
+       const cU = DU.g.getItem((0, rU.o)(UU));
+       return cU && EU.includes(cU) ? cU : null !== (pU = null === (aU = Ea.e[UU]) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : EU[0]
```

#### 76. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1120` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1209) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1120)

```diff
-     const Na = (0, OE.d)() ? (0, VD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(300)]).then((() => aD(45236))))) : null;
+     const La = (0, ca.c)() ? (0, bU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(301)]).then((() => aU(45392))))) : null;
```

#### 77. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1125-L1126` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1214-L1215) · [Before (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1125-L1126)

```diff
-       } = (0, JE.z)();
-       if ((0, VD.useEffect)(Sa.r, []), DD && (0, iE.p)(DD)) return (0, RD.jsx)(ta, {
+       } = (0, jp.B)();
+       if ((0, bU.useEffect)(ra.m, []), UU && (0, kp.t)(UU)) return (0, NU.jsx)(Sa, {
```

#### 78. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1129` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1218) · [Before (L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1129)

```diff
-       const ED = DD && (0, zE.k)(DD) ? DD : "firstParty";
+       const pU = UU && (0, op.i)(UU) ? UU : "firstParty";
```

#### 79. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1139` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1228) · [Before (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1139)

```diff
-       } = (0, sD.H)(), {
+       } = (0, hU.J)(), {
```

#### 80. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1142` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1231) · [Before (L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1142)

```diff
-       } = (0, MD.d)(), kD = (0, VD.useMemo)((() => (0, BE.e)(ED)), [ED]);
+       } = (0, WU.d)(), XU = (0, bU.useMemo)((() => (0, ip.k)(pU)), [pU]);
```

#### 81. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1146-L1147` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1235-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1235-L1236) · [Before (L1146-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1146-L1147)

```diff
-         (null !== DD ? rE.b.getGame(DD, kD.schematicId) : UD.userContextManager.getCurrentUserContext().then((DD => rE.b.getGame(DD, kD.schematicId)))).catch((DD => {
-           null === (0, rE.e)(DD) && console.error(`Failed to get the custom game ${kD.schematicId}`, DD), (0, BE.d)(ED)
+         (null !== UU ? Gp.e.getGame(UU, XU.schematicId) : oU.userContextManager.getCurrentUserContext().then((UU => Gp.e.getGame(UU, XU.schematicId)))).catch((UU => {
+           null === (0, Gp.m)(UU) && console.error(`Failed to get the custom game ${XU.schematicId}`, UU), (0, ip.h)(pU)
```

#### 82. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1150` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1239) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1150)

```diff
-       const [TD, vD] = (0, VD.useState)(null), nD = (0, qE.d)();
+       const [dU, HU] = (0, bU.useState)(null), sU = (0, Sp.e)();
```

#### 83. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1154` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1243) · [Before (L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1154)

```diff
-         return rE.b.getGameByUrlId(cD, ED).then((cD => {
+         return Gp.e.getGameByUrlId(EU, pU).then((EU => {
```

#### 84. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1160-L1161` → after: `L1249-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1249-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/131.js#L1249-L1250) · [Before (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/131.js#L1160-L1161)

```diff
-           const mD = null !== (0, rE.e)(cD);
-           mD || console.error(`Failed to find the custom game with urlId ${ED}`, cD), DD && (mD ? Ka(aD, null) : (0, RE.replaceWithHomePage)())
+           const cU = null !== (0, Gp.m)(EU);
+           cU || console.error(`Failed to find the custom game with urlId ${pU}`, EU), UU && (cU ? ia(aU, null) : (0, ep.replaceWithHomePage)())
```
