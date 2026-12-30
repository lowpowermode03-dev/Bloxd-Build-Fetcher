# Changed — Bundle Modifications Report (Part 094 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `94 / 182` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 093](part-093.md) · [Part 095 →](part-095.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L548-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L548-L565) · [Before (L438-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L438-L468)

```diff
-           const {
-             guide: Bh,
-             declarations: xh,
-             functionNames: Vh
-           } = hh, kh = hh => hh.map((hh => Lh(hh, Vh))), Oh = new Map;
-           let vh = -1;
-           for (const Wh of Bh.groups) {
-             if (null === Wh.from || "end" === Wh.from) continue;
-             const hh = xh.findIndex((hh => hh.names.includes(Wh.from)));
-             if (-1 === hh) throw new Error(`"${Bh.title}" starts its group "${Wh.heading}" at ${Wh.from}, which it doesn't show`);
-             if (hh <= vh) throw new Error(`"${Bh.title}"'s group "${Wh.heading}" starts before the group above it`);
-             Oh.set(Wh.heading, hh), vh = hh
-           }
-           if (xh.length > 0 && (0 === Oh.size || 0 !== Math.min(...Oh.values()))) throw new Error(`"${Bh.title}" has no group for ${xh[0].names[0]}`);
-           const Zh = [...Oh.values()].sort(((hh, bh) => hh - bh)),
-             Rh = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!mm.contains("TouchHotbar") || !mm.contains("TouchHotbarBagOnly")) && (nm.q.some((xm => mm.contains(xm))) || mm.contains("HudMove-shop") && !0 === (null === xm || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm ? void 0 : Qm.call(xm, Om.g).match … [truncated]
+         }(Xm, mm.defaultView)) return om(em, bm, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, nm.C)(Xm) || cm && (null === (xm = mm.defaultView) || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm || !Qm.call(xm, Om.e).matches)) return !1;
+       const Dm = Km.getBoundingClientRect(),
+         um = function(mm) {
+           const xm = mm.querySelector(".BagKey"),
+             Qm = xm.offsetHeight;
+           if (0 === Qm) return null;
+           const am = mm.getBoundingClientRect(),
+             Xm = Math.max(0, xm.getBoundingClientRect().height - Qm);
+           return {
+             right: am.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L567-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L567-L588) · [Before (L470-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L470-L474)

```diff
-           const oh = [Bh.intro, ...kh(null !== (bh = hh.intro) && void 0 !== bh ? bh : [])];
-           return [`# ${Bh.title}`, oh.filter(Boolean).join("\n\n"), ...Rh].join("\n\n") + "\n"
-         }
- 
-         function bb(hh, bh, Bh) {
+         }(ym);
+       if (0 === Dm.width || null === um) return !1;
+       const Pm = Fm.getBoundingClientRect(),
+         tm = ym.getBoundingClientRect().top,
+         Zm = (0, nm.H)(em),
+         km = Vm({
+           slotsLeft: Pm.left,
+           slotsRight: Pm.right,
+           width: Dm.width,
+           height: Dm.height,
+           roomWidth: Km.offsetWidth || Dm.width,
+           roomHeight: Km.offsetHeight || Dm.height,
+           zoneRight: (0, nm.x)(mm),
+           rowTop: tm,
+           obstacles: [],
+           endRight: um.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L590-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L590-L715) · [Before (L476-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L476-L493)

```diff
-           const kh = null !== (xh = null === (Vh = Bh.source) || void 0 === Vh ? void 0 : Vh.call(Bh, hh)) && void 0 !== xh ? xh : Eh(hh),
-             Oh = [hh.doc, ...bh].filter((hh => hh.length > 0)).map((hh => Lh(hh, Bh.functionNames)));
-           return [`### ${hh.names.join(", ")}`, `\`\`\`wgsl\n${kh}\n\`\`\``, ...Oh].join("\n\n")
-         }
-         const Bb = new WeakMap;
- 
-         function xb(hh) {
-           let bh = Bb.get(hh);
-           if (!bh) {
-             bh = {
-               intro: [],
-               cards: []
-             };
-             for (const Bh of hh.blocks) "heading" === Bh.kind && 3 === Bh.level ? bh.cards.push({
-               heading: Bh,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, nm.y)(Am, em, {
+             ...mm,
+             rowTop: tm,
+             obstacles: Zm
+           }, `end ${Math.round(um.bottom-mm.besideBottom)}:${Math.round(mm.right-mm.left)}x${Math.round(mm.height)}`, !(null !== (xm = mm.judge) && void 0 !== xm && xm) && !(null !== (Qm = null === bm || void 0 === bm ? void 0 : bm.overSlots) && void 0 !== Qm && Qm))
+         }));
+       return om(em, bm, km)
+     }
+ 
+     function om(mm, xm, Qm) {
+       var am;
+       Jm.set(mm, Qm), (null === xm || void 0 === xm ? void 0 : xm.overSlots) !== Qm.overSlots && mm.classList.toggle("ShopOverSlots", Qm.overSlots);
+       return (0, nm.R)(mm, xm, Qm, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L717-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L717-L809) · [Before (L495-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L495-L1021)

```diff
-           return bh
-         }
- 
-         function Vb(hh, bh, Bh) {
-           return hh.toLowerCase().includes(Bh) || bh.some((hh => (0, Sh.l)(hh).toLowerCase().includes(Bh)))
-         }
- 
-         function kb(hh, bh) {
-           const {
-             cards: Bh
-           } = xb(hh);
-           return !bh || hh.heading.text.toLowerCase().includes(bh) ? Bh : Bh.filter((hh => Vb(hh.heading.text, hh.blocks, bh)))
-         }
-         const Ob = "shaders",
-           vb = "shaders";
-         let Zb = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Qm, cm) : null;
+         if (Km) return Km;
+         if ("drawn" === Ym) {
+           var ym;
+           const mm = (null !== (ym = Qm.querySelector(".JoystickBase")) && void 0 !== ym ? ym : Qm).getBoundingClientRect();
+           return mm.width > 0 ? (0, am.d)(mm) : null
+         }
+         const em = parseFloat(Qm.style.width);
+         if (!(em > 0)) return null;
+         const Fm = cm.left + .15 * xm.innerWidth,
+           bm = cm.top + .5 * xm.innerHeight;
+         return {
+           left: Fm,
+           top: bm,
+           right: Fm + em,
+           bottom: bm + em
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L811-L812) · [Before (L1023-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: xm.bottom - mm.top
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L814-L815) · [Before (L1027-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: xm.left - mm.right,
+             y: 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L817-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L817-L820) · [Before (L1031-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: ib.filter((hh => "shaders" === hh.section)).map((hh => hh.id))
-           }];
- 
-         function Qb(hh) {
-           return ib.find((bh => bh.id === hh))
-         }
-         const Lb = new Map;
- 
-         function pb(hh) {
-           let bh = Lb.get(hh.id);
-           return bh || (bh = (0, Sh.z)(hh.markdown, "changelog" === hh.layout ? 3 : 2), Lb.set(hh.id, bh)), bh
-         }
- 
-         function db(hh, bh) {
- ... (9 more removed lines; see GitHub link above)
+             x: xm.right - mm.left,
+             y: 0
+           }])).sort(((mm, xm) => Math.abs(mm.x) + Math.abs(mm.y) - (Math.abs(xm.x) + Math.abs(xm.y)))),
+           Fm = mm => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1057-L1276` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L822) · [Before (L1057-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1057-L1276)

```diff
-             if (hh.sourceAnchor === Vh) return {
-               page: hh,
-               anchor: ""
-             };
-             if (db(hh, Vh)) return {
-               page: hh,
-               anchor: Vh
-             }
-           }
-           return {
-             page: xh,
-             anchor: Vh
-           }
-         }
-         const Jb = {
-           Examples: {
- ... (204 more removed lines; see GitHub link above)
+             return xm.left >= Qm.left && xm.top >= Qm.top && xm.right <= Qm.right && xm.bottom <= Qm.bottom
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1278-L1402` → after: `L824-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L824-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L824-L961) · [Before (L1278-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1278-L1402)

```diff
-           Eb = new Map;
- 
-         function ub() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
-             bh = Eb.get(hh);
-           if (!bh) {
-             bh = new Map;
-             const Bh = (hh, Bh) => {
-               bh.has(hh) || bh.set(hh, Bh)
-             };
-             for (const bh of ib)
-               if (bh.section === hh)
-                 for (const hh of pb(bh).sections)
-                   if (tb(bh.layout)) Bh(hh.heading.text, {
-                     pageId: bh.id,
-                     anchor: hh.heading.anchor
- ... (109 more removed lines; see GitHub link above)
+           bm = null !== (nm = null !== (gm = null !== (Ym = em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm) && ym(Om, mm)))) && void 0 !== Ym ? Ym : em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm)))) && void 0 !== gm ? gm : em.find(Fm)) && void 0 !== nm ? nm : em[0];
+         return {
+           x: Math.round(bm.x),
+           y: Math.round(bm.y)
+         }
+       }(Zm, (Jm ? [(sm = Jm, {
+         box: sm,
+         gap: Xm.e
+       })] : []).concat((0, am.s)(mm.querySelectorAll(Dm)).map(Km)), dm, Sm, rm.concat((0, am.s)(mm.querySelectorAll(um)))))
+     }
+   },
+   8401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => Fm,
+       j: () => bm,
+ ... (122 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1404` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L963-L964) · [Before (L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1404)

```diff
-             text: bh
+             slot: xm,
+             probe: Qm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1406-L1422` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L966-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L966-L968) · [Before (L1406-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1406-L1422)

```diff
-           const Bh = [];
-           let Vh = 0;
-           for (const xh of bh.matchAll(Sh.j)) {
-             xh.index > Vh && Bh.push(...nB(bh.slice(Vh, xh.index)));
-             const [, hh, kh, Oh, vh, Zh] = xh;
-             hh ? Bh.push((0, Hh.jsx)(WB, {
-               code: (0, Sh.q)(hh, kh)
-             })) : Oh ? Bh.push((0, Hh.jsx)("strong", {
-               children: (0, Hh.jsx)(TB, {
-                 text: Oh
-               })
-             })) : Bh.push((0, Hh.jsx)(oB, {
-               href: Zh,
-               children: (0, Hh.jsx)(TB, {
-                 text: vh
-               })
- ... (1 more removed lines; see GitHub link above)
+           return {
+             slot: xm,
+             face: Km(Qm)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1424-L1437` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L970-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L970-L981) · [Before (L1424-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1424-L1437)

```diff
-           return Vh < bh.length && Bh.push(...nB(bh.slice(Vh))), (0, Hh.jsx)(Hh.Fragment, {
-             children: Bh.map(((hh, bh) => (0, Hh.jsx)(xh.Fragment, {
-               children: hh
-             }, bh)))
-           })
-         }
-         const HB = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           tB = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function fB(hh) {
-           let {
-             type: bh
-           } = hh;
-           const Bh = Ab(),
+         }));
+         if (am.every((mm => {
+             let {
+               face: xm
+             } = mm;
+             return null === xm
+           }))) return null;
+         const Xm = [...mm.querySelectorAll(":scope > .TouchKeyHit")].filter((mm => mm.classList.contains("BoostKey") || !xm.some((xm => mm.classList.contains(`TouchSlot${xm}`))))).map(em),
+           nm = [...mm.ownerDocument.querySelectorAll(Fm)].map(ym);
+         return function(mm, xm) {
+           const Qm = [...xm],
+             am = [],
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1439-L1502` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L983-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L983-L985) · [Before (L1439-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1439-L1502)

```diff
-           for (const xh of bh.trim().matchAll(HB)) {
-             const [hh, bh, kh, Oh, vh] = xh;
-             bh ? Vh.push((0, Hh.jsx)("span", {
-               className: "DocsTypeString",
-               children: hh
-             })) : kh && Bh.has(kh) ? Vh.push((0, Hh.jsx)(wB, {
-               name: kh,
-               definition: Bh.get(kh)
-             })) : kh ? Vh.push((0, Hh.jsx)("span", {
-               className: tB.has(kh) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: hh
-             })) : Oh ? Vh.push((0, Hh.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: hh
-             })) : vh ? Vh.push(" ") : Vh.push((0, Hh.jsx)("span", {
-               className: "DocsTypePunctuation",
- ... (48 more removed lines; see GitHub link above)
+           for (const {
+               face: gm,
+               slot: cm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1504-L1658` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L987-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L987-L999) · [Before (L1504-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1504-L1658)

```diff
-           }), [oh]), (0, xh.useEffect)((() => () => {
-             clearTimeout(Xh.current)
-           }), []), (0, xh.useLayoutEffect)((() => {
-             if (!oh || !vh.current || !Zh.current) return void th(null);
-             const hh = vh.current.getBoundingClientRect(),
-               bh = Zh.current.offsetHeight,
-               Bh = Math.min(XB, window.innerWidth - 32),
-               xh = Math.min(Math.max(16, hh.left), window.innerWidth - Bh - 16),
-               Vh = hh.bottom + KB + bh < window.innerHeight;
-             th({
-               left: xh,
-               top: Vh ? hh.bottom + KB : Math.max(16, hh.top - KB - bh)
-             })
-           }), [oh]), (0, Hh.jsxs)(Hh.Fragment, {
-             children: [(0, Hh.jsx)("button", {
-               type: "button",
- ... (139 more removed lines; see GitHub link above)
+             of mm) null !== gm && (Qm.some((mm => (0, Om.k)(gm, mm, Ym.b))) ? Xm.push(cm) : (am.push(cm), Qm.push(gm)));
+           const nm = [...am, ...Xm];
+           return mm.map((mm => {
+             let {
+               slot: xm,
+               face: Qm
+             } = mm;
+             return null === Qm ? xm : nm.shift()
+           }))
+         }(am, [...Xm, ...nm].filter((mm => null !== mm)))
+       } finally {
+         for (const {
+             probe: mm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1660-L1838` → after: `L1001-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1001-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1001-L1017) · [Before (L1660-L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1660-L1838)

```diff
-         };
-         var pB = Bh(429),
-           dB = Bh(2613);
- 
-         function IB(hh) {
-           return hh.startsWith("fa-")
-         }
-         const JB = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           SB = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of Qm) mm.remove()
+       }
+     }
+ 
+     function Vm(mm, xm) {
+       const [Qm, Om] = (0, am.useState)((() => (0, gm.i)(mm)));
+       return (0, am.useLayoutEffect)((() => {
+         var Qm;
+         const am = xm.current;
+         if (!am) return;
+         const Ym = (0, gm.i)(mm),
+           Km = () => {
+             const mm = bm(am, Ym);
+             Om((xm => {
+               const Qm = null !== mm && void 0 !== mm ? mm : xm.length === Ym.length ? xm : Ym;
+               return Qm.join() === xm.join() ? xm : Qm
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1840-L1876` → after: `L1019-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1019-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1019-L1252) · [Before (L1840-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1840-L1876)

```diff
-           return function(hh) {
-             const bh = Object.keys(hh);
-             return "string" === typeof hh.str && 1 === bh.length ? hh.str : hh
-           }(xh(FB(hh), 0))
-         }
- 
-         function zB(hh, bh) {
-           const Bh = aB(hh),
-             xh = gB[Bh].find((hh => hh.path.join(".") === bh.join("."))),
-             Vh = null !== xh && void 0 !== xh && xh.isRequired && "other" !== Bh ? sB(SB[Bh], bh) : void 0;
-           return qB(hh, bh, Vh)
-         }
- 
-         function cB(hh) {
-           switch (aB(hh)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         Km(), window.addEventListener("resize", Km);
+         const ym = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Km);
+         null === ym || void 0 === ym || ym.observe(null !== (Qm = am.closest(".BottomRightElements")) && void 0 !== Qm ? Qm : am);
+         const em = [(0, Xm.n)(nm.g, Km), (0, Xm.n)(cm.e, Km), (0, Xm.n)(nm.x, Km)];
+         return () => {
+           window.removeEventListener("resize", Km), null === ym || void 0 === ym || ym.disconnect();
+           for (const mm of em) mm()
+         }
+       }), [mm, xm]), Qm.length === (0, gm.i)(mm).length ? Qm : (0, gm.i)(mm)
+     }
+   },
+   8356: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => bm,
+       C: () => ym,
+       F: () => Dm,
+ ... (218 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1891-L2117` → after: `L1255-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1255-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1255-L1428) · [Before (L1891-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L1891-L2117)

```diff
- 
-         function yB(hh) {
-           let bh = "";
-           for (let Vh = 0; Vh < hh.length; Vh++) {
-             const kh = hh[Vh];
-             if ("\\" === kh) {
-               var Bh;
-               const xh = null !== (Bh = hh[Vh + 1]) && void 0 !== Bh ? Bh : "";
-               bh += "'" === xh ? "'" : kh + xh, Vh++
-             } else if ('"' === kh) bh += '\\"';
-             else {
-               var xh;
-               bh += null !== (xh = GB[kh]) && void 0 !== xh ? xh : kh
-             }
-           }
-           return `"${bh}"`
- ... (211 more removed lines; see GitHub link above)
+         return mm.flatMap((mm => {
+           const nm = xm[mm];
+           if ("inventory" !== mm || !nm || nm.right - nm.left <= Qm.right - Qm.left && nm.bottom - nm.top <= Qm.bottom - Qm.top) return [mm];
+           const [gm, Ym] = [Om("shop"), Om("bag")];
+           return gm && Ym && !(0, am.k)(gm, Ym, 0) ? ["shop", "bag"].filter(Xm) : [mm]
+         }))
+       },
+       Pm = new Map([
+         ["cluster", ym],
+         ["inventory", em]
+       ]),
+       tm = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: mm,
+           label: `hudLayout:${mm}`,
+ ... (158 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2119-L2122` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1430) · [Before (L2119-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L2119-L2122)

```diff
-             level: bh,
-             text: Bh,
-             anchor: xh,
-             className: Vh
+             id: Qm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2124-L8421` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1432-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1432-L1459) · [Before (L2124-L8421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/110.js#L2124-L8421)

```diff
-           const Oh = `h${Math.min(bh,6)}`;
-           return (0, Hh.jsxs)(Oh, {
-                 id: xh,
-                 className: kh()("DocsHeading", Vh),
-                 children: [(0, Hh.jsx)(TB, {
-                       text: Bh
-                     }), (0, Hh.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${xh}`,
-                         "aria-label": `Link to ${Bh.replace(/`/g,"")}`,children:"#"})]})}function bx(hh){let{items:bh,ordered:Bh}=hh;const xh=Bh?"ol":"ul";return(0,Hh.jsx)(xh,{className:"DocsList",children:bh.map(((hh,bh)=>(0,Hh.jsxs)("li",{children:[(0,Hh.jsx)(TB,{text:hh.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return bh?bh[2]:null}function Tx(hh){return"paragraph"===hh.kind&&""===hh.text.trim()}function Hx(hh){const bh={name:hh.heading.text,description:[],params:[],returns:null};let Bh="description";for(const Vh of hh.blocks)if(!Tx(Vh) … [truncated]
-                               name: hh.trim()
-                             }))))): "table" === hh.kind && null !== (bh = hh.header[0]) && void 0 !== bh && bh.startsWith("Song") ? hh.rows.map((hh => {
-                               let [bh, Bh] = hh;
- ... (6282 more removed lines; see GitHub link above)
+           return em ? em.has(Qm) && !Km(Qm) : Qm === mm
+         })),
+         bm = new Set;
+       for (const Xm of xm) Xm.id === mm || null !== em && void 0 !== em && em.has(Xm.id) || bm.has(Xm.id) || Km(Xm.id) || Ym.has(Xm.id) || Fm.some((mm => {
+         let {
+           id: xm,
+           box: Om
+         } = mm;
+         return !cm(xm, Xm.id, Qm, nm) && (ym(xm) || ym(Xm.id)) && (0, am.k)(Om, Xm.box, gm)
+       })) && bm.add(Xm.id);
+       return [...bm]
+     }
+   },
+   8308: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111];
+ export const ids = [111, 135];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L1103) · [Before (L4-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L480)

```diff
-   42923: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Vh,
-       i: () => xh
-     });
-     const xh = 3,
-       Vh = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42925: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => kh,
- ... (461 more removed lines; see GitHub link above)
+     8433: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           default: () => Kg
+         });
+         var am = Qm(54),
+           Xm = Qm(1349),
+           Om = Qm.n(Xm),
+           nm = Qm(2012),
+           gm = Qm(2014),
+           Ym = Qm(16),
+           cm = Qm(63),
+           Km = Qm(8440),
+           ym = Qm(8450),
+           em = Qm(8453),
+           Fm = Qm(5129),
+           bm = Qm(1375);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L482-L495` → after: `L1105-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1105-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L1105-L1889) · [Before (L482-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/111.js#L482-L495)

```diff
-           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
-         },
-         Vh = hh => {
-           Bh(hh.target)
-         },
-         kh = hh => {
-           Bh(hh.relatedTarget)
-         },
-         vh = () => {
-           Bh(document.activeElement)
-         },
-         Zh = {
-           capture: !0,
-           passive: !0
+           if (null === (xm = Qm.at(-1)) || void 0 === xm || !xm.trimEnd().endsWith("*/")) return {
+             lines: Qm,
+             doc: ""
+           };
+           const am = Qm.findLastIndex((mm => mm.startsWith("/**")));
+           return -1 === am ? {
+             lines: Qm,
+             doc: ""
+           } : {
+             lines: Ix(Qm.slice(0, am)),
+             doc: Qm.slice(am).join("\n")
+           }
+         }
+ 
+         function Bx(mm) {
+           var xm;
+ ... (769 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L497-L523` → after: `L1891-L8423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1891-L8423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L1891-L8423) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/111.js#L497-L523)

```diff
-       return document.addEventListener("focusin", Vh, Zh), document.addEventListener("focusout", kh, Zh), document.addEventListener("keydown", vh, Zh), Bh(document.activeElement), () => {
-         document.removeEventListener("focusin", Vh, Zh), document.removeEventListener("focusout", kh, Zh), document.removeEventListener("keydown", vh, Zh)
-       }
-     }
-     const Zh = new Map;
- 
-     function Rh(hh, bh) {
-       var Bh;
-       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
-       let kh = 0;
-       for (const Vh of Zh.values()) kh |= Vh;
-       return (0, Vh.E)(hh, kh & hh)
-     }
-   },
-   10422: (hh, bh, Bh) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function jQ(mm) {
+           let xm = "";
+           for (let Xm = 0; Xm < mm.length; Xm++) {
+             const Om = mm[Xm];
+             if ("\\" === Om) {
+               var Qm;
+               const am = null !== (Qm = mm[Xm + 1]) && void 0 !== Qm ? Qm : "";
+               xm += "'" === am ? "'" : Om + am, Xm++
+             } else if ('"' === Om) xm += '\\"';
+             else {
+               var am;
+               xm += null !== (am = WQ[Om]) && void 0 !== am ? am : Om
+             }
+           }
+           return `"${xm}"`
+ ... (6517 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [90, 112, 282];
+ export const ids = [112];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L22012` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L4) · [Before (L4-L22012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L22012)

```diff
-   43102: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => mh,
-       i: () => ph,
-       k: () => Lh,
-       o: () => lh,
-       r: () => Yh,
-       t: () => Qh
-     });
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(3319),
-       Oh = Bh(3389),
-       vh = Bh(13572),
-       Zh = Bh(2639),
-       Rh = Bh(5554),
- ... (21993 more removed lines; see GitHub link above)
+   42873: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22015-L22026` → after: `L7-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L7-L15) · [Before (L22015-L22026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22015-L22026)

```diff
-       d: () => kh,
-       h: () => Vh
-     });
-     const xh = [9];
- 
-     function Vh(hh) {
-       return xh.includes(hh)
-     }
- 
-     function kh(hh) {
-       return null !== hh && hh >= 3 && hh < xh[0]
-     }
+       d: () => am
+     });
+     const am = 3,
+       Xm = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22028` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L17) · [Before (L22028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22028)

```diff
-   43110: (hh, bh, Bh) => {
+   42876: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22030-L22032` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L19-L20) · [Before (L22030-L22032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22030-L22032)

```diff
-       d: () => Oh,
-       h: () => kh,
-       i: () => Vh
+       e: () => Om,
+       g: () => Xm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22034-L22040` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L22) · [Before (L22034-L22040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22034-L22040)

```diff
-     const xh = [.25, .5, 1, 2, 4, 8, 16];
- 
-     function Vh(hh, bh) {
-       const Bh = xh;
-       let Vh = Bh.indexOf(hh);
-       return -1 === Vh && (Vh = Bh.findIndex((bh => bh >= hh)), -1 === Vh && (Vh = Bh.length - 1)), "up" === bh ? Bh[Math.min(Vh + 1, Bh.length - 1)] : Bh[Math.max(Vh - 1, 0)]
-     }
+     let am = () => null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22043` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L25) · [Before (L22043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22043)

```diff
-       return hh <= xh[0]
+       am = mm
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22046-L22047` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L28-L29) · [Before (L22046-L22047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22046-L22047)

```diff
-     function Oh(hh) {
-       return hh >= xh[xh.length - 1]
+     function Om(mm, xm) {
+       return am(mm, xm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22050` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L32) · [Before (L22050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22050)

```diff
-   42768: (hh, bh, Bh) => {
+   8514: (mm, xm, Qm) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22052` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L34-L36) · [Before (L22052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22052)

```diff
-       c: () => nh,
+       C: () => Sm,
+       b: () => om,
+       e: () => Jm,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22054` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L38-L39) · [Before (L22054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22054)

```diff
-       h: () => kh,
+       g: () => sm,
+       j: () => um,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22056` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L41-L42) · [Before (L22056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22056)

```diff
-       n: () => vh,
+       l: () => tm,
+       m: () => Am,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22058-L22059` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L44-L45) · [Before (L22058-L22059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22058-L22059)

```diff
-       s: () => Zh,
-       u: () => Xh,
+       r: () => rm,
+       t: () => dm,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22063-L22074` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L50-L56) · [Before (L22063-L22074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22063-L22074)

```diff
-     var xh = Bh(23),
-       Vh = Bh(1748);
-     const kh = "clientGameKillfeedChanged";
-     let Oh = null;
- 
-     function vh() {
-       return (0, Vh.e)() ? null : Oh
-     }
- 
-     function Zh() {
-       xh.i.OW(kh)
-     }
+     var am = Qm(8522);
+     const Xm = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Om = Xm;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22077-L22091` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L59) · [Before (L22077-L22091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22077-L22091)

```diff
-       return Oh = hh, Zh(), () => {
-         Oh === hh && (Oh = null, Zh())
-       }
-     }
-     const nh = "clientGameBesideCornerChanged";
-     let oh = !1;
- 
-     function Wh() {
-       return !(0, Vh.e)() && oh
-     }
- 
-     function Th() {
-       return oh = !0, xh.i.OW(nh), () => {
-         oh = !1, xh.i.OW(nh)
-       }
+       Om = null !== mm && void 0 !== mm ? mm : Xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22097` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L63) · [Before (L22097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22097)

```diff
-       return (0, Vh.e)() ? null : th
+       return Om
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22101-L22102` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L76-L77) · [Before (L22101-L22102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22101-L22102)

```diff
-       return th = hh, xh.i.OW(Hh), () => {
-         th === hh && (th = null, xh.i.OW(Hh))
+       return Ym.add(mm), () => {
+         Ym.delete(mm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22132-L22137` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L82-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L82-L86) · [Before (L22132-L22137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22132-L22137)

```diff
-       const Bh = Oh(bh);
-       return hh.then(Bh, Bh), hh
-     }
- 
-     function Zh() {
-       return xh > 0
+       for (const am of Ym) try {
+         am(mm)
+       } catch (Qm) {
+         xm(Qm)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22340-L22343` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L95-L101) · [Before (L22340-L22343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22340-L22343)

```diff
-     function ph(hh) {
-       if (hh !== Qh) {
-         Qh = hh;
-         for (const hh of Lh) hh()
+     function Jm(mm, xm) {
+       const Qm = Km < 0 ? 0 : mm - Km;
+       Km = mm;
+       for (const Xm of cm) try {
+         Xm(Qm)
+       } catch (am) {
+         xm(am)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22367-L22432` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L112-L113) · [Before (L22367-L22432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22367-L22432)

```diff
-       Vh = hh
-     }
- 
-     function Oh() {
-       const hh = Vh;
-       if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.Wy)) return null;
-       if ((0, xh.h)(hh)) return !1;
-       try {
-         return hh.Wy()
-       } catch (bh) {
-         return (0, xh.l)(hh, bh), !1
-       }
-     }
-   },
-   42027: (hh, bh, Bh) => {
-     Bh.d(bh, {
- ... (50 more removed lines; see GitHub link above)
+       return em.add(mm), () => {
+         em.delete(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22437-L22453` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L119) · [Before (L22437-L22453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22437-L22453)

```diff
-       hh && !Wh && (Wh = !0, Th = performance.now())
-     }
- 
-     function Ch() {
-       return Th
-     }
- 
-     function ih(hh) {
-       Hh = hh
-     }
- 
-     function Yh() {
-       return Hh
-     }
- 
-     function Qh(hh) {
- ... (1 more removed lines; see GitHub link above)
+       km += mm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22457` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L123-L124) · [Before (L22457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22457)

```diff
-       return Rh > 0
+       const mm = km;
+       return km = 0, mm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22461-L22465` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L128-L129) · [Before (L22461-L22465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22461-L22465)

```diff
-       if ((0, xh.c)(hh), Rh + nh.length > 0) {
-         const bh = Ih() ? Xh.length < Zh ? 0 : Math.min(...Xh) : 0;
-         if (oh || hh - th < function(hh, bh) {
-             return Math.max(1e3 / hh, Oh * bh)
-           }(Math.min(Rh > 0 ? Vh : 1 / 0, ...nh.map((hh => hh.fps))), bh) - kh) return !1
+       return Vm.add(mm), () => {
+         Vm.delete(mm)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22471` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L134-L136) · [Before (L22471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22471)

```diff
-       return hh.costAware
+       return Dm.add(mm), () => {
+         Dm.delete(mm)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22475` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L140) · [Before (L22475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22475)

```diff
-       return 0 === Rh && nh.length > 0 && nh.every(dh)
+       Fm = 0, bm = 0, Km = -1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22478-L22484` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L143-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L143-L147) · [Before (L22478-L22484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22478-L22484)

```diff
-     function Jh() {
-       const hh = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return Kh.push(hh), () => (Kh = Kh.filter((bh => bh !== hh)), hh)
+     function sm(mm, xm) {
+       if ("paced" === mm) return bm += xm, null;
+       if ("drawn" !== mm && "skipped" !== mm) return null;
+       const Qm = xm + bm;
+       return bm = 0, Qm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22487-L22489` → after: `L150-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L150-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L150-L174) · [Before (L22487-L22489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22487-L22489)

```diff
-     function Sh(hh) {
-       return fh.push(hh), () => {
-         fh = fh.filter((bh => bh !== hh))
+     function Gm(mm, xm, Qm, Xm) {
+       const Om = (0, am.i)(xm),
+         nm = mm > 0 ? performance.now() : 0;
+       for (let am = 0; am < mm; am++)
+         for (const mm of Vm) try {
+           mm()
+         } catch (gm) {
+           Xm(gm)
+         }
+       if (mm > 0 && om(performance.now() - nm), null !== Qm) {
+         for (const mm of ym) try {
+           mm(Qm)
+         } catch (gm) {
+           Xm(gm)
+         }
+         Fm += Qm
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22500` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L177) · [Before (L22500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22500)

```diff
-         xh()
+         am(mm, Om)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22502` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L179) · [Before (L22502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22502)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", Bh)
+         Xm(gm)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22506-L22509` → after: `L183-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L183-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L183-L472) · [Before (L22506-L22509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22506-L22509)

```diff
-   43093: (hh, bh, Bh) => {
-     function xh(hh) {
-       return hh.includes("Leaf Bed")
-     }
+   8546: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => Om,
+       j: () => nm,
+       l: () => am,
+       n: () => gm
+     });
+     const am = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+ ... (274 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22512` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L475) · [Before (L22512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22512)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
+       return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Om.has(mm.type))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22516` → after: `L479-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L479-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L479-L499) · [Before (L22516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22516)

```diff
-       return hh.includes(" Strongbed")
+       let xm = null;
+       const Qm = Qm => {
+           const Xm = nm(Qm);
+           Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
+         },
+         Xm = mm => {
+           Qm(mm.target)
+         },
+         Om = mm => {
+           Qm(mm.relatedTarget)
+         },
+         gm = () => {
+           Qm(document.activeElement)
+         },
+         Ym = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22519-L22520` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L503-L509) · [Before (L22519-L22520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22519-L22520)

```diff
-     function Oh(hh) {
-       return xh(hh) || Vh(hh) || kh(hh)
+     function cm(mm, xm) {
+       var Qm;
+       let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
+       let Om = 0;
+       for (const Xm of Ym.values()) Om |= Xm;
+       return (0, Xm.w)(mm, Om & mm)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22529` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L512) · [Before (L22529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22529)

```diff
-   43091: (hh, bh, Bh) => {
+   10575: (mm, xm, Qm) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22531` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L514-L515) · [Before (L22531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22531)

```diff
-       d: () => vh
+       e: () => Xm,
+       i: () => Om
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22533-L22590` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L517-L519) · [Before (L22533-L22590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/112.js#L22533-L22590)

```diff
-     var xh = Bh(43093),
-       Vh = Bh(10287);
-     let kh = null;
- 
-     function Oh() {
-       if (null !== kh) return kh;
-       const hh = [],
-         bh = [],
-         Bh = [],
-         Oh = [];
-       for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
-       return kh = {
-         leafBeds: hh,
-         woolBeds: bh,
-         strongBeds: Bh,
-         beds: [...hh, ...bh, ...Bh],
- ... (42 more removed lines; see GitHub link above)
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (165 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [113, 296, 315];
+ export const ids = [90, 113, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L4)

```diff
-   8276: (hh, bh, Bh) => {
+   43052: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L10-L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L10-L11)

```diff
-       p: () => Th,
-       r: () => Hh
+       o: () => Sm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L13-L37` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L13-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L13-L29) · [Before (L13-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L13-L37)

```diff
-     var xh = Bh(1748),
-       Vh = Bh(8281);
-     const kh = "skyblock_hub";
- 
-     function Oh() {
-       var hh;
-       const bh = (0, xh.c)();
-       return bh.gameNameWithVariation !== kh || null === bh.websocketUrl ? null : `${bh.websocketUrl} ${null!==(hh=bh.lobbyName)&&void 0!==hh?hh:""}`
-     }
-     const vh = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (9 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(3400),
+       nm = Qm(3474),
+       gm = Qm(13607),
+       Ym = Qm(2695),
+       cm = Qm(5820),
+       Km = Qm(2338),
+       ym = Qm(16),
+       em = Qm(454),
+       Fm = Qm(1361),
+       bm = Qm(1920),
+       Vm = Qm(13611),
+       Dm = (Qm(42732), Qm(1929)),
+       um = Qm(1375);
+     const Pm = Object.entries(Om.c),
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L39-L70` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L31-L34) · [Before (L39-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L39-L70)

```diff
-     function Th(hh, bh, Bh, xh) {
-       var kh, Wh;
-       const Th = Oh();
-       if (null === Th) return;
-       Th !== nh && (Rh.clear(), nh = Th);
-       const Hh = (0, Vh.f)(hh, {}),
-         th = "string" === typeof Hh.opts ? Hh.opts : null,
-         fh = "string" === typeof Hh.top ? Hh.top : null,
-         Xh = JSON.stringify(null !== (kh = Hh.around) && void 0 !== kh ? kh : null),
-         Kh = function(hh) {
-           var bh;
-           const Bh = null === (bh = (0, Vh.f)(hh, null)) || void 0 === bh ? void 0 : bh.leaderboard;
-           return "string" === typeof Bh ? Bh : ""
-         }(th),
-         mh = null !== (Wh = vh.get(Kh)) && void 0 !== Wh ? Wh : Zh;
-       let wh = oh.get(mh);
- ... (16 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       const xm = nm.o.has(mm) && (0, nm.m)() ? " light" : "",
+         Qm = "profileEffect_candyCanes2026" === mm && (0, nm.h)() ? " from pictures" : "";
+       return (0, cm.d)(`${mm}${xm}${Qm}`)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L73-L75` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L37-L42) · [Before (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L73-L75)

```diff
-     function Hh() {
-       const hh = oh;
-       return oh = new Map, hh
+     function Am(mm) {
+       return {
+         index: mm,
+         look: Jm(Pm[mm][0]),
+         asTile: !1
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L88-L105` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L46) · [Before (L88-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L88-L105)

```diff
-       return kh ??= Bh.e(309).then((() => Bh(42019))).then((hh => {
-         let {
-           ITEM_SPRITES: bh,
-           ITEM_SPRITES_WITHOUT_FILE: Bh,
-           ITEM_FILES_WITHOUT_SPRITE: kh
-         } = hh;
-         Vh = function(hh, bh, Bh) {
-           const Vh = new Set,
-             kh = (0, xh.y)(bh);
-           let Oh = 0;
-           for (const [xh, vh] of hh.entries()) xh === kh[Oh] ? Oh++ : Vh.add(vh);
-           if ("" !== Bh)
-             for (const vh of Bh.split(xh.t)) Vh.add(vh);
-           return Vh
-         }(bh.split(xh.t), Bh, kh)
-       }), (hh => {
- ... (2 more removed lines; see GitHub link above)
+       return null === Ym.gameBridge.untilState("players") ? Ym.gameBridge.latest("players") : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L109-L137` → after: `L50-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L50-L59) · [Before (L109-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L109-L137)

```diff
-       var bh, Bh;
-       return null !== (bh = null === (Bh = Vh) || void 0 === Bh ? void 0 : Bh.has(hh)) && void 0 !== bh && bh
-     }
-   },
-   8281: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => th,
-       c: () => Hh,
-       e: () => Wh,
-       f: () => nh,
-       h: () => oh
-     });
-     var xh = Bh(4609),
-       Vh = Bh(133);
-     const kh = 1024,
-       Oh = 1536,
- ... (13 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm();
+       if ("all" === mm || Ym.gameBridge.latest("connectedGame").replay) return Pm.map((mm => {
+         let [xm] = mm;
+         return xm
+       }));
+       if (null === xm) return [];
+       const Qm = new Set;
+       for (const Om of xm.ids) {
+         var am, Xm;
+         Qm.add(null === (am = xm.byId[Om]) || void 0 === am || null === (Xm = am.cosmetics) || void 0 === Xm ? void 0 : Xm.profileEffect)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L142-L154` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L68-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L68-L79) · [Before (L142-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L142-L154)

```diff
-       return nh(hh, null, "a leaderboard's rows")
-     }
- 
-     function Wh(hh, bh) {
-       var Bh, xh;
-       return null !== bh && void 0 !== bh ? bh : {
-         status: null !== (Bh = hh.status) && void 0 !== Bh ? Bh : "loading",
-         entries: null !== (xh = hh.entries) && void 0 !== xh ? xh : []
-       }
-     }
- 
-     function Th(hh, bh) {
-       return "number" === typeof hh && Number.isFinite(hh) && hh > 0 ? hh : bh
+       var xm;
+       const Qm = Zm(),
+         am = km(mm, Qm).filter((mm => !(0, cm.p)(Jm(mm)))),
+         Xm = null === Qm ? void 0 : function(mm) {
+           var xm, Qm, am;
+           return null === mm.localId ? void 0 : null !== (xm = null === (Qm = mm.byId[mm.localId]) || void 0 === Qm || null === (am = Qm.cosmetics) || void 0 === am ? void 0 : am.profileEffect) && void 0 !== xm ? xm : void 0
+         }(Qm),
+         Om = null !== (xm = am.find((mm => mm === Xm))) && void 0 !== xm ? xm : am[0];
+       return void 0 === Om ? void 0 : Pm.findIndex((mm => {
+         let [xm] = mm;
+         return xm === Om
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L157-L170` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L82-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L82-L92) · [Before (L157-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L157-L170)

```diff
-     function Hh(hh, bh) {
-       const Bh = Th(hh.size, 1);
-       let xh = Th(hh.width, Th(2.5 * Bh, 2.5)),
-         Vh = Th(hh.height, Th(3.75 * Bh, 3.75));
-       Number.isFinite(kh * Vh / xh) && Number.isFinite(Oh * xh / Vh) || (xh = 2.5, Vh = 3.75);
-       const vh = Vh / xh,
-         Zh = Math.max(1, Math.min(kh, bh / vh));
-       return {
-         width: xh,
-         height: Vh,
-         layoutWidth: Math.max(kh, Oh / vh),
-         layoutHeight: Math.max(Oh, kh * vh),
-         pixelWidth: Math.round(Zh),
-         pixelHeight: Math.round(Math.max(1, Math.min(bh, Zh * vh)))
+     function Sm() {
+       for (const [mm, [xm]] of Pm.entries()) {
+         const Qm = (0, cm.d)(xm),
+           am = (0, cm.p)(Qm) || (0, cm.p)((0, cm.i)(xm)),
+           Xm = Am(mm);
+         if (Xm.look === Qm ? !am : !(0, cm.p)(Xm.look)) return Xm;
+         if (!am) return {
+           index: mm,
+           look: Qm,
+           asTile: !0
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L174-L243` → after: `L96-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L96-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L96-L123) · [Before (L174-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L174-L243)

```diff
-     function th(hh, bh, Bh, Oh, nh, oh) {
-       hh.setTransform(1, 0, 0, 1, 0, 0), hh.fillStyle = Vh.q.defaultNameTagBackground, hh.fillRect(0, 0, bh, Bh), hh.scale(bh / Oh.layoutWidth, Bh / Oh.layoutHeight), hh.translate((Oh.layoutWidth - kh) / 2, 0),
-         function(hh, bh, Bh, kh) {
-           var Oh, nh, oh, Wh;
-           const {
-             top: Th,
-             around: Hh,
-             showPlayerText: th,
-             localPlayerDbId: Kh
-           } = Bh, {
-             whiteUiText: mh,
-             grayUiText: wh,
-             yellowUiText: lh
-           } = Vh.q;
-           hh.textBaseline = "middle";
-           const Ch = function(bh, Bh, xh, Vh, kh, Oh) {
- ... (54 more removed lines; see GitHub link above)
+     function Tm() {
+       const [mm, xm] = (0, am.useState)(null), Qm = (0, am.useRef)((() => {})), Xm = (0, gm.k)("chat effect", (mm => {
+         const am = "all" === (0, Km.k)("chatWarm") ? "all" : "present",
+           Xm = (0, gm.g)(Object.values(nm.b), tm, {
+             lowPriority: !0
+           });
+         let Om = "drew",
+           Ym = null,
+           bm = !1,
+           Dm = !1,
+           um = !1,
+           Jm = !1,
+           Zm = !1;
+         const Tm = () => {
+             var mm;
+             if (Jm) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L245-L273` → after: `L125-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L125-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L125-L169) · [Before (L245-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L245-L273)

```diff
-           if (ph)
-             for (const [xh, Vh] of Lh.entries()) Uh(Vh, gh[xh], 208 + (xh + .5) * yh, xh % 2 === 0);
-           else {
-             const hh = "error" === Th.status,
-               bh = hh ? "Couldn't load leaderboard" : "ready" === Th.status ? "No scores yet" : "Loading leaderboard\u2026",
-               Bh = hh ? "Trying again shortly" : "ready" === Th.status ? "Be the first on the board!" : "Fetching the top players",
-               xh = (208 + Ph) / 2;
-             Ch(bh, 512, xh - 28, 40, hh ? Vh.q.redUiText : mh, 960, "center"), Ch(Bh, 512, xh + 27, 30, wh, 960, "center")
-           }
-           const Ah = Ph + Rh * yh / 2;
-           if (null === qh) ih(Ah);
-           else {
-             const bh = null === Jh ? 0 : Jh.tied - 1,
-               Bh = `YOUR RANK #${Zh.format(qh)}${null===Jh?"":` of ${Zh.format(Jh.total)}`}`;
-             hh.font = "bold 36px 'Jetbrains Mono', monospace";
-             const xh = Math.max(20, Math.min(36, Math.floor(34560 / hh.measureText(Bh).width)));
- ... (13 more removed lines; see GitHub link above)
+             const xm = function() {
+               const mm = (0, Fm.C)(ym.e.get("menuStack"));
+               return mm === em.r.CUSTOMISATION || mm === em.r.COSMETIC_SHOP || mm === em.r.SEASON_PASS
+             }() ? Sm() : void 0;
+             return void 0 === xm ? void 0 : {
+               line: xm,
+               why: "menu"
+             }
+           },
+           sm = () => {
+             void 0 !== dm() ? (um = !0, mm.whenIdle((Qm => {
+               const am = dm();
+               if (void 0 === am) return Qm(), void rm();
+               const {
+                 line: Xm,
+                 why: Om
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L276-L283` → after: `L172-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L172-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L172-L197) · [Before (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L276-L283)

```diff
-     function Xh(hh, bh) {
-       const Bh = [];
-       let xh = !1;
-       return hh.forEach(((Vh, kh) => {
-         if (null !== bh && Vh.value === bh.value) return void Bh.push(bh.rank);
-         const Oh = kh > 0 && Vh.value === hh[kh - 1].value;
-         Oh || (xh = 0 === kh && 1 !== Vh.rank), Bh.push(Oh && !xh ? Bh[kh - 1] : Vh.rank)
-       })), Bh
+     function rm(mm) {
+       let {
+         index: xm,
+         asTile: Qm
+       } = mm;
+       const am = Pm[xm];
+       if (void 0 === am) return null;
+       const [, Om] = am;
+       return (0, Xm.createPortal)((0, um.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, um.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, um.jsx)(Om, {
+             className: Qm ? void 0 : "ChatMessageBackground",
+             simple: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L286` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L200) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L286)

```diff
-   42092: (hh, bh, Bh) => {
+   42764: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L289-L291` → after: `L204-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L204-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L204-L208) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L289-L291)

```diff
-       e: () => ph,
-       g: () => dh,
-       j: () => Ih
+       f: () => Fm,
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L293-L330` → after: `L210-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L210-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L210-L218) · [Before (L293-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L293-L330)

```diff
-     var xh = Bh(42101),
-       Vh = Bh(11265),
-       kh = Bh(11342),
-       Oh = Bh(42104),
-       vh = Bh(42113),
-       Zh = Bh(42117),
-       Rh = Bh(11720),
-       nh = Bh(11869),
-       oh = Bh(42125),
-       Wh = Bh(12096),
-       Th = Bh(11111),
-       Hh = Bh(12391),
-       th = Bh(42134),
-       fh = Bh(42143),
-       Xh = Bh(12419),
-       Kh = Bh(42149),
- ... (22 more removed lines; see GitHub link above)
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L332-L347` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L220-L223) · [Before (L332-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L332-L347)

```diff
-     function ih(hh) {
-       return `team-${hh.iconName}`
-     }
-     const Yh = new Map;
-     for (const [Jh, Sh] of Object.entries(lh)) {
-       const hh = ih(Sh),
-         bh = wh.q[Jh];
-       bh && Yh.set(bh.toLowerCase(), {
-         icon: hh,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+     function em() {
+       var mm;
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
+         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L362` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L229-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L229-L241) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L362)

```diff
-       return "string" === typeof hh && Qh && null !== (bh = Yh.get(hh.toLowerCase())) && void 0 !== bh ? bh : null
+       let {
+         show: Qm
+       } = mm;
+       (0, gm.h)(Xm.f, (0, Xm.D)());
+       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       return (0, cm.useEffect)((() => {
+         var mm;
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         showing: Qm,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Ym || void 0 === Ym ? void 0 : Ym.content
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L366-L368` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L246-L247) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L366-L368)

```diff
-       return Lh.add(hh), () => {
-         Lh.delete(hh)
-       }
+       let xm = bm.get(mm);
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L385-L390` → after: `L251-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L251-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L251-L261) · [Before (L385-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L385-L390)

```diff
-       const [bh, Bh, , , xh] = hh.icon;
-       return {
-         width: bh,
-         height: Bh,
-         path: "string" === typeof xh ? xh : xh.join(" ")
-       }
+       let {
+         placement: xm = "bottom"
+       } = mm;
+       const Qm = (0, cm.useRef)(null);
+       return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
+         ref: Qm,
+         id: `clientGameHud-${xm}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L397-L398` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L265) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L397-L398)

```diff
-       var bh;
-       return null !== (bh = Zh.get(hh)) && void 0 !== bh ? bh : null
+       return (0, Ym.d)(Vm(mm))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L402-L403` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L268-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L268-L274) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L402-L403)

```diff
-     function oh(hh, bh) {
-       return nh.has(hh) && !bh(hh)
+     function Pm(mm) {
+       let {
+         children: xm,
+         placement: Qm = "bottom"
+       } = mm;
+       const am = um(Qm);
+       return am ? (0, Km.createPortal)(xm, am) : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L407-L412` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L279-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L279-L288) · [Before (L407-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L407-L412)

```diff
-       return void 0 !== (0, Oh.i)("brands") && void 0 !== (0, Oh.i)("solid")
-     }
- 
-     function Th(hh) {
-       const bh = (0, Oh.f)(hh, (0, Oh.l)(hh));
-       return bh ? vh(bh) : null
+       const mm = (0, Ym.d)(tm);
+       return (0, ym.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === mm ? void 0 : {
+           "--top-hud-floor": `${mm}px`
+         },
+         children: (0, ym.jsx)(Dm, {
+           placement: "topCentre"
+         })
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L415` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L291) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L415)

```diff
-   42170: (hh, bh, Bh) => {
+   42663: (mm, xm, Qm) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L417` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L293-L294) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L417)

```diff
-       e: () => nh,
+       d: () => sm,
+       h: () => Tm,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L419` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L296) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L419)

```diff
-       j: () => vh,
+       m: () => om,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L422-L425` → after: `L299-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L299-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L299-L319) · [Before (L422-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L422-L425)

```diff
-     var xh = Bh(2653);
-     let Vh = null,
-       kh = 0;
-     const Oh = new Set;
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(5871),
+       gm = Qm(5067),
+       Ym = Qm(7107),
+       cm = Qm(23),
+       Km = Qm(2724),
+       ym = Qm(32),
+       em = Qm(42671),
+       Fm = Qm(2762),
+       bm = Qm(16),
+       Vm = Qm(2659),
+       Dm = Qm(1851),
+       um = Qm(13638),
+       Pm = Qm(2683),
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L428` → after: `L322-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L322-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L322-L350) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L428)

```diff
-       return Vh
+       const {
+         loadingOverlayVisible: mm,
+         menuStack: xm
+       } = (0, bm.s)(["loadingOverlayVisible", "menuStack"]), Qm = (0, Ym.h)(), am = (0, Am.d)();
+       return mm || xm.length > 0 || Qm || am
+     }
+ 
+     function Sm(mm, xm, Qm) {
+       const Xm = (0, am.useRef)(Qm);
+       Xm.current = Qm;
+       const Om = (0, am.useRef)({
+         card: mm,
+         ms: 0
+       });
+       (0, am.useEffect)((() => {
+         if (xm || null === mm) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L432` → after: `L400-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L400-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L400-L425) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L432)

```diff
-       return kh
+       const mm = (0, Dm.x)();
+       return (0, Zm.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, Zm.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), mm && (0, Zm.jsx)(Vm.d, {
+           noaAction: "forward"
+         }), !mm && (0, Zm.jsxs)(Zm.Fragment, {
+           children: [(0, Zm.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, Zm.jsx)(Vm.d, {
+               noaAction: "forward"
+             })
+           }), (0, Zm.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+ ... (10 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L436-L437` → after: `L429-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L429-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L429-L468) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L436-L437)

```diff
-       Vh = hh, kh++, (0, xh.e)();
-       for (const bh of Oh) bh()
+       let {
+         covered: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, tm.A)(), am = (0, gm.j)("useInventory");
+       return (0, Zm.jsxs)("div", {
+         className: Om()("ControlsTutorialDiv", {
+           Covered: xm
+         }),
+         children: [(0, Zm.jsx)(sm, {
+           header: Qm("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, Zm.jsx)(sm, {
+           header: Qm("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L441` → after: `L472-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L472-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L472-L516) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L441)

```diff
-       Oh.add(hh)
+       let {
+         showingMovementControls: xm
+       } = mm;
+       const {
+         isTouchScreen: Qm
+       } = (0, bm.s)(["isTouchScreen"]), Xm = (0, Dm.x)(), Om = (0, Pm.d)("OpenShop"), nm = (0, Am.d)(), [Ym, em] = (0, am.useState)(!1);
+       Sm(Ym ? "shop" : null, nm, (() => {
+         em(!1)
+       }));
+       const Vm = `SeenShopControls|${(0,Fm.h)("connectedGame",(mm=>mm.gameNameWithVariation))}`,
+         tm = () => (!(0, Dm.k)() || null !== (0, um.b)("OpenShop")) && !ym.f.getItem(Vm) && Km.d.get("shopInfo") && !xm,
+         Jm = Ym && !nm;
+       return (0, am.useEffect)((() => {
+         Jm && !ym.f.getItem(Vm) && (ym.f.setItem(Vm, !0), (0, Dm.k)() || cm.k.LK("showShopTouchTutorial"))
+       }), [Jm, Vm]), (0, am.useEffect)((() => {
+         const mm = cm.k.subscribe("showShopTutorial", (() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L444` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L519) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L444)

```diff
-   42189: (hh, bh, Bh) => {
+   42647: (mm, xm, Qm) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L446-L447` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L521) · [Before (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L446-L447)

```diff
-       d: () => Oh,
-       g: () => vh
+       b: () => pu
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L449-L451` → after: `L523-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L523-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L523-L532) · [Before (L449-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L449-L451)

```diff
-     var xh = Bh(42191);
-     let Vh = null,
-       kh = null;
+     Qm(42641);
+     var am = Qm(2574),
+       Xm = Qm(1969),
+       Om = Qm(54),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(42654),
+       cm = Qm(1920),
+       Km = Qm(2653),
+       ym = Qm(1375);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L454-L456` → after: `L535-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L535-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L535-L570) · [Before (L454-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L454-L456)

```diff
-       return Vh ??= Bh.e(87).then((() => Bh(45051))).catch((hh => {
-         throw Vh = null, hh
-       })), Vh
+       const mm = 2e3,
+         [xm, Qm] = (0, Om.useState)(null),
+         [am, Xm] = (0, Om.useState)(null),
+         nm = (0, Om.useRef)(null);
+       (0, cm.d)("showBottomMessage", (xm => {
+         let {
+           message: Qm,
+           timeoutLength: am = mm,
+           type: Om,
+           raised: gm
+         } = xm;
+         Xm({
+           message: Qm,
+           type: Om,
+           raised: gm
+         }), clearTimeout(nm.current), nm.current = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L460-L502` → after: `L578-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L578-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L578-L591) · [Before (L460-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L460-L502)

```diff
-       return kh ??= Promise.all([Oh(), (0, xh.f)()]).then((hh => {
-         let [bh] = hh;
-         return bh
-       }), (hh => {
-         throw kh = null, hh
-       })), kh
-     }
-   },
-   42162: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => bb,
-       g: () => Zb,
-       i: () => Ah,
-       k: () => Eh,
-       n: () => Vb,
-       o: () => uh,
- ... (27 more removed lines; see GitHub link above)
+       let mm;
+       const xm = () => {
+           clearTimeout(mm), mm = setTimeout((() => {
+             bm.gameBridge.latest("connectedGame").replay || (Fm.k.LK("kickedForAfk"), bm.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, Vm.navigatePreserveSearch)("/"))
+           }), 3e5)
+         },
+         Qm = () => {
+           clearTimeout(mm)
+         };
+       return window.addEventListener("focus", Qm), window.addEventListener("blur", xm), () => {
+         window.removeEventListener("blur", xm), window.removeEventListener("focus", Qm), clearTimeout(mm)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L504-L508` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L593-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L593-L598) · [Before (L504-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L504-L508)

```diff
-     const wh = {
-         latin: mh(Xh),
-         rest: mh(Kh)
-       },
-       lh = new RegExp(`[${wh.rest.map((hh=>{let[bh,Bh]=hh;return`\\u{${bh.toString(16)}}-\\u{${Bh.toString(16)}}`})).join("")}]`, "u");
+     var Pm = Qm(42663),
+       tm = Qm(16),
+       Jm = Qm(5067),
+       Am = Qm(32),
+       Zm = Qm(1469);
+     const km = "SeenSurvivalTouchArm";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L510-L513` → after: `L600-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L600-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L600-L610) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L510-L513)

```diff
-     function Ch(hh) {
-       return bh => {
-         console.warn(`[bloxd-wasm-client] the text font's ${hh} file did not load`, bh)
-       }
+     function om() {
+       return (0, ym.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, ym.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L515-L555` → after: `L612-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L612-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L612-L655) · [Before (L515-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L515-L555)

```diff
-     const ih = ["latin", "rest"];
-     const Yh = new Set,
-       Qh = new Set;
-     let Lh = !1;
-     var ph = Bh(42189),
-       dh = Bh(12839),
-       Ih = Bh(12198),
-       Jh = Bh(12401),
-       Sh = Bh(12538),
-       ah = Bh(12661),
-       Nh = Bh(12678),
-       gh = Bh(12697),
-       Fh = Bh(42082);
-     const sh = {
-         youtube: dh.h,
-         "person-military-pointing": Ih.h,
- ... (25 more removed lines; see GitHub link above)
+     const Sm = (0, Om.memo)((function() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), xm = (0, Pm.m)(), [Qm, am] = (0, Om.useState)((() => !Am.f.getItem(km))), Xm = (0, Om.useRef)(0);
+       if ((0, Om.useEffect)((() => {
+           if (!Qm || xm) return;
+           Am.f.setItem(km, !0);
+           const mm = performance.now(),
+             Om = setTimeout((() => {
+               am(!1)
+             }), 9e3 - Xm.current);
+           return () => {
+             clearTimeout(Om), Xm.current += performance.now() - mm
+           }
+         }), [Qm, xm]), !Qm) return null;
+       const nm = [
+ ... (28 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L558` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L658-L660) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L558)

```diff
-       return yh
+       var mm;
+       const xm = null === (mm = document.querySelector(".JoystickZone")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
+       return xm && xm.width > 0 ? xm : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L560` → after: `L662-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L662-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L662-L786) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L560)

```diff
-     const Uh = new Set;
+     const Gm = (0, Om.memo)((function() {
+         const {
+           t: mm
+         } = (0, Zm.A)(), xm = (0, Pm.m)();
+         (0, Tm.d)();
+         const [Qm, am] = (0, Om.useState)((() => Am.f.getItem(km) ? null : "move")), Xm = (0, Om.useRef)({
+           step: Qm,
+           covered: xm
+         });
+         Xm.current = {
+           step: Qm,
+           covered: xm
+         };
+         const nm = null !== Qm;
+         (0, Om.useEffect)((() => {
+           if (nm) return (0, dm.e)()
+ ... (109 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L563-L565` → after: `L789-L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L789-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L789-L827) · [Before (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L563-L565)

```diff
-       return Uh.add(hh), () => {
-         Uh.delete(hh)
-       }
+       let {
+         goals: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Zm.A)(), {
+         steps: am,
+         current: Xm
+       } = xm, Om = am.filter((mm => mm.done)).length, nm = am[Xm];
+       return (0, ym.jsxs)("div", {
+         className: gm()("StarterGoalsCard", {
+           AllDone: void 0 === nm
+         }),
+         children: [(0, ym.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, ym.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L567-L577` → after: `L829-L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L829-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L829-L831) · [Before (L567-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L567-L577)

```diff
- 
-     function Mh() {
-       yh++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Yh.clear(), Qh.clear(), Lh = !1, Ph = "all") : "none" === Ph && (Ph = "notBoards");
-       for (const hh of Uh) hh()
-     }(0, Wh.j)((() => {
-       Mh(!1)
-     })), (0, Zh.t)((() => {
-       (function() {
-         const hh = zh;
-         return zh = !1, hh
-       })() && Mh(!1)
+     var Nm = Qm(1835);
+     const wm = (0, Om.memo)((function() {
+       return (0, Tm.d)(), (0, ym.jsx)(Im, {})
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L579` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L833) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L579)

```diff
-     const Eh = new class {
+     class Im extends Om.Component {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L581-L598` → after: `L835-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L835-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L835-L838) · [Before (L581-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L581-L598)

```diff
-         this.loaded = hh, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(fh, `url(${(0,th.d)()}) format("woff2")`, {
-             unicodeRange: Xh
-           }).load().then((hh => {
-             document.fonts.add(hh), this.land("latin")
-           }), Ch("Latin"));
-           const hh = new FontFace(fh, `url(${(0,th.f)()}) format("woff2")`, {
-             unicodeRange: Kh,
-             display: "swap"
-           });
-           document.fonts.add(hh), hh.loaded.then((() => {
-             this.land("rest")
-           }), Ch("rest")), this.rest = hh, this.restWanted && hh.load()
- ... (2 more removed lines; see GitHub link above)
+         super(mm), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L600-L604` → after: `L840-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L840-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L840-L845) · [Before (L600-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L600-L604)

```diff
-       land(hh) {
-         this.landed.add(hh), this.loaded(hh)
-       }
-       drawsWithout(hh, bh) {
-         return !this.landed.has(hh) && ("latin" === hh || lh.test(bh) || bh.includes("\\u"))
+       componentDidMount() {
+         this.sub = Fm.k.subscribe("TopRightHelper", (mm => {
+           this.showQueue.push(mm), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L606-L608` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L847-L848) · [Before (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L606-L608)

```diff
-       loadRest() {
-         var hh;
-         this.restWanted || (this.restWanted = !0, null === (hh = this.rest) || void 0 === hh || hh.load())
+       componentWillUnmount() {
+         Fm.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L610-L613` → after: `L850-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L850-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L850-L862) · [Before (L610-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L610-L613)

```diff
-       async untilLoadedFor(hh) {
-         await this.load(), this.loadFor(hh), await document.fonts.load(`16px '${fh}'`, hh).catch((bh => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", hh, bh)
-         }))
+       componentDidUpdate(mm, xm) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L615-L616` → after: `L864-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L864-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L864-L902) · [Before (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L615-L616)

```diff
-       loadFor(hh) {
-         !this.restWanted && lh.test(hh) && this.loadRest()
+       render() {
+         let mm, xm, Qm, am, Xm, Om = !0;
+         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, mm = "slideIn") : "slideOut" === this.state.currState ? mm = "slideOut" : null === this.currMessage && (Om = !1), this.currMessage) {
+           const Om = this.currMessage.color || "rgb(102, 102, 102)";
+           xm = {
+             width: this.currMessage.width || "250px",
+             height: this.currMessage.height || "70px",
+             animation: "1s " + ("slideOut" === mm ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
+           }, Qm = {
+             backgroundColor: Om
+           }, am = {
+             animation: "2s " + ("slideOut" === mm ? "CloseNotification" : "ExpandNotification")
+           }, Xm = {
+             fontSize: this.currMessage.fontSize || "16px",
+             animation: "2s " + ("slideOut" === mm ? "textDisappear" : "textAppear")
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L629-L639` → after: `L938-L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L938-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L938-L955) · [Before (L629-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L629-L639)

```diff
-       if (hh === Gh) return;
-       const bh = Gh;
-       Gh = hh,
-         function(hh) {
-           if (Lh) return !0;
-           const bh = hh.flatMap((hh => null === hh ? [] : [(0, Hh.Qb)(hh)]));
-           for (const Bh of Qh)
-             for (const hh of bh)
-               if (Bh.includes(hh)) return !0;
-           return !1
-         }([bh, hh]) && Mh()
+       let {
+         idx: xm,
+         draggedInfo: Qm,
+         specialItemInfo: am,
+         craftFlyHoldbackInfo: Xm,
+         ...Om
+       } = mm;
+       const nm = xm === zm ? am : null;
+       return (0, ym.jsx)(Qx, {
+         idx: xm,
+         draggedHeld: Rm(Qm, xm),
+         specialHeld: Rm(am, xm),
+         craftHeld: Rm(Xm, xm),
+         specialName: null === nm || void 0 === nm ? void 0 : nm.name,
+         specialAmount: null === nm || void 0 === nm ? void 0 : nm.amount,
+         specialAttributes: null === nm || void 0 === nm ? void 0 : nm.attributes,
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L643-L644` → after: `L1036-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1036-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1036-L1139) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L643-L644)

```diff
-       if ("none" === Ph || null === hh) return;
-       hh(Dh, "all" === Ph ? 0 : jh, new Uint8Array(0)) && (Ph = "none")
+       var xm, Qm, am, Xm;
+       let {
+         slotIdx: nm
+       } = mm;
+       const Ym = (0, qm.h)("hotbar", (mm => {
+           var xm;
+           return null !== (xm = mm.items[nm]) && void 0 !== xm ? xm : null
+         })),
+         em = (0, qm.h)("hotbar", (mm => mm.ammo)),
+         Fm = (0, Jm.g)("maxAuraLevel"),
+         bm = (0, Mm.h)(),
+         Vm = (0, Em.d)(),
+         Dm = (0, Om.useMemo)((() => {
+           if (Ym) {
+             var mm, xm, Qm, am;
+             const gm = Ym.displayName,
+ ... (88 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L646-L647` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1141) · [Before (L646-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L646-L647)

```diff
-     const Bb = new Map,
-       xb = new Map;
+     let nx = 0;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L650-L654` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1144) · [Before (L650-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L650-L654)

```diff
-       xb.clear();
-       for (const [hh, {
-           image: bh
-         }] of Bb) null !== bh && xb.set(hh, bh);
-       Bb.clear(), Mh(!1)
+       return nx += 1, nx
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L657-L693` → after: `L1147-L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1147-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1147-L1153) · [Before (L657-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L657-L693)

```diff
-     function kb(hh, bh, Bh) {
-       var xh;
-       const Vh = Bh ? `${hh}#${Bh.join(",")}` : hh,
-         kh = Bb.get(Vh);
-       if (kh) return kh.image;
-       const Oh = {
-         image: null !== (xh = xb.get(Vh)) && void 0 !== xh ? xh : null
-       };
-       return Bb.set(Vh, Oh), bh().then((async hh => {
-         if (null === hh) return null;
-         const bh = new Image;
-         bh.crossOrigin = "anonymous", bh.src = hh, await bh.decode();
-         const xh = await createImageBitmap(bh);
-         if (!Bh) return xh;
-         try {
-           return function(hh, bh) {
- ... (21 more removed lines; see GitHub link above)
+     function Yx(mm, xm) {
+       let Qm = 0;
+       for (const am of mm) "ingredient" !== am.kind && am.ZY === xm && (Qm += am.amount);
+       return Qm > 0 ? {
+         idx: xm,
+         amount: Qm
+       } : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L697-L758` → after: `L1157-L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1157-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1157-L1204) · [Before (L697-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L697-L758)

```diff
-       return Ob.has(hh) ? kb(`icon:${hh}`, (async () => {
-         var bh, Bh;
-         return null !== (bh = null === (Bh = (0, Th.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : (await (0, ph.d)()).ingameIconUrl(hh)
-       })) : null
-     }
-     let nb = "unasked";
-     const ob = {
-       get canSeeRealPlayerNames() {
-         return nh.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return nh.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return Gh
-       },
- ... (46 more removed lines; see GitHub link above)
+       var xm, Qm;
+       let {
+         anim: am,
+         onComplete: Xm
+       } = mm;
+       const nm = null !== (xm = am.delayMs) && void 0 !== xm ? xm : 0,
+         Ym = null !== (Qm = am.durationMs) && void 0 !== Qm ? Qm : 350,
+         [cm, Km] = (0, Om.useState)(am.from),
+         [em, Fm] = (0, Om.useState)(0 === nm),
+         [bm, Vm] = (0, Om.useState)(!1),
+         Dm = (0, Om.useRef)(!1);
+       return (0, Om.useEffect)((() => {
+         let mm, xm;
+         const Qm = () => {
+             Dm.current = !0, Fm(!0), mm = requestAnimationFrame((() => {
+               xm = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L760-L763` → after: `L1206-L1246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1206-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1206-L1246) · [Before (L760-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L760-L763)

```diff
-   },
-   42176: (hh, bh, Bh) => {
-     function xh() {
-       return Bh(42179)
+     var cx = Qm(1351),
+       Kx = Qm(1361),
+       yx = Qm(447),
+       ex = Qm(8405),
+       Fx = Qm(8401),
+       bx = Qm(5222),
+       Vx = Qm(7065),
+       Dx = Qm(8381),
+       ux = Qm(8349),
+       Px = Qm(8392);
+     var tx = Qm(8362),
+       Jx = Qm(1391);
+     const Ax = "--touch-hotbar-moved-keys-reach";
+ 
+     function Zx(mm) {
+       var xm, Qm, am;
+ ... (25 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L767` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1274-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1274-L1275) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L767)

```diff
-       return Bh(42181)
+       var mm, xm;
+       return null !== (mm = null === (xm = Ux) || void 0 === xm ? void 0 : xm.state) && void 0 !== mm ? mm : null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L771-L787` → after: `L1279-L1291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1279-L1291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1279-L1291) · [Before (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L771-L787)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
-     }
-     Bh.d(bh, {
-       c: () => kh,
-       d: () => xh,
-       f: () => Vh
-     })
-   },
-   42065: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => xh
-     });
-     const xh = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (1 more removed lines; see GitHub link above)
+       const xm = function(mm) {
+           return hx.flatMap((xm => {
+             if ("draggedInfo" !== xm && "specialItemInfo" !== xm) return [mm[xm]];
+             const Qm = mm[xm];
+             return [Qm, ...fx.map((mm => null === Qm || void 0 === Qm ? void 0 : Qm[mm]))]
+           }))
+         }(mm),
+         Qm = null === Ux || (am = Ux.key, Xm = xm, !am.every(((mm, xm) => Object.is(mm, Xm[xm]))));
+       var am, Xm;
+       Ux = {
+         state: mm,
+         key: xm
+       }, Qm && Fm.k.LK("inventoryDraggedItemUpdated", mm)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L802-L803` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1294-L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1294-L1295) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L802-L803)

```diff
-     function Zh(hh) {
-       return Array.from(hh).length
+     function Ix() {
+       Ux = null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L807-L840` → after: `L1583-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1583-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1583-L1586) · [Before (L807-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L807-L840)

```diff
-       const bh = [""];
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         xh = "";
-       const Vh = () => {
-         bh.push(""), Bh = 0, xh = ""
-       };
-       for (const kh of hh.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(kh)) Vh();
-         else if (/^\s+$/.test(kh)) xh += kh;
-       else if (kh.length > 0) {
-         const hh = Array.from(kh);
-         Bh > 0 && Bh + xh.length + hh.length > vh && Vh(), bh[bh.length - 1] += xh, Bh += xh.length, xh = "";
-         for (const xh of hh) Bh >= vh && Vh(), bh[bh.length - 1] += xh, Bh++
-       }
-       return bh[bh.length - 1] += xh, bh
-     }
- ... (18 more removed lines; see GitHub link above)
+       let {
+         player: xm
+       } = mm;
+       return xm.some((mm => null !== mm && im.sc.includes(mm.name)))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L844` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1590) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L844)

```diff
-       return "object" === typeof hh && null !== hh
+       mm.creative || Am.f.getItem("LogInInventoryRedDotTutorialComplete") || (lx(mm) ? (Fm.k.LK("RedDotOpenInventoryIcon", !0), Fm.k.LK("TouchTutorialOpenInventoryIcon", !0)) : (Fm.k.LK("RedDotOpenInventoryIcon", !1), Fm.k.LK("TouchTutorialOpenInventoryIcon", !1)))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L847-L849` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1593-L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1593-L1594) · [Before (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L847-L849)

```diff
-     function mh(hh, bh) {
-       const Bh = "number" === typeof hh ? hh : "string" === typeof hh ? Number(hh.replace("px", "")) : NaN;
-       return Number.isFinite(Bh) && Bh > 0 ? Bh : bh
+     function ix() {
+       (0, ox.q)(), cx.d.toggleDialog("inventory")
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L853` → after: `L1636-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1636-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1636-L1656) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L853)

```diff
-       return Kh(hh) ? hh : void 0
+       const [xm, Qm, am] = function(mm) {
+         const xm = parseInt(mm.substring(1), 16),
+           Qm = (xm >> 16) / 255,
+           am = (xm >> 8 & 255) / 255,
+           Xm = (255 & xm) / 255,
+           Om = Math.max(Qm, am, Xm),
+           nm = Math.min(Qm, am, Xm),
+           gm = (Om + nm) / 2,
+           Ym = Om - nm;
+         if (0 === Ym) return [0, 0, gm];
+         const cm = Ym / (1 - Math.abs(2 * gm - 1));
+         let Km;
+         Km = Om === Qm ? (am - Xm) / Ym % 6 : Om === am ? (Xm - Qm) / Ym + 2 : (Qm - am) / Ym + 4;
+         return [(60 * Km + 360) % 360, cm, gm]
+       }(mm), Xm = 0 === Qm ? 0 : Math.min(.6, Qm + .03), Om = am > .5 ? -1 : 1, nm = Cx(am + .09 * Om);
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L857-L858` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1660) · [Before (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L857-L858)

```diff
-       const bh = "number" === typeof hh ? nh.s[hh] : hh;
-       return "string" === typeof bh && Object.hasOwn(nh.f, bh) ? nh.f[bh] : void 0
+       return Math.min(1, Math.max(0, mm))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L861-L862` → after: `L1663-L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1663-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1663-L1670) · [Before (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L861-L862)

```diff
-     function Ch(hh, bh) {
-       return "string" === typeof hh ? hh : Kh(hh) ? "string" === typeof hh.translationKey ? bh.translate(hh.translationKey, hh.params).map((hh => "string" === typeof hh ? hh : hh.icon)).join("") : "string" === typeof hh.entityName ? bh.shownPlayerName(hh.entityName) : "" : void 0 … [truncated]
+     function Rx(mm, xm, Qm) {
+       const am = (1 - Math.abs(2 * Qm - 1)) * xm,
+         Xm = am * (1 - Math.abs(mm / 60 % 2 - 1)),
+         Om = Qm - am / 2;
+       let nm;
+       return nm = mm < 60 ? [am, Xm, 0] : mm < 120 ? [Xm, am, 0] : mm < 180 ? [0, am, Xm] : mm < 240 ? [0, Xm, am] : mm < 300 ? [Xm, 0, am] : [am, 0, Xm], "#" + nm.map((mm => function(mm) {
+         return Math.round(255 * mm).toString(16).padStart(2, "0")
+       }(mm + Om))).join("")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L865-L925` → after: `L1676-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1676-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1676-L1692) · [Before (L865-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L865-L925)

```diff
-     function ih(hh, bh, Bh, xh) {
-       if (!Array.isArray(hh)) return [];
-       const Vh = [];
-       for (const nh of hh) {
-         var kh, Oh, vh, Zh, Rh;
-         if (Kh(nh) && "chatTag" in nh) {
-           Vh.push({
-             kind: "rank",
-             rank: nh
-           });
-           continue
-         }
-         if (Kh(nh) && "icon" in nh && !("mainRGB" in nh)) {
-           const hh = wh(nh.style);
-           Vh.push({
-             kind: "icon",
- ... (45 more removed lines; see GitHub link above)
+     function QQ() {
+       (0, Om.useEffect)((() => function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Qm = null,
+           am = -1 / 0,
+           Xm = null;
+         const Om = () => {
+           Xm = null;
+           const Om = (0, mQ.h)((0, xQ.c)());
+           Om !== Qm && (Qm = Om, am = xm(), mm(Om))
+         };
+         Om();
+         const nm = (0, xQ.h)((() => {
+           null === Xm && (Xm = setTimeout(Om, Math.max(0, am + 500 - xm())))
+         }));
+         return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L927-L933` → after: `L1694-L1697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1694-L1697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1694-L1697) · [Before (L927-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L927-L933)

```diff
-         Vh.push({
-           kind: "text",
-           text: Ch(hh, Bh),
-           size: Hh,
-           colour: fh,
-           face: Xh,
-           opacity: lh
+       }((mm => {
+         bm.gameBridge.send("setServerCookie", {
+           key: Hx.d,
+           value: mm
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L935-L940` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1699) · [Before (L935-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L935-L940)

```diff
-       }
-       return Vh
-     }
- 
-     function Yh(hh) {
-       return void 0 !== hh && "rank" !== hh.kind
+       }))), [])
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L944-L950` → after: `L1717-L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1717-L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1717-L1719) · [Before (L944-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L944-L950)

```diff
-       const Bh = Yh(hh),
-         xh = Yh(bh);
-       return void 0 === hh && !xh || !Bh && void 0 === bh ? 0 : Bh !== xh ? .5 * th.HORIZONTAL_PADDING : 0
-     }
- 
-     function Lh(hh) {
-       return "bar" === hh.kind ? hh.height : "rank" === hh.kind ? th.DEFAULT_FONT_SIZE : hh.size
+       for (let Qm = 0; Qm < mm.length; Qm++)
+         if (mm[Qm].identifier === xm) return mm[Qm];
+       return null
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L953-L957` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1722-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1722-L1723) · [Before (L953-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L953-L957)

```diff
-     function ph(hh, bh, Bh) {
-       return "icon" === hh.kind ? hh.size : "bar" === hh.kind ? hh.width : "rank" === hh.kind ? hh.rank.icon === nh.j ? Th.b + th.HORIZONTAL_PADDING : function(hh, bh) {
-         const Bh = bh.rankIcon(hh.rank.icon);
-         return Bh ? fh * (Bh.width / Bh.height) : fh
-       }(hh, Bh) + th.HORIZONTAL_PADDING : (Bh.glyphsShown(hh.text), bh.font = Xh(hh), bh.measureText(hh.text).width)
+     function uQ(mm, xm) {
+       return null !== DQ(mm, xm)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L959-L972` → after: `L1725-L1759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1725-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1725-L1759) · [Before (L959-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L959-L972)

```diff
- 
-     function dh(hh, bh, Bh) {
-       if (0 === hh.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let xh = 0;
-       for (const Oh of hh) xh = Math.max(xh, Lh(Oh));
-       const Vh = [];
-       let kh = Qh(void 0, hh[0]);
-       for (let Oh = 0; Oh < hh.length; Oh++) {
-         const xh = kh;
-         kh += ph(hh[Oh], bh, Bh), kh += Qh(hh[Oh], hh[Oh + 1]), Vh.push({
+     var PQ = Qm(7577),
+       tQ = Qm(1546);
+     const JQ = ["touchstart", "touchend", "touchcancel"];
+     const AQ = new class {
+       constructor() {
+         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = mm => {
+           this.touchesDown = mm.touches.length, this.due && 0 === this.touchesDown && this.putBack()
+         }
+       }
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+ ... (19 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L974-L975` → after: `L1761-L1770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1761-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1761-L1770) · [Before (L974-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L974-L975)

```diff
-           width: kh - xh
-         })
+           y: xm,
+           viewportTop: Qm,
+           viewportLeft: am
+         } = this.saved, Xm = window.visualViewport;
+         if (window.scrollX === mm && window.scrollY === xm && Xm.offsetTop === Qm && Xm.offsetLeft === am || window.scrollTo(mm, xm), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const mm of JQ) window.removeEventListener(mm, this.countTouches, {
+             capture: !0
+           })
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L977-L980` → after: `L1772-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1772-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1772-L1927) · [Before (L977-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L977-L980)

```diff
-       return {
-         width: kh,
-         height: xh + th.VERTICAL_PADDING,
-         sizes: Vh
+     };
+     PQ.d.onRelease((() => {
+       AQ.keyboardSettled()
+     }));
+     var ZQ = Qm(13565),
+       kQ = Qm(13558),
+       oQ = Qm(1136);
+ 
+     function SQ() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), [xm, Qm] = (0, Om.useState)(!1), [am, Xm] = (0, Om.useState)(0), [nm, Ym] = (0, Om.useState)(null), cm = (0, Om.useRef)(null), Km = (0, Om.useRef)(null), em = (0, ZQ.p)(), Fm = (0, ZQ.l)();
+       (0, Om.useEffect)((() => {
+         if (!xm) return;
+         const mm = mm => {
+           var xm;
+ ... (140 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L984-L989` → after: `L1934-L1941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1934-L1941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1934-L1941) · [Before (L984-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L984-L989)

```diff
-     function Ih(hh, bh, Bh, xh, Vh, kh, Oh) {
-       bh += Qh(void 0, hh[0]);
-       for (let vh = 0; vh < hh.length; vh++) {
-         const Zh = Jh(hh[vh], bh, Bh, xh, Vh, kh, Oh);
-         bh += 0 === Zh ? 0 : Zh + Qh(hh[vh], hh[vh + 1])
-       }
+     function IQ() {
+       var mm, xm;
+       (0, KQ.b)();
+       const Qm = null !== (mm = null === (xm = (0, qx.d)()) || void 0 === xm ? void 0 : xm.getBoundButton("keyboardChannel")) && void 0 !== mm ? mm : null;
+       return Qm ? (0, ym.jsx)(cQ.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: Qm
+       }) : null
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L992` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1944-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1944-L1958) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L992)

```diff
-     function Jh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
+     function EQ() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), {
+         isTouchScreen: xm,
+         isChatFoldedByPostMatch: Qm,
+         isUiHiddenByPostMatch: am,
+         isUiHiddenByCamera: Xm
+       } = (0, tm.s)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), nm = (0, UQ.c)("experimentalNewHud"), Ym = nm && xm && !am && !Qm, em = (0, Gx.b)(), Fm = xm && em, Vm = (0, Cm.x)(), [um, Pm] = (0, Om.useState)(!1), Jm = (0, Om.use … [truncated]
+         Am.current = mm, Pm(mm)
+       }, om = (0, Om.useRef)(null), Sm = (0, GQ.e)(om), {
+         messages: Tm,
+         reportedPlayers: dm,
+         channel: sm
+       } = (0, eQ.i)(), Gm = (0, Om.useRef)(0), fm = (0, Om.useRef)(""), hm = (0, Om.useRef)(null);
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L994-L1005` → after: `L1960-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1960-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1960-L1984) · [Before (L994-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L994-L1005)

```diff
-       if ("icon" === hh.kind) {
-         var Rh;
-         const xh = Bh + th.VERTICAL_PADDING / 2,
-           vh = null !== (Rh = hh.opacity) && void 0 !== Rh ? Rh : 1,
-           Zh = (0, Hh.d)(hh.icon);
-         var oh;
-         if (Zh) return gh(Zh, bh, xh, hh.size, null !== (oh = hh.colour) && void 0 !== oh ? oh : "white", vh, Vh), hh.size;
-         if ((0, Hh.j)(hh.icon, kh.isItemName)) {
-           const Bh = kh.rankIcon(hh.icon);
-           var Kh;
-           if (Bh) gh(Bh, bh, xh, hh.size, null !== (Kh = hh.colour) && void 0 !== Kh ? Kh : "white", vh, Vh);
-           return hh.size
+       Um = hm, (0, Om.useEffect)((() => {
+         if (!(0, nQ.isIOS)()) return;
+         const mm = Um.current;
+         let xm = null;
+         const Qm = Qm => {
+             const am = Qm.changedTouches[0];
+             xm = "none" === getComputedStyle(mm).pointerEvents ? {
+               id: am.identifier,
+               y: am.clientY
+             } : null
+           },
+           am = Qm => {
+             const am = xm,
+               Xm = am && DQ(Qm.changedTouches, am.id);
+             Xm && (Qm.preventDefault(), mm.scrollBy({
+               top: am.y - Xm.clientY,
+ ... (9 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1007-L1014` → after: `L1986-L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1986-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1986-L1992) · [Before (L1007-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1007-L1014)

```diff
-         const nh = kh.iconImage(hh.icon);
-         return nh && Oh.push({
-           image: nh,
-           x: bh,
-           y: xh,
-           size: hh.size,
-           opacity: vh
-         }), hh.size
+       }), [Um]);
+       const [wm, Im] = (0, Om.useState)(!1), [Em, Bm] = (0, Om.useState)(!1), pm = (0, Om.useRef)(wm), lm = (0, Om.useRef)(null), Mm = (0, Om.useRef)(!1), Wm = (0, Om.useRef)(null), jm = (0, Om.useRef)(null), qm = (0, Om.useRef)(null), zm = (0, Om.useRef)(null), Lm = (0, Om.useRe … [truncated]
+       Lm.current = Qx;
+       const Rm = (0, Dm.h)();
+ 
+       function Hm() {
+         km(!0), zm.current.style.display = "flex", (0, nQ.isIOS)() && qm.current.focus()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1016-L1039` → after: `L1994-L1996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1994-L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1994-L1996) · [Before (L1016-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1016-L1039)

```diff
-       if ("bar" === hh.kind) return (0, Wh.l)(Vh, hh.bar, {
-         x: bh,
-         y: Bh + (xh - hh.height) / 2,
-         width: hh.width,
-         height: hh.height
-       }), hh.width;
-       if ("rank" === hh.kind) {
-         const Oh = null !== vh && void 0 !== vh ? vh : ph(hh, Vh, kh);
-         return function(hh, bh, Bh, xh, Vh, kh, Oh) {
-           var vh, Zh;
-           const {
-             rank: Rh
-           } = hh;
-           if (Rh.icon === nh.j) return void(0, Th.f)(kh, bh, Bh, xh, Vh, ((hh, bh, Bh, xh, Vh, Oh) => {
-             Fh(kh, hh, bh, Bh, xh, Vh, Oh)
-           }));
- ... (8 more removed lines; see GitHub link above)
+ 
+       function mx() {
+         Jm.current = !1, km(!1), qm.current.blur()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1041-L1045` → after: `L1998-L2020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1998-L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1998-L2020) · [Before (L1041-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1041-L1045)

```diff
-       if (0 === hh.text.length) return 0;
-       const mh = Xh(hh);
-       Vh.font = mh;
-       const wh = null !== vh && void 0 !== vh ? vh : Vh.measureText(hh.text).width;
-       return (0, Wh.u)(Vh, null !== (Zh = hh.opacity) && void 0 !== Zh ? Zh : 1, (() => {
+ 
+       function xx(mm) {
+         pm.current = mm, Im(mm)
+       }
+ 
+       function Qx() {
+         const mm = qm.current.value;
+         qm.current.value = "", ax(mm)
+       }
+ 
+       function ax(mm) {
+         (0, eQ.h)(mm), (0, TQ.g)(), Gm.current = 0, xx(!1)
+       }
+ 
+       function Xx(mm, xm) {
+         0 === Gm.current && (fm.current = qm.current.value);
+ ... (7 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1047-L1054` → after: `L2022-L2246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2022-L2246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2022-L2246) · [Before (L1047-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1047-L1054)

```diff
-         ! function(hh, bh, Bh, xh, Vh, kh) {
-           const Oh = th.TEXT_SHADOW_WIDTH;
-           kh.font = xh, kh.fillStyle = "black";
-           for (const vh of [-1, 1])
-             for (const xh of [-1, 1]) kh.fillText(hh, bh + Oh * vh, Bh + Oh * xh);
-           kh.fillStyle = Vh, kh.fillText(hh, bh, Bh)
-         }(hh.text, bh, Sh(Bh, xh), mh, null !== (kh = hh.colour) && void 0 !== kh ? kh : "white", Vh)
-       })), wh
+         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         null === (mm = Wm.current) || void 0 === mm || mm.scroll(xm)
+       }
+       return (0, OQ.e)(!0, um, "ChatComponent", !0), (0, sQ.b)("ChatOpen", um), (0, Om.useEffect)((() => ((0, TQ.p)(um), () => {
+           (0, TQ.p)(!1)
+         })), [um]), (0, rQ.r)(), (0, cm.d)("appManagerUpdated|menuStack", (() => {
+           (0, YQ.v)() && km(!1)
+         })), (0, Om.useEffect)((() => {
+           qm.current.addEventListener("blur", (mm => {
+             if (null === qm.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((mm => mm.classList.contains("ChatInputChannel") || mm.classList.contains("ChatMsgSelectWrapper"))) || ((0, nQ.isMobile)() && Jm.current && "" !== qm.current.value && Lm.current(), km(!1))
+           }));
+           const mm = mm => {
+             om.current.contains(mm.target) || (0, vQ.j)(mm.target) || km(!1)
+           };
+           document.addEventListener("touchstart", mm, {
+ ... (209 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1057-L1058` → after: `L2256-L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2256-L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2256-L2269) · [Before (L1057-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1057-L1058)

```diff
-     function Sh(hh, bh) {
-       return hh + bh - th.VERTICAL_PADDING + 5
+     function qQ(mm, xm, Qm, am) {
+       mm.style.display = "";
+       const Xm = mm.offsetWidth,
+         Om = mm.offsetHeight,
+         nm = Math.min(Math.max((xm.left + xm.right) / 2 - Xm / 2, 8), window.innerWidth - 8 - Xm);
+       let gm = xm.top - Qm - Om;
+       const Ym = [...am].sort(((mm, xm) => xm.top - mm.top));
+       for (const cm of Ym) nm < cm.right && nm + Xm > cm.left && gm < cm.bottom && gm + Om > cm.top && (gm = cm.top - 8 - Om);
+       return gm < 8 ? (mm.style.display = "none", null) : (mm.style.transform = `translate(${nm-xm.left}px, ${gm-xm.top}px)`, {
+         left: nm,
+         top: gm,
+         right: nm + Xm,
+         bottom: gm + Om
+       })
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1061-L1064` → after: `L2272-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2272-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2272-L2277) · [Before (L1061-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1061-L1064)

```diff
-     function ah(hh, bh, Bh, xh) {
-       const Vh = Sh(bh, Bh);
-       let kh = bh + Bh;
-       for (const Oh of hh) "text" === Oh.kind && Oh.text.length > 0 && (xh.font = Xh(Oh), kh = Math.max(kh, Vh + Math.ceil(xh.measureText(Oh.text).actualBoundingBoxDescent) + th.TEXT_SHADOW_WIDTH + 1));
+     function zQ(mm) {
+       const xm = [];
+       for (const Qm of document.querySelectorAll(mm)) {
+         const mm = Qm.getBoundingClientRect();
+         mm.width > 0 && "visible" === getComputedStyle(Qm).visibility && xm.push(mm)
+       }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1069-L1078` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2282) · [Before (L1069-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1069-L1078)

```diff
-       for (const {
-           image: Bh,
-           x: xh,
-           y: Vh,
-           size: kh,
-           opacity: Oh
-         }
-         of hh) bh.imageSmoothingEnabled = !1, (0, Wh.u)(bh, Oh, (() => {
-         bh.drawImage(Bh, xh, Vh, kh, kh)
-       }))
+       return mm.clientX >= xm.left - 8 && mm.clientX <= xm.right + 8 && mm.clientY >= xm.top - 8 && mm.clientY <= xm.bottom + 8
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1080-L1085` → after: `L2284-L2324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2284-L2324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2284-L2324) · [Before (L1080-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1080-L1085)

```diff
- 
-     function gh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       const vh = xh / Math.max(hh.width, hh.height);
-       (0, Wh.u)(Oh, kh, (() => {
-         Fh(Oh, new Path2D(hh.path), bh + (xh - hh.width * vh) / 2, Bh + (xh - hh.height * vh) / 2, vh, Vh, "black")
-       }))
+     var CQ = Qm(13700);
+     const RQ = 1e3;
+     class HQ {
+       constructor(mm) {
+         this.deps = mm, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(mm) {
+         mm && "armed" === this.phase ? this.setPhase("ready") : mm || "ready" !== this.phase || this.setPhase("armed")
+       }
+       lift() {
+ ... (25 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1088-L1092` → after: `L2347-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2347-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2347-L2356) · [Before (L1088-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1088-L1092)

```diff
-     function Fh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       const vh = th.TEXT_SHADOW_WIDTH;
-       for (const Zh of [-1, 1])
-         for (const kh of [-1, 1]) sh(hh, bh, Bh + vh * Zh, xh + vh * kh, Vh, Oh);
-       sh(hh, bh, Bh, xh, Vh, kh)
+     function Xa(mm) {
+       return mm.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1095-L1096` → after: `L2380-L2423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2380-L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2380-L2423) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1095-L1096)

```diff
-     function sh(hh, bh, Bh, xh, Vh, kh) {
-       hh.save(), hh.translate(Bh, xh), hh.scale(Vh, Vh), hh.fillStyle = kh, hh.fill(bh), hh.restore()
+     function ga(mm, xm) {
+       const Qm = (0, Om.useRef)(xm);
+       Qm.current = xm;
+       const am = (0, Om.useRef)(mm);
+       am.current = mm, (0, Om.useEffect)((() => {
+         if (!mm) return;
+         const xm = mm => {
+             Qm.current(mm)
+           },
+           am = () => {
+             "hidden" === document.visibilityState && xm({
+               cause: "hidden"
+             })
+           },
+           Xm = () => {
+             xm({
+ ... (28 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1099-L1180` → after: `L2426-L2451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2426-L2451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2426-L2451) · [Before (L1099-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1099-L1180)

```diff
-     function qh(hh, bh, Bh) {
-       const xh = "object" === typeof hh && null !== hh ? hh : {},
-         Vh = function(hh, bh, Bh) {
-           if (!Array.isArray(hh) || 0 === hh.length) return [];
-           const xh = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const kh of ih(hh, th.DEFAULT_FONT_SIZE, Bh)) {
-             if ("text" !== kh.kind) {
-               xh[xh.length - 1].items.push({
-                 content: kh,
-                 chars: 1,
-                 size: {
- ... (66 more removed lines; see GitHub link above)
+     function Ya(mm, xm) {
+       const Qm = (0, Om.useRef)(null),
+         am = (0, Om.useRef)(xm);
+       return am.current = xm, (0, Om.useEffect)((() => {
+         if (!mm) return;
+         const {
+           create: xm,
+           elementRef: Xm,
+           ringRef: Om,
+           classPrefix: nm
+         } = am.current, gm = {
+           charging: `${nm}Charging`,
+           armed: `${nm}Armed`,
+           ready: `${nm}Ready`,
+           locked: `${nm}Locked`
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1183` → after: `L2458-L2488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2458-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2458-L2488) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1183)

```diff
-           Nh(xh, hh)
+         });
+         return Qm.current = cm, () => {
+           cm.cancel(), Qm.current = null
+         }
+       }), [mm]), ga(mm, (mm => {
+         const xm = Qm.current;
+         if (null === xm) return;
+         const {
+           keptBehindMovementPanels: Xm,
+           resizeEnds: Om
+         } = am.current;
+         "unlock" === mm.cause && mm.keepsMovement && Xm || "resize" === mm.cause && !(Om && mm.widthChanged) ? xm.suspendArming() : xm.suspend()
+       })), Qm
+     }
+     const va = "data-joystick-tap";
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1187-L1196` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2511) · [Before (L1187-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1187-L1196)

```diff
-     const zh = [{
-       healthFraction: .25,
-       colour: "#ff0000"
-     }, {
-       healthFraction: .5,
-       colour: "#ffaa00"
-     }, {
-       healthFraction: 1,
-       colour: "#00ff00"
-     }];
+     var ya = Qm(5220);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1198-L1203` → after: `L2513-L2546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2513-L2546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2513-L2546) · [Before (L1198-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1198-L1203)

```diff
-     function ch(hh, bh) {
-       const Bh = null === hh || void 0 === hh ? void 0 : hh.foregroundColour;
-       if ("string" === typeof Bh) return Bh;
-       const xh = [...Array.isArray(Bh) && Bh.length > 0 ? Bh : zh].sort(((hh, bh) => hh.healthFraction - bh.healthFraction)),
-         Vh = xh.find((hh => bh <= hh.healthFraction));
-       return (null !== Vh && void 0 !== Vh ? Vh : xh[xh.length - 1]).colour
+     function ea(mm, xm, Qm) {
+       const am = function(mm, xm, Qm) {
+         const am = Qm.map((Qm => ({
+             left: Math.max(0, Qm.left),
+             top: Math.max(0, Qm.top),
+             right: Math.min(mm, Qm.right),
+             bottom: Math.min(xm, Qm.bottom)
+           }))).filter((mm => mm.right > mm.left && mm.bottom > mm.top)),
+           Xm = [...new Set([0, xm, ...am.flatMap((mm => [mm.top, mm.bottom]))])].sort(((mm, xm) => mm - xm)),
+           Om = [];
+         for (let nm = 0; nm < Xm.length - 1; nm++) {
+           const xm = Xm[nm],
+             Qm = Xm[nm + 1],
+             gm = am.filter((mm => mm.top <= xm && mm.bottom >= Qm)).map((mm => [mm.left, mm.right])).sort(((mm, xm) => mm[0] - xm[0]));
+           let Ym = 0;
+           for (const [mm, am] of gm) mm > Ym && Om.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1206-L1208` → after: `L2549-L2565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2549-L2565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2549-L2565) · [Before (L1206-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1206-L1208)

```diff
-     function Dh(hh, bh) {
-       const Bh = ["#000000", "#ffffff"].map((Bh => (bh.fillStyle = Bh, bh.fillStyle = hh, bh.fillStyle)));
-       return Bh[0] === Bh[1] && /^#[0-9a-f]{6}$/.test(Bh[0]) ? parseInt(`${Bh[0].slice(1)}ff`, 16) : null
+     function Fa(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const Xm = [],
+         Om = 2 * Qm / am;
+       for (let nm = 0; nm < am; nm++) {
+         const am = xm - Qm + nm * Om,
+           gm = am + Om,
+           Ym = Math.min(Math.max(xm, am), gm) - xm,
+           cm = Math.sqrt(Math.max(0, Qm * Qm - Ym * Ym));
+         Xm.push({
+           left: mm - cm,
+           top: am,
+           right: mm + cm,
+           bottom: gm
+         })
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1212` → after: `L2570-L2608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2570-L2608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2570-L2608) · [Before (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1212)

```diff
-       return "number" === typeof hh ? Math.max(0, Math.min(1, hh)) : null
+       const xm = mm.getBoundingClientRect(),
+         Qm = {
+           left: xm.left,
+           top: xm.top,
+           right: xm.right,
+           bottom: xm.bottom
+         },
+         am = (0, MQ.h)(mm);
+       if (am.whole) return [Qm];
+       const Xm = function(mm) {
+           const xm = mm.right - mm.left,
+             Qm = mm.bottom - mm.top,
+             am = Math.min(xm, Qm) / 2,
+             Xm = (mm.left + mm.right) / 2,
+             Om = (mm.top + mm.bottom) / 2;
+           return xm >= Qm ? [{
+ ... (23 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1229` → after: `L2612-L2613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2612-L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2612-L2613) · [Before (L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1229)

```diff
-       return "object" !== typeof hh || null === hh || Array.isArray(hh) ? void 0 : hh
+       const xm = mm.getBoundingClientRect();
+       return 0 === xm.width && 0 === xm.height || "visible" !== getComputedStyle(mm).visibility ? [] : [(0, ba.p)(xm, 44)]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1234` → after: `L2617-L2654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2617-L2654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2617-L2654) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1234)

```diff
-       return "string" === typeof hh ? mh(hh, bh) : bh
+       (0, Om.useEffect)((() => {
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => {
+           const mm = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
+             xm = mm.find((mm => mm.classList.contains("TouchInteractHit")));
+           xm !== Xm && (Xm && Om.unobserve(Xm), Xm = xm, xm && Om.observe(xm));
+           const am = Array.from(document.querySelectorAll(bx.c)),
+             nm = [...mm.flatMap((mm => Va(mm))), ...am.flatMap(Da)],
+             gm = function(mm, xm) {
+               const Qm = xm.map((xm => ({
+                 left: xm.left - mm.left,
+                 top: xm.top - mm.top,
+                 right: xm.right - mm.left,
+                 bottom: xm.bottom - mm.top
+               })));
+ ... (22 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1238-L1239` → after: `L2659-L2721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2659-L2721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2659-L2721) · [Before (L1238-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1238-L1239)

```diff
-       return kb(hh.width, Mh)
-     }
+       let {
+         onMove: xm,
+         mode: Qm,
+         speedCurve: am,
+         autorun: Xm = !1,
+         keys: nm
+       } = mm;
+       const gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null),
+         cm = (0, Om.useRef)(null),
+         Km = (0, Om.useRef)(null),
+         em = (0, Om.useRef)(null),
+         Vm = (0, Om.useRef)(null),
+         Dm = (0, Om.useRef)(null),
+         um = (0, Om.useRef)(new Ka).current,
+         Pm = (0, Om.useRef)(null),
+ ... (47 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1241-L1245` → after: `L2723-L2726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2723-L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2723-L2726) · [Before (L1241-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1241-L1245)

```diff
-     function vb(hh, bh) {
-       var Bh;
-       const xh = null !== (Bh = hh.applyTo) && void 0 !== Bh ? Bh : "both";
-       return "both" === xh || xh === bh
-     }
+       function Bm() {
+         const mm = cm.current.getBoundingClientRect();
+         Am.current = qQ(Jm.current, mm, 80, zQ(`.TouchInventoryKey, .TouchSprintKey, ${bx.c}`)), km.current = null !== Am.current && LQ(om.current, Am.current)
+       }
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1247-L1250` → after: `L2728-L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2728-L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2728-L2737) · [Before (L1247-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1247-L1250)

```diff
-     function Zb(hh) {
-       const bh = Ob(hh);
-       return "glow" === hh.style ? bh * Eh : Math.ceil(bh / 2) + 1
-     }
+       function pm() {
+         const {
+           innerWidth: mm,
+           innerHeight: xm
+         } = window, Qm = (0, bx.Q)(wm, mm, xm, (0, bx.X)(rm, mm, xm), sm.current);
+         return {
+           left: Qm[3],
+           bottom: Qm[2]
+         }
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1252-L1281` → after: `L2739-L2747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2739-L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2739-L2747) · [Before (L1252-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1252-L1281)

```diff
-     function Rb(hh, bh, Bh) {
-       var xh, Vh;
-       const kh = null !== (xh = xb(hh.info)) && void 0 !== xh ? xh : {},
-         Oh = "string" === typeof hh.name ? hh.name : "",
-         vh = kh.subtitle;
-       if (Array.isArray(kh.content) && 0 === kh.content.length && !(Array.isArray(vh) && vh.length > 0)) return null;
-       const Zh = "number" === typeof hh.hideNameSeed ? hh.hideNameSeed : null,
-         Rh = "" === Oh || !0 === hh.mesh ? Oh : (0, yh.c)(Oh, !Bh.canSeeRealPlayerNames, Zh);
-       if (!Rh && !kh.content) return null;
-       const oh = "string" === typeof hh.colour ? hh.colour : "default",
-         Th = Object.hasOwn(nh.r, oh) ? nh.r[oh] : void 0,
-         Hh = kh.content ? ih(kh.content, th.DEFAULT_FONT_SIZE, Bh, Th) : [{
-           kind: "text",
-           text: Rh,
-           size: th.DEFAULT_FONT_SIZE,
-           colour: Th
- ... (14 more removed lines; see GitHub link above)
+       function lm() {
+         const {
+           innerWidth: mm,
+           innerHeight: xm
+         } = window, Qm = pm(), am = dm * mm / 100 + Qm.left, Xm = gm.current.offsetHeight || xm, Om = ((0, Jx.k)(mm, xm) ? Pa.j : Pa.i) + Qm.bottom;
+         return {
+           x: Math.min(mm - Im, Math.max(Im, am + Pa.n + fm * mm)),
+           y: Math.min(Xm - Im, Math.max(Im, Xm - Om + hm * Xm))
+         }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1283-L1419` → after: `L2749-L2801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2749-L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2749-L2801) · [Before (L1283-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1283-L1419)

```diff
-       fh.push(...Hh);
-       const mh = Xh && "" !== Oh ? Bh.socialBadge(Oh) : null;
-       null !== mh && fh.push({
-         kind: "rank",
-         rank: uh.j[mh]
-       }), "number" === typeof hh.cv && fh.push({
-         kind: "text",
-         text: ` ${hh.cv}m`,
-         size: th.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const wh = vh ? ih(vh, th.DEFAULT_SUBTITLE_FONT_SIZE, Bh) : null,
-         Ch = xb(kh.healthbar),
-         Yh = xb(kh.border),
-         Qh = Array.isArray(hh.effects) ? hh.effects.filter((hh => "string" === typeof hh && Vb.has(hh))) : [],
-         Lh = dh(fh, bh, Bh),
- ... (121 more removed lines; see GitHub link above)
+ 
+       function Mm(mm) {
+         cm.current.style.transform = `translate(${mm.x-Im}px, ${mm.y-Im}px)`
+       }
+ 
+       function im(mm) {
+         const xm = cm.current;
+         xm.classList.add("Resting"), xm.classList.remove("AutorunHome"), xm.classList.toggle("Returning", mm), xm.style.display = "fixed_hidden" === Qm ? "none" : "block", Mm(lm())
+       }
+ 
+       function Wm() {
+         var mm;
+         if (null !== (mm = Em.current) && void 0 !== mm && mm.locked) {
+           const mm = cm.current;
+           mm.classList.remove("Resting", "Returning"), mm.classList.add("AutorunHome"), mm.style.display = "block", Mm(lm())
+         } else im(!1)
+ ... (37 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1421-L1437` → after: `L2803-L2842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2803-L2842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2803-L2842) · [Before (L1421-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1421-L1437)

```diff
-         },
-         bar: (hh, bh) => {
-           const {
-             y: Bh
-           } = Wb, xh = Math.round(nb);
-           if (!Hb || Yh || "never" === (null === Ch || void 0 === Ch ? void 0 : Ch.display) || Math.abs(xh - nb) > 1e-6 || !Number.isInteger(Bh) || !Number.isInteger(eh)) return null;
-           if (gh <= 0 || xh > 0 || xh + Rb < Math.ceil(jh)) return null;
-           if (Xb ??= Math.max(ah(fh, ob, Lh.height, bh), ah(null !== wh && void 0 !== wh ? wh : [], ob + Lh.height, ph.height, bh)), !(Xb <= Bh)) return null;
-           const Vh = {
-             top: Bh,
-             rows: gh
-           };
-           if (null === hh) return {
-             ...Vh,
-             split: 0,
-             fill: 0,
- ... (1 more removed lines; see GitHub link above)
+         } else {
+           em.current = {
+             x: mm.clientX,
+             y: mm.clientY
+           }, cm.current.classList.remove("Resting", "Returning", "AutorunHome"), cm.current.style.display = "block";
+           const xm = gm.current.getBoundingClientRect();
+           Mm({
+             x: mm.clientX - xm.left,
+             y: mm.clientY - xm.top
+           }), Xm && (om.current = {
+             clientX: mm.clientX,
+             clientY: mm.clientY
+           }, Bm())
+         }
+       }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1439-L1447` → after: `L2844-L2845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2844-L2845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2844-L2845) · [Before (L1439-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1439-L1447)

```diff
-           const kh = Tb(hh),
-             Oh = Dh(kh.fill, bh),
-             vh = kh.back ? Dh(kh.back, bh) : 0;
-           return null === Oh || null === vh ? null : {
-             ...Vh,
-             split: Math.max(0, xh + kh.filled),
-             fill: Oh,
-             back: vh
-           }
+           const mm = km.current;
+           km.current = LQ(Xm, Am.current), km.current !== mm && Om.target(km.current)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1451` → after: `L3003-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3003-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3003-L3004) · [Before (L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1451)

```diff
-     var nb = Bh(734);
+     const Ja = .35,
+       Aa = .22;
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1454-L1455` → after: `L3007-L3036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3007-L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3007-L3036) · [Before (L1454-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1454-L1455)

```diff
-       const bh = /(\d*\.?\d+)px/.exec(hh);
-       return bh ? Number(bh[1]) : null
+       if (mm < .1) return 0;
+       if (mm < Ja) {
+         const xm = (mm - .1) / (Ja - .1);
+         return .06 + .16 * xm * xm
+       }
+       return mm < .85 ? Aa + .78 * (mm - Ja) / .5 : 1
+     }
+     var ka = Qm(42751);
+     class oa extends HQ {
+       constructor() {
+         super(...arguments), this.start = {
+           x: 0,
+           y: 0
+         }, this.moved = !1
+       }
+       press(mm, xm) {
+ ... (14 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1458-L1459` → after: `L3040-L3041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3040-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3040-L3041) · [Before (L1458-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1458-L1459)

```diff
-     function Wb(hh) {
-       return hh.split(/[\s,]+/).pop()
+     function Ta(mm, xm) {
+       return null === xm ? null : DQ(mm.nativeEvent.changedTouches, xm.id)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1461-L1475` → after: `L3043-L3065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3043-L3065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3043-L3065) · [Before (L1461-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1461-L1475)

```diff
-     let Tb = !1;
-     const Hb = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(hh, bh, Bh, xh, Vh, kh) {
-           if (Vh <= 0 || kh <= 0 || this.fontSize <= 0) return {
-             height: 0
+ 
+     function ra(mm) {
+       let {
+         lockable: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Zm.A)(), am = (0, Om.useRef)(!1);
+       (0, ka.t)(pQ.q.Jump, am);
+       const Xm = (0, Om.useRef)(null),
+         nm = (0, Om.useRef)(null),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null),
+         cm = (0, Om.useRef)(null),
+         Km = (0, Om.useRef)(null),
+         em = (0, Om.useRef)(!1),
+ ... (7 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1477-L1489` → after: `L3067-L3099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3067-L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3067-L3099) · [Before (L1477-L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1477-L1489)

```diff
-           const {
-             contextPx: Oh,
-             scale: vh
-           } = this.setFont(hh);
-           if (1 !== vh) {
-             hh.save();
-             try {
-               return hh.scale(vh, vh), {
-                 height: this.drawLines(hh, bh, Bh / vh, xh / vh, Vh / vh, kh / vh, Oh).height * vh
-               }
-             } finally {
-               hh.restore()
-             }
+           am.current && (Xm.current && (0, kx.j)(Xm.current, !1), Fm(!1, mm))
+         },
+         Vm = Ya(xm, {
+           create: mm => new oa(mm),
+           elementRef: Xm,
+           ringRef: nm,
+           classPrefix: "JumpLock",
+           keptBehindMovementPanels: !1,
+           resizeEnds: !1,
+           onArmed: () => {
+             const mm = Xm.current.getBoundingClientRect(),
+               xm = gm.current.parentElement,
+               Qm = xm.getBoundingClientRect(),
+               am = {
+                 left: Qm.left + xm.clientLeft,
+                 top: Qm.top + xm.clientTop,
+ ... (17 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1491` → after: `L3101-L3104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3101-L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3101-L3104) · [Before (L1491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1491)

```diff
-           return this.drawLines(hh, bh, Bh, xh, Vh, kh, Oh)
+         }),
+         Dm = mm => {
+           var xm;
+           Ym.current = null, null === (xm = Vm.current) || void 0 === xm || xm.cancel(), bm(mm)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1493-L1529` → after: `L3106-L3136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3106-L3136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3106-L3136) · [Before (L1493-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1493-L1529)

```diff
-         setFont: function(hh) {
-           const {
-             fontStyle: bh,
-             fontVariant: xh,
-             fontWeight: Vh,
-             fontSize: kh,
-             font: Oh
-           } = this, vh = [bh, xh, Vh, `${kh}px`, Oh].filter(Boolean).join(" "), Zh = [
-             [Vh, `${kh}px`, Wb(Oh)].filter(Boolean).join(" "), `${kh}px sans-serif`
-           ], Rh = hh.font, nh = function(hh, bh, Bh) {
-             for (const xh of bh) {
-               hh.font = xh;
-               const bh = ob(hh.font),
-                 Vh = Wb(xh);
-               if (null !== bh && Math.abs(bh - Bh) <= .5 && hh.font.toLowerCase().includes(Vh.toLowerCase())) return xh
-             }
- ... (21 more removed lines; see GitHub link above)
+         um = (0, Sa.e)((() => {
+           Dm()
+         })),
+         Pm = mm => {
+           const xm = Ym.current;
+           var Qm;
+           return null === xm ? null !== (Qm = Vm.current) && void 0 !== Qm && Qm.locked ? null : "lifted" : Ta(mm, xm) ? "lifted" : uQ(mm.nativeEvent.touches, xm.id) ? null : "dropped"
+         };
+       return (0, ym.jsxs)(ka.e, {
+         ref: Xm,
+         slot: ka.h.Jump,
+         className: "JumpKey",
+         onTouchStart: mm => {
+           um.onTouchStart(mm), (0, kx.j)(mm.currentTarget, !0), null === Ym.current || uQ(mm.nativeEvent.touches, Ym.current.id) || Dm();
+           const xm = mm.changedTouches[0];
+           var Qm;
+ ... (15 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1532-L1536` → after: `L3140-L3206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3140-L3206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3140-L3206) · [Before (L1532-L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1532-L1536)

```diff
-         shrinkToFit: function(hh, bh, Bh, xh) {
-           const {
-             scale: Vh
-           } = this.setFont(hh), kh = bh => bh.split("\n").reduce(((bh, Bh) => Math.max(bh, hh.measureText(Bh).width * Vh)), 0);
-           if (kh((0, nb.E)(bh)) <= Bh) return 1;
+         onTouchEnd: mm => {
+           var xm;
+           um.onTouchEnd(mm);
+           const Qm = Pm(mm);
+           null !== Qm && ("dropped" !== Qm ? (Ym.current = null, null !== (xm = Vm.current) && void 0 !== xm && xm.lift() ? (0, kx.j)(mm.currentTarget, !1) : bm(mm.nativeEvent)) : Dm(mm.nativeEvent))
+         },
+         onTouchCancel: mm => {
+           um.onTouchCancel(mm), null !== Pm(mm) && Dm(mm.nativeEvent)
+         },
+         children: [(0, ym.jsx)(Nm.d, {
+           name: "arrow-up-from-line"
+         }), xm && (0, ym.jsxs)(ym.Fragment, {
+           children: [(0, ym.jsx)("span", {
+             className: "JumpLockBadge",
+             children: (0, ym.jsx)(Nm.d, {
+               name: "lock"
+ ... (51 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1538-L1550` → after: `L3208-L3221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3208-L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3208-L3221) · [Before (L1538-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1538-L1550)

```diff
-             text: Oh,
-             rows: vh,
-             rowHeight: Zh
-           } = this.wrapLines(hh, bh, Bh / Vh), Rh = Oh.split("\n"), nh = hh => (hh + 1) * Zh * Vh, oh = hh => "" !== hh.trim(), Wh = vh.findIndex(oh), Th = [...vh].reverse().findIndex(oh), Hh = nh(vh.length - 2 * Wh) > xh + .8 * this.fontSize, th = nh(vh.length - 2 * Th - 2) > xh … [truncated]
-           if (vh.length === Rh.length || !Hh && !th) return 1;
-           const fh = Rh.map((hh => hh.trim()));
-           return 1 === new Set(fh.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Bh / kh(Oh), xh / nh(Rh.length)))
-         },
-         drawLines: function(hh, bh, Bh, xh, Vh, kh, Oh) {
-           const vh = Bh + Vh,
-             Zh = xh + kh;
-           let Rh, nh = xh + kh / 2 + Oh / 2;
-           "right" === this.align ? (Rh = vh, hh.textAlign = "right") : "left" === this.align ? (Rh = Bh, hh.textAlign = "left") : (Rh = Bh + Vh / 2, hh.textAlign = "center");
+             pointerId: Qm
+           } = xm, am = mm => {
+             mm.pointerId !== Qm && cm()
+           };
+           window.addEventListener("pointerdown", am, {
+             capture: !0
+           });
+           let Xm = () => {};
+           if (null === bm.gameBridge.untilState("hotbar")) {
+             const mm = bm.gameBridge.latest("hotbar").selectedSlot;
+             Xm = bm.gameBridge.subscribe("hotbar", (xm => {
+               xm.selectedSlot !== mm && cm()
+             }))
+           }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1552-L1560` → after: `L3223-L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3223-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3223-L3238) · [Before (L1552-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1552-L1560)

```diff
-             rows: oh,
-             rowHeight: Wh
-           } = this.wrapLines(hh, bh, Vh), Th = Wh * (oh.length - 1), Hh = Th / 2;
-           let th = xh;
-           "top" === this.vAlign ? nh = xh + Oh : "bottom" === this.vAlign ? (nh = Zh - Th, th = Zh) : (th = xh + kh / 2, nh -= Hh), oh.forEach((bh => {
-             bh = bh.trim(), hh.fillText(bh, Rh, nh), nh += Wh
-           })), this.debug && (hh.lineWidth = 3, hh.strokeStyle = "#00909e", hh.strokeRect(Bh, xh, Vh, kh), hh.lineWidth = 2, hh.strokeStyle = "#f6d743", hh.beginPath(), hh.moveTo(Rh, xh), hh.lineTo(Rh, Zh), hh.stroke(), hh.strokeStyle = "#ff6363", hh.beginPath(), hh.moveTo(Bh, th … [truncated]
-           return {
-             height: Th + Wh
+             isTrusted: Om
+           } = xm;
+           gm.current = {
+             pointerId: Qm,
+             ring: Xa(nm.current),
+             stopWatching: () => {
+               window.removeEventListener("pointerdown", am, {
+                 capture: !0
+               }), Xm()
+             },
+             timer: setTimeout((() => {
+               Ym(), (0, lQ.d)(pQ.q.DropStack, {
+                 isTrusted: Om,
+                 timeStamp: performance.now()
+               }) && CQ.f.play("lockLocked")
+             }), RQ)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1563-L1565` → after: `L3241-L3280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3241-L3280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3241-L3280) · [Before (L1563-L1565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1563-L1565)

```diff
-         wrapLines: function(hh, bh, Bh) {
-           for (const Oh of bh) {
-             hh.measureText(Oh).width >= Bh && (bh = bh.replace(Oh, ""))
+         onPointerUp: Km,
+         onPointerCancel: Km,
+         onPointerMove: mm => {
+           null !== gm.current && (gm.current.pointerId !== mm.pointerId || LQ(mm, mm.currentTarget.getBoundingClientRect()) || cm())
+         },
+         children: [(0, ym.jsx)(Nm.d, {
+           name: "hand-holding-box"
+         }), (0, ym.jsx)(Oa, {
+           ref: nm,
+           className: "DropKeyRing"
+         })]
+       }) : null
+     }
+     var Ga = Qm(13691);
+ 
+     function fa(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1567-L1589` → after: `L3282-L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3282-L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3282-L3343) · [Before (L1567-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1567-L1589)

```diff
-           bh = (0, nb.E)(bh);
-           const xh = [],
-             Vh = bh.split("\n"),
-             kh = this.justify ? hh.measureText("\u200a").width : 0;
-           return Vh.forEach((bh => {
-             let Vh = hh.measureText(bh).width;
-             if (Vh <= Bh) xh.push(bh);
-             else {
-               let Oh = bh;
-               const vh = Bh;
-               let Zh, Rh, nh;
-               for (Vh = hh.measureText(Oh).width; Vh > vh;) {
-                 for (Zh = 0, Rh = 0, nh = ""; Rh < vh;) Zh++, nh = Oh.substr(0, Zh), Rh = hh.measureText(nh).width;
-                 Zh--, nh = nh.substr(0, Zh);
-                 const bh = Zh;
-                 if (" " !== Oh.substr(Zh, 1)) {
- ... (7 more removed lines; see GitHub link above)
+         }), [xm, mm]), [xm, () => {
+           Qm(!0)
+         }]
+       }(em);
+       return (0, Om.useEffect)((() => {
+         am && !Xm || (0, Ga.i)(!0)
+       }), [am, Xm]), (0, Om.useEffect)((() => () => {
+         (0, Ga.i)(!0)
+       }), []), Km || Fm ? (0, ym.jsx)("div", {
+         ref: em,
+         className: Km ? gm()("TouchSprintHit", {
+           AtHome: xm
+         }) : void 0,
+         role: "switch",
+         "data-click-sound": "off",
+         "aria-checked": nm,
+ ... (46 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1591-L1594` → after: `L3345-L3353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3345-L3353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3345-L3353) · [Before (L1591-L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1591-L1594)

```diff
-           })), {
-             text: bh,
-             rows: xh,
-             rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(hh, bh)
+         }, this.onMove = mm => {
+           this.releaseMissing(mm.touches);
+           for (let xm = 0; xm < mm.changedTouches.length; xm++) {
+             const {
+               identifier: Qm,
+               clientX: am,
+               clientY: Xm
+             } = mm.changedTouches[xm], Om = this.followed.get(Qm);
+             Om && Na(Om, am, Xm)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1596-L1619` → after: `L3355-L3358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3355-L3358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3355-L3358) · [Before (L1596-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1596-L1619)

```diff
-         },
-         getTextHeight: function(hh, bh) {
-           const Bh = hh.textBaseline;
-           hh.textBaseline = "bottom";
-           const {
-             actualBoundingBoxAscent: xh
-           } = hh.measureText(bh);
-           return hh.textBaseline = Bh, xh
-         },
-         justifyLine: function(hh, bh, Bh, xh, Vh) {
-           const kh = bh.trim(),
-             Oh = hh.measureText(kh).width,
-             vh = kh.split(/\s+/).length - 1,
-             Zh = Math.floor((Vh - Oh) / Bh);
-           if (vh <= 0 || Zh <= 0) return kh;
-           const Rh = Math.floor(Zh / vh);
- ... (8 more removed lines; see GitHub link above)
+         }, this.onEnd = mm => {
+           for (let xm = 0; xm < mm.changedTouches.length; xm++) this.release(mm.changedTouches[xm].identifier)
+         }, this.onVisibilityChange = () => {
+           document.hidden && this.releaseAll()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1621-L1623` → after: `L3360-L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3360-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3360-L3407) · [Before (L1621-L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1621-L1623)

```diff
-       },
-       tb = 256,
-       fb = 1024,
+       }
+       start() {
+         const mm = {
+           passive: !0
+         };
+         return document.addEventListener("touchstart", this.onStart, mm), document.addEventListener("touchmove", this.onMove, mm), document.addEventListener("touchend", this.onEnd, mm), document.addEventListener("touchcancel", this.onEnd, mm), document.addEventListener("visibilit … [truncated]
+           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         }
+       }
+       releaseMissing(mm) {
+         for (const xm of [...this.followed.keys()]) uQ(mm, xm) || this.release(xm)
+       }
+       releaseAll() {
+         for (const mm of [...this.followed.keys()]) this.release(mm)
+       }
+       release(mm) {
+ ... (32 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1625-L1626` → after: `L3409-L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3409-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3409-L3410) · [Before (L1625-L1626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1625-L1626)

```diff
-         width: 1,
-         height: 7 / 8
+         android: "touchHint:threeFingerAndroid",
+         ios: "touchHint:threeFingerIos"
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1628-L1645` → after: `L3412-L3413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3412-L3413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3412-L3413) · [Before (L1628-L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1628-L1645)

```diff
-     var Kb = Bh(8281);
-     const mb = {
-       leaderboard: ""
-     };
-     var wb = Bh(42162),
-       lb = Bh(42065);
-     const Cb = 2048,
-       ib = 256,
-       Yb = 10,
-       Qb = 4,
-       Lb = 65536,
-       pb = new TextDecoder;
-     let db = wb.r,
-       Ib = -1;
-     const Jb = new Map,
-       Sb = new Map;
- ... (2 more removed lines; see GitHub link above)
+     let Ba = 0,
+       pa = !1;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1647-L1672` → after: `L3415-L3449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3415-L3449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3415-L3449) · [Before (L1647-L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1647-L1672)

```diff
-     function gb(hh, bh) {
-       const Bh = Nb.encode(JSON.stringify(bh)),
-         xh = new Uint8Array(Bh.length + 1);
-       return xh[0] = hh, xh.set(Bh, 1), xh
-     }
-     const Fb = {
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         cv: null,
-         hideNameSeed: null
-       },
-       sb = [gb(lb.c.Nametag, Fb), gb(lb.c.Nametag, {
- ... (10 more removed lines; see GitHub link above)
+     function la() {
+       const mm = new Set;
+       let xm = -1 / 0,
+         Qm = -1 / 0,
+         am = null,
+         Om = 0;
+       const nm = () => {
+           mm.clear()
+         },
+         gm = nm => {
+           if (nm.touches.length > 0) return;
+           for (let xm = 0; xm < nm.changedTouches.length; xm++) mm.add(nm.changedTouches[xm].identifier);
+           const gm = mm.size;
+           if (gm < 3 || !(0, na.H)()) return;
+           if (Om = gm, null !== am) return;
+           const Ym = performance.now(),
+ ... (19 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1674-L1678` → after: `L3451-L3452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3451-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3451-L3452) · [Before (L1674-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1674-L1678)

```diff
-         shown: null
-       }), ...xh.d.map(((hh, bh) => gb(lb.c.Board, {
-         shared: {
-           text: "Ag",
-           textSize: bh
+         Ym = () => {
+           Qm = performance.now()
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1680-L1682` → after: `L3454-L3471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3454-L3471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3454-L3471) · [Before (L1680-L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1680-L1682)

```diff
-         w: 0,
-         h: 0
-       })))];
+         cm = () => {
+           xm = performance.now()
+         },
+         Km = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("touchstart", nm, Km), document.addEventListener("touchcancel", gm, Km), document.addEventListener("visibilitychange", Ym), window.addEventListener("blur", cm), window.addEventListener("resize", Ym), window.addEventListener("orientationchang … [truncated]
+         document.removeEventListener("touchstart", nm, Km), document.removeEventListener("touchcancel", gm, Km), document.removeEventListener("visibilitychange", Ym), window.removeEventListener("blur", cm), window.removeEventListener("resize", Ym), window.removeEventListener("ori … [truncated]
+       }
+     }
+     var Ma = Qm(42761);
+     const ia = () => {
+       const mm = (0, sx.j)(),
+         xm = (0, Cm.z)(),
+         Qm = (0, Mm.i)();
+ ... (2 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1685-L1696` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3474) · [Before (L1685-L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1685-L1696)

```diff
-       wb.k.load().then((() => {
-         if (hh()) return;
-         const bh = "undefined" === typeof document ? (0, Oh.f)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         bh && function(hh) {
-           const bh = sb.map((bh => rb(bh, hh)));
-           Mb(sb[0], Ub())
-         }(bh.canvas)
-       }))
+       (0, MQ.n)(mm.x, mm.y), 0 === mm.x && 0 === mm.y || Fm.k.LK("stickMoved")
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1698` → after: `L3476-L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3476-L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3476-L3532) · [Before (L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1698)

```diff
-     let zb = wb.w;
+     const ja = (0, Om.memo)((function() {
+         const mm = ia(),
+           xm = (0, Gx.b)(),
+           {
+             joystickMode: Qm,
+             touchSpeedCurve: am,
+             autorun: Xm
+           } = (0, tm.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
+         return (0, Om.useEffect)((() => ((0, iQ.e)(pQ.t.TouchControls, pQ.t.TouchControls), () => {
+           (0, iQ.e)(pQ.t.TouchControls, 0), (0, MQ.n)(0, 0)
+         })), []), (0, Om.useEffect)(la, []), (0, ym.jsx)("div", {
+           className: gm()("TouchMovementWrapper", {
+             Hidden: mm,
+             UnderInventory: xm
+           }),
+           "data-camera-keeper": "",
+ ... (41 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1701` → after: `L3535-L3553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3535-L3553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3535-L3553) · [Before (L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1701)

```diff
-       Jb.clear(), Sb.clear()
+       const mm = (0, Jm.j)("canCrouch"),
+         xm = (0, qm.k)("crouching"),
+         {
+           keyRef: Qm,
+           handlers: am
+         } = (0, ka.r)(pQ.q.Crouch, !1 !== mm),
+         Xm = (0, Ma.g)();
+       return !1 === mm ? null : (0, ym.jsx)(ka.e, {
+         ref: Qm,
+         slot: ka.h.Crouch,
+         className: gm()("CrouchKey", {
+           CrouchKeyHinted: Xm
+         }),
+         lit: xm,
+         ...am,
+         children: (0, ym.jsx)(Nm.d, {
+ ... (3 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1704-L1706` → after: `L3556-L3573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3556-L3573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3556-L3573) · [Before (L1704-L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1704-L1706)

```diff
-     function Db(hh, bh) {
-       const Bh = hh.get(bh);
-       return void 0 !== Bh && (hh.delete(bh), hh.set(bh, Bh)), Bh
+     function La() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), xm = (0, Jm.j)("canUseZoomKey"), {
+         keyRef: Qm,
+         handlers: am
+       } = (0, ka.r)(pQ.q.Zoom, !1 !== xm);
+       return !1 === xm ? null : (0, ym.jsx)(ka.e, {
+         ref: Qm,
+         slot: ka.h.Zoom,
+         className: "ZoomKey",
+         role: "img",
+         "aria-label": mm("touchKeys:zoom"),
+         ...am,
+         children: (0, ym.jsx)(Nm.d, {
+           name: "magnifying-glass-plus"
+ ... (2 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1709-L1710` → after: `L3594-L3604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3594-L3604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3594-L3604) · [Before (L1709-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1709-L1710)

```diff
-     function jb(hh, bh, Bh) {
-       hh.set(bh, Bh), hh.size > ib && hh.delete(hh.keys().next().value)
+     function aX(mm, xm, Qm, am) {
+       return {
+         id: JSON.stringify(xm),
+         render: Xm => (0, ym.jsx)(gX, {
+           code: mm,
+           slot: Xm,
+           icon: xm,
+           label: am,
+           hidden: Qm
+         })
+       }
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1715-L1733` → after: `L3646-L22071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R3646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L3646-L22071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L3646-L22071) · [Before (L1715-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1715-L1733)

```diff
-         rest: Bh,
-         health: xh
-       } = function(hh) {
-         const bh = hh.lastIndexOf(eh) + eh.length,
-           Bh = hh.indexOf(",", bh),
-           xh = hh.slice(bh, Bh),
-           Vh = "null" === xh ? null : Number(xh);
-         return bh < eh.length || Bh < 0 || Number.isNaN(Vh) ? {
-           rest: hh,
-           health: jh(JSON.parse(hh).health)
-         } : {
-           rest: hh.slice(0, bh) + hh.slice(Bh),
-           health: jh(Vh)
-         }
-       }(hh);
-       let Vh = Db(Jb, Bh);
- ... (3 more removed lines; see GitHub link above)
+         t: Km
+       } = (0, Zm.A)(), {
+         gun: em,
+         aimable: Fm,
+         chargeName: bm,
+         dashName: Vm
+       } = (0, qm.k)("heldItemAim"), Dm = (0, qm.k)("gliderBoostFuel"), {
+         canFly: um,
+         flying: Pm
+       } = (0, qm.k)("flight"), tm = (0, Jm.j)("touchscreenActionButton"), Am = (0, aa.E)((0, ya.c)().hudElements, "extra"), km = em ? Ca : tm, om = Fm ? {
+         icon: Ra,
+         label: Km("touchKeys:aim")
+       } : null, Sm = null !== bm ? {
+         icon: [{
+           icon: bm
+         }]
+ ... (18410 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1736-L1749` → after: `L22074-L22078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22074-L22078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22074-L22078) · [Before (L1736-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1736-L1749)

```diff
- 
-     function Gb(hh, bh, Bh) {
-       if (hh === lb.c.Nametag) {
-         const {
-           layout: hh,
-           health: xh
-         } = eb(bh, Bh);
-         return hh && {
-           width: hh.width,
-           height: hh.height,
-           draw: bh => {
-             hh.draw(bh, xh)
-           }
-         }
+     const um = new class {
+       constructor() {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
+         }))
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1751-L1766` → after: `L22080-L22081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22080-L22081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22080-L22081) · [Before (L1751-L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1751-L1766)

```diff
-       if (hh === lb.c.MultilineText) {
-         var Vh;
-         const hh = JSON.parse(bh),
-           xh = JSON.stringify(null !== (Vh = hh.box) && void 0 !== Vh ? Vh : null),
-           kh = "number" === typeof hh.shown ? hh.shown : null;
-         let Oh = Db(Sb, xh);
-         void 0 === Oh && (Oh = qh(hh.box, Bh, db), jb(Sb, xh, Oh));
-         const vh = null === kh ? null : Math.min(Math.max(0, Math.floor(kh)), Oh.chars),
-           Zh = Oh;
-         return {
-           width: Zh.width,
-           height: Zh.height,
-           draw: hh => {
-             Zh.draw(hh, vh)
-           }
-         }
+       play(mm, xm) {
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1768-L1822` → after: `L22083-L22102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22083-L22102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22083-L22102) · [Before (L1768-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1768-L1822)

```diff
-       if (hh === lb.c.Board) return function(hh, bh) {
-         var Bh;
-         if (!bh.canSeePlayerWrittenText) return null;
-         const {
-           shared: Vh,
-           w: kh = 0,
-           h: Oh = 0
-         } = hh, vh = !kh;
-         let Zh;
-         if (vh) {
-           var Rh, nh;
-           Zh = null !== (Rh = null === Vh || void 0 === Vh || null === (nh = Vh.text) || void 0 === nh ? void 0 : nh.toString()) && void 0 !== Rh ? Rh : ""
-         } else {
-           if ("string" !== typeof(null === Vh || void 0 === Vh ? void 0 : Vh.text)) return null;
-           Zh = Vh.text
-         }
- ... (39 more removed lines; see GitHub link above)
+       preload(mm) {
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+       }
+       preloadAtIdle(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
+         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
+         for (const Xm of Qm) this.idlePreloads.add(Xm);
+         const am = this.idlePreloadGeneration;
+         (0, ym.d)(Qm, {
+           ...xm,
+           bQ: () => am !== this.idlePreloadGeneration,
+           fetchFile: mm => {
+             this.idlePreloads.delete(mm);
+             try {
+ ... (4 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1825-L1826` → after: `L22114-L22126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22114-L22126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22114-L22126) · [Before (L1825-L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1825-L1826)

```diff
-       }(JSON.parse(bh), db, Cb);
-       throw new Error(`unknown text plane kind ${hh}`)
+         return Xm
+       }
+       makeSound(mm, xm) {
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
+         return mm[xm] = Qm, Qm
+       }
+       freeSoundsAfterGame() {
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
+       }
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1829-L1830` → after: `L22175-L22191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22175-L22191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22175-L22191) · [Before (L1829-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1829-L1830)

```diff
-     function yb(hh, bh) {
-       ab < Yb && (ab++, console.warn(`[bloxd-wasm-client] ${hh}`, bh))
+     function km(mm) {
+       return `team-${mm.iconName}`
+     }
+     const om = new Map;
+     for (const [Gm, fm] of Object.entries(Am)) {
+       const mm = km(fm),
+         xm = Jm.s[Gm];
+       xm && om.set(xm.toLowerCase(), {
+         icon: mm,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1832` → after: `L22193-L22194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22193-L22194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22193-L22194) · [Before (L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1832)

```diff
-     const Pb = 2 ** Math.floor(Math.log2(Cb));
+     let Sm = !1;
+     const Tm = new Set;
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1834-L1884` → after: `L22196-L22199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22196-L22199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22196-L22199) · [Before (L1834-L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1834-L1884)

```diff
-     function rb(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       try {
-         if (hh.length < 2) return [0, 0];
-         const Zh = (0, Oh.e)(bh);
-         if (!Zh) return [0, 0];
-         const Rh = zb();
-         Rh !== Ib && (Ib = Rh, cb());
-         const [nh] = hh, oh = pb.decode(hh.subarray(1));
-         nh !== lb.c.Board && nh !== lb.c.Leaderboard || (db.boardDrawn(oh, nh === lb.c.Leaderboard), db.canSeePlayerWrittenText && db.glyphsShown(oh));
-         const Wh = nh === lb.c.Leaderboard && (0, kh.m)("boards") ? performance.now() : null;
-         let Th;
-         Zh.save();
-         try {
-           Th = Gb(nh, oh, Zh)
- ... (35 more removed lines; see GitHub link above)
+     function rm(mm) {
+       if (mm !== Sm) {
+         Sm = mm;
+         for (const mm of Tm) mm()
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1888-L1889` → after: `L22203-L22205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22203-L22205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22203-L22205) · [Before (L1888-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1888-L1889)

```diff
-     function Ub() {
-       return zb() >>> 0
+     function dm(mm) {
+       var xm;
+       return "string" === typeof mm && Sm && null !== (xm = om.get(mm.toLowerCase())) && void 0 !== xm ? xm : null
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1912-L1917` → after: `L22209-L22210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22209-L22210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22209-L22210) · [Before (L1912-L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1912-L1917)

```diff
-       let bh = kh[hh];
-       const Bh = hh.split(" ");
-       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
-         const hh = Bh.join(" "),
-           xh = Vh[hh];
-         xh && (bh = xh)
+       return Tm.add(mm), () => {
+         Tm.delete(mm)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1922-L1923` → after: `L22216-L22217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22216-L22217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22216-L22217) · [Before (L1922-L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1922-L1923)

```diff
-       e: () => kh,
-       g: () => xh
+       c: () => nm,
+       e: () => Om
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1925-L1948` → after: `L22219-L22233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22219-L22233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22219-L22233) · [Before (L1925-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1925-L1948)

```diff
-     const Vh = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
- ... (8 more removed lines; see GitHub link above)
+     var am = Qm(42145);
+     let Xm = null;
+ 
+     function Om(mm) {
+       Xm = mm
+     }
+ 
+     function nm() {
+       const mm = Xm;
+       if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.Qp)) return null;
+       if ((0, am.j)(mm)) return !1;
+       try {
+         return mm.Qp()
+       } catch (xm) {
+         return (0, am.l)(mm, xm), !1
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1951` → after: `L22237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22237) · [Before (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1951)

```diff
-   42156: (hh, bh, Bh) => {
+   41957: (mm, xm, Qm) => {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1956-L1960` → after: `L22241-L22245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22241-L22245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22241-L22245) · [Before (L1956-L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1956-L1960)

```diff
-       I: () => lh,
-       d: () => Vh,
-       h: () => Hh,
-       k: () => Oh,
-       l: () => th,
+       G: () => om,
+       c: () => fm,
+       g: () => tm,
+       i: () => Gm,
+       m: () => Sm,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1965-L1966` → after: `L22249-L22250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22249-L22250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22249-L22250) · [Before (L1965-L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1965-L1966)

```diff
-       t: () => nh,
-       w: () => oh
+       w: () => hm,
+       z: () => Tm
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1968-L1984` → after: `L22252-L22290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22252-L22290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22252-L22290) · [Before (L1968-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1968-L1984)

```diff
-     var xh = Bh(2598);
-     const Vh = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(7826);
+     const Xm = 30,
+       Om = 4,
+       nm = 10,
+       gm = 5,
+       Ym = 3;
+     let cm = 0,
+       Km = [],
+       ym = !1,
+       em = !1,
+       Fm = null,
+       bm = !1,
+       Vm = Number.NEGATIVE_INFINITY,
+       Dm = [],
+       um = [],
+       Pm = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1987` → after: `L22293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22293) · [Before (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1987)

```diff
-       return (0, xh.l)(hh.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       mm && !em && (em = !0, Fm = performance.now())
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1990-L1995` → after: `L22296-L22297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22296-L22297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22296-L22297) · [Before (L1990-L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L1990-L1995)

```diff
-     function Oh(hh, bh) {
-       const {
-         numLines: Bh,
-         charsPerLine: xh
-       } = Vh[bh];
-       return Yh(hh, Bh, xh, !1)
+     function Zm() {
+       return Fm
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2001-L2005` → after: `L22300-L22301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22300-L22301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22300-L22301) · [Before (L2001-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2001-L2005)

```diff
-     function nh(hh, bh) {
-       return {
-         width: Math.min(hh, Rh) - 2 * Zh,
-         height: Math.min(bh, Rh) - 2 * Zh
-       }
+     function km(mm) {
+       bm = mm
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2008-L2017` → after: `L22304-L22305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22304-L22305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22304-L22305) · [Before (L2008-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2008-L2017)

```diff
-     function oh(hh, bh, Bh) {
-       const xh = nh(hh, bh),
-         {
-           numLines: kh,
-           charsPerLine: Oh
-         } = Vh[Bh];
-       return {
-         numLines: Math.max(1, Math.floor(kh / vh * xh.height)),
-         charsPerLine: Math.max(1, Math.floor(Oh * xh.width))
-       }
+     function om() {
+       return bm
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2020-L2025` → after: `L22308-L22313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22308-L22313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22308-L22313) · [Before (L2020-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2020-L2025)

```diff
-     function Wh(hh, bh, Bh, xh) {
-       const {
-         numLines: Vh,
-         charsPerLine: kh
-       } = oh(Bh, xh, bh);
-       return Yh(hh, Vh, kh, !1)
+     function Sm(mm) {
+       ym = mm
+     }
+ 
+     function Tm() {
+       return cm > 0
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2037` → after: `L22317-L22323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22317-L22323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22317-L22323) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2037)

```diff
-       return hh.slice(0, Hh)
+       if ((0, am.c)(mm), cm + Km.length > 0) {
+         const xm = sm() ? um.length < Ym ? 0 : Math.min(...um) : 0;
+         if (ym || mm - Vm < function(mm, xm) {
+             return Math.max(1e3 / mm, nm * xm)
+           }(Math.min(cm > 0 ? Xm : 1 / 0, ...Km.map((mm => mm.fps))), xm) - Om) return !1
+       }
+       return Vm = mm, !0
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2044-L2045` → after: `L22327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22327) · [Before (L2044-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2044-L2045)

```diff
-       const bh = Math.max(0, Kh - hh);
-       return Math.min(fh, bh)
+       return mm.costAware
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2048-L2049` → after: `L22330-L22331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22330-L22331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22330-L22331) · [Before (L2048-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2048-L2049)

```diff
-     function wh(hh, bh) {
-       return hh.slice(0, mh(bh))
+     function sm() {
+       return 0 === cm && Km.length > 0 && Km.every(dm)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2069-L2074` → after: `L22334-L22340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22334-L22340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22334-L22340) · [Before (L2069-L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2069-L2074)

```diff
-     function Ch(hh, bh) {
-       const {
-         numLines: Bh,
-         charsPerLine: xh
-       } = lh[bh];
-       return Yh(hh, Bh, xh, !1)
+     function Gm() {
+       const mm = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return Pm.push(mm), () => (Pm = Pm.filter((xm => xm !== mm)), mm)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2077-L2079` → after: `L22343-L22346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22343-L22346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22343-L22346) · [Before (L2077-L2079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2077-L2079)

```diff
-     function ih(hh, bh) {
-       var Bh;
-       return (null !== (Bh = hh.codePointAt(bh)) && void 0 !== Bh ? Bh : 0) > 65535
+     function fm(mm) {
+       return Dm.push(mm), () => {
+         Dm = Dm.filter((xm => xm !== mm))
+       }
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2082-L2093` → after: `L22349-L22359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22349-L22359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22349-L22359) · [Before (L2082-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2082-L2093)

```diff
-     function Yh(hh, bh, Bh, xh, Vh) {
-       (Vh || xh) && (hh = hh.slice(0, null !== Vh && void 0 !== Vh ? Vh : bh * Bh));
-       const kh = hh.split("\n");
-       if (kh.length > bh && kh.splice(bh, kh.length - bh), !xh)
-         for (let Oh = 0; Oh < kh.length; Oh++) {
-           const hh = kh[Oh];
-           if (hh.length > Bh) {
-             const xh = Bh > 1 && ih(hh, Bh - 1) ? Bh - 1 : Bh;
-             kh[Oh] = hh.substring(0, xh), kh.length < bh && kh.splice(Oh + 1, 0, hh.substring(xh))
-           }
-         }
-       return kh.join("\n")
+     function hm(mm) {
+       sm() && (um.push(mm), um.length > gm && um.shift());
+       for (const am of Pm) am.draws++, am.costMs += mm, am.maxMs = Math.max(am.maxMs, mm);
+       if (0 === Dm.length) return;
+       const xm = Dm;
+       Dm = [];
+       for (const am of xm) try {
+         am()
+       } catch (Qm) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Qm)
+       }
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2096-L2115` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22362) · [Before (L2096-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2096-L2115)

```diff
-   42090: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       e: () => th,
-       f: () => Hh,
-       j: () => oh
-     });
-     var xh = Bh(39936);
-     const Vh = !1,
-       kh = 12e3,
-       Oh = 101,
-       vh = xh.c,
-       Zh = (() => {
-         const hh = (kh / 1e3) ** (1 / (Oh - 2)),
-           bh = 1e3 / vh,
-           Bh = [0, 0];
- ... (4 more removed lines; see GitHub link above)
+   43048: (mm, xm, Qm) => {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2117` → after: `L22364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22364) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2117)

```diff
-       return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
+       return mm.includes("Leaf Bed")
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2121` → after: `L22368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22368) · [Before (L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2121)

```diff
-       return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
+       return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2125-L2154` → after: `L22372-L22373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22372-L22373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22372-L22373) · [Before (L2125-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2125-L2154)

```diff
-       let bh;
-       if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
-       else
-         for (bh = 1; Zh[bh + 1] <= hh;) bh++;
-       return {
-         level: bh,
-         xpIntoLevel: hh - nh(bh),
-         xpForNextLevel: Rh(bh)
-       }
-     }
-     const Wh = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (14 more removed lines; see GitHub link above)
+       return mm.includes(" Strongbed")
+     }
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2157-L2163` → after: `L22376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22376) · [Before (L2157-L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2157-L2163)

```diff
-       return Th[function(hh) {
-         var bh;
-         return (null !== (bh = Wh.findLast((bh => {
-           let [, Bh] = bh;
-           return hh >= Bh
-         }))) && void 0 !== bh ? bh : Wh[0])[0]
-       }(hh)]
+       return am(mm) || Xm(mm) || Om(mm)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2169-L2173` → after: `L22379-L22383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22379-L22383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22379-L22383) · [Before (L2169-L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2169-L2173)

```diff
-       c: () => xh,
-       g: () => Vh
-     });
-     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+       d: () => nm,
+       f: () => am,
+       j: () => Om,
+       k: () => Xm
+     })
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2175` → after: `L22385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22385) · [Before (L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2175)

```diff
-   39936: (hh, bh, Bh) => {
+   43046: (mm, xm, Qm) => {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2177` → after: `L22387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22387) · [Before (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2177)

```diff
-       c: () => xh
+       b: () => gm
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2179` → after: `L22389-L22425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22389-L22425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22389-L22425) · [Before (L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2179)

```diff
-     const xh = 10
+     var am = Qm(43048),
+       Xm = Qm(10442);
+     let Om = null;
+ 
+     function nm() {
+       if (null !== Om) return Om;
+       const mm = [],
+         xm = [],
+         Qm = [],
+         nm = [];
+       for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
+       return Om = {
+         leafBeds: mm,
+         woolBeds: xm,
+         strongBeds: Qm,
+         beds: [...mm, ...xm, ...Qm],
+ ... (21 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2181-L2185` → after: `L22427-L22440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22427-L22440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22427-L22440) · [Before (L2181-L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2181-L2185)

```diff
-   8430: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => xh
-     });
-     const xh = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+   14783: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   22884: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   24780: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   24789: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   24794: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2187-L2188` → after: `L22442-L22443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22442-L22443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22442-L22443) · [Before (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2187-L2188)

```diff
-   42179: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   24798: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2190-L2191` → after: `L22445-L22446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R22445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L22445-L22446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L22445-L22446) · [Before (L2190-L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/113.js#L2190-L2191)

```diff
-   42181: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   24800: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114];
+ export const ids = [114, 298, 317];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L24) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   8290: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       reportCarriedGlLossWait: () => Vh
+   42086: (mm, xm, Qm) => {
+     function am(mm) {
+       return "CubeBlock" === mm || "SlabBlock" === mm || "StairsBlock" === mm
+     }
+ 
+     function Xm(mm) {
+       return am(mm) || "TwoDBlock" === mm
+     }
+     Qm.d(xm, {
+       e: () => am,
+       f: () => Xm
+     })
+   },
+   8415: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8` → after: `L26-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L26-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L26-L128) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/114.js#L8)

```diff
-     var xh = Bh(7370);
+     var am = Qm(1747),
+       Xm = Qm(8420);
+     const Om = "skyblock_hub";
+ 
+     function nm() {
+       var mm;
+       const xm = (0, am.e)();
+       return xm.gameNameWithVariation !== Om || null === xm.websocketUrl ? null : `${xm.websocketUrl} ${null!==(mm=xm.lobbyName)&&void 0!==mm?mm:""}`
+     }
+     const gm = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (87 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L12` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L192-L193) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/114.js#L12)

```diff
-         (0, xh.b)(hh.message, hh.code, void 0, {}, {})
+         const Qm = JSON.parse(mm);
+         return Qm && "object" === typeof Qm ? Qm : xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L14` → after: `L195-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L195-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/114.js#L195-L425) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/114.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", bh)
+         return void 0 !== Qm && console.error(`Couldn't parse ${Qm}`, am), xm
+       }
+     }
+ 
+     function ym(mm) {
+       return Km(mm, null, "a leaderboard's rows")
+     }
+ 
+     function em(mm, xm) {
+       var Qm, am;
+       return null !== xm && void 0 !== xm ? xm : {
+         status: null !== (Qm = mm.status) && void 0 !== Qm ? Qm : "loading",
+         entries: null !== (am = mm.entries) && void 0 !== am ? am : []
+       }
+     }
+ 
+ ... (215 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L6) · [Before (L4-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L332)

```diff
-   8306: hh => {
-     function bh(hh) {
-       return hh instanceof Map ? hh.clear = hh.delete = hh.set = function() {
-         throw new Error("map is read-only")
-       } : hh instanceof Set && (hh.add = hh.clear = hh.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(hh), Object.getOwnPropertyNames(hh).forEach((Bh => {
-         const xh = hh[Bh],
-           Vh = typeof xh;
-         "object" !== Vh && "function" !== Vh || Object.isFrozen(xh) || bh(xh)
-       })), hh
-     }
-     class Bh {
-       constructor(hh) {
-         void 0 === hh.data && (hh.data = {}), this.data = hh.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   8429: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       reportCarriedGlLossWait: () => Xm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/115.js#L8) · [Before (L334-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/115.js#L334-L450)

```diff
- 
-     function ch(hh, bh) {
-       "." === hh.input[hh.index - 1] && bh.ignoreMatch()
-     }
- 
-     function Dh(hh, bh) {
-       void 0 !== hh.className && (hh.scope = hh.className, delete hh.className)
-     }
- 
-     function jh(hh, bh) {
-       bh && hh.beginKeywords && (hh.wW = "\\b(" + hh.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", hh.__beforeBegin = ch, hh.keywords = hh.keywords || hh.beginKeywords, delete hh.beginKeywords, void 0 === hh.relevance && (hh.relevance = 0))
-     }
- 
-     function eh(hh, bh) {
-       Array.isArray(hh.illegal) && (hh.illegal = th(...hh.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var am = Qm(7534);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/115.js#L11-L14) · [Before (L453-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/115.js#L453-L477)

```diff
-       function bh(bh, Bh) {
-         return new RegExp(nh(bh), "m" + (hh.case_insensitive ? "i" : "") + (hh.unicodeRegex ? "u" : "") + (Bh ? "g" : ""))
-       }
-       class Bh {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(hh, bh) {
-           bh.position = this.position++, this.matchIndexes[this.matchAt] = bh, this.regexes.push([bh, hh]), this.matchAt += fh(hh) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const hh = this.regexes.map((hh => hh[1]));
-           this.matcherRe = bh(Kh(hh, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, am.b)(mm.message, mm.code, void 0, {}, {})
+       } catch (xm) {
+         console.warn("Couldn't report the last page's WebGL context wait", xm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L4) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L18)

```diff
-   8318: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => th
-     });
-     const xh = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Vh = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       kh = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Oh = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       vh = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       Zh = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var Rh = Bh(8320),
-       nh = Bh(8327);
-     const oh = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Wh = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
+   8443: mm => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L20` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L6-L22) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L20)

```diff
-       return hh.split("\n").filter((hh => hh.startsWith("## "))).map((hh => hh.replace(/^## (.+)$/gm, "$1").trim()))
+       return mm instanceof Map ? mm.clear = mm.delete = mm.set = function() {
+         throw new Error("map is read-only")
+       } : mm instanceof Set && (mm.add = mm.clear = mm.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(mm), Object.getOwnPropertyNames(mm).forEach((Qm => {
+         const am = mm[Qm],
+           Xm = typeof am;
+         "object" !== Xm && "function" !== Xm || Object.isFrozen(am) || xm(am)
+       })), mm
+     }
+     class Qm {
+       constructor(mm) {
+         void 0 === mm.data && (mm.data = {}), this.data = mm.data, this.isMatchIgnored = !1
+       }
+       ignoreMatch() {
+         this.isMatchIgnored = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L24` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L26) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L24)

```diff
-       return hh.split("\n").map(((hh, bh) => 0 === bh ? hh.trim() : hh.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L131-L134` → after: `L30-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L30-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L30-L140) · [Before (L131-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L131-L134)

```diff
-       try {
-         return decodeURIComponent(hh.slice(1))
-       } catch {
-         return hh.slice(1)
+       const xm = Object.create(null);
+       for (const Om in mm) xm[Om] = mm[Om];
+       for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
+       return am.forEach((function(mm) {
+         for (const Qm in mm) xm[Qm] = mm[Qm]
+       })), xm
+     }
+     const Om = mm => !!mm.scope;
+     class nm {
+       constructor(mm, xm) {
+         this.buffer = "", this.classPrefix = xm.classPrefix, mm.walk(this)
+       }
+       addText(mm) {
+         this.buffer += am(mm)
+       }
+       openNode(mm) {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L139` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L145) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L139)

```diff
-       return hh.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       return mm ? "string" === typeof mm ? mm : mm.source : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L143-L144` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L148-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L148-L149) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L143-L144)

```diff
-     function vh(hh, bh) {
-       return 2 === hh.length ? bh.replace(/^ (.*) $/, "$1") : bh
+     function ym(mm) {
+       return bm("(?=", mm, ")")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L153) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L148)

```diff
-       return "" === hh.trim()
+       return bm("(?:", mm, ")*")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L152-L154` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L157-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L157-L171) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L152-L154)

```diff
-       const bh = [];
-       for (const Bh of hh.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) bh.length > 0 && bh[bh.length - 1].endsWith("\\") ? bh[bh.length - 1] += `|${Bh}` : bh.push(Bh);
-       return bh.map((hh => hh.trim().replaceAll("\\|", "|")))
+       return bm("(?:", mm, ")?")
+     }
+ 
+     function bm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return xm.map((mm => Km(mm))).join("")
+     }
+ 
+     function Vm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       const am = function(mm) {
+         const xm = mm[mm.length - 1];
+         return "object" === typeof xm && xm.constructor === Object ? (mm.splice(mm.length - 1, 1), xm) : {}
+       }(xm);
+       return "(" + (am.capture ? "" : "?:") + xm.map((mm => Km(mm))).join("|") + ")"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L160-L170` → after: `L175-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L175-L194) · [Before (L160-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L160-L170)

```diff
-       const bh = [],
-         Bh = [{
-           indent: -1,
-           items: bh
-         }];
-       let xh = null;
-       for (const Vh of hh) {
-         const hh = Vh.match(nh);
-         if (!hh) {
-           xh && (xh.text += ` ${Vh.trim()}`);
-           continue
+       return new RegExp(mm.toString() + "|").exec("").length - 1
+     }
+     const um = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
+ 
+     function Pm(mm, xm) {
+       let {
+         joinWith: Qm
+       } = xm, am = 0;
+       return mm.map((mm => {
+         am += 1;
+         const xm = am;
+         let Qm = Km(mm),
+           Xm = "";
+         for (; Qm.length > 0;) {
+           const mm = um.exec(Qm);
+           if (!mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L172-L179` → after: `L196-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L196-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L196-L302) · [Before (L172-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L172-L179)

```diff
-         const bh = hh[1].replace(/\t/g, "  ").length;
-         for (; bh <= Bh[Bh.length - 1].indent;) Bh.pop();
-         xh = {
-           text: hh[3].trim(),
-           children: []
-         }, Bh[Bh.length - 1].items.push(xh), Bh.push({
-           indent: bh,
-           items: xh.children
+         return Xm
+       })).map((mm => `(${mm})`)).join(Qm)
+     }
+     const tm = "[a-zA-Z]\\w*",
+       Jm = "[a-zA-Z_]\\w*",
+       Am = "\\b\\d+(\\.\\d+)?",
+       Zm = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
+       km = "\\b(0b[01]+)",
+       om = {
+         yy: "\\\\[\\s\\S]",
+         relevance: 0
+       },
+       Sm = {
+         scope: "string",
+         yy: "'",
+         end: "'",
+ ... (91 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L182` → after: `L356-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L356-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L356-L449) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L182)

```diff
-       return bh
+     }
+ 
+     function jm(mm, xm) {
+       void 0 === mm.relevance && (mm.relevance = 1)
+     }
+     const qm = (mm, xm) => {
+         if (!mm.beforeMatch) return;
+         if (mm.starts) throw new Error("beforeMatch cannot be used with starts");
+         const Qm = Object.assign({}, mm);
+         Object.keys(mm).forEach((xm => {
+           delete mm[xm]
+         })), mm.keywords = Qm.keywords, mm.yy = bm(Qm.beforeMatch, ym(Qm.yy)), mm.starts = {
+           relevance: 0,
+           contains: [Object.assign(Qm, {
+             endsParent: !0
+           })]
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L186-L193` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L453-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L453-L458) · [Before (L186-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L186-L193)

```diff
-       const bh = hh.replace(/\r\n/g, "\n").split("\n"),
-         Bh = [];
-       let xh = 0;
-       for (; xh < bh.length;) {
-         const hh = bh[xh];
-         if (Zh(hh)) {
-           xh++;
-           continue
+       function xm(xm, Qm) {
+         return new RegExp(Km(xm), "m" + (mm.case_insensitive ? "i" : "") + (mm.unicodeRegex ? "u" : "") + (Qm ? "g" : ""))
+       }
+       class Qm {
+         constructor() {
+           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L195-L204` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L460-L461) · [Before (L195-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L195-L204)

```diff
-         const Vh = hh.match(/^\s*```\s*(\w*)\s*$/);
-         if (Vh) {
-           const hh = [];
-           for (xh++; xh < bh.length && !/^\s*```\s*$/.test(bh[xh]);) hh.push(bh[xh]), xh++;
-           xh++, Bh.push({
-             kind: "code",
-             lang: Vh[1] || "text",
-             code: hh.join("\n").replace(/\s+$/, "")
-           });
-           continue
+         addRule(mm, xm) {
+           xm.position = this.position++, this.matchIndexes[this.matchAt] = xm, this.regexes.push([xm, mm]), this.matchAt += Dm(mm) + 1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L206-L215` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L463-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L463-L468) · [Before (L206-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L206-L215)

```diff
-         const Oh = hh.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-         if (Oh) {
-           const hh = Oh[2].trim();
-           Bh.push({
-             kind: "heading",
-             level: Oh[1].length,
-             text: hh,
-             anchor: kh(hh)
-           }), xh++;
-           continue
+         compile() {
+           0 === this.regexes.length && (this.exec = () => null);
+           const mm = this.regexes.map((mm => mm[1]));
+           this.matcherRe = xm(Pm(mm, {
+             joinWith: "|"
+           }), !0), this.lastIndex = 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L217-L221` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L470-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L470-L476) · [Before (L217-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L217-L221)

```diff
-         if (/^\s*(-{3,}|\*{3,})\s*$/.test(hh)) {
-           Bh.push({
-             kind: "rule"
-           }), xh++;
-           continue
+         exec(mm) {
+           this.matcherRe.lastIndex = this.lastIndex;
+           const xm = this.matcherRe.exec(mm);
+           if (!xm) return null;
+           const Qm = xm.findIndex(((mm, xm) => xm > 0 && void 0 !== mm)),
+             am = this.matchIndexes[Qm];
+           return xm.splice(0, Qm), Object.assign(xm, am)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L223-L232` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L478-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L478-L481) · [Before (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L223-L232)

```diff
-         if (hh.trim().startsWith("|") && xh + 1 < bh.length && /^\s*\|[\s:|-]+\|\s*$/.test(bh[xh + 1])) {
-           const Vh = Rh(hh),
-             kh = [];
-           for (xh += 2; xh < bh.length && bh[xh].trim().startsWith("|");) kh.push(Rh(bh[xh])), xh++;
-           Bh.push({
-             kind: "table",
-             header: Vh,
-             rows: kh
-           });
-           continue
+       }
+       class am {
+         constructor() {
+           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L234-L241` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L483-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L483-L489) · [Before (L234-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L234-L241)

```diff
-         if (hh.startsWith(">")) {
-           const hh = [];
-           for (; xh < bh.length && bh[xh].startsWith(">");) hh.push(bh[xh].replace(/^>\s?/, "")), xh++;
-           Bh.push({
-             kind: "quote",
-             blocks: Th(hh.join("\n"))
-           });
-           continue
+         getMatcher(mm) {
+           if (this.multiRegexes[mm]) return this.multiRegexes[mm];
+           const xm = new Qm;
+           return this.rules.slice(mm).forEach((mm => {
+             let [Qm, am] = mm;
+             return xm.addRule(Qm, am)
+           })), xm.compile(), this.multiRegexes[mm] = xm, xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L243-L250` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L491-L492) · [Before (L243-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L243-L250)

```diff
-         const vh = hh.match(oh);
-         if (vh) {
-           Bh.push({
-             kind: "image",
-             alt: vh[1],
-             src: vh[2]
-           }), xh++;
-           continue
+         resumingScanAtSamePosition() {
+           return 0 !== this.regexIndex
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L252-L261` → after: `L494-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L494-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L494-L509) · [Before (L252-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L252-L261)

```diff
-         if (nh.test(hh)) {
-           const Vh = [],
-             kh = /^\s*\d+\./.test(hh);
-           for (; xh < bh.length && !Zh(bh[xh]) && (nh.test(bh[xh]) || /^\s+\S/.test(bh[xh]));) Vh.push(bh[xh]), xh++;
-           Bh.push({
-             kind: "list",
-             ordered: kh,
-             items: Wh(Vh)
-           });
-           continue
+         considerAll() {
+           this.regexIndex = 0
+         }
+         addRule(mm, xm) {
+           this.rules.push([mm, xm]), "yy" === xm.type && this.count++
+         }
+         exec(mm) {
+           const xm = this.getMatcher(this.regexIndex);
+           xm.lastIndex = this.lastIndex;
+           let Qm = xm.exec(mm);
+           if (this.resumingScanAtSamePosition())
+             if (Qm && Qm.index === this.lastIndex);
+             else {
+               const xm = this.getMatcher(0);
+               xm.lastIndex = this.lastIndex + 1, Qm = xm.exec(mm)
+             } return Qm && (this.regexIndex += Qm.position + 1, this.regexIndex === this.count && this.considerAll()), Qm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L270` → after: `L512-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L512-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L512-L546) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L270)

```diff
-       return Bh
+       if (mm.compilerExtensions || (mm.compilerExtensions = []), mm.contains && mm.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
+       return mm.classNameAliases = Xm(mm.classNameAliases || {}),
+         function Qm(Om, nm) {
+           const gm = Om;
+           if (Om.isCompiled) return gm;
+           [lm, Wm, Xx, qm].forEach((mm => mm(Om, nm))), mm.compilerExtensions.forEach((mm => mm(Om, nm))), Om.__beforeBegin = null, [Mm, im, jm].forEach((mm => mm(Om, nm))), Om.isCompiled = !0;
+           let Ym = null;
+           return "object" === typeof Om.keywords && Om.keywords.$pattern && (Om.keywords = Object.assign({}, Om.keywords), Ym = Om.keywords.$pattern, delete Om.keywords.$pattern), Ym = Ym || /\w+/, Om.keywords && (Om.keywords = Lm(Om.keywords, mm.case_insensitive)), gm.keywordPat … [truncated]
+             return function(mm) {
+               mm.variants && !mm.cachedVariants && (mm.cachedVariants = mm.variants.map((function(xm) {
+                 return Xm(mm, {
+                   variants: null
+                 }, xm)
+               })));
+               if (mm.cachedVariants) return mm.cachedVariants;
+               if (nx(mm)) return Xm(mm, {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L274-L284` → after: `L550-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L550-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L550-L583) · [Before (L274-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L274-L284)

```diff
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-       const Bh = Th(hh);
-       let xh = "";
-       const Vh = [],
-         kh = [],
-         Oh = new Map;
-       for (const Rh of Bh) {
-         if ("heading" === Rh.kind) {
-           var vh;
-           const hh = (null !== (vh = Oh.get(Rh.anchor)) && void 0 !== vh ? vh : 0) + 1;
-           Oh.set(Rh.anchor, hh), hh > 1 && (Rh.anchor = `${Rh.anchor}-${hh}`)
+       return !!mm && (mm.endsWithParent || nx(mm.starts))
+     }
+     class gx extends Error {
+       constructor(mm, xm) {
+         super(mm), this.name = "HTMLInjectionError", this.html = xm
+       }
+     }
+     const Yx = am,
+       vx = Xm,
+       cx = Symbol("nomatch"),
+       Kx = function(mm) {
+         const am = Object.create(null),
+           Xm = Object.create(null),
+           Om = [];
+         let nm = !0;
+         const gm = "Could not find the language '{}', did you forget to load/include a language module?",
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L286-L288` → after: `L585-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L585-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L585-L596) · [Before (L286-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L286-L288)

```diff
-         if ("heading" === Rh.kind && 1 === Rh.level && !xh) {
-           xh = Rh.text;
-           continue
+ 
+         function um(mm, xm, Qm) {
+           let am = "",
+             Xm = "";
+           "object" === typeof xm ? (am = mm, Qm = xm.ignoreIllegals, Xm = xm.language) : (xx("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xx("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Xm … [truncated]
+           const Om = {
+             code: am,
+             language: Xm
+           };
+           Tm("before:highlight", Om);
+           const nm = Om.result ? Om.result : Pm(Om.language, Om.code, Qm);
+           return nm.code = Om.code, Tm("after:highlight", nm), nm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L290-L295` → after: `L598-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L598-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L598-L795) · [Before (L290-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L290-L295)

```diff
-         if ("heading" === Rh.kind && Rh.level <= bh) {
-           kh.push({
-             heading: Rh,
-             blocks: []
-           });
-           continue
+ 
+         function Pm(mm, xm, Xm, Om) {
+           const Ym = Object.create(null);
+ 
+           function cm() {
+             if (!Tm.keywords) return void dm.addText(sm);
+             let mm = 0;
+             Tm.keywordPatternRe.lastIndex = 0;
+             let xm = Tm.keywordPatternRe.exec(sm),
+               Qm = "";
+             for (; xm;) {
+               Qm += sm.substring(mm, xm.index);
+               const Xm = Zm.case_insensitive ? xm[0].toLowerCase() : xm[0],
+                 Om = (am = Xm, Tm.keywords[am]);
+               if (Om) {
+                 const [mm, am] = Om;
+ ... (182 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L297-L304` → after: `L797-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L797-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L797-L874) · [Before (L297-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L297-L304)

```diff
-         const hh = kh.at(-1);
-         hh ? hh.blocks.push(Rh) : Vh.push(Rh)
-       }
-       const Zh = hh => {
-         for (;
-           "rule" === (null === (bh = hh.at(-1)) || void 0 === bh ? void 0 : bh.kind);) {
-           var bh;
-           hh.pop()
+ 
+         function tm(mm, xm) {
+           xm = xm || Km.languages || Object.keys(am);
+           const Qm = function(mm) {
+               const xm = {
+                 value: Yx(mm),
+                 illegal: !1,
+                 relevance: 0,
+                 _top: Ym,
+                 _emitter: new Km.__emitter(Km)
+               };
+               return xm._emitter.addText(mm), xm
+             }(mm),
+             Xm = xm.filter(km).filter(Sm).map((xm => Pm(xm, mm, !1)));
+           Xm.unshift(Qm);
+           const Om = Xm.sort(((mm, xm) => {
+ ... (62 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L307-L308` → after: `L1189-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1189-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1189-L1217) · [Before (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L307-L308)

```diff
-       Zh(Vh);
-       for (const Rh of kh) Zh(Rh.blocks);
+       var Um;
+       const Nm = {
+           yy: xm.concat(/\./, xm.lookahead(xm.concat(Qm, /(?![0-9A-Za-z$_(])/))),
+           end: Qm,
+           excludeBegin: !0,
+           keywords: "prototype",
+           className: "property",
+           relevance: 0
+         },
+         wm = {
+           match: [/get|set/, /\s+/, Qm, /(?=\()/],
+           className: {
+             1: "keyword",
+             3: "title.function"
+           },
+           contains: [{
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L310-L312` → after: `L1219-L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1219-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1219-L1322) · [Before (L310-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L310-L312)

```diff
-         title: xh,
-         intro: Vh,
-         sections: kh
+         name: "JavaScript",
+         aliases: ["js", "jsx", "mjs", "cjs"],
+         keywords: bm,
+         exports: {
+           PARAMS_CONTAINS: rm,
+           CLASS_REFERENCE: Gm
+         },
+         illegal: /#(?![$_A-z])/,
+         contains: [mm.SHEBANG({
+           label: "shebang",
+           binary: "node",
+           relevance: 5
+         }), {
+           label: "use_strict",
+           className: "meta",
+           relevance: 10,
+ ... (88 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L317-L327` → after: `L1340-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1340-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1340-L1669) · [Before (L317-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L317-L327)

```diff
-       return [{
-         heading: null,
-         blocks: hh.intro
-       }, ...hh.sections.map((hh => ({
-         heading: hh.heading,
-         blocks: hh.blocks
-       })))]
-     }
- 
-     function fh(hh) {
-       return hh.flatMap((hh => "code" === hh.kind ? [hh] : "quote" === hh.kind ? fh(hh.blocks) : []))
+       const xm = mm.regex,
+         Qm = am,
+         ym = "<>",
+         em = "</>",
+         Fm = {
+           yy: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (mm, xm) => {
+             const Qm = mm[0].length + mm.index,
+               am = mm.input[Qm];
+             if ("<" === am || "," === am) return void xm.ignoreMatch();
+             let Xm;
+             ">" === am && (((mm, xm) => {
+               let {
+                 after: Qm
+               } = xm;
+ ... (314 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L331-L349` → after: `L1673-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L1673-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/116.js#L1673-L1723) · [Before (L331-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/116.js#L331-L349)

```diff
-       switch (hh.kind) {
-         case "heading":
-         case "paragraph":
-           return hh.text;
-         case "code":
-           return hh.code;
-         case "table":
-           return [hh.header, ...hh.rows].map((hh => hh.join(" "))).join(" ");
-         case "list": {
-           const bh = hh => hh.map((hh => `${hh.text} ${bh(hh.children)}`)).join(" ");
-           return bh(hh.items)
-         }
-         case "quote":
-           return hh.blocks.map(Xh).join(" ");
-         case "image":
-           return hh.alt;
- ... (3 more removed lines; see GitHub link above)
+       const xm = mm.regex,
+         Qm = ym(mm),
+         nm = am,
+         gm = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
+         Ym = {
+           yy: [/namespace/, /\s+/, mm.IDENT_RE],
+           beginScope: {
+             1: "keyword",
+             3: "title.class"
+           }
+         },
+         em = {
+           beginKeywords: "interface",
+           end: /\{/,
+           excludeEnd: !0,
+           keywords: {
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L5` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L350) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L5)

```diff
-   8320: hh => {
-     hh.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   8462: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Vm
+     });
+     const am = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Xm = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Om = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       nm = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       gm = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Ym = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var cm = Qm(8470),
+       Km = Qm(8475);
+     const ym = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       em = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Fm(mm) {
+ ... (331 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L5)

```diff
-   8327: hh => {
-     hh.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   8470: mm => {
+     mm.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119, 150];
+ export const ids = [119];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L32636` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L9) · [Before (L4-L32636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L32636)

```diff
-     10168: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         c: () => mh
-       });
-       var xh = Bh(52),
-         Vh = Bh(1924),
-         kh = Bh(1965),
-         Oh = Bh(3026),
-         vh = Bh(1388),
-         Zh = Bh(1937),
-         Rh = Bh(1815),
-         nh = Bh(1835),
-         oh = Bh(1326),
-         Wh = Bh.n(oh),
-         Th = Bh(10163),
-         Hh = Bh(1364);
- ... (32617 more removed lines; see GitHub link above)
+   8475: mm => {
+     mm.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const mm in modules) Object.freeze(modules[mm]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [120];
+ export const ids = [120, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L4704` → after: `L4-L32636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4-L32636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L32636) · [Before (L4-L4704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L4704)

```diff
-   8351: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => xh
-     });
-     const xh = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4685 more removed lines; see GitHub link above)
+     10288: (mm, xm, Qm) => {
+       Qm.d(xm, {
+         b: () => tm
+       });
+       var am = Qm(54),
+         Xm = Qm(1934),
+         Om = Qm(1994),
+         nm = Qm(3112),
+         gm = Qm(1394),
+         Ym = Qm(1949),
+         cm = Qm(1809),
+         Km = Qm(1835),
+         ym = Qm(1349),
+         em = Qm.n(ym),
+         Fm = Qm(10277),
+         bm = Qm(1375);
+ ... (32617 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L7)

```diff
-   8437: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => fh,
-       i: () => Xh
+   8491: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => am
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L9-L1284` → after: `L8-L4700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8-L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/121.js#L8-L4700) · [Before (L9-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/121.js#L9-L1284)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(1467),
-       vh = Bh(8443),
-       Zh = Bh(2601),
-       Rh = Bh(4869),
-       nh = Bh(8451),
-       oh = Bh(1364);
-     const Wh = new WeakMap;
-     let Th = 0;
- 
-     function Hh(hh) {
-       let bh = Wh.get(hh);
-       return void 0 === bh && (bh = Th++, Wh.set(hh, bh)), bh
-     }
- ... (1260 more removed lines; see GitHub link above)
+     const am = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4677 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   8389: (hh, bh, Bh) => {
+   8570: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L110` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L7) · [Before (L6-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L110)

```diff
-       $b: () => Tb,
-       $c: () => Hb,
-       Ac: () => wh,
-       Ad: () => ph,
-       Bb: () => xh.Z,
-       Bc: () => tb,
-       Be: () => Zh,
-       C: () => Yh,
-       Cb: () => Dh,
-       Cd: () => xh.Cc,
-       Ce: () => sh,
-       D: () => xh.y,
-       Ec: () => Vh.n,
-       Ed: () => xh.Ec,
-       Ee: () => wb,
-       Fd: () => bb,
- ... (89 more removed lines; see GitHub link above)
+       c: () => Dm,
+       g: () => um
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L112-L116` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L9-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L9-L19) · [Before (L112-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L112-L116)

```diff
-     var xh = Bh(8393),
-       Vh = Bh(4835);
-     const kh = Math.round(1e3 / xh.Ic),
-       Oh = 4,
-       vh = 2;
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(1469),
+       gm = Qm(8578),
+       Ym = Qm(2653),
+       cm = Qm(5067),
+       Km = Qm(8583),
+       ym = Qm(1375);
+     const em = new WeakMap;
+     let Fm = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L118-L119` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L21-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L21-L23) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L118-L119)

```diff
-     function Zh() {
-       return crypto.getRandomValues(new Uint32Array(vh))
+     function bm(mm) {
+       let xm = em.get(mm);
+       return void 0 === xm && (xm = Fm++, em.set(mm, xm)), xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L142` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L27-L40) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L142)

```diff
-       return (hh.nametagsHidden ? ih.NametagsHidden : 0) | (hh.crouchToggle ? ih.CrouchToggle : 0) | (hh.bhopDisabled ? ih.BhopDisabled : 0) | (hh.disableBobbing ? ih.DisableBobbing : 0) | (hh.ezTowering ? ih.EzTowering | ih.EzTowerJump : 0) | (hh.ezBridging ? ih.EzBridging : 0)  … [truncated]
+       let {
+         piece: xm
+       } = mm;
+       return "space" === xm.kind ? (0, ym.jsx)(ym.Fragment, {
+         children: xm.text
+       }) : (0, ym.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${xm.delayMs}ms`
+         },
+         children: (0, ym.jsx)(gm.b, {
+           text: "icon" === xm.kind ? `[[${xm.icon}]]` : xm.text
+         })
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L181-L186` → after: `L44-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L44-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L44-L116) · [Before (L181-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L181-L186)

```diff
-       const bh = {
-         off: 0,
-         lit: Th.CellLight,
-         all: Th.CellLight | Th.CellLightUnlit
-       } [hh.cellLight];
-       return (hh.showFog ? Th.ShowFog : 0) | (hh.lighting ? Th.Lighting : 0) | (hh.chunkFade ? Th.ChunkFade : 0) | bh
+       let {
+         display: xm
+       } = mm;
+       const {
+         selectedLanguage: Qm
+       } = (0, nm.A)(), am = (0, Om.useMemo)((() => (0, Km.e)((0, Km.i)(xm).plan.pieces)), [xm, Qm.code]);
+       return (0, ym.jsxs)("div", {
+         className: Xm()("Dialogue", {
+           DialogueAnimateIn: !1 !== xm.animateIn
+         }),
+         children: [xm.speakerName && (0, ym.jsx)(Ym.b, {
+           text: xm.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, ym.jsx)("p", {
+           className: "DialogueLine",
+           children: am.map(((mm, xm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, ym.jsx)("span", {
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L189-L193` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L560-L561) · [Before (L189-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L189-L193)

```diff
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
+         getState: () => Om.c.getCurrentState(),
+         onFrame: Xm.ib
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L195-L222` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L563-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L563-L583) · [Before (L195-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L195-L222)

```diff
-       ih = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
-         EdgeGuard: 256,
-         EdgeGuardLong: 512,
-         EzTowerJump: 1024,
-         PlainOthers: 2048,
-         All: 4095
-       },
-       Yh = {
- ... (12 more removed lines; see GitHub link above)
+       gm = (0, am.createContext)(nm);
+ 
+     function Ym() {
+       return (0, am.useContext)(gm)
+     }
+   },
+   8583: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Um,
+       i: () => hm
+     });
+     var am = Qm(8591),
+       Xm = Qm(454);
+     const Om = 120,
+       nm = 260,
+       gm = 1.15,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L224-L231` → after: `L585-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L585-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L585-L593) · [Before (L224-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L224-L231)

```diff
-       Ih = 16777215,
-       Jh = 4,
-       Sh = {
-         Resume: 1
-       },
-       ah = {
-         Held: 1
-       };
+       bm = "[\"')\\]\u300d\u300f\uff09]*",
+       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
+       Dm = new RegExp(`[?\uff1f]${bm}$`),
+       um = new RegExp(`[!\uff01]${bm}$`),
+       Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       tm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       Jm = new RegExp(`[${tm}]`),
+       Am = new RegExp(`[${tm}]|[^${tm}]+`, "g"),
+       Zm = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L233-L234` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L595-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L595-L598) · [Before (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L233-L234)

```diff
-     function Nh(hh, bh) {
-       return (hh | bh << 8) >>> 0
+     function km(mm) {
+       let xm = 2166136261;
+       for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
+       return (xm >>> 0) / 4294967295 * 2 - 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L238` → after: `L602-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L602-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L602-L615) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L238)

```diff
-       return 255 & hh
+       var xm;
+       if (Jm.test(mm)) return 1;
+       const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         am = Qm.replace(/[^0-9]/g, "");
+       if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
+       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       if (0 === Xm.length) {
+         var Om, nm;
+         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+         return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), Fm)
+       }
+       const gm = Qm.replace(/[^\p{L}]/gu, ""),
+         Ym = Xm.length > 1 && "e" === Xm.at(-1) && gm.endsWith("e") && !gm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
+       return Math.min(Xm.length - (Ym ? 1 : 0), Fm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L242` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L619) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L242)

```diff
-       return hh >>> 8
+       return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L246` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L623-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L623-L624) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L246)

```diff
-       return hh + 3 & -4
+       const xm = mm.replace(/[^\p{L}]/gu, "");
+       return xm.length >= 2 && xm === xm.toUpperCase() && xm !== xm.toLowerCase()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L248-L279` → after: `L626-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L626-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L626-L724) · [Before (L248-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L248-L279)

```diff
-     const qh = 16777216,
-       zh = 20;
-     const ch = 8,
-       Dh = 8,
-       jh = 16777216,
-       eh = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       Gh = {
-         Ok: 0,
-         Refused: 1,
- ... (16 more removed lines; see GitHub link above)
+ 
+     function rm(mm, xm) {
+       var Qm;
+       const Fm = xm && (0, am.l)(xm),
+         bm = null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.syllableMs) && void 0 !== Qm ? Qm : am.c,
+         tm = function(mm) {
+           const xm = [];
+           for (const am of (0, Xm.Nc)(mm))
+             if ("string" === typeof am)
+               for (const mm of am.split(/(\s+)/)) {
+                 if ("" === mm) continue;
+                 if (/^\s+$/.test(mm)) {
+                   xm.push({
+                     kind: "space",
+                     text: mm
+                   });
+ ... (83 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L282` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L727-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L727-L729) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L282)

```diff
-       return hh === rh.WorldgenSeed || hh === rh.Generate
+       if ("string" === typeof mm) return mm;
+       const xm = sm.g.get().getCurrentLanguageCode();
+       return (0, dm.s)(xm, mm.translationKey, (0, dm.q)(mm.params, Gm.e.shown))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L284-L346` → after: `L731-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L731-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L731-L845) · [Before (L284-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L284-L346)

```diff
-     const Ah = 4,
-       Mh = 99,
-       Eh = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       uh = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (47 more removed lines; see GitHub link above)
+ 
+     function hm(mm) {
+       const xm = void 0 === mm.voice ? null : (0, am.p)(mm.voice),
+         Qm = xm && (0, am.l)(xm);
+       return {
+         plan: rm(fm(mm.line), Qm),
+         synth: Qm
+       }
+     }
+ 
+     function Um(mm) {
+       const xm = [];
+       let Qm = [];
+       for (const [Xm, Om] of mm.entries()) {
+         var am;
+         "space" === Om.kind && (" " !== Om.text || "icon" !== (null === (am = mm[Xm + 1]) || void 0 === am ? void 0 : am.kind)) ? (Qm.length > 0 && xm.push(Qm), xm.push([Om]), Qm = []) : Qm.push(Om)
+ ... (99 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L348-L352` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L847-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L847-L878) · [Before (L348-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L348-L352)

```diff
-       Hb = {
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+       timedClick: class {
+         constructor(mm, xm, Qm) {
+           var am;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (am = this.parameters.mn) && void … [truncated]
+         }
+         handleMouseInput(mm) {
+           if (!mm || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(mm) {
+           this.isCompleted = !0, this.resolveRequest(mm)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L354-L358` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L880-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L880-L941) · [Before (L354-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L354-L358)

```diff
-       tb = {
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+       gravityBar: class {
+         constructor(mm, xm, Qm) {
+           var am;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Xm = mm;
+           this.parameters = {
+             ...Xm,
+             nn: Om.c.clamp(Xm.nn, .05, 1)
+           }, this.progress = null !== (am = Xm.qO) && void 0 !== am ? am : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(mm) {
+           this.isMouseDown = mm
+         }
+         handleTick(mm) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(mm))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L360-L368` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L943-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L943-L989) · [Before (L360-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L360-L368)

```diff
-       fb = 12,
-       Xb = {
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+       precisionBar: class {
+         constructor(mm, xm, Qm) {
+           var am, Xm, nm, gm, Ym;
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.speed = void 0, this.Fn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const cm = mm;
+           this.parameters = {
+             ...cm,
+             speed: null !== (am = cm.speed) && void 0 !== am ? am : .5,
+             Fn: Om.c.clamp(cm.Fn, .05, 1),
+             label: null !== (Xm = cm.label) && void 0 !== Xm ? Xm : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (nm = cm.icon) && void 0 !== nm ? nm : null,
+             scale: null !== (gm = cm.scale) && void 0 !== gm ? gm : 1,
+             rotation: null !== (Ym = cm.rotation) && void 0 !== Ym ? Ym : 0
+           }, this.speed = this.parameters.speed, this.Fn = this.parameters.Fn, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L370` → after: `L991-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L991-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L991-L1034) · [Before (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L370)

```diff
-       Kb = 67108864;
+       rhythmClick: class {
+         constructor(mm, xm, Qm) {
+           this.resolveRequest = xm, this.tearDownNotification = Qm, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = mm, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(mm) {
+           if (!mm || this.isCompleted) return;
+           const xm = this.getOuterCircleProgress();
+           if (xm <= this.parameters.un && xm >= -this.parameters.un) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Vn) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, nm.F)(this.parameters.Pn) && this.misses > this.parameters.Pn ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (28 more added lines; see GitHub link above)
```
