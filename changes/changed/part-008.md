# Changed — Bundle Modifications Report (Part 008 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `8 / 97` (**305** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 9. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L109-L110` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L97-L98) · [Before (L109-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L109-L110)

```diff
-     function qZ(ZZ, fZ, QZ) {
-       return QZ || !ZZ && !fZ ? "still" : ZZ && fZ ? "glint_animated" : ZZ ? "glint" : "animated"
+     function Nh() {
+       return (ah === Oh ? 0 : 3) + Jh
```

#### 10. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L113-L114` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L101-L103) · [Before (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L113-L114)

```diff
-     function zZ(ZZ) {
-       return ZZ.some((ZZ => ZZ >>> 16 > 0))
+     function gh() {
+       const hh = Nh();
+       return ah = Oh, hh
```

#### 11. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L118-L128` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L107) · [Before (L118-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L118-L128)

```diff
-       const fZ = void 0 !== ZZ.pet && null !== (0, yZ.i)(ZZ.pet),
-         QZ = void 0 !== ZZ.aura && null !== (0, yZ.f)(ZZ.aura);
-       return !(!fZ && !QZ) || sZ.p.some((fZ => {
-         var QZ, aZ;
-         const sZ = ZZ[fZ],
-           yZ = void 0 === sZ || null === (QZ = (0, GZ.i)(fZ, sZ)) || void 0 === QZ ? void 0 : QZ.attachments;
-         return null !== (aZ = null === yZ || void 0 === yZ ? void 0 : yZ.some((ZZ => {
-           var fZ;
-           return void 0 !== ZZ.animation || void 0 !== (0, pZ.c)(null !== (fZ = ZZ.texture) && void 0 !== fZ ? fZ : ZZ.modelGlb)
-         }))) && void 0 !== aZ && aZ
-       }))
+       ah = hh >= 3 ? Sh : Oh, Jh = hh % 3
```

#### 12. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L132-L172` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L126-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L126-L132) · [Before (L132-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L132-L172)

```diff
-       var fZ, QZ;
-       const aZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.attributes) || void 0 === fZ || null === (QZ = fZ.customAttributes) || void 0 === QZ ? void 0 : QZ.enchantmentTier,
-         sZ = "string" === typeof aZ ? /^Tier ([1-5])$/.exec(aZ) : null;
-       return null === sZ ? 0 : Number(sZ[1])
-     }
-   },
-   39809: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => vZ,
-       d: () => bZ,
-       h: () => JZ,
-       l: () => IZ,
-       m: () => CZ,
-       n: () => cZ,
-       p: () => uZ,
-       r: () => zZ,
- ... (25 more removed lines; see GitHub link above)
+       if ("function" !== typeof hh) return "#a0.0";
+       const bh = ah(Gh, Eh, [hh]);
+       if (void 0 !== bh) return bh;
+       const Bh = ah(sh, hh, []),
+         xh = Bh.length > Ah ? Ah : Bh.length,
+         Vh = `#${function(hh,bh){const Bh=ah(ch,Ph,[bh]);if(null===Bh)return"s";const xh=Bh[1];if("ProxyObject"===xh)return"p";if(""!==xh)return ah(jh,xh,["bound "])?"b":"n";try{const bh=qh(hh,"name"),Bh=void 0!==bh&&ah(zh,bh,["value"])?bh.value:void 0;return"string"===typeof Bh& … [truncated]
+       return ah(yh, Eh, [hh, Vh]), Vh
```

#### 13. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L176-L185` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L137) · [Before (L176-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L176-L185)

```diff
-       var QZ, sZ;
-       const GZ = ZZ.player.length;
-       if (fZ >= GZ || !ZZ.chest) return [0, GZ - aZ.b.length];
-       const [pZ, yZ] = null !== (QZ = null === (sZ = (0, rZ.c)(ZZ.chest.type)) || void 0 === sZ ? void 0 : sZ.quickMoveRange) && void 0 !== QZ ? QZ : [0, ZZ.chest.numSlots];
-       return [GZ + pZ, GZ + yZ]
-     }
- 
-     function vZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.amount) && void 0 !== fZ ? fZ : 0
+       return "load" === bh ? `wb:${hh}` : `wb:${hh}:${bh}`
```

#### 14. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L189` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L141-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L141-L146) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L189)

```diff
-       return 0 === ZZ.button || void 0 === ZZ.button
+       if (hh.length < 2 || "w" !== hh[0] || "b" !== hh[1]) return null;
+       if (2 === hh.length) return "load";
+       if (3 === hh.length || ":" !== hh[2]) return null;
+       let bh = 3;
+       for (; bh < hh.length && ":" !== hh[bh];) bh++;
+       return bh === hh.length ? "load" : xb(hh, bh + 1, "ahead") ? "ahead" : xb(hh, bh + 1, "reload") ? "reload" : "optional"
```

#### 15. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L192-L193` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L149-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L149-L153) · [Before (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L192-L193)

```diff
-     function qZ(ZZ) {
-       return !!ZZ.shiftKey
+     function xb(hh, bh, Bh) {
+       if (hh.length - bh !== Bh.length) return !1;
+       for (let xh = 0; xh < Bh.length; xh++)
+         if (hh[bh + xh] !== Bh[xh]) return !1;
+       return !0
```

#### 16. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L197-L205` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L157) · [Before (L197-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L197-L205)

```diff
-       return "touches" in ZZ || "touch" === ZZ.pointerType || "pen" === ZZ.pointerType
-     }
-     const hZ = new Set,
-       oZ = 50;
- 
-     function nZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ[fZ]) || void 0 === QZ ? void 0 : QZ.displayName;
-       return (0, GZ.I)(aZ) ? "string" !== typeof fZ ? "" : (!hZ.has(fZ) && hZ.size < oZ && (hZ.add(fZ), console.warn(`No item called "${fZ}", so its hover shows the name as given`)), fZ) : aZ
+       return "load" === Bb(hh)
```

#### 17. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L422-L438` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L173-L177) · [Before (L422-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L422-L438)

```diff
-         name: LZ,
-         desc: XZ,
-         fontStyle: null !== (bZ = AZ.customAttributes) && void 0 !== bZ && bZ.author ? "italic" : "normal"
-       }
-     }
- 
-     function cZ(ZZ, fZ, QZ, aZ) {
-       const sZ = IZ(ZZ, QZ),
-         GZ = IZ(ZZ, aZ);
-       if (!sZ) return !1;
-       const pZ = fZ[sZ.name].armourReduction,
-         yZ = fZ[GZ.name].armourReduction;
-       if (yZ === pZ) {
-         var rZ, NZ, gZ, CZ;
-         const ZZ = null !== (rZ = null === (NZ = sZ.attributes.customAttributes) || void 0 === NZ ? void 0 : NZ.enchantmentTier) && void 0 !== rZ ? rZ : "Tier 0",
-           fZ = null !== (gZ = null === (CZ = GZ.attributes.customAttributes) || void 0 === CZ ? void 0 : CZ.enchantmentTier) && void 0 !== gZ ? gZ : "Tier 0";
- ... (1 more removed lines; see GitHub link above)
+         code: hh,
+         holder: bh,
+         key: Bh,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${Bh}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 18. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L443-L453` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L181-L182) · [Before (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L443-L453)

```diff
-     function bZ(ZZ) {
-       let fZ;
-       if ("number" === typeof ZZ) {
-         const QZ = document.querySelector(`[data-inven-idx="${ZZ}"]`);
-         if (!QZ) return null;
-         fZ = QZ.getBoundingClientRect()
-       } else fZ = ZZ.getBoundingClientRect();
-       return {
-         x: fZ.left + fZ.width / 2,
-         y: fZ.top + fZ.height / 2
-       }
+     function Xb() {
+       return tb
```

#### 19. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L455-L471` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L184-L185) · [Before (L455-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L455-L471)

```diff
-   },
-   39692: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => KZ,
-       f: () => vZ,
-       i: () => uZ
-     });
-     var aZ = QZ(1581),
-       sZ = QZ(74),
-       GZ = QZ(39697),
-       pZ = QZ(1743),
-       yZ = QZ(7453),
-       rZ = QZ(4493),
-       NZ = QZ(116),
-       gZ = QZ(2696),
-       IZ = QZ(1923),
- ... (1 more removed lines; see GitHub link above)
+     const Kb = tb?.Instance.prototype,
+       mb = tb?.Memory.prototype;
```

#### 20. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L473-L509` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L187-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L187-L188) · [Before (L473-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L473-L509)

```diff
-     function KZ(ZZ) {
-       let {
-         show: fZ,
-         onClose: QZ
-       } = ZZ;
-       const {
-         requestedGameNameWithVariation: sZ,
-         lobbyName: GZ,
-         shownLobbyName: pZ
-       } = (0, gZ.i)("connectedGame"), KZ = (0, rZ.b)(sZ, GZ, !1);
-       return NZ.featureFlags.canUseInviteLinks && (0, CZ.jsx)(yZ.e, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: fZ,
-         close: QZ,
-         padShowsHud: !0,
-         togglePointerLock: !1,
- ... (21 more removed lines; see GitHub link above)
+     function wb() {
+       return mb
```

#### 21. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L512-L517` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L197-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L197-L201) · [Before (L512-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L512-L517)

```diff
-     function vZ() {
-       var ZZ;
-       const fZ = null !== (ZZ = uZ(NZ.featureFlags.canUseInviteLinks)) && void 0 !== ZZ ? ZZ : "Loading Link...";
-       return NZ.featureFlags.canUseInviteLinks && (0, CZ.jsx)(GZ.d, {
-         text: fZ
-       })
+     function ib(hh, bh) {
+       for (let Bh = hh; void 0 !== Bh && null !== Bh; Bh = Tb(Bh)) {
+         const hh = Ob(Bh, bh);
+         if (hh) return hh
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L521-L532` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L259-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L259-L264) · [Before (L521-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L521-L532)

```diff
-       const [fZ, QZ] = (0, sZ.useState)(null);
-       return (0, sZ.useEffect)((() => {
-         if (!ZZ) return;
-         let fZ = !0;
-         return (0, pZ.y)().then((ZZ => {
-           fZ && QZ(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to get invite link:", ZZ)
-         })), () => {
-           fZ = !1
-         }
-       }), [ZZ]), fZ
+       let bh;
+       try {
+         const Bh = Wb(globalThis, hh);
+         bh = "function" === typeof Bh ? Bh.prototype : void 0
+       } catch {}
+       return () => bh
```

#### 23. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L554-L626` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L267-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L267-L268) · [Before (L554-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L554-L626)

```diff
-     function zZ(ZZ) {
-       let {
-         tabs: fZ,
-         value: QZ,
-         onChange: aZ,
-         ariaLabel: zZ,
-         reselectable: hZ,
-         rowRef: oZ,
-         swipeable: nZ = !1,
-         dropdown: JZ = !1
-       } = ZZ;
-       const cZ = (0, GZ.useRef)(null),
-         bZ = null !== oZ && void 0 !== oZ ? oZ : cZ,
-         {
-           tabs: AZ,
-           body: WZ,
- ... (57 more removed lines; see GitHub link above)
+     function Lb(hh, bh, Bh) {
+       return Bh.map((Bh => fb(hh, bh, Bh)))
```

#### 24. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L628-L660` → after: `L270-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L270-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L270-L278) · [Before (L628-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L628-L660)

```diff
-   },
-   39620: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => vZ,
-       h: () => uZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(39617),
-       yZ = QZ(39628),
-       rZ = QZ(39644),
-       NZ = QZ(39647),
-       gZ = QZ(1415),
-       IZ = QZ(1167),
-       CZ = QZ(5703),
- ... (17 more removed lines; see GitHub link above)
+     const pb = fb("rx", Qb("HTMLCanvasElement"), "getContext"),
+       db = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       Ib = {
+         webgpu: [...Lb("gd", Qb("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Lb("gq", Qb("GPUQueue"), ["submit", "writeBuffer"]), ...Lb("ge", Qb("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Lb("gp", Qb("GPURenderPassEncoder … [truncated]
+         webgl: [...Lb("g2", Qb("WebGL2RenderingContext"), [...db, "drawArraysInstanced", "drawElementsInstanced"]), pb],
+         webgl1: [...Lb("g1", Qb("WebGLRenderingContext"), db), pb]
+       };
+     let Jb = [];
+     const Sb = new WeakMap;
```

#### 25. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L662-L727` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L280-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L280-L286) · [Before (L662-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L662-L727)

```diff
-     function uZ(ZZ) {
-       let {
-         tabs: fZ,
-         value: QZ,
-         onChange: aZ,
-         ariaLabel: vZ,
-         reselectable: uZ = !1,
-         swipeable: qZ = !1,
-         tabsRef: zZ,
-         tallTabs: hZ = !1,
-         children: oZ
-       } = ZZ;
-       const nZ = (0, IZ.o)(gZ.i),
-         {
-           pageTabs: JZ
-         } = (0, GZ.useContext)(pZ.f);
- ... (50 more removed lines; see GitHub link above)
+     function ab(hh, bh) {
+       const Bh = gh();
+       try {
+         ah(ob, Sb, [hh, bh])
+       } finally {
+         Fh(Bh)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L749-L777` → after: `L290-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L290-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L290-L296) · [Before (L749-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L749-L777)

```diff
-       let {
-         className: fZ,
-         labelClassName: QZ,
-         quiet: aZ,
-         titled: sZ,
-         analyticsClick: GZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, IZ.J)(), rZ = pZ("settingsMenu:exitGame");
-       return (0, vZ.jsx)(KZ.M, {
-         quiet: aZ,
-         className: fZ,
-         analyticsClick: GZ,
-         title: sZ ? rZ : void 0,
-         touchPressOn: "pointerup",
- ... (13 more removed lines; see GitHub link above)
+       try {
+         const bh = oB(hh),
+           Bh = ah(nb, Sb, [bh]);
+         return ub(Bh, hh) ? gb(hh, !0) : `${gb(hh,!1)}${uh(Bh??bh)}`
+       } catch {
+         return `${gb(hh,!1)}${uh(void 0)}`
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L779` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L298-L299) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L779)

```diff
-     const qZ = (0, aZ.memo)((function(ZZ) {
+ 
+     function gb(hh, bh) {
```

#### 28. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L781` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L301-L302) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L781)

```diff
-         place: fZ
+         code: Bh,
+         key: xh
```

#### 29. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L783-L818` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L304) · [Before (L783-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L783-L818)

```diff
-       const {
-         gameState: QZ
-       } = (0, pZ.p)(["gameState"]), aZ = (0, gZ.L)((0, NZ.d)((0, rZ.p)()));
-       return "inGame" !== QZ || "page" !== (null === aZ || void 0 === aZ ? void 0 : aZ.kind) ? null : (0, vZ.jsx)(uZ, {
-         quiet: !0,
-         className: GZ()("MenuPageLeave", {
-           MenuPageLeaveInBar: "bar" === fZ,
-           MenuPageLeaveOnTabs: "tabs" === fZ
-         }),
-         labelClassName: "MenuPageLeaveLabel",
-         titled: "bar" === fZ,
-         analyticsClick: {
-           id: "menu.leave_lobby",
-           value: (0, gZ.s)(aZ)
-         }
-       })
- ... (20 more removed lines; see GitHub link above)
+       return `wh:${Bh}${bh?"-dbg":""}:${xh}`
```

#### 30. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L823` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L308) · [Before (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L823)

```diff
-       return oZ(ZZ + NZ)
+       return Object.values(Ib).flatMap((bh => bh.map((bh => gb(bh, hh)))))
```

#### 31. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L825` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L310-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L310-L312) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L825)

```diff
-     const IZ = 600;
+     const sb = new Set(Fb(!0)),
+       qb = new Set([...Fb(!1), ...sb]),
+       zb = gb(pb, !1);
```

#### 32. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L828-L838` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L315) · [Before (L828-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L828-L838)

```diff
-       return oZ(ZZ + IZ)
-     }
-     let KZ = 0,
-       vZ = 0;
- 
-     function uZ(ZZ) {
-       (0, aZ.useEffect)((() => {
-         if (ZZ) return hZ(KZ + 1, vZ), () => {
-           hZ(KZ - 1, vZ)
-         }
-       }), [ZZ])
+       Jb = Ib[hh]
```

#### 33. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L842-L850` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L319) · [Before (L842-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L842-L850)

```diff
-       (0, aZ.useEffect)((() => {
-         if (ZZ) return GZ.e.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           GZ.e.set({
-             isChatFoldedByPostMatch: !1
-           })
-         }
-       }), [ZZ])
+       return ah(Rb, qb, [hh])
```

#### 34. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L854-L868` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L323) · [Before (L854-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L854-L868)

```diff
-       (0, aZ.useEffect)((() => {
-         if (ZZ) return hZ(KZ, vZ + 1), () => {
-           hZ(KZ, vZ - 1)
-         }
-       }), [ZZ])
-     }
- 
-     function hZ(ZZ, fZ) {
-       KZ = ZZ, vZ = fZ, GZ.e.set({
-         isUiHiddenByPostMatch: ZZ > 0
-       });
-       const QZ = ZZ + fZ > 0;
-       QZ !== pZ && (pZ = QZ, yZ.forEach((ZZ => {
-         ZZ(QZ)
-       })))
+       return new Set(Yb.filter((bh => bh.tier === hh)).map((hh => `wh:${hh.code}`)))
```

#### 35. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L872-L882` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L331) · [Before (L872-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L872-L882)

```diff
-       const [fZ, QZ] = (0, aZ.useState)(null);
-       return (0, aZ.useEffect)((() => {
-         const fZ = ZZ - performance.now();
-         if (fZ <= 0) return void QZ(ZZ);
-         const aZ = window.setTimeout((() => {
-           QZ(ZZ)
-         }), fZ);
-         return () => {
-           window.clearTimeout(aZ)
-         }
-       }), [ZZ]), fZ === ZZ || performance.now() >= ZZ
+       return ah(Rb, Pb, [hh])
```

#### 36. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L896-L941` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L335) · [Before (L896-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L896-L941)

```diff
-       const fZ = Math.floor(ZZ / 3600),
-         QZ = Math.floor(ZZ % 3600 / 60),
-         aZ = Math.floor(ZZ % 60),
-         sZ = `${QZ.toString().padStart(2,"0")}:${aZ.toString().padStart(2,"0")}`;
-       return fZ > 0 ? `${fZ}:${sZ}` : sZ
-     }
-     const NZ = (0, aZ.memo)((function(ZZ) {
-       let {
-         className: fZ
-       } = ZZ;
-       const {
-         recording: QZ,
-         seconds: aZ
-       } = (0, pZ.i)("replayRecorder");
-       return QZ ? (0, yZ.jsxs)("div", {
-         className: GZ()("RecordingIndicator", fZ),
- ... (30 more removed lines; see GitHub link above)
+       return ah(Rb, yb, [hh])
```

#### 37. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L945-L958` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L339) · [Before (L945-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L945-L958)

```diff
-       pZ(GZ, ZZ, sZ.e.cantOpen.text)
-     }
-   },
-   40033: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
-     });
-     var aZ = QZ(2696),
-       sZ = QZ(7055);
- 
-     function GZ() {
-       const ZZ = (0, sZ.m)(),
-         fZ = (0, aZ.f)("replay", (ZZ => null !== ZZ));
-       return ZZ || fZ
+       return Vb(hh) || ah(Rb, eb, [hh])
```

#### 38. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L976-L1001` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L343-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L343-L348) · [Before (L976-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L976-L1001)

```diff
-       let {
-         game: fZ
-       } = ZZ;
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
- ... (10 more removed lines; see GitHub link above)
+       const bh = gh();
+       try {
+         return Vb(hh) || Gb && Ab(hh)
+       } finally {
+         Fh(bh)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1014` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L351) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1014)

```diff
-     function rZ(ZZ) {
+     function Eb(hh, bh) {
```

#### 40. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1016-L1019` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L353) · [Before (L1016-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1016-L1019)

```diff
-         tier: fZ,
-         state: QZ,
-         progress: aZ,
-         size: rZ = "large"
+         isGetter: Bh
```

#### 41. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1021-L1072` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L355-L356) · [Before (L1021-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1021-L1072)

```diff
-       const NZ = sZ()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === rZ,
-         SeasonPassTierNodeLarge: "large" === rZ,
-         SeasonPassTierNodeReached: "reached" === QZ,
-         SeasonPassTierNodeEarning: "earning" === QZ
-       });
-       if ("earning" !== QZ || "large" === rZ) return (0, GZ.jsx)("span", {
-         className: NZ,
-         children: (0, GZ.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: fZ
-         })
-       });
-       const gZ = Math.max(0, Math.min(1, aZ));
-       return (0, GZ.jsxs)("span", {
-         className: NZ,
- ... (36 more removed lines; see GitHub link above)
+       const xh = Ob(hh, Bh ? "get" : "value");
+       return void 0 === xh ? void 0 : xh.value
```

#### 42. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1093` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L359) · [Before (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1093)

```diff
-     function qZ(ZZ) {
+     function ub(hh, bh) {
```

#### 43. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1095-L1099` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L361-L362) · [Before (L1095-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1095-L1099)

```diff
-         folderName: fZ,
-         onTexturePackUpdated: sZ,
-         disabled: qZ = !1,
-         maxFileSizeMb: zZ,
-         packOwner: hZ
+         isConstructor: Bh,
+         native: xh
```

#### 44. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1101-L1244` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L364) · [Before (L1101-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1101-L1244)

```diff
-       const {
-         t: oZ
-       } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
-       async function LZ(ZZ) {
-         JZ(!0), WZ([]), SZ.current = null;
-         try {
-           const {
-             texturePackJson: fZ,
-             warnings: aZ
-           } = await (0, NZ.n)(ZZ);
-           if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
-           if (void 0 !== zZ) {
-             const ZZ = JSON.stringify(fZ).length / 1048576;
-             if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
-               size: ZZ.toFixed(1),
-               max: zZ
- ... (128 more removed lines; see GitHub link above)
+       return "function" === typeof hh && (!(!Bh && ah(Zb, hh, ["prototype"])) && null !== ah(vb, xh, [ah(kb, hh, [])]))
```

#### 45. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1247-L1279` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L367-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L367-L370) · [Before (L1247-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1247-L1279)

```diff
-     function gZ(ZZ) {
-       let {
-         disabled: fZ,
-         openFolderPicker: QZ,
-         onFiles: pZ
-       } = ZZ;
-       const {
-         t: gZ
-       } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
-       return (0, rZ.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, rZ.jsx)("input", {
-           ref: IZ,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (17 more removed lines; see GitHub link above)
+     function hB(hh, bh) {
+       return ub(hh, fb("", (() => {}), bh, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 46. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1281-L1298` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L372-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L372-L380) · [Before (L1281-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1281-L1298)

```diff
-   },
-   8585: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => uZ,
-       c: () => qZ
-     });
-     var aZ = QZ(6565),
-       sZ = QZ(3085),
-       GZ = QZ(74),
-       pZ = QZ(1360),
-       yZ = QZ.n(pZ),
-       rZ = QZ(1581),
-       NZ = QZ(1923),
-       gZ = QZ(6557),
-       IZ = QZ(1782),
-       CZ = QZ(8587),
- ... (2 more removed lines; see GitHub link above)
+     let bB = null,
+       BB = null;
+     const xB = {
+       __proto__: null
+     };
+     let VB = 0,
+       kB = null;
+     const OB = 24,
+       vB = 2e4;
```

#### 47. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1301-L1327` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L383-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L383-L386) · [Before (L1301-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1301-L1327)

```diff
-       var ZZ;
-       const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
- 
-       function QZ(ZZ) {
-         gZ.e.setFromJson(ZZ, "player");
-         const QZ = gZ.e.saveTexturePack(),
-           aZ = gZ.e.toJson();
-         QZ.then((ZZ => {
-           ZZ && (0, KZ.d)(aZ)
-         })), fZ()
-       }
-       async function pZ(ZZ) {
-         if (gZ.e.getId() !== ZZ.metaData.id) {
-           if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
-             const ZZ = IZ.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
- ... (11 more removed lines; see GitHub link above)
+       try {
+         return globalThis.WebAssembly === tb
+       } catch {
+         return !1
```

#### 48. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1353-L1382` → after: `L391-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L391-L407) · [Before (L1353-L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1353-L1382)

```diff
-       let {
-         id: fZ,
-         isSelected: QZ,
-         setSelected: pZ,
-         disabled: gZ = !1
-       } = ZZ;
-       const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
-       return (0, GZ.useEffect)((() => {
-         (0, aZ.k)(fZ).then((ZZ => {
-           var fZ;
-           ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
-         })).catch((ZZ => {
-           console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
-         }))
-       }), [fZ]), (0, vZ.jsxs)(rZ.d, {
-         level: 3,
- ... (14 more removed lines; see GitHub link above)
+       try {
+         return function(hh) {
+           const {
+             holder: bh,
+             key: Bh,
+             onNamespace: xh,
+             inSecureContext: Vh
+           } = hh, kh = bh(), Oh = ib(kh, Bh);
+           if (!Oh) return !(Vh && !0 === globalThis.isSecureContext);
+           const vh = Eb(Oh, hh);
+           if (!ub(vh, hh)) return !1;
+           if (xh) {
+             const bh = globalThis.WebAssembly;
+             if (bh !== kh && null !== bh && ("object" === typeof bh || "function" === typeof bh)) {
+               const xh = Wb(bh, Bh);
+               return xh === vh || void 0 === xh || ub(xh, hh)
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1384-L1410` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L409-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L409-L413) · [Before (L1384-L1410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1384-L1410)

```diff
-         }), IZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, vZ.jsx)(NZ.d, {})
-         }), !IZ && KZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: KZ
-         }), !IZ && qZ && (0, vZ.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: qZ
-         })]
-       })
-     }
-   },
-   8596: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
- ... (11 more removed lines; see GitHub link above)
+           return !0
+         }(hh)
+       } catch {
+         return !1
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1414` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L417-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L417-L423) · [Before (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1414)

```diff
-       return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
+       const bh = `wh:${hh.code}`;
+       if ("punished" === hh.tier) return bh;
+       try {
+         return `${bh}${uh(oB(hh))}`
+       } catch {
+         return `${bh}${uh(void 0)}`
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1418-L1421` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L427-L429) · [Before (L1418-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1418-L1421)

```diff
-       const fZ = new Map(ZZ.map((ZZ => [rZ(ZZ).join("."), ZZ])));
-       if (0 === fZ.size) return [];
-       const QZ = gZ([...fZ.values()]);
-       return 0 === QZ[0].length ? [] : QZ
+       const bh = ib(hh.holder(), hh.key),
+         Bh = void 0 === bh ? void 0 : Eb(bh, hh);
+       return hh.onNamespace && !ZB() && ub(Bh, hh) ? Wb(globalThis.WebAssembly, hh.key) : Bh
```

#### 52. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1425` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L433-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L433-L440) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1425)

```diff
-       return sZ.map((fZ => fZ(ZZ)))
+       if (Ab(hh)) return 5;
+       const bh = function(hh) {
+         const bh = ah(ch, Mh, [hh]);
+         return null === bh ? hh : bh[1]
+       }(hh);
+       return rb(bh) ? 4 : Ub(hh) ? 3 : Db(bh) ? function(hh) {
+         return ah(Rb, sb, [hh])
+       }(bh) ? -1 : bh === zb ? 0 : 1 : 2
```

#### 53. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1429-L1438` → after: `L443-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L443-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L443-L470) · [Before (L1429-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1429-L1438)

```diff
-     function gZ(ZZ) {
-       const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
-         QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
-         aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
-       if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
-       let GZ = null;
-       for (let pZ = 0; pZ < sZ.length; pZ++) {
-         if (1 === fZ[pZ].size) continue;
-         const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
-         (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
+     function TB() {
+       const hh = function() {
+         const hh = Nh();
+         return ih === Kh || ih === mh ? (ah = Sh, Jh = dh) : ah = Oh, hh
+       }();
+       try {
+         if (null === bB || !Ab(bB)) {
+           const hh = function() {
+             if (void 0 === tb) return null;
+             let hh = ZB() ? null : "wh:wa";
+             const bh = bh => {
+               null !== bh && (null === hh || WB(bh) > WB(hh)) && (hh = bh)
+             };
+             for (let Bh = 0; Bh < Yb.length; Bh++) {
+               const hh = Yb[Bh];
+               void 0 === hh || RB(hh) || bh(nB(hh))
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L1444-L2806` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L475-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L475-L479) · [Before (L1444-L2806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L1444-L2806)

```diff
-       const QZ = new Map;
-       for (const sZ of ZZ) {
-         var aZ;
-         const ZZ = fZ(sZ);
-         QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
-       }
-       return [...QZ.values()]
-     }
-   },
-   39697: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ
-     });
-     var aZ = QZ(5822),
-       sZ = QZ(1509),
-       GZ = QZ(5876),
- ... (1347 more removed lines; see GitHub link above)
+       if ("load" === bh) return void(BB ??= bb(hh, bh));
+       const Bh = bb(hh, bh);
+       for (let xh = 0; xh < VB; xh++)
+         if (xB[xh] === Bh) return;
+       VB < OB && (xB[VB++] = Bh)
```

#### 55. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L2810-L2822` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L483-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L483-L490) · [Before (L2810-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L2810-L2822)

```diff
-       (0, GZ.g)(), aZ.e.set({
-         screenshotMode: !0
-       })
-     }
- 
-     function qZ() {
-       aZ.e.set({
-         screenshotMode: !1
-       })
-     }
-     async function zZ() {
-       const ZZ = performance.now(),
-         fZ = await async function(ZZ, fZ) {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== BB) return BB;
+       if (hh && TB(), null !== bB) return bB;
+       if (void 0 === tb) return "wn:unsupported";
+       const bh = (0, xh.l)();
+       return null === bh ? function(hh) {
+         if (0 === VB) return null;
+         if (hh || null === kB) {
```

#### 56. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L2824-L3121` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L492-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L492-L495) · [Before (L2824-L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L2824-L3121)

```diff
-           for (; QZ < KZ;) {
-             let sZ;
-             try {
-               sZ = await ZZ()
-             } catch (aZ) {
-               if (0 === QZ) throw aZ;
-               return {
-                 outcome: "failed",
-                 error: aZ,
-                 blanks: QZ
-               }
-             }
-             if (!await fZ(sZ)) return {
-               outcome: "saved",
-               blob: sZ,
-               blanks: QZ
- ... (282 more removed lines; see GitHub link above)
+           try {
+             hh = (Hb() / vB | 0) % VB
+           } catch {}
+           kB = xB[hh] ?? xB[0]
```

#### 57. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L3124-L3573` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L498) · [Before (L3124-L3573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L3124-L3573)

```diff
-       }
-   },
-   13498: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(3058),
-       GZ = QZ(1782),
-       pZ = QZ(1845),
-       yZ = QZ(7125);
-     const rZ = async () => {
-       if ((0, pZ.k)()) {
-         if (!0 !== await GZ.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
- ... (434 more removed lines; see GitHub link above)
+       }(hh) : `wn:${bh}`
```

#### 58. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L3575-L3615` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/106.js#L500) · [Before (L3575-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/106.js#L3575-L3615)

```diff
-   },
-   13401: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return !ZZ.hidden && (fZ || !ZZ.isRewardedAd)
-     }
- 
-     function sZ(ZZ) {
-       return "object" === typeof ZZ ? ZZ.option : ZZ
-     }
- 
-     function GZ(ZZ, fZ) {
-       var QZ;
-       if ("dropdown" === (null === (QZ = ZZ.userInput) || void 0 === QZ ? void 0 : QZ.type) && "object" === typeof ZZ.userInput.dropdownOptions[0]) {
-         for (const QZ of ZZ.userInput.dropdownOptions)
-           if (sZ(QZ) === fZ) return "object" === typeof QZ ? QZ.cost : ZZ.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ZZ, "input:", fZ)
- ... (25 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107];
+ export const ids = [107, 286, 287];
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L28` → after: `L4-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L4-L124) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L4-L28)

```diff
-   11037: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       AdinPlaySdkAdaptor: () => MZ
-     });
-     var aZ = QZ(1752),
-       sZ = QZ(151),
-       GZ = QZ(1482),
-       pZ = QZ(920),
-       yZ = QZ(6186),
-       rZ = QZ(6188);
- 
-     function NZ(ZZ) {
-       let fZ = 0;
-       ZZ("addEventListener", 2, ((ZZ, QZ) => {
-         if (!QZ) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === ZZ.gdprApplies && (0, yZ.noteNoGdprChoiceComing)();
- ... (9 more removed lines; see GitHub link above)
+   39760: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Zh,
+       e: () => Oh,
+       h: () => vh,
+       l: () => kh
+     });
+     var xh = Bh(133),
+       Vh = Bh(39766);
+ 
+     function kh(hh) {
+       return Object.entries(hh).sort(((hh, bh) => bh[1] - hh[1]))
+     }
+ 
+     function Oh(hh, bh) {
+       var Bh, xh;
+ ... (105 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L30-L31` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L126-L127) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L30-L31)

```diff
-           sZ === fZ && (0, yZ.updateAnalyticsConsent)(QZ && !0 === (null === (aZ = ZZ.nonIabVendorConsents) || void 0 === aZ ? void 0 : aZ[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+           return void 0 !== hh.animation || void 0 !== (0, Oh.d)(null !== (bh = hh.texture) && void 0 !== bh ? bh : hh.modelGlb)
+         }))) && void 0 !== xh && xh
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L39-L42` → after: `L132-L3099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L132-L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L132-L3099) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L39-L42)

```diff
-       const fZ = Array.isArray(ZZ) ? ZZ.flat(2)[0] : void 0;
-       if ("string" !== typeof fZ) return "";
-       const QZ = fZ.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return gZ.p.test(QZ) ? QZ : ""
+       var bh, Bh;
+       const xh = null === hh || void 0 === hh || null === (bh = hh.attributes) || void 0 === bh || null === (Bh = bh.customAttributes) || void 0 === Bh ? void 0 : Bh.enchantmentTier,
+         Vh = "string" === typeof xh ? /^Tier ([1-5])$/.exec(xh) : null;
+       return null === Vh ? 0 : Number(Vh[1])
+     }
+   },
+   39773: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Hh,
+       d: () => ih,
+       g: () => lh,
+       h: () => oh,
+       i: () => Wh,
+       m: () => Ch,
+       n: () => th,
+       p: () => Xh,
+ ... (2952 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L46` → after: `L3110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3110) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L46)

```diff
-       return "number" === typeof ZZ && Number.isSafeInteger(ZZ) && ZZ >= 0 ? ZZ : 0
+       xh = hh
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L50-L53` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3180) · [Before (L50-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L50-L53)

```diff
-       var fZ, QZ, aZ;
-       const sZ = "string" === typeof ZZ ? ZZ : "",
-         GZ = "" === sZ ? null : null !== (fZ = null === (QZ = document.getElementById(sZ)) || void 0 === QZ ? void 0 : QZ.closest(`[${IZ.g}]`)) && void 0 !== fZ ? fZ : null,
-         pZ = null !== (aZ = null === GZ || void 0 === GZ ? void 0 : GZ.getAttribute(IZ.g)) && void 0 !== aZ ? aZ : "";
+       var bh;
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L55-L56` → after: `L3182-L3183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3182-L3183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3182-L3183) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L55-L56)

```diff
-         placement: gZ.r.test(pZ) ? pZ : "",
-         adUnit: ((null === GZ || void 0 === GZ ? void 0 : GZ.id) || sZ).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, gZ.vb)
+         ...Vh.e.store,
+         yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L60-L61` → after: `L3193-L3196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3193-L3196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3193-L3196) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L60-L61)

```diff
-       constructor() {
-         this.counts = new Map
+       constructor(hh) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Oh(hh, (hh => {
+           this.closed ? hh.close() : (this.opened = hh, null !== this.size && hh.resize(this.size.width, this.size.height), null !== this.view && hh.show(this.view))
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L63-L69` → after: `L3198-L3200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3198-L3200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3198-L3200) · [Before (L63-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L63-L69)

```diff
-       add(ZZ) {
-         const fZ = JSON.stringify(ZZ),
-           QZ = this.counts.get(fZ);
-         void 0 === QZ ? (this.counts.set(fZ, {
-           count: ZZ,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : QZ.ads = Math.min(QZ.ads + 1, gZ.rb)
+       show(hh) {
+         var bh;
+         this.view = hh, null === (bh = this.opened) || void 0 === bh || bh.show(hh)
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L71-L81` → after: `L3202-L3211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3202-L3211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3202-L3211) · [Before (L71-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L71-L81)

```diff
-       send() {
-         for (const {
-             count: ZZ,
-             ads: fZ
-           }
-           of this.counts.values())(0, CZ.reportClientAnalyticsEvent)({
-           type: "adAdvertiser",
-           ...ZZ,
-           count: fZ
-         });
-         this.counts.clear()
+       resize(hh, bh) {
+         var Bh;
+         this.size = {
+           width: hh,
+           height: bh
+         }, null === (Bh = this.opened) || void 0 === Bh || Bh.resize(hh, bh)
+       }
+       close() {
+         var hh;
+         this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L85-L86` → after: `L3215-L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3215-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3215-L3226) · [Before (L85-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L85-L86)

```diff
-       constructor() {
-         this.domains = new WeakMap
+       constructor(hh) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(hh).then((hh => hh.ready)), Oh(hh, (hh => {
+           if (this.closed) hh.close();
+           else {
+             this.opened = hh, null !== this.size && hh.resize(...this.size);
+             for (const [bh, Bh] of this.cosmetics) hh.setCosmetic(bh, Bh);
+             null !== this.armour && hh.setArmour(this.armour), this.still && hh.setStill(!0), this.sceneShown && hh.showScene(!0), this.parked && hh.setParked(!0)
+           }
+         }))
+       }
+       get dev() {
+         return this.opened.dev
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L88-L89` → after: `L3228-L3232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3228-L3232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3228-L3232) · [Before (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L88-L89)

```diff
-       requested(ZZ) {
-         const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.slot;
+       isReady() {
+         var hh, bh;
+         return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
+       }
+       setCosmetic(hh, bh) {
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L91` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3234) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L91)

```diff
-         "object" === typeof fZ && null !== fZ && this.domains.set(fZ, KZ(null === (QZ = fZ.getTargeting) || void 0 === QZ ? void 0 : QZ.call(fZ, "hb_adomain")))
+         this.cosmetics.set(hh, bh), null === (Bh = this.opened) || void 0 === Bh || Bh.setCosmetic(hh, bh)
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L93` → after: `L3236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3236) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L93)

```diff
-       rendered(ZZ) {
+       setNametag(hh) {
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L95-L97` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3238) · [Before (L95-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L95-L97)

```diff
-         if ("object" !== typeof ZZ || null === ZZ) return "";
-         const QZ = this.domains.get(ZZ);
-         return this.domains.delete(ZZ), null !== QZ && void 0 !== QZ ? QZ : KZ(null === (fZ = ZZ.getTargeting) || void 0 === fZ ? void 0 : fZ.call(ZZ, "hb_adomain"))
+         null === (bh = this.opened) || void 0 === bh || bh.setNametag(hh)
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L99-L107` → after: `L3240-L3300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3240-L3300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3240-L3300) · [Before (L99-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L99-L107)

```diff
-     }
- 
-     function hZ(ZZ, fZ) {
-       return QZ => {
-         try {
-           fZ(QZ)
-         } catch (aZ) {
-           console.error(`AD: couldn't count ${ZZ}`, aZ)
-         }
+       playEmote(hh) {
+         var bh;
+         null === (bh = this.opened) || void 0 === bh || bh.playEmote(hh)
+       }
+       setArmour(hh) {
+         var bh;
+         this.armour = hh, null === (bh = this.opened) || void 0 === bh || bh.setArmour(hh)
+       }
+       showScene(hh) {
+         var bh;
+         this.sceneShown = hh, null === (bh = this.opened) || void 0 === bh || bh.showScene(hh)
+       }
+       setParked(hh) {
+         var bh;
+         this.parked = hh, null === (bh = this.opened) || void 0 === bh || bh.setParked(hh)
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L110-L203` → after: `L3303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3303) · [Before (L110-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L110-L203)

```diff
- 
-     function oZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const fZ = new qZ,
-         QZ = new zZ;
-       let aZ = !1;
-       const sZ = hZ("a GPT request", (ZZ => {
-           QZ.requested(ZZ)
-         })),
-         GZ = hZ("a GPT render", (ZZ => {
-           aZ || function(ZZ, fZ, QZ) {
-             var aZ, sZ;
-             !1 === (null === QZ || void 0 === QZ ? void 0 : QZ.isEmpty) && ZZ.add({
-               ...uZ(null === (aZ = QZ.slot) || void 0 === aZ || null === (sZ = aZ.getSlotElementId) || void 0 === sZ ? void 0 : sZ.call(aZ)),
-               source: "gpt",
-               advertiserDomain: fZ.rendered(QZ.slot),
- ... (78 more removed lines; see GitHub link above)
+     const Rh = new class {
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L205-L239` → after: `L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3305) · [Before (L205-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L205-L239)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = LZ, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
-       }
-       static async setup() {
-         return (0, pZ.canonicaliseZonesWhenIdle)(LZ), (0, yZ.setUpGtag)({
-             tcfCmp: !0
-           }), AZ(), await (0, GZ.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void NZ(window.__tcfapi);
-             let ZZ = 0;
-             const fZ = window.setInterval((() => {
-               ZZ++;
-               const QZ = window.__tcfapi;
-               QZ ? (window.clearInterval(fZ), NZ(QZ)) : ZZ >= 150 && window.clearInterval(fZ)
-             }), 200)
-           }(), oZ(), "bloxd" === WZ.siteUsed && (0, sZ.g)() && "1" === SZ.currentUrl.getSearchParam("hash") && QZ.e(343).then((() => QZ(44442))).then((ZZ => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L241-L246` → after: `L3307-L3308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3307-L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3307-L3308) · [Before (L241-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L241-L246)

```diff
-       playVideoAd(ZZ, fZ) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (fZ ? ` (alias: ${fZ})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: fZ
-           })
-         })), window.adStartSoPause(ZZ)) : (ZZ(), console.error("AIP ad lib not loaded, no ad playing"))
+       setHost(hh) {
+         this.host = hh
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L248-L249` → after: `L3310-L3311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3310-L3311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3310-L3311) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L248-L249)

```diff
-       whenVideoAdShows(ZZ) {
-         return (0, nZ.d)(ZZ)
+       setDefaultHost(hh) {
+         this.makeDefault = hh
```

#### 21. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L251-L253` → after: `L3313-L3314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3313-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3313-L3314) · [Before (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const ZZ = document.getElementById(nZ.g);
-         return null !== ZZ && ZZ.childElementCount > 0 && "none" !== getComputedStyle(ZZ).display
+       hostNow() {
+         return this.current()
```

#### 22. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L255-L271` → after: `L3316-L3319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3316-L3319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3316-L3319) · [Before (L255-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const ZZ = document.getElementById(nZ.g);
-         if (null === ZZ) return;
-         const fZ = () => {
-           null !== ZZ.firstChild && ZZ.replaceChildren(), "none" !== ZZ.style.display && (ZZ.style.display = "none")
-         };
-         fZ(), this.stopKeepingCleared();
-         const QZ = new MutationObserver(fZ);
-         QZ.observe(ZZ, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const aZ = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), eZ);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 23. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L274-L275` → after: `L3323-L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3323-L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3323-L3324) · [Before (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L274-L275)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
+       openMob(hh) {
+         return new vh(this.current().openMob(hh))
```

#### 24. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L277-L288` → after: `L3326-L3327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3326-L3327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3326-L3327) · [Before (L277-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L277-L288)

```diff
-       renderBanner(ZZ) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: fZ,
-           alias: QZ
-         } = ZZ;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: fZ,
-             alias: QZ
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(ZZ.divId), QZ ? `(alias: ${QZ})` : "")
+       openPet(hh) {
+         return new vh(this.current().openPet(hh))
```

#### 25. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L290-L293` → after: `L3329-L3330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3329-L3330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3329-L3330) · [Before (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L290-L293)

```diff
-       clearBanner(ZZ) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(ZZ.divId)
-         })), console.log(`AD: Clearing aip banner ad ${ZZ.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       openMobLineup(hh) {
+         return new vh(this.current().openMobLineup(hh))
```

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L295-L298` → after: `L3332-L3333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3332-L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3332-L3333) · [Before (L295-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(ZZ, fZ) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(ZZ.divId, fZ)
-         }))
+       client() {
+         return this.current().client
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L300-L305` → after: `L3335-L3336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3335-L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3335-L3336) · [Before (L300-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(ZZ, fZ) {
-             fZ.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       openCharacter(hh, bh) {
+         return new Zh(this.current().openCharacter(hh, bh))
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L309` → after: `L3340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3340) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L309)

```diff
-   8131: (ZZ, fZ, QZ) => {
+   39863: (hh, bh, Bh) => {
```

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L311-L330` → after: `L3342-L3368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3342-L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3342-L3368) · [Before (L311-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L311-L330)

```diff
-       d: () => oZ,
-       e: () => IZ,
-       g: () => sZ,
-       k: () => CZ,
-       l: () => GZ,
-       o: () => qZ
-     });
-     var aZ = QZ(8136);
-     const sZ = "preroll",
-       GZ = "data-preroll-waiting",
-       pZ = 1e4,
-       yZ = /click the play icon/i,
-       rZ = 200;
-     let NZ = 0,
-       gZ = null;
- 
- ... (4 more removed lines; see GitHub link above)
+       c: () => xh.c,
+       f: () => kh,
+       i: () => xh.g
+     });
+     var xh = Bh(39872);
+     class Vh {
+       constructor() {
+         this.client = "wasm"
+       }
+       open(hh) {
+         return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
+           const bh = xh.g.hostNow();
+           if (bh === this) throw new Error("the wasm client's previews set no host");
+           return hh(bh)
+         }))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L334-L341` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3372-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3372-L3373) · [Before (L334-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L334-L341)

```diff
-     function CZ() {
-       const ZZ = document.getElementById(sZ);
-       return null === ZZ ? null : KZ(ZZ).filter(vZ).map((ZZ => ({
-         width: ZZ.clientWidth,
-         height: ZZ.clientHeight,
-         state: ZZ.ended ? "ended" : uZ(ZZ) ? "playing" : "paused",
-         playedS: ZZ.currentTime
-       })))
+     function kh(hh) {
+       return xh.g.openMobLineup(hh)
```

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L345-L351` → after: `L3385-L3391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3385-L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3385-L3391) · [Before (L345-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L345-L351)

```diff
-       const fZ = [...ZZ.querySelectorAll("video")];
-       for (const QZ of ZZ.querySelectorAll("iframe")) {
-         let ZZ = null;
-         try {
-           ZZ = QZ.contentDocument
-         } catch {}
-         null !== ZZ && fZ.push(...KZ(ZZ))
+       var bh;
+       return null === hh ? null : null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
+     }
+ 
+     function kh(hh, bh) {
+       return xh.set(hh, bh), () => {
+         xh.get(hh) === bh && xh.delete(hh)
```

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L356-L357` → after: `L3451-L3477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3451-L3477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3451-L3477) · [Before (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L356-L357)

```diff
-     function vZ(ZZ) {
-       return ZZ.clientWidth > 1 && ZZ.clientHeight > 1
+     function vh() {
+       return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const Zh = new class {
+       constructor(hh) {
+         this.deps = hh, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(hh, bh) {
+         var Bh;
+         if (!this.deps.enabled()) return;
+         const xh = Oh[hh],
+           Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
+         if (null === Vh) return void console.warn("No vibration pattern for", hh);
+         const kh = this.deps.now();
+         kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this … [truncated]
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L360-L361` → after: `L3480-L3481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3480-L3481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3480-L3481) · [Before (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L360-L361)

```diff
-     function uZ(ZZ) {
-       return !ZZ.paused && ZZ.currentTime > 0
+     function Vh(hh, bh) {
+       return Oh(kh(hh), kh(bh))
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L368-L455` → after: `L3485-L3492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3485-L3492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3485-L3492) · [Before (L368-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L368-L455)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qZ;
-       const IZ = document.getElementById(sZ);
-       if (null === IZ) return ZZ(!0), () => {};
-       const CZ = {
-         opened: null,
-         shown: null
-       };
-       gZ = CZ;
-       let oZ = !1;
-       const nZ = ZZ => {
-         oZ || (oZ = !0, CZ.opened = {
-           why: ZZ,
-           at: performance.now()
-         }, clearTimeout(VZ), NZ--, 0 === NZ && IZ.removeAttribute(GZ))
-       };
- ... (72 more removed lines; see GitHub link above)
+       var bh, Bh, xh, Vh, kh;
+       return {
+         textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
+         modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
+         skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
+         customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
+           fontFaces: [],
+           classStyles: {}
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L457-L471` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3494) · [Before (L457-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L457-L471)

```diff
-         HZ = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const aZ of HZ) aZ.addEventListener("resize", iZ);
-       window.addEventListener("orientationchange", iZ);
-       const PZ = Date.now(),
-         UZ = PZ + fZ + hZ,
-         kZ = () => {
-           const fZ = tZ + zZ - Date.now();
-           fZ > 0 && Date.now() < UZ ? VZ = setTimeout(kZ, Math.min(fZ, UZ - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PZ)/1e3}s, letting it take clicks`), nZ("bound"), ZZ(!1))
-         };
-       let VZ = setTimeout(kZ, fZ);
-       const DZ = setTimeout((() => {
-         cZ("ended")
-       }), Math.max(fZ, QZ));
-       return () => {
-         cZ("ended")
+         animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L474-L475` → after: `L3497-L3505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3497-L3505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3497-L3505) · [Before (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L474-L475)

```diff
-   },
-   8136: (ZZ, fZ, QZ) => {
+ 
+     function Oh(hh, bh) {
+       if (hh === bh) return !0;
+       if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
+       const Bh = hh,
+         xh = bh,
+         Vh = Object.keys(Bh);
+       return Vh.length === Object.keys(xh).length && Vh.every((hh => Object.prototype.hasOwnProperty.call(xh, hh) && Oh(Bh[hh], xh[hh])))
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L481-L482` → after: `L3516-L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3516-L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3516-L3518) · [Before (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L481-L482)

```diff
-     const aZ = .05,
-       sZ = .25;
+     var xh = Bh(3065),
+       Vh = Bh(8634);
+     let kh = null;
```

#### 38. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L484-L486` → after: `L3520-L3523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3520-L3523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3520-L3523) · [Before (L484-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L484-L486)

```diff
-     function GZ(ZZ, fZ) {
-       const QZ = Number.parseFloat(fZ.getComputedStyle(ZZ).opacity);
-       return Number.isNaN(QZ) ? 1 : QZ
+     function Oh(hh) {
+       kh = {
+         pack: hh.metaData.id === xh.e ? null : hh
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L489-L493` → after: `L3526-L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3526-L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3526-L3532) · [Before (L489-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L489-L493)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       let aZ = 1,
-         sZ = ZZ;
-       for (; null !== sZ;) aZ *= GZ(sZ, QZ), sZ = sZ === fZ ? null : sZ.parentElement;
-       return aZ
+     function vh(hh) {
+       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
+     }
+   },
+   13504: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return !hh.hidden && (bh || !hh.isRewardedAd)
```

#### 40. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L497-L504` → after: `L3536-L3544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3536-L3544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3536-L3544) · [Before (L497-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L497-L504)

```diff
-       const fZ = ZZ.ownerDocument.defaultView;
-       if (null === fZ) return !1;
-       const QZ = fZ.innerWidth * fZ.innerHeight * sZ;
-       for (const sZ of ZZ.querySelectorAll("iframe")) {
-         var GZ;
-         if (!(sZ.clientWidth * sZ.clientHeight < QZ || !1 === (null === (GZ = sZ.checkVisibility) || void 0 === GZ ? void 0 : GZ.call(sZ, {
-             visibilityProperty: !0
-           }))) && pZ(sZ, ZZ, fZ) >= aZ) return !0
+       return "object" === typeof hh ? hh.option : hh
+     }
+ 
+     function kh(hh, bh) {
+       var Bh;
+       if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
+         for (const Bh of hh.userInput.dropdownOptions)
+           if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
```

#### 41. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L506` → after: `L3546-L3552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3546-L3552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3546-L3552) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L506)

```diff
-       return !1
+       return hh.cost
+     }
+ 
+     function Oh(hh, bh, Bh) {
+       var xh;
+       const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
+       return hh.filter((hh => !Vh.includes(hh)))
```

#### 42. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L508` → after: `L3554-L3569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR3554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L3554-L3569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/107.js#L3554-L3569) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/107.js#L508)

```diff
-   }
+     Bh.d(bh, {
+       c: () => kh,
+       f: () => Vh,
+       h: () => Oh,
+       i: () => xh
+     })
+   },
+   39803: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       f: () => Vh
+     });
+     const xh = "bedwarsQuickBuy",
+       Vh = ["damage", "protection", "generator"]
+   },
+   39702: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L4-L9)

```diff
-   8229: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => gZ,
-       e: () => NZ,
-       f: () => vZ,
-       h: () => IZ
+   11075: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AdinPlaySdkAdaptor: () => Ih
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11-L31` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L8-L13) · [Before (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L11-L31)

```diff
-     var aZ = QZ(7369),
-       sZ = QZ(8191),
-       GZ = QZ(4719);
-     const pZ = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(1746),
+       Vh = Bh(109),
+       kh = Bh(1436),
+       Oh = Bh(892),
+       vh = Bh(6229),
+       Zh = Bh(6237);
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L34-L50` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L16-L22) · [Before (L34-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L34-L50)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = rZ(ZZ)) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null
-     }
- 
-     function gZ(ZZ) {
-       const fZ = ZZ.getBoundingClientRect(),
-         QZ = function(ZZ) {
-           var fZ;
-           const QZ = rZ(ZZ),
-             aZ = null === (fZ = ZZ.parentElement) || void 0 === fZ ? void 0 : fZ.style;
-           return QZ && aZ ? {
-             x: parseFloat(aZ.getPropertyValue(QZ.x)) || 0,
-             y: parseFloat(aZ.getPropertyValue(QZ.y)) || 0
-           } : {
-             x: 0,
-             y: 0
- ... (1 more removed lines; see GitHub link above)
+       let bh = 0;
+       hh("addEventListener", 2, ((hh, Bh) => {
+         if (!Bh) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === hh.gdprApplies && (0, vh.noteNoGdprChoiceComing)();
+         const xh = function(hh) {
+           const bh = "useractioncomplete" === hh.eventStatus || "tcloaded" === hh.eventStatus && !!hh.tcString;
+           return hh.gdprApplies && bh ? Zh.c.every((bh => !0 === hh.purpose.consents[bh])) : null
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L52-L97` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L24-L28) · [Before (L52-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L52-L97)

```diff
-       return {
-         left: fZ.left - QZ.x,
-         top: fZ.top - QZ.y,
-         right: fZ.right - QZ.x,
-         bottom: fZ.bottom - QZ.y,
-         width: fZ.width,
-         height: fZ.height,
-         move: QZ
-       }
-     }
- 
-     function IZ(ZZ, fZ) {
-       return ZZ.classList.contains((0, GZ.I)(fZ))
-     }
- 
-     function CZ(ZZ, fZ) {
- ... (30 more removed lines; see GitHub link above)
+         if (null === xh) return;
+         const Vh = ++bh;
+         if (!xh) return void(0, vh.updateAnalyticsConsent)(!1);
+         const kh = window.__tcfapi;
+         kh ? kh("getNonIABVendorConsents", 2, ((hh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L99-L185` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L30-L32) · [Before (L99-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L99-L185)

```diff
-           const aZ = rZ.querySelector(fZ.key),
-             sZ = aZ ? gZ(aZ) : null;
-           return {
-             vars: fZ,
-             was: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.move) && void 0 !== QZ ? QZ : {
-               x: 0,
-               y: 0
-             },
-             box: sZ && sZ.width > 0 && sZ.height > 0 ? sZ : null,
-             placed: CZ(ZZ.documentElement, fZ.id),
-             ownMove: IZ(ZZ.documentElement, fZ.id)
-           }
-         })),
-         [hZ, oZ] = zZ,
-         nZ = hZ.box && oZ.box && !hZ.ownMove && !oZ.ownMove && (hZ.placed || oZ.placed) && hZ.box.left < oZ.box.right && oZ.box.left < hZ.box.right ? (0, sZ.E)([hZ.box, oZ.box]) : null;
-       for (const {
- ... (71 more removed lines; see GitHub link above)
+           Vh === bh && (0, vh.updateAnalyticsConsent)(Bh && !0 === (null === (xh = hh.nonIabVendorConsents) || void 0 === xh ? void 0 : xh[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L189-L196` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L39-L42) · [Before (L189-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L189-L196)

```diff
-       let {
-         start: fZ,
-         end: QZ,
-         width: aZ,
-         zoneRight: GZ
-       } = ZZ;
-       const pZ = Math.max(0, Math.floor(QZ - fZ - aZ));
-       return null === GZ ? 0 : Math.min(pZ, Math.max(0, Math.ceil(GZ + sZ - fZ)))
+       const bh = Array.isArray(hh) ? hh.flat(2)[0] : void 0;
+       if ("string" !== typeof bh) return "";
+       const Bh = bh.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return nh.u.test(Bh) ? Bh : ""
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L200-L205` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L46) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L200-L205)

```diff
-       var fZ;
-       const QZ = ZZ.querySelector(".JoystickZone"),
-         aZ = null === QZ || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
-       if (!QZ || !aZ || 0 === aZ.width) return null;
-       const sZ = null === (fZ = QZ.parentElement) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
-       return sZ && sZ.width > 0 ? Math.min(aZ.right, sZ.left + sZ.width * CZ) : aZ.right
+       return "number" === typeof hh && Number.isSafeInteger(hh) && hh >= 0 ? hh : 0
```

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L210-L219` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L50-L56) · [Before (L210-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L210-L219)

```diff
-       return Array.from(ZZ.children).filter((ZZ => !ZZ.classList.contains("HotBarRow")))
-     }
- 
-     function vZ(ZZ, fZ, QZ, aZ) {
-       let sZ = ZZ;
-       for (let GZ = 0; GZ < fZ.length; GZ++) {
-         const ZZ = QZ(sZ),
-           GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < ZZ.bottom && fZ.bottom > ZZ.top));
-         if (0 === GZ.length) break;
-         sZ = aZ(Math.min(...GZ.map((ZZ => ZZ.top))))
+       var bh, Bh, xh;
+       const Vh = "string" === typeof hh ? hh : "",
+         kh = "" === Vh ? null : null !== (bh = null === (Bh = document.getElementById(Vh)) || void 0 === Bh ? void 0 : Bh.closest(`[${oh.g}]`)) && void 0 !== bh ? bh : null,
+         Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.getAttribute(oh.g)) && void 0 !== xh ? xh : "";
+       return {
+         placement: nh.v.test(Oh) ? Oh : "",
+         adUnit: ((null === kh || void 0 === kh ? void 0 : kh.id) || Vh).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, nh.yb)
```

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L237-L249` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L59-L61) · [Before (L237-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L237-L249)

```diff
-     const qZ = "[data-over-keys]",
-       zZ = 8;
- 
-     function hZ(ZZ, fZ, QZ) {
-       const aZ = (ZZ.top + ZZ.bottom) / 2;
-       let sZ = ZZ.bottom;
-       for (let pZ = 0; pZ <= fZ.length; pZ++) {
-         const QZ = sZ - (ZZ.bottom - ZZ.top),
-           GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < sZ + zZ && fZ.bottom > QZ));
-         if (0 === GZ.length) break;
-         const pZ = GZ.reduce(((ZZ, fZ) => fZ.top < ZZ.top ? fZ : ZZ));
-         if (pZ.top < aZ && pZ.bottom < ZZ.bottom) return 0;
-         sZ = pZ.top - zZ
+     class fh {
+       constructor() {
+         this.counts = new Map
```

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L251-L269` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L63-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L63-L69) · [Before (L251-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L251-L269)

```diff
-       const GZ = Math.ceil(ZZ.bottom - sZ);
-       return ZZ.top - GZ < QZ ? 0 : GZ
-     }
- 
-     function oZ(ZZ) {
-       const fZ = ZZ.querySelector(".BottomMiddleElements"),
-         QZ = fZ ? Array.from(fZ.querySelectorAll(qZ)) : [];
-       if (0 === QZ.length || ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const sZ = Array.from(ZZ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(aZ.f).filter((ZZ => null !== ZZ));
-       for (const aZ of QZ) {
-         const ZZ = aZ.getBoundingClientRect(),
-           fZ = parseFloat(aZ.style.getPropertyValue("--over-keys-lift")) || 0,
-           QZ = ZZ.width > 0 ? hZ({
-             left: ZZ.left,
-             top: ZZ.top + fZ,
-             right: ZZ.right,
- ... (3 more removed lines; see GitHub link above)
+       add(hh) {
+         const bh = JSON.stringify(hh),
+           Bh = this.counts.get(bh);
+         void 0 === Bh ? (this.counts.set(bh, {
+           count: hh,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : Bh.ads = Math.min(Bh.ads + 1, nh.wb)
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L271-L349` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L71-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L71-L74) · [Before (L271-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L271-L349)

```diff
-     }
- 
-     function nZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ.querySelector(":scope > .AuraBarWrapper")) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
-       return (aZ && aZ.height > 0 ? aZ.top : fZ) - GZ
-     }
-     const JZ = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function cZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ => ZZ.map((ZZ => ZZ.getBoundingClientRect())),
-         pZ = NZ({
-           ...QZ,
-           obstacles: GZ(QZ.obstacles.filter((ZZ => !ZZ.matches(JZ))))
-         }),
-         yZ = fZ.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: hh,
+             ads: bh
```

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L351-L367` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L76-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L76-L79) · [Before (L351-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L351-L367)

```diff
-         }(vZ, CZ),
-         oZ = rZ.get(uZ),
-         nZ = {
-           shift: 0,
-           rise: null
-         };
-       let JZ = 0;
-       if (hZ) {
-         var cZ;
-         const fZ = zZ.getBoundingClientRect(),
-           QZ = hZ.right - hZ.left,
-           GZ = hZ.bottom - hZ.top;
-         nZ.shift = (0, aZ.F)({
-           start: fZ.left,
-           end: fZ.right,
-           width: QZ,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, Wh.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...hh,
+           count: bh
```

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L369-L384` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L81) · [Before (L369-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L369-L384)

```diff
-         const rZ = qZ.getBoundingClientRect().top,
-           NZ = (0, aZ.i)(uZ, rZ),
-           IZ = (0, aZ.q)(uZ).filter((ZZ => !ZZ.classList.contains("BottomScreenMessage"))),
-           KZ = fZ.left + nZ.shift;
-         if (nZ.rise = (0, aZ.l)(yZ, uZ, {
-             left: KZ,
-             right: KZ + QZ,
-             height: GZ,
-             rowTop: rZ,
-             besideBottom: NZ,
-             obstacles: IZ
-           }, `${Math.round(fZ.left)}+${nZ.shift}:${Math.round(QZ)}x${Math.round(GZ)}`, (null !== (cZ = null === oZ || void 0 === oZ ? void 0 : oZ.shift) && void 0 !== cZ ? cZ : 0) === nZ.shift), (0, pZ.h)(CZ, "shop") || (0, pZ.h)(CZ, "bag")) {
-           const fZ = gZ * (0, sZ.Z)(ZZ),
-             QZ = null !== nZ.rise ? rZ - nZ.rise : rZ - aZ.c - (vZ.classList.contains("NoAuraBar") ? 0 : fZ);
-           JZ = Math.round(rZ - aZ.c - fZ - QZ)
-         }
+         this.counts.clear()
```

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L392-L495` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L84-L86) · [Before (L392-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L392-L495)

```diff
-   },
-   8185: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => SZ,
-       h: () => cZ
-     });
-     var aZ = QZ(8191),
-       sZ = QZ(8197),
-       GZ = QZ(1415),
-       pZ = QZ(8222),
-       yZ = QZ(8229);
-     const rZ = 6;
-     var NZ = QZ(8238);
-     const gZ = 8,
-       IZ = 10,
-       CZ = 6.5;
- ... (88 more removed lines; see GitHub link above)
+     class Xh {
+       constructor() {
+         this.domains = new WeakMap
```

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L515` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L88-L89) · [Before (L497-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L497-L515)

```diff
-     }
- 
-     function qZ(ZZ, fZ) {
-       return null === fZ ? null : Math.min(fZ, Math.max(0, Math.floor(ZZ.rowTop - ZZ.height)))
-     }
- 
-     function zZ(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       const GZ = fZ.right - Math.max(ZZ.width, oZ);
-       return hZ(ZZ, fZ, QZ, aZ, null !== (sZ = ZZ.keyFaces) && void 0 !== sZ ? sZ : [], pZ.c, (QZ => ({
-         left: GZ,
-         top: QZ - Math.max(ZZ.height, oZ),
-         right: fZ.right,
-         bottom: QZ
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(hh) {
+         const bh = null === hh || void 0 === hh ? void 0 : hh.slot;
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L517-L637` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L91-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L91-L97) · [Before (L517-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L517-L637)

```diff
-         const pZ = QZ - GZ;
-         return null !== (sZ = aZ({
-           ...fZ,
-           besideBottom: pZ,
-           judge: !0
-         })) && void 0 !== sZ ? sZ : Math.ceil(ZZ.rowTop - pZ)
-       }))
-     }
-     const oZ = 36,
-       nZ = new WeakMap,
-       JZ = new WeakMap;
- 
-     function cZ(ZZ) {
-       let {
-         inGame: fZ = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (105 more removed lines; see GitHub link above)
+         "object" === typeof bh && null !== bh && this.domains.set(bh, Th(null === (Bh = bh.getTargeting) || void 0 === Bh ? void 0 : Bh.call(bh, "hb_adomain")))
+       }
+       rendered(hh) {
+         var bh;
+         if ("object" !== typeof hh || null === hh) return "";
+         const Bh = this.domains.get(hh);
+         return this.domains.delete(hh), null !== Bh && void 0 !== Bh ? Bh : Th(null === (bh = hh.getTargeting) || void 0 === bh ? void 0 : bh.call(hh, "hb_adomain"))
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L644-L652` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L102-L107) · [Before (L644-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L644-L652)

```diff
-       var QZ;
-       const aZ = `${fZ.x},${fZ.y}`;
-       if ((null !== (QZ = IZ.get(ZZ)) && void 0 !== QZ ? QZ : "0,0") !== aZ) {
-         IZ.set(ZZ, aZ);
-         for (const [QZ, sZ] of [
-             [CZ[0], 0 === fZ.x ? "" : `${fZ.x}px`],
-             [CZ[1], 0 === fZ.y ? "" : `${fZ.y}px`],
-             [CZ[2], "0,0" === aZ ? "" : "1"]
-           ]) "" === sZ ? ZZ.style.removeProperty(QZ) : ZZ.style.setProperty(QZ, sZ)
+       return Bh => {
+         try {
+           bh(Bh)
+         } catch (xh) {
+           console.error(`AD: couldn't count ${hh}`, xh)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L662-L715` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L111-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L111-L140) · [Before (L662-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L662-L715)

```diff
-     function nZ(ZZ) {
-       const {
-         classList: fZ,
-         style: QZ
-       } = ZZ, aZ = fZ.contains("Resting") || fZ.contains("AutorunHome");
-       return [fZ.contains("Resting"), aZ, QZ.display, QZ.width, aZ ? QZ.transform : "" !== QZ.transform].join("|")
-     }
- 
-     function JZ(ZZ) {
-       var fZ;
-       const QZ = ZZ.documentElement.classList,
-         rZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         IZ = null === rZ || void 0 === rZ ? void 0 : rZ.closest(".BottomMiddleElements"),
-         CZ = null !== IZ && void 0 !== IZ ? IZ : ZZ.querySelector(".BottomMiddleElements"),
-         uZ = ZZ.defaultView,
-         hZ = (0, GZ.h)(ZZ.documentElement, "shop"),
- ... (38 more removed lines; see GitHub link above)
+     function mh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const bh = new fh,
+         Bh = new Xh;
+       let xh = !1;
+       const Vh = Kh("a GPT request", (hh => {
+           Bh.requested(hh)
+         })),
+         kh = Kh("a GPT render", (hh => {
+           xh || function(hh, bh, Bh) {
+             var xh, Vh;
+             !1 === (null === Bh || void 0 === Bh ? void 0 : Bh.isEmpty) && hh.add({
+               ...th(null === (xh = Bh.slot) || void 0 === xh || null === (Vh = xh.getSlotElementId) || void 0 === Vh ? void 0 : Vh.call(xh)),
+               source: "gpt",
+               advertiserDomain: bh.rendered(Bh.slot),
+               gptAdvertiserId: Hh(Bh.advertiserId),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L717-L719` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L142) · [Before (L717-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L717-L719)

```diff
-         }(QZ, NZ) : null;
-         if (gZ) return gZ;
-         if ("drawn" === rZ) {
+         }("googletag.cmd", (() => {
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L721-L886` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L144-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L144-L158) · [Before (L721-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L721-L886)

```diff
-           const ZZ = (null !== (IZ = QZ.querySelector(".JoystickBase")) && void 0 !== IZ ? IZ : QZ).getBoundingClientRect();
-           return ZZ.width > 0 ? (0, aZ.h)(ZZ) : null
-         }
-         const CZ = parseFloat(QZ.style.width);
-         if (!(CZ > 0)) return null;
-         const KZ = NZ.left + .15 * fZ.innerWidth,
-           vZ = NZ.top + .5 * fZ.innerHeight;
-         return {
-           left: KZ,
-           top: vZ,
-           right: KZ + CZ,
-           bottom: vZ + CZ
-         }
-       }(ZZ, uZ);
-       if ("hold" === nZ) return;
-       KZ(IZ, {
- ... (150 more removed lines; see GitHub link above)
+           return null === (bh = hh.googletag) || void 0 === bh ? void 0 : bh.cmd
+         }), Kh("GPT's events: no listeners", (() => {
+           var bh, Bh, xh, Oh;
+           const vh = null === (bh = hh.googletag) || void 0 === bh || null === (Bh = bh.pubads) || void 0 === Bh ? void 0 : Bh.call(bh);
+           null === vh || void 0 === vh || null === (xh = vh.addEventListener) || void 0 === xh || xh.call(vh, "slotRequested", Vh), null === vh || void 0 === vh || null === (Oh = vh.addEventListener) || void 0 === Oh || Oh.call(vh, "slotRenderEnded", kh)
+         }))),
+         vh = setInterval((() => {
+           bh.send()
+         }), 3e5),
+         Zh = (0, Wh.onFlushingClientAnalyticsEvents)((() => {
+           bh.send()
+         }));
+       return () => {
+         xh || (xh = !0, Oh(), clearInterval(vh), Zh(), bh.send())
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L890-L941` → after: `L166-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L166-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L166-L196) · [Before (L890-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L890-L941)

```diff
-       const ZZ = (0, pZ.o)(((ZZ, fZ) => `${ZZ}:${(0,yZ.i)(ZZ,fZ)?"portrait":"landscape"}`)),
-         {
-           left: fZ,
-           right: QZ
-         } = (0, sZ.p)(["notchSize"]).notchSize,
-         gZ = (0, NZ.k)(),
-         [CZ, KZ] = (0, aZ.useState)((() => hZ(gZ))),
-         vZ = (0, aZ.useCallback)((() => {
-           GZ.b.heldHudSize() || KZ(hZ(gZ))
-         }), [gZ]);
-       return (0, aZ.useLayoutEffect)(vZ, [vZ, ZZ, fZ, QZ]), (0, rZ.i)(IZ.f, vZ), (0, aZ.useEffect)((() => GZ.b.onRelease(vZ)), [vZ]), CZ
-     }
-   },
-   8197: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => CZ,
- ... (36 more removed lines; see GitHub link above)
+       const hh = document.getElementById(wh.h);
+       if (null === hh) return () => {};
+       let bh = !1,
+         Bh = null;
+       const xh = () => {
+           if (bh) return;
+           ! function(hh) {
+             const bh = hh.ownerDocument.defaultView;
+             if (null === bh) return;
+             const Bh = (hh, xh) => {
+               const Vh = xh * (0, lh.h)(hh, bh),
+                 kh = Vh < lh.l;
+               kh !== hh.hasAttribute(ih) && (kh ? hh.setAttribute(ih, "") : hh.removeAttribute(ih));
+               for (const bh of hh.children) Bh(bh, Vh)
+             };
+             Bh(hh, 1)
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L944-L989` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L199-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L199-L219) · [Before (L944-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L944-L989)

```diff
-     const KZ = `.TouchInventoryKey, .TouchSprintKey, ${pZ.d}`;
- 
-     function vZ(ZZ, fZ) {
-       const QZ = fZ.map((fZ => {
-         const QZ = ZZ.ownerDocument.createElement("div");
-         return QZ.className = `TouchSlotProbe TouchSlot${fZ}`, {
-           slot: fZ,
-           probe: QZ
-         }
-       }));
-       ZZ.append(...QZ.map((ZZ => {
-         let {
-           probe: fZ
-         } = ZZ;
-         return fZ
-       })));
- ... (30 more removed lines; see GitHub link above)
+     var Qh = Bh(810),
+       Lh = Bh(93);
+     const ph = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       dh = wh.n;
+     class Ih extends xh.d {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ph, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, Oh.canonicaliseZonesWhenIdle)(ph), (0, vh.setUpGtag)({
+             tcfCmp: !0
+           }), Yh(), await (0, kh.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void Rh(window.__tcfapi);
+             let hh = 0;
+             const bh = window.setInterval((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L991-L992` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L221) · [Before (L991-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L991-L992)

```diff
-               slot: fZ,
-               face: QZ
+               startVenatusHashedEmailId: bh
```

#### 24. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L994-L1001` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L223-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L223-L226) · [Before (L994-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L994-L1001)

```diff
-             return null === QZ ? fZ : pZ.shift()
-           }))
-         }(aZ, [...sZ, ...pZ].filter((ZZ => null !== ZZ)))
-       } finally {
-         for (const {
-             probe: ZZ
-           }
-           of QZ) ZZ.remove()
+             bh()
+           })).catch((hh => {
+             console.error("AD: Failed to load the hashed email ID:", hh)
+           })), new Ih
```

#### 25. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1003-L1058` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L228-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L228-L239) · [Before (L1003-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1003-L1058)

```diff
-     }
- 
-     function uZ(ZZ, fZ) {
-       const [QZ, GZ] = (0, aZ.useState)((() => (0, yZ.j)(ZZ)));
-       return (0, aZ.useLayoutEffect)((() => {
-         var QZ;
-         const aZ = fZ.current;
-         if (!aZ) return;
-         const rZ = (0, yZ.j)(ZZ),
-           gZ = () => {
-             const ZZ = vZ(aZ, rZ);
-             GZ((fZ => {
-               const QZ = null !== ZZ && void 0 !== ZZ ? ZZ : fZ.length === rZ.length ? fZ : rZ;
-               return QZ.join() === fZ.join() ? fZ : QZ
-             }))
-           };
- ... (40 more removed lines; see GitHub link above)
+       playRewarded(hh, bh) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const Bh = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: Bh
+             })
+           })), window.adStartSoPause(hh, {
+             onFailCb: bh
+           })
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), bh()
```

#### 26. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1060-L1078` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L241-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L241-L246) · [Before (L1060-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1060-L1078)

```diff
-     }
- 
-     function GZ(ZZ) {
-       return 0 === ZZ.length ? null : ZZ.reduce(((ZZ, fZ) => ({
-         left: Math.min(ZZ.left, fZ.left),
-         top: Math.min(ZZ.top, fZ.top),
-         right: Math.max(ZZ.right, fZ.right),
-         bottom: Math.max(ZZ.bottom, fZ.bottom)
-       })))
-     }
- 
-     function pZ(ZZ, fZ) {
-       const QZ = Math.max(0, (fZ - (ZZ.right - ZZ.left)) / 2),
-         aZ = Math.max(0, (fZ - (ZZ.bottom - ZZ.top)) / 2);
-       return {
-         left: ZZ.left - QZ,
- ... (3 more removed lines; see GitHub link above)
+       playVideoAd(hh, bh) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (bh ? ` (alias: ${bh})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: bh
+           })
+         })), window.adStartSoPause(hh)) : (hh(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 27. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1080-L1087` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L248-L249) · [Before (L1080-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1080-L1087)

```diff
-     }
- 
-     function yZ(ZZ, fZ) {
-       return {
-         left: ZZ.left - fZ,
-         top: ZZ.top - fZ,
-         right: ZZ.right + fZ,
-         bottom: ZZ.bottom + fZ
+       whenVideoAdShows(hh) {
+         return (0, wh.c)(hh)
```

#### 28. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1089-L1111` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L251-L253) · [Before (L1089-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1089-L1111)

```diff
-     }
- 
-     function rZ(ZZ) {
-       return Array.from(ZZ).flatMap((ZZ => {
-         const fZ = ZZ.getBoundingClientRect();
-         return fZ.width > 0 && fZ.height > 0 ? [aZ(fZ)] : []
-       }))
-     }
- 
-     function NZ(ZZ, fZ) {
-       return fZ.x >= ZZ.left && fZ.x <= ZZ.right && fZ.y >= ZZ.top && fZ.y <= ZZ.bottom
-     }
- 
-     function gZ(ZZ, fZ, QZ) {
-       let aZ = null,
-         GZ = 1 / 0;
- ... (7 more removed lines; see GitHub link above)
+       isVideoAdLayerShowing() {
+         const hh = document.getElementById(wh.h);
+         return null !== hh && hh.childElementCount > 0 && "none" !== getComputedStyle(hh).display
```

#### 29. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1113-L1117` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L255-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L255-L271) · [Before (L1113-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1113-L1117)

```diff
-       if (null !== aZ) return aZ;
-       let yZ = 1 / 0;
-       for (const {
-           id: rZ,
-           box: gZ
+       clearUnseenVideoAd() {
+         const hh = document.getElementById(wh.h);
+         if (null === hh) return;
+         const bh = () => {
+           null !== hh.firstChild && hh.replaceChildren(), "none" !== hh.style.display && (hh.style.display = "none")
+         };
+         bh(), this.stopKeepingCleared();
+         const Bh = new MutationObserver(bh);
+         Bh.observe(hh, {
+           childList: !0,
+           attributeFilter: ["style"]
+         });
+         const xh = setTimeout((() => {
+           this.stopKeepingCleared()
+         }), dh);
+         this.stopKeepingCleared = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1125-L1133` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L274-L275) · [Before (L1125-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1125-L1133)

```diff
-       return aZ
-     }
- 
-     function IZ(ZZ, fZ, QZ) {
-       return {
-         left: QZ.left,
-         top: QZ.top,
-         right: ZZ - QZ.right,
-         bottom: fZ - QZ.bottom
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 31. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1135-L1141` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L277-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L277-L288) · [Before (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1135-L1141)

```diff
-     }
- 
-     function CZ(ZZ, fZ, QZ, aZ) {
-       const sZ = (ZZ, fZ, QZ) => Math.max(Math.min(fZ, 0), Math.min(Math.max(QZ, 0), ZZ));
-       return {
-         x: sZ(fZ, aZ.left - ZZ.left, aZ.right - ZZ.right),
-         y: sZ(QZ, aZ.top - ZZ.top, aZ.bottom - ZZ.bottom)
+       renderBanner(hh) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: bh,
+           alias: Bh
+         } = hh;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: bh,
+             alias: Bh
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(hh.divId), Bh ? `(alias: ${Bh})` : "")
```

#### 32. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1143-L1151` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L290-L293) · [Before (L1143-L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1143-L1151)

```diff
-     }
- 
-     function KZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.dx * aZ + fZ,
-         pZ = ZZ.dy * sZ + QZ,
-         yZ = ZZ => Math.max(-1, Math.min(1, ZZ));
-       return {
-         dx: yZ(GZ / aZ),
-         dy: yZ(pZ / sZ)
+       clearBanner(hh) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(hh.divId)
+         })), console.log(`AD: Clearing aip banner ad ${hh.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 33. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1153-L1167` → after: `L295-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L295-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L295-L298) · [Before (L1153-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1153-L1167)

```diff
-     }
- 
-     function vZ(ZZ, fZ, QZ, aZ) {
-       return fZ <= 0 || QZ <= 0 ? 1 : Math.max(.05, Math.min(1, ZZ / fZ, aZ / QZ))
-     }
- 
-     function uZ(ZZ, fZ, QZ) {
-       return Math.min(ZZ.right, fZ.right) - Math.max(ZZ.left, fZ.left) > QZ && Math.min(ZZ.bottom, fZ.bottom) - Math.max(ZZ.top, fZ.top) > QZ
-     }
- 
-     function qZ(ZZ, fZ) {
-       const QZ = (ZZ, fZ, QZ, aZ) => fZ - ZZ > aZ - QZ ? QZ - ZZ > fZ - aZ ? aZ - fZ : QZ - ZZ : ZZ < QZ ? QZ - ZZ : fZ > aZ ? aZ - fZ : 0;
-       return {
-         x: QZ(ZZ.left, ZZ.right, fZ.left, fZ.right),
-         y: QZ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom)
+       setBannerAutoRefreshEnabled(hh, bh) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(hh.divId, bh)
+         }))
```

#### 34. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1169-L1259` → after: `L300-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L300-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L300-L304) · [Before (L1169-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1169-L1259)

```diff
-     }
- 
-     function zZ(ZZ, fZ, QZ) {
-       return uZ(ZZ, {
-         left: 0,
-         top: 0,
-         right: fZ,
-         bottom: QZ
-       }, 0)
-     }
-   },
-   8217: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       B: () => qZ,
-       F: () => uZ,
-       e: () => IZ,
- ... (75 more removed lines; see GitHub link above)
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(hh, bh) {
+             bh.Instances.pageManager.newPageSession(!1)
+           }))
```

#### 35. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1261-L1300` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L306) · [Before (L1261-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1261-L1300)

```diff
-       },
-       hZ = new Map([
-         ["cluster", IZ],
-         ["inventory", CZ]
-       ]),
-       oZ = function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return {
-           id: ZZ,
-           label: `hudLayout:${ZZ}`,
-           ...sZ.C[ZZ],
-           parent: (fZ ? pZ : GZ)[ZZ]
-         }
-       },
-       nZ = ["cluster"],
-       JZ = ZZ => {
- ... (24 more removed lines; see GitHub link above)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1303` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L309) · [Before (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1303)

```diff
-   8204: (ZZ, fZ, QZ) => {
+   8152: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1306` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L313) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1306)

```diff
-       f: () => sZ,
+       h: () => Vh,
```

#### 38. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1310-L1337` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L316) · [Before (L1310-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1310-L1337)

```diff
-       l: () => rZ,
-       m: () => gZ,
-       p: () => NZ,
-       t: () => yZ
-     });
-     const aZ = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       sZ = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
-         G: "game",
-         Z: "zoom",
-         D: "drop"
- ... (12 more removed lines; see GitHub link above)
+       n: () => fh
```

#### 39. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1340-L1358` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L327) · [Before (L1340-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1340-L1358)

```diff
-     function yZ(ZZ) {
-       const fZ = ZZ.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!fZ) return pZ;
-       const QZ = {},
-         sZ = {};
-       for (const pZ of aZ) {
-         const ZZ = fZ.querySelector(`.TouchSlot${pZ} > .TouchKey`);
-         if (ZZ) {
-           var GZ, yZ;
-           QZ[pZ] = ZZ.cloneNode(!0);
-           const fZ = (null !== (GZ = null === (yZ = ZZ.querySelector(".TouchKeyLabel")) || void 0 === yZ ? void 0 : yZ.textContent) && void 0 !== GZ ? GZ : "").split(/\s+/).filter((ZZ => !/[\d\xd7]/.test(ZZ))).join(" ");
-           fZ && (sZ[pZ] = fZ)
-         }
-       }
-       const rZ = fZ => {
-           const QZ = ZZ.querySelector(`.InGameUi ${fZ}`);
- ... (3 more removed lines; see GitHub link above)
+     function oh() {
```

#### 40. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1360-L1365` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L329-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L329-L330) · [Before (L1360-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1360-L1365)

```diff
-         faces: Object.keys(QZ).length > 0 ? QZ : null,
-         names: sZ,
-         shop: rZ(".TouchInventoryKey.ShopKey"),
-         bag: rZ(".TouchInventoryKey.BagKey"),
-         sprint: rZ(".TouchSprintHit"),
-         items: NZ.length > 0 ? NZ : null
+         waiting: Rh > 0,
+         newest: nh
```

#### 41. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1369-L1373` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L334-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L334-L341) · [Before (L1369-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1369-L1373)

```diff
-     function rZ(ZZ, fZ) {
-       const {
-         faces: QZ
-       } = ZZ;
-       return null === QZ || aZ.some((ZZ => sZ[ZZ] === fZ && void 0 !== QZ[ZZ]))
+     function Wh() {
+       const hh = document.getElementById(Vh);
+       return null === hh ? null : Th(hh).filter(Hh).map((hh => ({
+         width: hh.clientWidth,
+         height: hh.clientHeight,
+         state: hh.ended ? "ended" : th(hh) ? "playing" : "paused",
+         playedS: hh.currentTime
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1376-L1380` → after: `L344-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L344-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L344-L351) · [Before (L1376-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1376-L1380)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = {};
-       for (const aZ of [...GZ(fZ), "G"]) {
-         const fZ = ZZ.names[aZ];
-         fZ && (QZ[sZ[aZ]] = fZ)
+     function Th(hh) {
+       const bh = [...hh.querySelectorAll("video")];
+       for (const Bh of hh.querySelectorAll("iframe")) {
+         let hh = null;
+         try {
+           hh = Bh.contentDocument
+         } catch {}
+         null !== hh && bh.push(...Th(hh))
```

#### 43. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1385-L1391` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L356-L357) · [Before (L1385-L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1385-L1391)

```diff
-     function gZ(ZZ, fZ) {
-       const {
-         faces: QZ
-       } = ZZ;
-       if (null === QZ) return [];
-       const aZ = new Set(Object.keys(QZ).map((ZZ => sZ[ZZ])));
-       return GZ(fZ).filter((ZZ => !aZ.has(sZ[ZZ])))
+     function Hh(hh) {
+       return hh.clientWidth > 1 && hh.clientHeight > 1
```

#### 44. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1394-L1395` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L360-L361) · [Before (L1394-L1395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1394-L1395)

```diff
-     function IZ(ZZ, fZ) {
-       ZZ.replaceChildren(...[...fZ.childNodes].map((ZZ => ZZ.cloneNode(!0))))
+     function th(hh) {
+       return !hh.paused && hh.currentTime > 0
```

#### 45. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1397-L1417` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L363-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L363-L365) · [Before (L1397-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1397-L1417)

```diff
-   },
-   8208: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => yZ,
-       h: () => gZ
-     });
-     var aZ = QZ(8191),
-       sZ = QZ(8217),
-       GZ = QZ(4645),
-       pZ = QZ(4707);
-     const yZ = 2,
-       rZ = new Set(["effects"]),
-       NZ = (ZZ, fZ, QZ, aZ) => {
-         const yZ = (0, sZ.t)(fZ, aZ).includes(ZZ) ? ZZ : (0, sZ.t)(ZZ, aZ).includes(fZ) ? fZ : null;
-         if (null === yZ || "joystick" === yZ || "chat" === yZ) return !1;
-         const rZ = yZ === ZZ ? fZ : ZZ;
- ... (5 more removed lines; see GitHub link above)
+     const fh = 6e4,
+       Xh = 1e3,
+       Kh = 5e3;
```

#### 46. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1419-L1422` → after: `L367-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L367-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L367-L384) · [Before (L1419-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1419-L1422)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       let pZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const gZ = ZZ => (0, sZ.F)(ZZ, pZ).some((ZZ => (0, GZ.y)(QZ.hudElements, ZZ)));
-       if (gZ(ZZ) || rZ.has(ZZ)) return [];
+     function mh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fh;
+       const oh = document.getElementById(Vh);
+       if (null === oh) return hh(!0), () => {};
+       const Wh = {
+         opened: null,
+         shown: null
+       };
+       nh = Wh;
+       let mh = !1;
+       const wh = hh => {
+         mh || (mh = !0, Wh.opened = {
+           why: hh,
+           at: performance.now()
+         }, clearTimeout(ch), Rh--, 0 === Rh && oh.removeAttribute(kh))
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1424-L1425` → after: `L386-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L386-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L386-L394) · [Before (L1424-L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1424-L1425)

```diff
-           var fZ, aZ;
-           return "shop" === ZZ && 1 !== (null !== (fZ = null === (aZ = QZ.hudElements.bag) || void 0 === aZ ? void 0 : aZ[2]) && void 0 !== fZ ? fZ : 1) || (0, sZ.F)(ZZ, pZ).some((ZZ => void 0 !== QZ.hudElements[ZZ]))
+           if (lh) return;
+           lh = !0, clearInterval(ah), clearTimeout(Dh), Sh.disconnect(), Qh.clear();
+           for (const hh of Fh) hh.removeEventListener("resize", gh);
+           window.removeEventListener("orientationchange", gh), dh.abort();
+           const Bh = mh;
+           wh(bh), "ended" !== bh && (Bh && (Wh.shown = {
+             why: bh,
+             at: performance.now()
+           }), hh(!0))
```

#### 48. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1427-L1442` → after: `L396-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L396-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L396-L472) · [Before (L1427-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1427-L1442)

```diff
-         CZ = sZ.r.get(ZZ),
-         KZ = fZ.filter((fZ => {
-           let {
-             id: QZ
-           } = fZ;
-           return CZ ? CZ.has(QZ) && !gZ(QZ) : QZ === ZZ
-         })),
-         vZ = new Set;
-       for (const sZ of fZ) sZ.id === ZZ || null !== CZ && void 0 !== CZ && CZ.has(sZ.id) || vZ.has(sZ.id) || gZ(sZ.id) || rZ.has(sZ.id) || KZ.some((ZZ => {
-         let {
-           id: fZ,
-           box: GZ
-         } = ZZ;
-         return !NZ(fZ, sZ.id, QZ, pZ) && (IZ(fZ) || IZ(sZ.id)) && (0, aZ.k)(GZ, sZ.box, yZ)
-       })) && vZ.add(sZ.id);
-       return [...vZ]
+         ih = new WeakSet,
+         Yh = new WeakSet,
+         Qh = new Set,
+         Lh = hh => {
+           Sh.observe(hh, {
+             subtree: !0,
+             childList: !0,
+             characterData: !0,
+             attributeFilter: ["autoplay"],
+             attributeOldValue: !0
+           })
+         },
+         ph = new WeakSet,
+         dh = new AbortController,
+         Ih = hh => {
+           if (lh) return;
+ ... (61 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1445` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L475) · [Before (L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1445)

```diff
-   8147: (ZZ, fZ, QZ) => {
+   8155: (hh, bh, Bh) => {
```

#### 50. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1447` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L477-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L477-L479) · [Before (L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1447)

```diff
-       b: () => aZ
+       e: () => vh,
+       h: () => kh,
+       l: () => xh
```

#### 51. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1449-L1454` → after: `L481-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L481-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/108.js#L481-L506) · [Before (L1449-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/108.js#L1449-L1454)

```diff
-     const aZ = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
-       reachPx: 360
+     const xh = .05,
+       Vh = .25;
+ 
+     function kh(hh, bh) {
+       const Bh = Number.parseFloat(bh.getComputedStyle(hh).opacity);
+       return Number.isNaN(Bh) ? 1 : Bh
+     }
+ 
+     function Oh(hh, bh, Bh) {
+       let xh = 1,
+         Vh = hh;
+       for (; null !== Vh;) xh *= kh(Vh, Bh), Vh = Vh === bh ? null : Vh.parentElement;
+       return xh
+     }
+ 
+     function vh(hh) {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109, 133];
+ export const ids = [109];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L119` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L4-L40) · [Before (L4-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L4-L119)

```diff
-     8294: (ZZ, fZ, QZ) => {
-         QZ.r(fZ), QZ.d(fZ, {
-           default: () => Cy
-         });
-         var aZ = QZ(74),
-           sZ = QZ(1360),
-           GZ = QZ.n(sZ),
-           pZ = QZ(1973),
-           yZ = QZ(1979),
-           rZ = QZ(20),
-           NZ = QZ(92),
-           gZ = QZ(8299),
-           IZ = QZ(8308),
-           CZ = QZ(8310),
-           KZ = QZ(5822),
-           vZ = QZ(1395);
- ... (100 more removed lines; see GitHub link above)
+   8235: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => nh,
+       g: () => Rh,
+       i: () => Hh,
+       m: () => oh
+     });
+     var xh = Bh(7420),
+       Vh = Bh(8204),
+       kh = Bh(5002);
+     const Oh = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L121-L169` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L42-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L42-L49) · [Before (L121-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L121-L169)

```diff
-           const sZ = ZZ.slice(fZ),
-             GZ = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(sZ);
-           if (GZ) return GZ[0].length;
-           const pZ = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(sZ);
-           if (pZ) return pZ[0].length;
-           JZ.lastIndex = 0;
-           const yZ = JZ.exec(sZ);
-           if (yZ) return yZ[0].length + WZ(sZ, yZ[0].length);
-           const rZ = /^!?([A-Za-z_]\w*)/.exec(sZ);
-           if (!rZ) return 0;
-           const NZ = rZ[1],
-             gZ = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(NZ);
-           let IZ = rZ[0].length;
-           if ((gZ || /^[a-z]/.test(NZ)) && "*" === sZ[IZ] && !/\w/.test(null !== (aZ = sZ[IZ + 1]) && void 0 !== aZ ? aZ : "")) return IZ + 1;
-           const CZ = /^<[\w<>, ]*>/.exec(sZ.slice(IZ)),
-             KZ = IZ + (CZ && QZ.has(NZ) ? CZ[0].length : 0),
- ... (33 more removed lines; see GitHub link above)
+           const Bh = Zh(hh),
+             xh = null === (bh = hh.parentElement) || void 0 === bh ? void 0 : bh.style;
+           return Bh && xh ? {
+             x: parseFloat(xh.getPropertyValue(Bh.x)) || 0,
+             y: parseFloat(xh.getPropertyValue(Bh.y)) || 0
+           } : {
+             x: 0,
+             y: 0
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L171-L173` → after: `L51-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L51-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L51-L100) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L171-L173)

```diff
-           return pZ(), yZ(), QZ.join("\n\n")
-         }
-         gZ.d.registerLanguage("javascript", IZ.b), gZ.d.registerLanguage("typescript", CZ.e), gZ.d.registerLanguage("wgsl", (function(ZZ) {
+         }(hh);
+       return {
+         left: bh.left - Bh.x,
+         top: bh.top - Bh.y,
+         right: bh.right - Bh.x,
+         bottom: bh.bottom - Bh.y,
+         width: bh.width,
+         height: bh.height,
+         move: Bh
+       }
+     }
+ 
+     function oh(hh, bh) {
+       return hh.classList.contains((0, kh.N)(bh))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L175-L179` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L102-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L102-L105) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: bh,
+             was: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.move) && void 0 !== Bh ? Bh : {
+               x: 0,
+               y: 0
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L181-L193` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L107-L109) · [Before (L181-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L181-L193)

```diff
-             contains: [ZZ.C_LINE_COMMENT_MODE, ZZ.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${nZ}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: Vh && Vh.width > 0 && Vh.height > 0 ? Vh : null,
+             placed: Wh(hh.documentElement, bh.id),
+             ownMove: oh(hh.documentElement, bh.id)
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L195-L202` → after: `L111-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L111-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L111-L128) · [Before (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L195-L202)

```diff
-         }));
-         const LZ = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [Kh, mh] = Xh,
+         wh = Kh.box && mh.box && !Kh.ownMove && !mh.ownMove && (Kh.placed || mh.placed) && Kh.box.left < mh.box.right && mh.box.left < Kh.box.right ? (0, Vh.I)([Kh.box, mh.box]) : null;
+       for (const {
+           vars: xh,
+           was: Oh,
+           box: vh,
+           placed: nh
+         }
+         of Xh) {
+         let hh = {
+           x: 0,
+           y: 0
+         };
+         if (nh && !vh) continue;
+         const bh = null !== wh && void 0 !== wh ? wh : nh ? vh : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L204-L276` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L130-L131) · [Before (L204-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L204-L276)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           MZ = 24;
- 
-         function XZ(ZZ) {
-           let {
-             code: fZ,
-             lang: QZ,
-             compact: sZ = !1
-           } = ZZ;
-           const pZ = (0, aZ.useMemo)((() => function(ZZ, fZ) {
-               const QZ = LZ[fZ];
-               return QZ ? gZ.d.highlight(ZZ, {
-                 language: QZ
- ... (57 more removed lines; see GitHub link above)
+             x: Th(Bh.x),
+             y: Th(Bh.y)
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L323-L357` → after: `L134-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L134-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L134-L231) · [Before (L323-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L323-L357)

```diff
-         const RZ = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;
- 
-         function mZ(ZZ) {
-           return /^fn\b/.test(ZZ) ? "fn" : /^struct\b/.test(ZZ) ? "struct" : "const"
-         }
-         const lZ = /^fn (bloxd\w+)\(/;
- 
-         function xZ(ZZ) {
-           return ZZ.replace(/^\/\/ ?/, "")
-         }
- 
-         function wZ(ZZ) {
-           const fZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
-             QZ = {
-               intro: [],
-               declarations: [],
- ... (19 more removed lines; see GitHub link above)
+         hh.x === Oh.x && hh.y === Oh.y || (0 === hh.x && 0 === hh.y ? (Zh.style.removeProperty(xh.x), Zh.style.removeProperty(xh.y), xh.on && Zh.style.removeProperty(xh.on)) : (Zh.style.setProperty(xh.x, `${hh.x}px`), Zh.style.setProperty(xh.y, `${hh.y}px`), xh.on && Zh.style.set … [truncated]
+       }
+     }
+     const th = new WeakMap
+   },
+   8231: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Th,
+       B: () => Rh,
+       F: () => Hh,
+       J: () => ih,
+       K: () => Yh,
+       L: () => nh,
+       c: () => Vh,
+       f: () => kh,
+       h: () => fh,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L359-L417` → after: `L233-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L233-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L233-L344) · [Before (L359-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L359-L417)

```diff
-           for (; yZ < fZ.length;) {
-             const ZZ = fZ[yZ];
-             if (ZZ.startsWith("//")) {
-               var NZ;
-               const ZZ = yZ,
-                 GZ = [];
-               for (; yZ < fZ.length && fZ[yZ].startsWith("//");) GZ.push(xZ(fZ[yZ])), yZ++;
-               if (GZ.every((ZZ => lZ.test(ZZ)))) {
-                 GZ.forEach(((fZ, QZ) => {
-                   rZ("hook", lZ.exec(fZ)[1], [fZ], ZZ + QZ, ZZ + QZ)
-                 }));
-                 continue
-               }
-               const pZ = null !== (NZ = fZ[yZ]) && void 0 !== NZ ? NZ : "";
-               "" === pZ.trim() || pZ.startsWith("#") ? 0 === QZ.declarations.length && 0 === aZ.length && "" === pZ.trim() ? QZ.intro.push(GZ) : aZ.push(GZ) : sZ = GZ;
-               continue
- ... (43 more removed lines; see GitHub link above)
+         for (const xh of hh) Bh(xh, 0);
+         return bh
+       }(Th(hh).flatMap((hh => hh.classList.contains("AuraBarWrapper") ? [] : hh.classList.contains("BottomScreenStatBarList") ? Array.from(hh.children) : [hh]))).filter((hh => !hh.matches(fh)))
+     }
+     const fh = "[data-over-keys]",
+       Xh = 8;
+ 
+     function Kh(hh, bh, Bh) {
+       const xh = (hh.top + hh.bottom) / 2;
+       let Vh = hh.bottom;
+       for (let Oh = 0; Oh <= bh.length; Oh++) {
+         const Bh = Vh - (hh.bottom - hh.top),
+           kh = bh.filter((bh => bh.left < hh.right && bh.right > hh.left && bh.top < Vh + Xh && bh.bottom > Bh));
+         if (0 === kh.length) break;
+         const Oh = kh.reduce(((hh, bh) => bh.top < hh.top ? bh : hh));
+         if (Oh.top < xh && Oh.bottom < hh.bottom) return 0;
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L419-L432` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L346-L349) · [Before (L419-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L419-L432)

```diff
-             title: null !== (fZ = null === (QZ = /^# (.+)$/m.exec(sZ)) || void 0 === QZ || null === (aZ = QZ[1]) || void 0 === aZ ? void 0 : aZ.trim()) && void 0 !== fZ ? fZ : "",
-             intro: sZ.replace(/^# .+\n/m, "").trim(),
-             groups: GZ.map((ZZ => {
-               var fZ;
-               const QZ = ZZ.indexOf("\n"),
-                 aZ = ZZ.slice(3, -1 === QZ ? void 0 : QZ).trim();
-               let sZ = -1 === QZ ? "" : ZZ.slice(QZ + 1);
-               const GZ = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(sZ);
-               return GZ && (sZ = sZ.slice(GZ[0].length)), {
-                 heading: aZ,
-                 from: GZ ? null !== (fZ = GZ[1]) && void 0 !== fZ ? fZ : "end" : null,
-                 prose: sZ.trim()
-               }
-             }))
+             left: Math.min(...xh.map((hh => hh.left))),
+             top: Math.min(...xh.map((hh => hh.top))),
+             right: Math.max(...xh.map((hh => hh.right))),
+             bottom: Math.max(...xh.map((hh => hh.bottom)))
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L434-L436` → after: `L351-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L351-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L351-L546) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L434-L436)

```diff
-         }
- 
-         function Zf(ZZ) {
+         }(Hh, Wh),
+         mh = Zh.get(th),
+         wh = {
+           shift: 0,
+           rise: null
+         };
+       let lh = 0;
+       if (Kh) {
+         var Ch;
+         const bh = Xh.getBoundingClientRect(),
+           Bh = Kh.right - Kh.left,
+           kh = Kh.bottom - Kh.top;
+         wh.shift = (0, xh.L)({
+           start: bh.left,
+           end: bh.right,
+           width: Bh,
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L548-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L548-L565) · [Before (L438-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L438-L468)

```diff
-           const {
-             guide: QZ,
-             declarations: aZ,
-             functionNames: sZ
-           } = ZZ, GZ = ZZ => ZZ.map((ZZ => SZ(ZZ, sZ))), pZ = new Map;
-           let yZ = -1;
-           for (const CZ of QZ.groups) {
-             if (null === CZ.from || "end" === CZ.from) continue;
-             const ZZ = aZ.findIndex((ZZ => ZZ.names.includes(CZ.from)));
-             if (-1 === ZZ) throw new Error(`"${QZ.title}" starts its group "${CZ.heading}" at ${CZ.from}, which it doesn't show`);
-             if (ZZ <= yZ) throw new Error(`"${QZ.title}"'s group "${CZ.heading}" starts before the group above it`);
-             pZ.set(CZ.heading, ZZ), yZ = ZZ
-           }
-           if (aZ.length > 0 && (0 === pZ.size || 0 !== Math.min(...pZ.values()))) throw new Error(`"${QZ.title}" has no group for ${aZ[0].names[0]}`);
-           const rZ = [...pZ.values()].sort(((ZZ, fZ) => ZZ - fZ)),
-             NZ = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!hh.contains("TouchHotbar") || !hh.contains("TouchHotbarBagOnly")) && (Oh.k.some((bh => hh.contains(bh))) || hh.contains("HudMove-shop") && !0 === (null === bh || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh ? void 0 : Bh.call(bh, kh.g).match … [truncated]
+         }(Vh, hh.defaultView)) return Yh(Wh, Hh, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, Oh.r)(Vh) || Rh && (null === (bh = hh.defaultView) || void 0 === bh || null === (Bh = bh.matchMedia) || void 0 === Bh || !Bh.call(bh, kh.e).matches)) return !1;
+       const fh = nh.getBoundingClientRect(),
+         Xh = function(hh) {
+           const bh = hh.querySelector(".BagKey"),
+             Bh = bh.offsetHeight;
+           if (0 === Bh) return null;
+           const xh = hh.getBoundingClientRect(),
+             Vh = Math.max(0, bh.getBoundingClientRect().height - Bh);
+           return {
+             right: xh.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L567-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L567-L588) · [Before (L470-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L470-L474)

```diff
-           const IZ = [QZ.intro, ...GZ(null !== (fZ = ZZ.intro) && void 0 !== fZ ? fZ : [])];
-           return [`# ${QZ.title}`, IZ.filter(Boolean).join("\n\n"), ...NZ].join("\n\n") + "\n"
-         }
- 
-         function ff(ZZ, fZ, QZ) {
+         }(oh);
+       if (0 === fh.width || null === Xh) return !1;
+       const Kh = Th.getBoundingClientRect(),
+         mh = oh.getBoundingClientRect().top,
+         Ch = (0, Oh.y)(Wh),
+         ih = th({
+           slotsLeft: Kh.left,
+           slotsRight: Kh.right,
+           width: fh.width,
+           height: fh.height,
+           roomWidth: nh.offsetWidth || fh.width,
+           roomHeight: nh.offsetHeight || fh.height,
+           zoneRight: (0, Oh.m)(hh),
+           rowTop: mh,
+           obstacles: [],
+           endRight: Xh.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L590-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L590-L715) · [Before (L476-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L476-L493)

```diff
-           const GZ = null !== (aZ = null === (sZ = QZ.source) || void 0 === sZ ? void 0 : sZ.call(QZ, ZZ)) && void 0 !== aZ ? aZ : jZ(ZZ),
-             pZ = [ZZ.doc, ...fZ].filter((ZZ => ZZ.length > 0)).map((ZZ => SZ(ZZ, QZ.functionNames)));
-           return [`### ${ZZ.names.join(", ")}`, `\`\`\`wgsl\n${GZ}\n\`\`\``, ...pZ].join("\n\n")
-         }
-         const Qf = new WeakMap;
- 
-         function af(ZZ) {
-           let fZ = Qf.get(ZZ);
-           if (!fZ) {
-             fZ = {
-               intro: [],
-               cards: []
-             };
-             for (const QZ of ZZ.blocks) "heading" === QZ.kind && 3 === QZ.level ? fZ.cards.push({
-               heading: QZ,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, Oh.o)(lh, Wh, {
+             ...hh,
+             rowTop: mh,
+             obstacles: Ch
+           }, `end ${Math.round(Xh.bottom-hh.besideBottom)}:${Math.round(hh.right-hh.left)}x${Math.round(hh.height)}`, !(null !== (bh = hh.judge) && void 0 !== bh && bh) && !(null !== (Bh = null === Hh || void 0 === Hh ? void 0 : Hh.overSlots) && void 0 !== Bh && Bh))
+         }));
+       return Yh(Wh, Hh, ih)
+     }
+ 
+     function Yh(hh, bh, Bh) {
+       var xh;
+       wh.set(hh, Bh), (null === bh || void 0 === bh ? void 0 : bh.overSlots) !== Bh.overSlots && hh.classList.toggle("ShopOverSlots", Bh.overSlots);
+       return (0, Oh.J)(hh, bh, Bh, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L717-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L717-L809) · [Before (L495-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L495-L1021)

```diff
-           return fZ
-         }
- 
-         function sf(ZZ, fZ, QZ) {
-           return ZZ.toLowerCase().includes(QZ) || fZ.some((ZZ => (0, dZ.k)(ZZ).toLowerCase().includes(QZ)))
-         }
- 
-         function Gf(ZZ, fZ) {
-           const {
-             cards: QZ
-           } = af(ZZ);
-           return !fZ || ZZ.heading.text.toLowerCase().includes(fZ) ? QZ : QZ.filter((ZZ => sf(ZZ.heading.text, ZZ.blocks, fZ)))
-         }
-         const pf = "shaders",
-           yf = "shaders";
-         let rf = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Bh, Rh) : null;
+         if (nh) return nh;
+         if ("drawn" === Zh) {
+           var oh;
+           const hh = (null !== (oh = Bh.querySelector(".JoystickBase")) && void 0 !== oh ? oh : Bh).getBoundingClientRect();
+           return hh.width > 0 ? (0, xh.f)(hh) : null
+         }
+         const Wh = parseFloat(Bh.style.width);
+         if (!(Wh > 0)) return null;
+         const Th = Rh.left + .15 * bh.innerWidth,
+           Hh = Rh.top + .5 * bh.innerHeight;
+         return {
+           left: Th,
+           top: Hh,
+           right: Th + Wh,
+           bottom: Hh + Wh
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L811-L812) · [Before (L1023-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: bh.bottom - hh.top
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L814-L815) · [Before (L1027-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: bh.left - hh.right,
+             y: 0
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L817-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L817-L820) · [Before (L1031-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: Af.filter((ZZ => "shaders" === ZZ.section)).map((ZZ => ZZ.id))
-           }];
- 
-         function Sf(ZZ) {
-           return Af.find((fZ => fZ.id === ZZ))
-         }
-         const Lf = new Map;
- 
-         function ef(ZZ) {
-           let fZ = Lf.get(ZZ.id);
-           return fZ || (fZ = (0, dZ.x)(ZZ.markdown, "changelog" === ZZ.layout ? 3 : 2), Lf.set(ZZ.id, fZ)), fZ
-         }
- 
-         function Mf(ZZ, fZ) {
- ... (9 more removed lines; see GitHub link above)
+             x: bh.right - hh.left,
+             y: 0
+           }])).sort(((hh, bh) => Math.abs(hh.x) + Math.abs(hh.y) - (Math.abs(bh.x) + Math.abs(bh.y)))),
+           Th = hh => {
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1057-L1276` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L822) · [Before (L1057-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1057-L1276)

```diff
-             if (ZZ.sourceAnchor === sZ) return {
-               page: ZZ,
-               anchor: ""
-             };
-             if (Mf(ZZ, sZ)) return {
-               page: ZZ,
-               anchor: sZ
-             }
-           }
-           return {
-             page: aZ,
-             anchor: sZ
-           }
-         }
-         const df = {
-           Examples: {
- ... (204 more removed lines; see GitHub link above)
+             return bh.left >= Bh.left && bh.top >= Bh.top && bh.right <= Bh.right && bh.bottom <= Bh.bottom
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1278-L1402` → after: `L824-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L824-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L824-L961) · [Before (L1278-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1278-L1402)

```diff
-           ZQ = new Map;
- 
-         function fQ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
-             fZ = ZQ.get(ZZ);
-           if (!fZ) {
-             fZ = new Map;
-             const QZ = (ZZ, QZ) => {
-               fZ.has(ZZ) || fZ.set(ZZ, QZ)
-             };
-             for (const fZ of Af)
-               if (fZ.section === ZZ)
-                 for (const ZZ of ef(fZ).sections)
-                   if (uf(fZ.layout)) QZ(ZZ.heading.text, {
-                     pageId: fZ.id,
-                     anchor: ZZ.heading.anchor
- ... (109 more removed lines; see GitHub link above)
+           Hh = null !== (Oh = null !== (vh = null !== (Zh = Wh.find((hh => oh(Rh, hh) && Th(hh) && oh(Vh, hh) && oh(kh, hh)))) && void 0 !== Zh ? Zh : Wh.find((hh => oh(Rh, hh) && Th(hh) && oh(Vh, hh)))) && void 0 !== vh ? vh : Wh.find(Th)) && void 0 !== Oh ? Oh : Wh[0];
+         return {
+           x: Math.round(Hh.x),
+           y: Math.round(Hh.y)
+         }
+       }(Ch, (wh ? [(Ih = wh, {
+         box: Ih,
+         gap: Vh.c
+       })] : []).concat((0, xh.p)(hh.querySelectorAll(fh)).map(nh)), dh, Qh, ph.concat((0, xh.p)(hh.querySelectorAll(Xh)))))
+     }
+   },
+   8254: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
+       f: () => Th,
+       i: () => Hh,
+ ... (122 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1404` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L963-L964) · [Before (L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1404)

```diff
-             text: fZ
+             slot: bh,
+             probe: Bh
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1406-L1422` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L966-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L966-L968) · [Before (L1406-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1406-L1422)

```diff
-           const QZ = [];
-           let sZ = 0;
-           for (const aZ of fZ.matchAll(dZ.h)) {
-             aZ.index > sZ && QZ.push(...CQ(fZ.slice(sZ, aZ.index)));
-             const [, ZZ, GZ, pZ, yZ, rZ] = aZ;
-             ZZ ? QZ.push((0, vZ.jsx)(vQ, {
-               code: (0, dZ.o)(ZZ, GZ)
-             })) : pZ ? QZ.push((0, vZ.jsx)("strong", {
-               children: (0, vZ.jsx)(uQ, {
-                 text: pZ
-               })
-             })) : QZ.push((0, vZ.jsx)(KQ, {
-               href: rZ,
-               children: (0, vZ.jsx)(uQ, {
-                 text: yZ
-               })
- ... (1 more removed lines; see GitHub link above)
+           return {
+             slot: bh,
+             face: nh(Bh)
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1424-L1437` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L970-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L970-L981) · [Before (L1424-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1424-L1437)

```diff
-           return sZ < fZ.length && QZ.push(...CQ(fZ.slice(sZ))), (0, vZ.jsx)(vZ.Fragment, {
-             children: QZ.map(((ZZ, fZ) => (0, vZ.jsx)(aZ.Fragment, {
-               children: ZZ
-             }, fZ)))
-           })
-         }
-         const qQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           zQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function hQ(ZZ) {
-           let {
-             type: fZ
-           } = ZZ;
-           const QZ = jf(),
+         }));
+         if (xh.every((hh => {
+             let {
+               face: bh
+             } = hh;
+             return null === bh
+           }))) return null;
+         const Vh = [...hh.querySelectorAll(":scope > .TouchKeyHit")].filter((hh => hh.classList.contains("BoostKey") || !bh.some((bh => hh.classList.contains(`TouchSlot${bh}`))))).map(Wh),
+           Oh = [...hh.ownerDocument.querySelectorAll(Th)].map(oh);
+         return function(hh, bh) {
+           const Bh = [...bh],
+             xh = [],
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1439-L1502` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L983-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L983-L985) · [Before (L1439-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1439-L1502)

```diff
-           for (const aZ of fZ.trim().matchAll(qQ)) {
-             const [ZZ, fZ, GZ, pZ, yZ] = aZ;
-             fZ ? sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypeString",
-               children: ZZ
-             })) : GZ && QZ.has(GZ) ? sZ.push((0, vZ.jsx)(cQ, {
-               name: GZ,
-               definition: QZ.get(GZ)
-             })) : GZ ? sZ.push((0, vZ.jsx)("span", {
-               className: zQ.has(GZ) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: ZZ
-             })) : pZ ? sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: ZZ
-             })) : yZ ? sZ.push(" ") : sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypePunctuation",
- ... (48 more removed lines; see GitHub link above)
+           for (const {
+               face: vh,
+               slot: Rh
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1504-L1658` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L987-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L987-L999) · [Before (L1504-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1504-L1658)

```diff
-           }), [IZ]), (0, aZ.useEffect)((() => () => {
-             clearTimeout(zZ.current)
-           }), []), (0, aZ.useLayoutEffect)((() => {
-             if (!IZ || !yZ.current || !rZ.current) return void uZ(null);
-             const ZZ = yZ.current.getBoundingClientRect(),
-               fZ = rZ.current.offsetHeight,
-               QZ = Math.min(oQ, window.innerWidth - 32),
-               aZ = Math.min(Math.max(16, ZZ.left), window.innerWidth - QZ - 16),
-               sZ = ZZ.bottom + nQ + fZ < window.innerHeight;
-             uZ({
-               left: aZ,
-               top: sZ ? ZZ.bottom + nQ : Math.max(16, ZZ.top - nQ - fZ)
-             })
-           }), [IZ]), (0, vZ.jsxs)(vZ.Fragment, {
-             children: [(0, vZ.jsx)("button", {
-               type: "button",
- ... (139 more removed lines; see GitHub link above)
+             of hh) null !== vh && (Bh.some((hh => (0, kh.i)(vh, hh, Zh.d))) ? Vh.push(Rh) : (xh.push(Rh), Bh.push(vh)));
+           const Oh = [...xh, ...Vh];
+           return hh.map((hh => {
+             let {
+               slot: bh,
+               face: Bh
+             } = hh;
+             return null === Bh ? bh : Oh.shift()
+           }))
+         }(xh, [...Vh, ...Oh].filter((hh => null !== hh)))
+       } finally {
+         for (const {
+             probe: hh
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1660-L1838` → after: `L1001-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1001-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1001-L1017) · [Before (L1660-L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1660-L1838)

```diff
-         };
-         var MQ = QZ(481),
-           XQ = QZ(2619);
- 
-         function dQ(ZZ) {
-           return ZZ.startsWith("fa-")
-         }
-         const EQ = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           tQ = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of Bh) hh.remove()
+       }
+     }
+ 
+     function th(hh, bh) {
+       const [Bh, kh] = (0, xh.useState)((() => (0, vh.k)(hh)));
+       return (0, xh.useLayoutEffect)((() => {
+         var Bh;
+         const xh = bh.current;
+         if (!xh) return;
+         const Zh = (0, vh.k)(hh),
+           nh = () => {
+             const hh = Hh(xh, Zh);
+             kh((bh => {
+               const Bh = null !== hh && void 0 !== hh ? hh : bh.length === Zh.length ? bh : Zh;
+               return Bh.join() === bh.join() ? bh : Bh
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1840-L1876` → after: `L1019-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1019-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1019-L1252) · [Before (L1840-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1840-L1876)

```diff
-           return function(ZZ) {
-             const fZ = Object.keys(ZZ);
-             return "string" === typeof ZZ.str && 1 === fZ.length ? ZZ.str : ZZ
-           }(aZ(UQ(ZZ), 0))
-         }
- 
-         function DQ(ZZ, fZ) {
-           const QZ = iQ(ZZ),
-             aZ = PQ[QZ].find((ZZ => ZZ.path.join(".") === fZ.join("."))),
-             sZ = null !== aZ && void 0 !== aZ && aZ.isRequired && "other" !== QZ ? kQ(tQ[QZ], fZ) : void 0;
-           return VQ(ZZ, fZ, sZ)
-         }
- 
-         function YQ(ZZ) {
-           switch (iQ(ZZ)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         nh(), window.addEventListener("resize", nh);
+         const oh = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(nh);
+         null === oh || void 0 === oh || oh.observe(null !== (Bh = xh.closest(".BottomRightElements")) && void 0 !== Bh ? Bh : xh);
+         const Wh = [(0, Vh.m)(Oh.i, nh), (0, Vh.m)(Rh.c, nh), (0, Vh.m)(Oh.v, nh)];
+         return () => {
+           window.removeEventListener("resize", nh), null === oh || void 0 === oh || oh.disconnect();
+           for (const hh of Wh) hh()
+         }
+       }), [hh, bh]), Bh.length === (0, vh.k)(hh).length ? Bh : (0, vh.k)(hh)
+     }
+   },
+   8204: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       D: () => oh,
+       G: () => fh,
+       I: () => kh,
+ ... (218 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1891-L2116` → after: `L1255-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1255-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1255-L1428) · [Before (L1891-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L1891-L2116)

```diff
- 
-         function mQ(ZZ) {
-           let fZ = "";
-           for (let sZ = 0; sZ < ZZ.length; sZ++) {
-             const GZ = ZZ[sZ];
-             if ("\\" === GZ) {
-               var QZ;
-               const aZ = null !== (QZ = ZZ[sZ + 1]) && void 0 !== QZ ? QZ : "";
-               fZ += "'" === aZ ? "'" : GZ + aZ, sZ++
-             } else if ('"' === GZ) fZ += '\\"';
-             else {
-               var aZ;
-               fZ += null !== (aZ = RQ[GZ]) && void 0 !== aZ ? aZ : GZ
-             }
-           }
-           return `"${fZ}"`
- ... (210 more removed lines; see GitHub link above)
+         return hh.flatMap((hh => {
+           const Oh = bh[hh];
+           if ("inventory" !== hh || !Oh || Oh.right - Oh.left <= Bh.right - Bh.left && Oh.bottom - Oh.top <= Bh.bottom - Bh.top) return [hh];
+           const [vh, Zh] = [kh("shop"), kh("bag")];
+           return vh && Zh && !(0, xh.i)(vh, Zh, 0) ? ["shop", "bag"].filter(Vh) : [hh]
+         }))
+       },
+       Kh = new Map([
+         ["cluster", oh],
+         ["inventory", Wh]
+       ]),
+       mh = function(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: hh,
+           label: `hudLayout:${hh}`,
+ ... (158 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2118-L2121` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1430) · [Before (L2118-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L2118-L2121)

```diff
-             level: fZ,
-             text: QZ,
-             anchor: aZ,
-             className: sZ
+             id: Bh
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2123-L8412` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1432-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/109.js#L1432-L1459) · [Before (L2123-L8412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/109.js#L2123-L8412)

```diff
-           const pZ = `h${Math.min(fZ,6)}`;
-           return (0, vZ.jsxs)(pZ, {
-                 id: aZ,
-                 className: GZ()("DocsHeading", sZ),
-                 children: [(0, vZ.jsx)(uQ, {
-                       text: QZ
-                     }), (0, vZ.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${aZ}`,
-                         "aria-label": `Link to ${QZ.replace(/`/g,"")}`,children:"#"})]})}function aa(ZZ){let{items:fZ,ordered:QZ}=ZZ;const aZ=QZ?"ol":"ul";return(0,vZ.jsx)(aZ,{className:"DocsList",children:fZ.map(((ZZ,fZ)=>(0,vZ.jsxs)("li",{children:[(0,vZ.jsx)(uQ,{text:ZZ.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return fZ?fZ[2]:null}function ua(ZZ){return"paragraph"===ZZ.kind&&""===ZZ.text.trim()}function qa(ZZ){const fZ={name:ZZ.heading.text,description:[],params:[],returns:null};let QZ="description";for(const sZ of ZZ.blocks)if(!ua(sZ) … [truncated]
-                               name: ZZ.trim()
-                             }))))): "table" === ZZ.kind && null !== (fZ = ZZ.header[0]) && void 0 !== fZ && fZ.startsWith("Song") ? ZZ.rows.map((ZZ => {
-                               let [fZ, QZ] = ZZ;
- ... (6274 more removed lines; see GitHub link above)
+           return Wh ? Wh.has(Bh) && !nh(Bh) : Bh === hh
+         })),
+         Hh = new Set;
+       for (const Vh of bh) Vh.id === hh || null !== Wh && void 0 !== Wh && Wh.has(Vh.id) || Hh.has(Vh.id) || nh(Vh.id) || Zh.has(Vh.id) || Th.some((hh => {
+         let {
+           id: bh,
+           box: kh
+         } = hh;
+         return !Rh(bh, Vh.id, Bh, Oh) && (oh(bh) || oh(Vh.id)) && (0, xh.i)(kh, Vh.box, vh)
+       })) && Hh.add(Vh.id);
+       return [...Hh]
+     }
+   },
+   8162: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => xh
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [110, 134];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L4-L1103) · [Before (L4-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/110.js#L4-L480)

```diff
-   42990: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ,
-       f: () => aZ
-     });
-     const aZ = 3,
-       sZ = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42994: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
- ... (461 more removed lines; see GitHub link above)
+     8293: (hh, bh, Bh) => {
+         Bh.r(bh), Bh.d(bh, {
+           default: () => vv
+         });
+         var xh = Bh(52),
+           Vh = Bh(1326),
+           kh = Bh.n(Vh),
+           Oh = Bh(1981),
+           vh = Bh(1986),
+           Zh = Bh(19),
+           Rh = Bh(66),
+           nh = Bh(8299),
+           oh = Bh(8310),
+           Wh = Bh(8314),
+           Th = Bh(5993),
+           Hh = Bh(1364);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L482-L495` → after: `L1105-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1105-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L1105-L1889) · [Before (L482-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/110.js#L482-L495)

```diff
-           sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
-         },
-         sZ = ZZ => {
-           QZ(ZZ.target)
-         },
-         GZ = ZZ => {
-           QZ(ZZ.relatedTarget)
-         },
-         yZ = () => {
-           QZ(document.activeElement)
-         },
-         rZ = {
-           capture: !0,
-           passive: !0
+           if (null === (bh = Bh.at(-1)) || void 0 === bh || !bh.trimEnd().endsWith("*/")) return {
+             lines: Bh,
+             doc: ""
+           };
+           const xh = Bh.findLastIndex((hh => hh.startsWith("/**")));
+           return -1 === xh ? {
+             lines: Bh,
+             doc: ""
+           } : {
+             lines: sb(Bh.slice(0, xh)),
+             doc: Bh.slice(xh).join("\n")
+           }
+         }
+ 
+         function zb(hh) {
+           var bh;
+ ... (769 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L497-L523` → after: `L1891-L8421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1891-L8421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/110.js#L1891-L8421) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/110.js#L497-L523)

```diff
-       return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
-         document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
-       }
-     }
-     const rZ = new Map;
- 
-     function NZ(ZZ, fZ) {
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
-       let GZ = 0;
-       for (const sZ of rZ.values()) GZ |= sZ;
-       return (0, sZ.u)(ZZ, GZ & ZZ)
-     }
-   },
-   10380: (ZZ, fZ, QZ) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function yB(hh) {
+           let bh = "";
+           for (let Vh = 0; Vh < hh.length; Vh++) {
+             const kh = hh[Vh];
+             if ("\\" === kh) {
+               var Bh;
+               const xh = null !== (Bh = hh[Vh + 1]) && void 0 !== Bh ? Bh : "";
+               bh += "'" === xh ? "'" : kh + xh, Vh++
+             } else if ('"' === kh) bh += '\\"';
+             else {
+               var xh;
+               bh += null !== (xh = GB[kh]) && void 0 !== xh ? xh : kh
+             }
+           }
+           return `"${bh}"`
+ ... (6515 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 280];
+ export const ids = [111];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L21615` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L4) · [Before (L4-L21615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L4-L21615)

```diff
-   43189: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => oZ,
-       c: () => LZ,
-       g: () => SZ,
-       i: () => JZ,
-       k: () => AZ,
-       o: () => WZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(4072),
-       pZ = QZ(4151),
-       yZ = QZ(13459),
-       rZ = QZ(2637),
-       NZ = QZ(5363),
- ... (21596 more removed lines; see GitHub link above)
+   42923: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21618-L21656` → after: `L7-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L7-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L7-L14) · [Before (L21618-L21656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21618-L21656)

```diff
-       g: () => CZ
-     });
-     var aZ = QZ(472),
-       sZ = QZ(34),
-       GZ = QZ(10648);
-     const pZ = "replayFileKeptForReload",
-       yZ = "replayFileKeptForReloadAt",
-       rZ = "replayFileKeptForReloadTab",
-       NZ = 3e5,
-       gZ = 5e3;
-     async function IZ(ZZ, fZ) {
-       const QZ = Date.now(),
-         GZ = {
-           at: QZ,
-           bytes: ZZ,
-           source: fZ
- ... (23 more removed lines; see GitHub link above)
+       i: () => xh
+     });
+     const xh = 3,
+       Vh = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21660` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L17) · [Before (L21660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21660)

```diff
-   43210: (ZZ, fZ, QZ) => {
+   42925: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21662-L21664` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L19-L20) · [Before (L21662-L21664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21662-L21664)

```diff
-       b: () => aZ,
-       d: () => GZ,
-       e: () => sZ
+       c: () => kh,
+       d: () => Vh
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21666` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L22) · [Before (L21666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21666)

```diff
-     const aZ = [9];
+     let xh = () => null;
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21669-L21673` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L25) · [Before (L21669-L21673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21669-L21673)

```diff
-       return aZ.includes(ZZ)
-     }
- 
-     function GZ(ZZ) {
-       return null !== ZZ && ZZ >= 3 && ZZ < aZ[0]
+       xh = hh
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21685-L21695` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L29) · [Before (L21685-L21695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21685-L21695)

```diff
-       const QZ = aZ;
-       let sZ = QZ.indexOf(ZZ);
-       return -1 === sZ && (sZ = QZ.findIndex((fZ => fZ >= ZZ)), -1 === sZ && (sZ = QZ.length - 1)), "up" === fZ ? QZ[Math.min(sZ + 1, QZ.length - 1)] : QZ[Math.max(sZ - 1, 0)]
-     }
- 
-     function GZ(ZZ) {
-       return ZZ <= aZ[0]
-     }
- 
-     function pZ(ZZ) {
-       return ZZ >= aZ[aZ.length - 1]
+       return xh(hh, bh)
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21698` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L32) · [Before (L21698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21698)

```diff
-   42808: (ZZ, fZ, QZ) => {
+   8378: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21704` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L40) · [Before (L21704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21704)

```diff
-       m: () => rZ,
+       l: () => Xh,
```

#### 11. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21706` → after: `L42-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L42-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L42-L48) · [Before (L21706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21706)

```diff
-       o: () => NZ
+       o: () => mh,
+       p: () => lh,
+       r: () => Lh,
+       u: () => ph,
+       v: () => dh,
+       y: () => Kh,
+       z: () => Oh
```

#### 12. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21708-L21719` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L50-L56) · [Before (L21708-L21719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21708-L21719)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(1756);
-     const GZ = "clientGameKillfeedChanged";
-     let pZ = null;
- 
-     function yZ() {
-       return (0, sZ.f)() ? null : pZ
-     }
- 
-     function rZ() {
-       aZ.l.jI(GZ)
-     }
+     var xh = Bh(8387);
+     const Vh = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let kh = Vh;
```

#### 13. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21722-L21724` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L59) · [Before (L21722-L21724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21722-L21724)

```diff
-       return pZ = ZZ, rZ(), () => {
-         pZ === ZZ && (pZ = null, rZ())
-       }
+       kh = null !== hh && void 0 !== hh ? hh : Vh
```

#### 14. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21730` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L63) · [Before (L21730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21730)

```diff
-       return (0, sZ.f)() ? null : IZ
+       return kh
```

#### 15. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21734-L21735` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L76-L77) · [Before (L21734-L21735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21734-L21735)

```diff
-       return IZ = ZZ, aZ.l.jI(gZ), () => {
-         IZ === ZZ && (IZ = null, aZ.l.jI(gZ))
+       return Zh.add(hh), () => {
+         Zh.delete(hh)
```

#### 16. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21765-L21770` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L82-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L82-L86) · [Before (L21765-L21770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21765-L21770)

```diff
-       const QZ = pZ(fZ);
-       return ZZ.then(QZ, QZ), ZZ
-     }
- 
-     function rZ() {
-       return aZ > 0
+       for (const xh of Zh) try {
+         xh(hh)
+       } catch (Bh) {
+         bh(Bh)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L21973-L21976` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L95-L101) · [Before (L21973-L21976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L21973-L21976)

```diff
-     function LZ(ZZ) {
-       if (ZZ !== WZ) {
-         WZ = ZZ;
-         for (const ZZ of SZ) ZZ()
+     function wh(hh, bh) {
+       const Bh = nh < 0 ? 0 : hh - nh;
+       nh = hh;
+       for (const Vh of Rh) try {
+         Vh(Bh)
+       } catch (xh) {
+         bh(xh)
```

#### 18. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22000-L22065` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L112-L113) · [Before (L22000-L22065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22000-L22065)

```diff
-       sZ = ZZ
-     }
- 
-     function pZ() {
-       const ZZ = sZ;
-       if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.FY)) return null;
-       if ((0, aZ.e)(ZZ)) return !1;
-       try {
-         return ZZ.FY()
-       } catch (fZ) {
-         return (0, aZ.g)(ZZ, fZ), !1
-       }
-     }
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
- ... (50 more removed lines; see GitHub link above)
+       return Wh.add(hh), () => {
+         Wh.delete(hh)
```

#### 19. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22070-L22086` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L119) · [Before (L22070-L22086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22070-L22086)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
-     }
- 
-     function cZ() {
-       return KZ
-     }
- 
-     function bZ(ZZ) {
-       vZ = ZZ
-     }
- 
-     function AZ() {
-       return vZ
-     }
- 
-     function WZ(ZZ) {
- ... (1 more removed lines; see GitHub link above)
+       ih += hh
```

#### 20. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22090` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L123-L124) · [Before (L22090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22090)

```diff
-       return NZ > 0
+       const hh = ih;
+       return ih = 0, hh
```

#### 21. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22094-L22098` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L128-L129) · [Before (L22094-L22098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22094-L22098)

```diff
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+       return th.add(hh), () => {
+         th.delete(hh)
```

#### 22. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22104` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L134-L136) · [Before (L22104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22104)

```diff
-       return ZZ.costAware
+       return fh.add(hh), () => {
+         fh.delete(hh)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22108` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L140) · [Before (L22108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22108)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       Th = 0, Hh = 0, nh = -1
```

#### 24. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22111-L22117` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L143-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L143-L147) · [Before (L22111-L22117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22111-L22117)

```diff
-     function XZ() {
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+     function Ih(hh, bh) {
+       if ("paced" === hh) return Hh += bh, null;
+       if ("drawn" !== hh && "skipped" !== hh) return null;
+       const Bh = bh + Hh;
+       return Hh = 0, Bh
```

#### 25. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22120-L22122` → after: `L150-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L150-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L150-L174) · [Before (L22120-L22122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22120-L22122)

```diff
-     function dZ(ZZ) {
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+     function Jh(hh, bh, Bh, Vh) {
+       const kh = (0, xh.k)(bh),
+         Oh = hh > 0 ? performance.now() : 0;
+       for (let xh = 0; xh < hh; xh++)
+         for (const hh of th) try {
+           hh()
+         } catch (vh) {
+           Vh(vh)
+         }
+       if (hh > 0 && Yh(performance.now() - Oh), null !== Bh) {
+         for (const hh of oh) try {
+           hh(Bh)
+         } catch (vh) {
+           Vh(vh)
+         }
+         Th += Bh
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22133` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L177) · [Before (L22133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22133)

```diff
-         aZ()
+         xh(hh, kh)
```

#### 27. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22135` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L179) · [Before (L22135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22135)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+         Vh(vh)
```

#### 28. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22139-L22142` → after: `L183-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L183-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L183-L472) · [Before (L22139-L22142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22139-L22142)

```diff
-   43187: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return ZZ.includes("Leaf Bed")
-     }
+   8408: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Vh,
+       e: () => kh,
+       h: () => Oh,
+       k: () => xh,
+       m: () => vh
+     });
+     const xh = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+ ... (274 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22145` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L475) · [Before (L22145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22145)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
+       return hh instanceof HTMLElement && (!!(hh.isContentEditable || hh instanceof HTMLTextAreaElement || hh instanceof HTMLSelectElement) || hh instanceof HTMLInputElement && !kh.has(hh.type))
```

#### 30. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22149` → after: `L479-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L479-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L479-L499) · [Before (L22149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22149)

```diff
-       return ZZ.includes(" Strongbed")
+       let bh = null;
+       const Bh = Bh => {
+           const Vh = Oh(Bh);
+           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
+         },
+         Vh = hh => {
+           Bh(hh.target)
+         },
+         kh = hh => {
+           Bh(hh.relatedTarget)
+         },
+         vh = () => {
+           Bh(document.activeElement)
+         },
+         Zh = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22152-L22153` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L503-L509) · [Before (L22152-L22153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22152-L22153)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function Rh(hh, bh) {
+       var Bh;
+       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
+       let kh = 0;
+       for (const Vh of Zh.values()) kh |= Vh;
+       return (0, Vh.E)(hh, kh & hh)
```

#### 32. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22162` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L512) · [Before (L22162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22162)

```diff
-   43182: (ZZ, fZ, QZ) => {
+   10422: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22164` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L514-L515) · [Before (L22164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22164)

```diff
-       e: () => yZ
+       d: () => Vh,
+       g: () => kh
```

#### 34. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L22166-L22223` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/111.js#L517-L519) · [Before (L22166-L22223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/111.js#L22166-L22223)

```diff
-     var aZ = QZ(43187),
-       sZ = QZ(10264);
-     let GZ = null;
- 
-     function pZ() {
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
- ... (42 more removed lines; see GitHub link above)
+     var xh = Bh(10324);
+     const Vh = "Air",
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (160 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 294, 311];
+ export const ids = [90, 112, 282];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L4)

```diff
-   8263: (ZZ, fZ, QZ) => {
+   43102: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L6-L8)

```diff
-       b: () => yZ,
-       f: () => rZ,
-       g: () => CZ,
+       e: () => mh,
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L8-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L10-L11)

```diff
-       l: () => KZ,
-       m: () => vZ
+       k: () => Lh,
+       o: () => lh,
+       r: () => Yh,
+       t: () => Qh
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13-L37` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L13-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L13-L29) · [Before (L13-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L13-L37)

```diff
-     var aZ = QZ(1756),
-       sZ = QZ(8271);
-     const GZ = "skyblock_hub";
- 
-     function pZ() {
-       var ZZ;
-       const fZ = (0, aZ.e)();
-       return fZ.gameNameWithVariation !== GZ || null === fZ.websocketUrl ? null : `${fZ.websocketUrl} ${null!==(ZZ=fZ.lobbyName)&&void 0!==ZZ?ZZ:""}`
-     }
-     const yZ = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (9 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(66),
+       kh = Bh(3319),
+       Oh = Bh(3389),
+       vh = Bh(13572),
+       Zh = Bh(2639),
+       Rh = Bh(5554),
+       nh = Bh(2275),
+       oh = Bh(19),
+       Wh = Bh(429),
+       Th = Bh(1342),
+       Hh = Bh(1910),
+       th = Bh(13577),
+       fh = (Bh(42807), Bh(1916)),
+       Xh = Bh(1364);
+     const Kh = Object.entries(kh.d),
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L39-L70` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L31-L32) · [Before (L39-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L39-L70)

```diff
-     function KZ(ZZ, fZ, QZ, aZ) {
-       var GZ, CZ;
-       const KZ = pZ();
-       if (null === KZ) return;
-       KZ !== gZ && (NZ.clear(), gZ = KZ);
-       const vZ = (0, sZ.i)(ZZ, {}),
-         uZ = "string" === typeof vZ.opts ? vZ.opts : null,
-         qZ = "string" === typeof vZ.top ? vZ.top : null,
-         zZ = JSON.stringify(null !== (GZ = vZ.around) && void 0 !== GZ ? GZ : null),
-         hZ = function(ZZ) {
-           var fZ;
-           const QZ = null === (fZ = (0, sZ.i)(ZZ, null)) || void 0 === fZ ? void 0 : fZ.leaderboard;
-           return "string" === typeof QZ ? QZ : ""
-         }(uZ),
-         oZ = null !== (CZ = yZ.get(hZ)) && void 0 !== CZ ? CZ : rZ;
-       let nZ = IZ.get(oZ);
- ... (16 more removed lines; see GitHub link above)
+     function wh(hh) {
+       return (0, Rh.c)("profileEffect_candyCanes2026" === hh && (0, Oh.i)() ? `${hh} from pictures` : hh)
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L73-L75` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L35-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L35-L40) · [Before (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L73-L75)

```diff
-     function vZ() {
-       const ZZ = IZ;
-       return IZ = new Map, ZZ
+     function lh(hh) {
+       return {
+         index: hh,
+         look: wh(Kh[hh][0]),
+         asTile: !1
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L88-L105` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L44) · [Before (L88-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L88-L105)

```diff
-       return GZ ??= QZ.e(305).then((() => QZ(42071))).then((ZZ => {
-         let {
-           ITEM_SPRITES: fZ,
-           ITEM_SPRITES_WITHOUT_FILE: QZ,
-           ITEM_FILES_WITHOUT_SPRITE: GZ
-         } = ZZ;
-         sZ = function(ZZ, fZ, QZ) {
-           const sZ = new Set,
-             GZ = (0, aZ.z)(fZ);
-           let pZ = 0;
-           for (const [aZ, yZ] of ZZ.entries()) aZ === GZ[pZ] ? pZ++ : sZ.add(yZ);
-           if ("" !== QZ)
-             for (const yZ of QZ.split(aZ.t)) sZ.add(yZ);
-           return sZ
-         }(fZ.split(aZ.t), QZ, GZ)
-       }), (ZZ => {
- ... (2 more removed lines; see GitHub link above)
+       return null === Zh.gameBridge.untilState("players") ? Zh.gameBridge.latest("players") : null
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L109-L137` → after: `L48-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L48-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L48-L57) · [Before (L109-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L109-L137)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = sZ) || void 0 === QZ ? void 0 : QZ.has(ZZ)) && void 0 !== fZ && fZ
-     }
-   },
-   8271: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => uZ,
-       d: () => vZ,
-       h: () => CZ,
-       i: () => gZ,
-       m: () => IZ
-     });
-     var aZ = QZ(3988),
-       sZ = QZ(167);
-     const GZ = 1024,
-       pZ = 1536,
- ... (13 more removed lines; see GitHub link above)
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ch();
+       if ("all" === hh || Zh.gameBridge.latest("connectedGame").replay) return Kh.map((hh => {
+         let [bh] = hh;
+         return bh
+       }));
+       if (null === bh) return [];
+       const Bh = new Set;
+       for (const kh of bh.ids) {
+         var xh, Vh;
+         Bh.add(null === (xh = bh.byId[kh]) || void 0 === xh || null === (Vh = xh.cosmetics) || void 0 === Vh ? void 0 : Vh.profileEffect)
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L142-L154` → after: `L66-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L66-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L66-L77) · [Before (L142-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L142-L154)

```diff
-       return gZ(ZZ, null, "a leaderboard's rows")
-     }
- 
-     function CZ(ZZ, fZ) {
-       var QZ, aZ;
-       return null !== fZ && void 0 !== fZ ? fZ : {
-         status: null !== (QZ = ZZ.status) && void 0 !== QZ ? QZ : "loading",
-         entries: null !== (aZ = ZZ.entries) && void 0 !== aZ ? aZ : []
-       }
-     }
- 
-     function KZ(ZZ, fZ) {
-       return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0 ? ZZ : fZ
+       var bh;
+       const Bh = Ch(),
+         xh = ih(hh, Bh).filter((hh => !(0, Rh.o)(wh(hh)))),
+         Vh = null === Bh ? void 0 : function(hh) {
+           var bh, Bh, xh;
+           return null === hh.localId ? void 0 : null !== (bh = null === (Bh = hh.byId[hh.localId]) || void 0 === Bh || null === (xh = Bh.cosmetics) || void 0 === xh ? void 0 : xh.profileEffect) && void 0 !== bh ? bh : void 0
+         }(Bh),
+         kh = null !== (bh = xh.find((hh => hh === Vh))) && void 0 !== bh ? bh : xh[0];
+       return void 0 === kh ? void 0 : Kh.findIndex((hh => {
+         let [bh] = hh;
+         return bh === kh
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L157-L170` → after: `L80-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L80-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L80-L90) · [Before (L157-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L157-L170)

```diff
-     function vZ(ZZ, fZ) {
-       const QZ = KZ(ZZ.size, 1);
-       let aZ = KZ(ZZ.width, KZ(2.5 * QZ, 2.5)),
-         sZ = KZ(ZZ.height, KZ(3.75 * QZ, 3.75));
-       Number.isFinite(GZ * sZ / aZ) && Number.isFinite(pZ * aZ / sZ) || (aZ = 2.5, sZ = 3.75);
-       const yZ = sZ / aZ,
-         rZ = Math.max(1, Math.min(GZ, fZ / yZ));
-       return {
-         width: aZ,
-         height: sZ,
-         layoutWidth: Math.max(GZ, pZ / yZ),
-         layoutHeight: Math.max(pZ, GZ * yZ),
-         pixelWidth: Math.round(rZ),
-         pixelHeight: Math.round(Math.max(1, Math.min(fZ, rZ * yZ)))
+     function Qh() {
+       for (const [hh, [bh]] of Kh.entries()) {
+         const Bh = (0, Rh.c)(bh),
+           xh = (0, Rh.o)(Bh) || (0, Rh.o)((0, Rh.j)(bh)),
+           Vh = lh(hh);
+         if (Vh.look === Bh ? !xh : !(0, Rh.o)(Vh.look)) return Vh;
+         if (!xh) return {
+           index: hh,
+           look: Bh,
+           asTile: !0
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L174-L243` → after: `L94-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L94-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L94-L121) · [Before (L174-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L174-L243)

```diff
-     function uZ(ZZ, fZ, QZ, pZ, gZ, IZ) {
-       ZZ.setTransform(1, 0, 0, 1, 0, 0), ZZ.fillStyle = sZ.t.defaultNameTagBackground, ZZ.fillRect(0, 0, fZ, QZ), ZZ.scale(fZ / pZ.layoutWidth, QZ / pZ.layoutHeight), ZZ.translate((pZ.layoutWidth - GZ) / 2, 0),
-         function(ZZ, fZ, QZ, GZ) {
-           var pZ, gZ, IZ, CZ;
-           const {
-             top: KZ,
-             around: vZ,
-             showPlayerText: uZ,
-             localPlayerDbId: hZ
-           } = QZ, {
-             whiteUiText: oZ,
-             grayUiText: nZ,
-             yellowUiText: JZ
-           } = sZ.t;
-           ZZ.textBaseline = "middle";
-           const cZ = function(fZ, QZ, aZ, sZ, GZ, pZ) {
- ... (54 more removed lines; see GitHub link above)
+     function Lh() {
+       const [hh, bh] = (0, xh.useState)(null), Bh = (0, xh.useRef)((() => {})), Vh = (0, vh.l)("chat effect", (hh => {
+         const xh = "all" === (0, nh.i)("chatWarm") ? "all" : "present",
+           Vh = (0, vh.i)(Object.values(Oh.d), mh, {
+             lowPriority: !0
+           });
+         let kh = "drew",
+           Zh = null,
+           Hh = !1,
+           fh = !1,
+           Xh = !1,
+           wh = !1,
+           Ch = !1;
+         const Lh = () => {
+             var hh;
+             if (wh) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L245-L273` → after: `L123-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L123-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L123-L167) · [Before (L245-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L245-L273)

```diff
-           if (LZ)
-             for (const [aZ, sZ] of SZ.entries()) lZ(sZ, iZ[aZ], 208 + (aZ + .5) * TZ, aZ % 2 === 0);
-           else {
-             const ZZ = "error" === KZ.status,
-               fZ = ZZ ? "Couldn't load leaderboard" : "ready" === KZ.status ? "No scores yet" : "Loading leaderboard\u2026",
-               QZ = ZZ ? "Trying again shortly" : "ready" === KZ.status ? "Be the first on the board!" : "Fetching the top players",
-               aZ = (208 + RZ) / 2;
-             cZ(fZ, 512, aZ - 28, 40, ZZ ? sZ.t.redUiText : oZ, 960, "center"), cZ(QZ, 512, aZ + 27, 30, nZ, 960, "center")
-           }
-           const xZ = RZ + NZ * TZ / 2;
-           if (null === UZ) bZ(xZ);
-           else {
-             const fZ = null === XZ ? 0 : XZ.tied - 1,
-               QZ = `YOUR RANK #${rZ.format(UZ)}${null===XZ?"":` of ${rZ.format(XZ.total)}`}`;
-             ZZ.font = "bold 36px 'Jetbrains Mono', monospace";
-             const aZ = Math.max(20, Math.min(36, Math.floor(34560 / ZZ.measureText(QZ).width)));
- ... (13 more removed lines; see GitHub link above)
+             const bh = function() {
+               const hh = (0, Th.y)(oh.d.get("menuStack"));
+               return hh === Wh.o.CUSTOMISATION || hh === Wh.o.COSMETIC_SHOP || hh === Wh.o.SEASON_PASS
+             }() ? Qh() : void 0;
+             return void 0 === bh ? void 0 : {
+               line: bh,
+               why: "menu"
+             }
+           },
+           Ih = () => {
+             void 0 !== dh() ? (Xh = !0, hh.whenIdle((Bh => {
+               const xh = dh();
+               if (void 0 === xh) return Bh(), void ph();
+               const {
+                 line: Vh,
+                 why: kh
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L276-L283` → after: `L170-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L170-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L170-L194) · [Before (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L276-L283)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = [];
-       let aZ = !1;
-       return ZZ.forEach(((sZ, GZ) => {
-         if (null !== fZ && sZ.value === fZ.value) return void QZ.push(fZ.rank);
-         const pZ = GZ > 0 && sZ.value === ZZ[GZ - 1].value;
-         pZ || (aZ = 0 === GZ && 1 !== sZ.rank), QZ.push(pZ && !aZ ? QZ[GZ - 1] : sZ.rank)
-       })), QZ
+     function ph(hh) {
+       let {
+         index: bh,
+         asTile: Bh
+       } = hh;
+       const xh = Kh[bh];
+       if (void 0 === xh) return null;
+       const [, kh] = xh;
+       return (0, Vh.createPortal)((0, Xh.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, Xh.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, Xh.jsx)(kh, {
+             className: Bh ? void 0 : "ChatMessageBackground",
+             simple: !0
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L286` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L197) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L286)

```diff
-   42150: (ZZ, fZ, QZ) => {
+   42840: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L288-L289` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L199-L200) · [Before (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L288-L289)

```diff
-       e: () => cZ,
-       f: () => LZ,
+       c: () => fh,
+       g: () => Kh,
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L291` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L202-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L202-L205) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L291)

```diff
-       j: () => MZ
+       l: () => wh,
+       m: () => Wh,
+       o: () => mh,
+       p: () => Xh
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L293-L330` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L207-L215) · [Before (L293-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L293-L330)

```diff
-     var aZ = QZ(42155),
-       sZ = QZ(11254),
-       GZ = QZ(11350),
-       pZ = QZ(42160),
-       yZ = QZ(42165),
-       rZ = QZ(42171),
-       NZ = QZ(11680),
-       gZ = QZ(11813),
-       IZ = QZ(42178),
-       CZ = QZ(12048),
-       KZ = QZ(11091),
-       vZ = QZ(12317),
-       uZ = QZ(42183),
-       qZ = QZ(42186),
-       zZ = QZ(12345),
-       hZ = QZ(42195),
- ... (22 more removed lines; see GitHub link above)
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L332-L347` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L217-L220) · [Before (L332-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L332-L347)

```diff
-     function bZ(ZZ) {
-       return `team-${ZZ.iconName}`
-     }
-     const AZ = new Map;
-     for (const [XZ, dZ] of Object.entries(JZ)) {
-       const ZZ = bZ(dZ),
-         fZ = nZ.t[XZ];
-       fZ && AZ.set(fZ.toLowerCase(), {
-         icon: ZZ,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+     function Wh() {
+       var hh;
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L362` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L226-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L226-L238) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L362)

```diff
-       return "string" === typeof ZZ && WZ && null !== (fZ = AZ.get(ZZ.toLowerCase())) && void 0 !== fZ ? fZ : null
+       let {
+         show: Bh
+       } = hh;
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
+       return (0, Rh.useEffect)((() => {
+         var hh;
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
+         showing: Bh,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L366-L368` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L243-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L243-L244) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L366-L368)

```diff
-       return SZ.add(ZZ), () => {
-         SZ.delete(ZZ)
-       }
+       let bh = Hh.get(hh);
+       return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L385-L390` → after: `L248-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L248-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L248-L258) · [Before (L385-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L385-L390)

```diff
-       const [fZ, QZ, , , aZ] = ZZ.icon;
-       return {
-         width: fZ,
-         height: QZ,
-         path: "string" === typeof aZ ? aZ : aZ.join(" ")
-       }
+       let {
+         placement: bh = "bottom"
+       } = hh;
+       const Bh = (0, Rh.useRef)(null);
+       return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
+         ref: Bh,
+         id: `clientGameHud-${bh}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L397-L398` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L262) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L397-L398)

```diff
-       var fZ;
-       return null !== (fZ = rZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       return (0, Zh.g)(th(hh))
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L402-L403` → after: `L265-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L265-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L265-L271) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L402-L403)

```diff
-     function IZ(ZZ, fZ) {
-       return gZ.has(ZZ) && !fZ(ZZ)
+     function Kh(hh) {
+       let {
+         children: bh,
+         placement: Bh = "bottom"
+       } = hh;
+       const xh = Xh(Bh);
+       return xh ? (0, nh.createPortal)(bh, xh) : null
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L407-L412` → after: `L276-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L276-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L276-L285) · [Before (L407-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L407-L412)

```diff
-       return void 0 !== (0, pZ.i)("brands") && void 0 !== (0, pZ.i)("solid")
-     }
- 
-     function KZ(ZZ) {
-       const fZ = (0, pZ.h)(ZZ, (0, pZ.k)(ZZ));
-       return fZ ? yZ(fZ) : null
+       const hh = (0, Zh.g)(mh);
+       return (0, oh.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === hh ? void 0 : {
+           "--top-hud-floor": `${hh}px`
+         },
+         children: (0, oh.jsx)(fh, {
+           placement: "topCentre"
+         })
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L415` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L288) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L415)

```diff
-   42208: (ZZ, fZ, QZ) => {
+   42753: (hh, bh, Bh) => {
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L417-L418` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L290-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L290-L292) · [Before (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L417-L418)

```diff
-       d: () => gZ,
-       f: () => rZ,
+       b: () => dh,
+       c: () => Qh,
+       e: () => Lh,
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L420` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L294) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L420)

```diff
-       m: () => NZ
+       k: () => Yh
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L422-L425` → after: `L296-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L296-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L296-L315) · [Before (L422-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L422-L425)

```diff
-     var aZ = QZ(2648);
-     let sZ = null,
-       GZ = 0;
-     const pZ = new Set;
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(5606),
+       vh = Bh(429),
+       Zh = Bh(4869),
+       Rh = Bh(6946),
+       nh = Bh(23),
+       oh = Bh(2678),
+       Wh = Bh(34),
+       Th = Bh(2706),
+       Hh = Bh(19),
+       th = Bh(2607),
+       fh = Bh(1851),
+       Xh = Bh(13600),
+       Kh = Bh(2625),
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L428` → after: `L318-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L318-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L318-L346) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L428)

```diff
-       return sZ
+       const {
+         loadingOverlayVisible: hh,
+         menuStack: bh
+       } = (0, Hh.m)(["loadingOverlayVisible", "menuStack"]), Bh = (0, Rh.d)();
+       return hh || bh.length > 0 || Bh
+     }
+ 
+     function Yh(hh, bh, Bh) {
+       const Vh = (0, xh.useRef)(Bh);
+       Vh.current = Bh;
+       const kh = (0, xh.useRef)({
+         card: hh,
+         ms: 0
+       });
+       (0, xh.useEffect)((() => {
+         if (bh || null === hh) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L432` → after: `L396-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L396-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L396-L421) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L432)

```diff
-       return GZ
+       const hh = (0, fh.w)();
+       return (0, lh.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, lh.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), hh && (0, lh.jsx)(th.e, {
+           noaAction: "forward"
+         }), !hh && (0, lh.jsxs)(lh.Fragment, {
+           children: [(0, lh.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, lh.jsx)(th.e, {
+               noaAction: "forward"
+             })
+           }), (0, lh.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L436-L437` → after: `L425-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L425-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L425-L464) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L436-L437)

```diff
-       sZ = ZZ, GZ++, (0, aZ.d)();
-       for (const fZ of pZ) fZ()
+       let {
+         covered: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, mh.D)(), xh = (0, Zh.h)("useInventory");
+       return (0, lh.jsxs)("div", {
+         className: kh()("ControlsTutorialDiv", {
+           Covered: bh
+         }),
+         children: [(0, lh.jsx)(dh, {
+           header: Bh("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, lh.jsx)(dh, {
+           header: Bh("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+ ... (24 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L441` → after: `L468-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L468-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L468-L511) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L441)

```diff
-       pZ.add(ZZ)
+       let {
+         showingMovementControls: bh
+       } = hh;
+       const {
+         isTouchScreen: Bh
+       } = (0, Hh.m)(["isTouchScreen"]), Vh = (0, fh.w)(), kh = (0, Kh.e)("OpenShop"), [Oh, vh] = (0, xh.useState)(!1), Rh = `SeenShopControls|${(0,Th.j)("connectedGame",(hh=>hh.gameNameWithVariation))}`, th = () => (!(0, fh.i)() || null !== (0, Xh.e)("OpenShop")) && !Wh.e.getItem … [truncated]
+         vh(!1)
+       }), 7e3));
+       (0, xh.useEffect)((() => {
+         let hh;
+         const bh = nh.i.subscribe("showShopTutorial", (() => {
+           th() && (hh = mh())
+         }));
+         return () => {
+           clearTimeout(hh), nh.i.unsubscribe(bh)
+         }
+ ... (28 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L444` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L514) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L444)

```diff
-   42237: (ZZ, fZ, QZ) => {
+   42744: (hh, bh, Bh) => {
```

#### 35. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L446-L447` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L516) · [Before (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L446-L447)

```diff
-       d: () => pZ,
-       f: () => yZ
+       b: () => DK
```

#### 36. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L449-L451` → after: `L518-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L518-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L518-L527) · [Before (L449-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L449-L451)

```diff
-     var aZ = QZ(42244);
-     let sZ = null,
-       GZ = null;
+     Bh(42740);
+     var xh = Bh(2533),
+       Vh = Bh(1950),
+       kh = Bh(52),
+       Oh = Bh(1326),
+       vh = Bh.n(Oh),
+       Zh = Bh(42746),
+       Rh = Bh(1910),
+       nh = Bh(2601),
+       oh = Bh(1364);
```

#### 37. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L454-L456` → after: `L530-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L530-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L530-L565) · [Before (L454-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L454-L456)

```diff
-       return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
-         throw sZ = null, ZZ
-       })), sZ
+       const hh = 2e3,
+         [bh, Bh] = (0, kh.useState)(null),
+         [xh, Vh] = (0, kh.useState)(null),
+         Oh = (0, kh.useRef)(null);
+       (0, Rh.h)("showBottomMessage", (bh => {
+         let {
+           message: Bh,
+           timeoutLength: xh = hh,
+           type: kh,
+           raised: vh
+         } = bh;
+         Vh({
+           message: Bh,
+           type: kh,
+           raised: vh
+         }), clearTimeout(Oh.current), Oh.current = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L460-L502` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L573-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L573-L586) · [Before (L460-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L460-L502)

```diff
-       return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
-         let [fZ] = ZZ;
-         return fZ
-       }), (ZZ => {
-         throw GZ = null, ZZ
-       })), GZ
-     }
-   },
-   42205: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => ff,
-       e: () => rf,
-       i: () => xZ,
-       l: () => jZ,
-       o: () => sf,
-       p: () => BZ,
- ... (27 more removed lines; see GitHub link above)
+       let hh;
+       const bh = () => {
+           clearTimeout(hh), hh = setTimeout((() => {
+             Hh.gameBridge.latest("connectedGame").replay || (Th.i.OW("kickedForAfk"), Hh.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, th.navigatePreserveSearch)("/"))
+           }), 3e5)
+         },
+         Bh = () => {
+           clearTimeout(hh)
+         };
+       return window.addEventListener("focus", Bh), window.addEventListener("blur", bh), () => {
+         window.removeEventListener("blur", bh), window.removeEventListener("focus", Bh), clearTimeout(hh)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L504-L508` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L588-L593) · [Before (L504-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L504-L508)

```diff
-     const nZ = {
-         latin: oZ(zZ),
-         rest: oZ(hZ)
-       },
-       JZ = new RegExp(`[${nZ.rest.map((ZZ=>{let[fZ,QZ]=ZZ;return`\\u{${fZ.toString(16)}}-\\u{${QZ.toString(16)}}`})).join("")}]`, "u");
+     var Kh = Bh(42753),
+       mh = Bh(19),
+       wh = Bh(4869),
+       lh = Bh(34),
+       Ch = Bh(1467);
+     const ih = "SeenSurvivalTouchArm";
```

#### 40. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L510-L513` → after: `L595-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L595-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L595-L605) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L510-L513)

```diff
-     function cZ(ZZ) {
-       return fZ => {
-         console.warn(`[bloxd-wasm-client] the text font's ${ZZ} file did not load`, fZ)
-       }
+     function Yh() {
+       return (0, oh.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, oh.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L515-L555` → after: `L607-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L607-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L607-L650) · [Before (L515-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L515-L555)

```diff
-     const bZ = ["latin", "rest"];
-     const AZ = new Set,
-       WZ = new Set;
-     let SZ = !1;
-     var LZ = QZ(42237),
-       eZ = QZ(12758),
-       MZ = QZ(12136),
-       XZ = QZ(12332),
-       dZ = QZ(12458),
-       EZ = QZ(12596),
-       tZ = QZ(12607),
-       iZ = QZ(12630),
-       HZ = QZ(42136);
-     const PZ = {
-         youtube: eZ.h,
-         "person-military-pointing": MZ.f,
- ... (25 more removed lines; see GitHub link above)
+     const Qh = (0, kh.memo)((function() {
+       const {
+         t: hh
+       } = (0, Ch.D)(), bh = (0, Kh.i)(), [Bh, xh] = (0, kh.useState)((() => !lh.e.getItem(ih))), Vh = (0, kh.useRef)(0);
+       if ((0, kh.useEffect)((() => {
+           if (!Bh || bh) return;
+           lh.e.setItem(ih, !0);
+           const hh = performance.now(),
+             kh = setTimeout((() => {
+               xh(!1)
+             }), 9e3 - Vh.current);
+           return () => {
+             clearTimeout(kh), Vh.current += performance.now() - hh
+           }
+         }), [Bh, bh]), !Bh) return null;
+       const Oh = [
+ ... (28 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L558` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L653-L655) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L558)

```diff
-       return TZ
+       var hh;
+       const bh = null === (hh = document.querySelector(".JoystickZone")) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
+       return bh && bh.width > 0 ? bh : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
```

#### 43. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L560` → after: `L657-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L657-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L657-L781) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L560)

```diff
-     const lZ = new Set;
+     const Jh = (0, kh.memo)((function() {
+         const {
+           t: hh
+         } = (0, Ch.D)(), bh = (0, Kh.i)();
+         (0, Lh.b)();
+         const [Bh, xh] = (0, kh.useState)((() => lh.e.getItem(ih) ? null : "move")), Vh = (0, kh.useRef)({
+           step: Bh,
+           covered: bh
+         });
+         Vh.current = {
+           step: Bh,
+           covered: bh
+         };
+         const Oh = null !== Bh;
+         (0, kh.useEffect)((() => {
+           if (Oh) return (0, dh.e)()
+ ... (109 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L563-L565` → after: `L784-L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L784-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L784-L822) · [Before (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L563-L565)

```diff
-       return lZ.add(ZZ), () => {
-         lZ.delete(ZZ)
-       }
+       let {
+         goals: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Ch.D)(), {
+         steps: xh,
+         current: Vh
+       } = bh, kh = xh.filter((hh => hh.done)).length, Oh = xh[Vh];
+       return (0, oh.jsxs)("div", {
+         className: vh()("StarterGoalsCard", {
+           AllDone: void 0 === Oh
+         }),
+         children: [(0, oh.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, oh.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L567-L577` → after: `L824-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L824-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L824-L826) · [Before (L567-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L567-L577)

```diff
- 
-     function wZ() {
-       TZ++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (AZ.clear(), WZ.clear(), SZ = !1, RZ = "all") : "none" === RZ && (RZ = "notBoards");
-       for (const ZZ of lZ) ZZ()
-     }(0, CZ.j)((() => {
-       wZ(!1)
-     })), (0, rZ.o)((() => {
-       (function() {
-         const ZZ = kZ;
-         return kZ = !1, ZZ
-       })() && wZ(!1)
+     var gh = Bh(1835);
+     const Fh = (0, kh.memo)((function() {
+       return (0, Lh.b)(), (0, oh.jsx)(sh, {})
```

#### 46. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L579` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L828) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L579)

```diff
-     const jZ = new class {
+     class sh extends kh.Component {
```

#### 47. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L581-L601` → after: `L830-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L830-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L830-L833) · [Before (L581-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L581-L601)

```diff
-         this.loaded = ZZ, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(qZ, `url(${(0,uZ.g)()}) format("woff2")`, {
-             unicodeRange: zZ
-           }).load().then((ZZ => {
-             document.fonts.add(ZZ), this.land("latin")
-           }), cZ("Latin"));
-           const ZZ = new FontFace(qZ, `url(${(0,uZ.h)()}) format("woff2")`, {
-             unicodeRange: hZ,
-             display: "swap"
-           });
-           document.fonts.add(ZZ), ZZ.loaded.then((() => {
-             this.land("rest")
-           }), cZ("rest")), this.rest = ZZ, this.restWanted && ZZ.load()
- ... (5 more removed lines; see GitHub link above)
+         super(hh), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 48. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L603-L604` → after: `L835-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L835-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L835-L840) · [Before (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L603-L604)

```diff
-       drawsWithout(ZZ, fZ) {
-         return !this.landed.has(ZZ) && ("latin" === ZZ || JZ.test(fZ) || fZ.includes("\\u"))
+       componentDidMount() {
+         this.sub = Th.i.subscribe("TopRightHelper", (hh => {
+           this.showQueue.push(hh), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 49. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L606-L608` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L842-L843) · [Before (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L606-L608)

```diff
-       loadRest() {
-         var ZZ;
-         this.restWanted || (this.restWanted = !0, null === (ZZ = this.rest) || void 0 === ZZ || ZZ.load())
+       componentWillUnmount() {
+         Th.i.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
```

#### 50. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L610-L613` → after: `L845-L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L845-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L845-L857) · [Before (L610-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L610-L613)

```diff
-       async untilLoadedFor(ZZ) {
-         await this.load(), this.loadFor(ZZ), await document.fonts.load(`16px '${qZ}'`, ZZ).catch((fZ => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", ZZ, fZ)
-         }))
+       componentDidUpdate(hh, bh) {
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

#### 51. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L615-L616` → after: `L859-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L859-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L859-L897) · [Before (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L615-L616)

```diff
-       loadFor(ZZ) {
-         !this.restWanted && JZ.test(ZZ) && this.loadRest()
+       render() {
+         let hh, bh, Bh, xh, Vh, kh = !0;
+         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, hh = "slideIn") : "slideOut" === this.state.currState ? hh = "slideOut" : null === this.currMessage && (kh = !1), this.currMessage) {
+           const kh = this.currMessage.color || "rgb(102, 102, 102)";
+           bh = {
+             width: this.currMessage.width || "250px",
+             height: this.currMessage.height || "70px",
+             animation: "1s " + ("slideOut" === hh ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
+           }, Bh = {
+             backgroundColor: kh
+           }, xh = {
+             animation: "2s " + ("slideOut" === hh ? "CloseNotification" : "ExpandNotification")
+           }, Vh = {
+             fontSize: this.currMessage.fontSize || "16px",
+             animation: "2s " + ("slideOut" === hh ? "textDisappear" : "textAppear")
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L629-L639` → after: `L933-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L933-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L933-L950) · [Before (L629-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L629-L639)

```diff
-       if (ZZ === FZ) return;
-       const fZ = FZ;
-       FZ = ZZ,
-         function(ZZ) {
-           if (SZ) return !0;
-           const fZ = ZZ.flatMap((ZZ => null === ZZ ? [] : [(0, vZ.hc)(ZZ)]));
-           for (const QZ of WZ)
-             for (const ZZ of fZ)
-               if (QZ.includes(ZZ)) return !0;
-           return !1
-         }([fZ, ZZ]) && wZ()
+       let {
+         idx: bh,
+         draggedInfo: Bh,
+         specialItemInfo: xh,
+         craftFlyHoldbackInfo: Vh,
+         ...kh
+       } = hh;
+       const Oh = bh === rh ? xh : null;
+       return (0, oh.jsx)(bb, {
+         idx: bh,
+         draggedHeld: Mh(Bh, bh),
+         specialHeld: Mh(xh, bh),
+         craftHeld: Mh(Vh, bh),
+         specialName: null === Oh || void 0 === Oh ? void 0 : Oh.name,
+         specialAmount: null === Oh || void 0 === Oh ? void 0 : Oh.amount,
+         specialAttributes: null === Oh || void 0 === Oh ? void 0 : Oh.attributes,
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L643-L644` → after: `L1031-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1031-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1031-L1134) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L643-L644)

```diff
-       if ("none" === RZ || null === ZZ) return;
-       ZZ(DZ, "all" === RZ ? 0 : YZ, new Uint8Array(0)) && (RZ = "none")
+       var bh, Bh, xh, Vh;
+       let {
+         slotIdx: Oh
+       } = hh;
+       const Zh = (0, Ph.j)("hotbar", (hh => {
+           var bh;
+           return null !== (bh = hh.items[Oh]) && void 0 !== bh ? bh : null
+         })),
+         Wh = (0, Ph.j)("hotbar", (hh => hh.ammo)),
+         Th = (0, wh.e)("maxAuraLevel"),
+         Hh = (0, jh.d)(),
+         th = (0, qh.c)(),
+         fh = (0, kh.useMemo)((() => {
+           if (Zh) {
+             var hh, bh, Bh, xh;
+             const vh = Zh.displayName,
+ ... (88 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L646-L647` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1136) · [Before (L646-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L646-L647)

```diff
-     const Qf = new Map,
-       af = new Map;
+     let kb = 0;
```

#### 55. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L650-L654` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1139) · [Before (L650-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L650-L654)

```diff
-       af.clear();
-       for (const [ZZ, {
-           image: fZ
-         }] of Qf) null !== fZ && af.set(ZZ, fZ);
-       Qf.clear(), wZ(!1)
+       return kb += 1, kb
```

#### 56. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L657-L693` → after: `L1142-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1142-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1142-L1148) · [Before (L657-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L657-L693)

```diff
-     function Gf(ZZ, fZ, QZ) {
-       var aZ;
-       const sZ = QZ ? `${ZZ}#${QZ.join(",")}` : ZZ,
-         GZ = Qf.get(sZ);
-       if (GZ) return GZ.image;
-       const pZ = {
-         image: null !== (aZ = af.get(sZ)) && void 0 !== aZ ? aZ : null
-       };
-       return Qf.set(sZ, pZ), fZ().then((async ZZ => {
-         if (null === ZZ) return null;
-         const fZ = new Image;
-         fZ.crossOrigin = "anonymous", fZ.src = ZZ, await fZ.decode();
-         const aZ = await createImageBitmap(fZ);
-         if (!QZ) return aZ;
-         try {
-           return function(ZZ, fZ) {
- ... (21 more removed lines; see GitHub link above)
+     function vb(hh, bh) {
+       let Bh = 0;
+       for (const xh of hh) "ingredient" !== xh.kind && xh.LZ === bh && (Bh += xh.amount);
+       return Bh > 0 ? {
+         idx: bh,
+         amount: Bh
+       } : null
```

#### 57. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L697-L758` → after: `L1152-L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1152-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1152-L1199) · [Before (L697-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L697-L758)

```diff
-       return pf.has(ZZ) ? Gf(`icon:${ZZ}`, (async () => {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = (0, KZ.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : (await (0, LZ.d)()).ingameIconUrl(ZZ)
-       })) : null
-     }
-     let gf = "unasked";
-     const If = {
-       get canSeeRealPlayerNames() {
-         return gZ.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return gZ.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return FZ
-       },
- ... (46 more removed lines; see GitHub link above)
+       var bh, Bh;
+       let {
+         anim: xh,
+         onComplete: Vh
+       } = hh;
+       const Oh = null !== (bh = xh.delayMs) && void 0 !== bh ? bh : 0,
+         Zh = null !== (Bh = xh.durationMs) && void 0 !== Bh ? Bh : 350,
+         [Rh, nh] = (0, kh.useState)(xh.from),
+         [Wh, Th] = (0, kh.useState)(0 === Oh),
+         [Hh, th] = (0, kh.useState)(!1),
+         fh = (0, kh.useRef)(!1);
+       return (0, kh.useEffect)((() => {
+         let hh, bh;
+         const Bh = () => {
+             fh.current = !0, Th(!0), hh = requestAnimationFrame((() => {
+               bh = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L760-L763` → after: `L1201-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1201-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1201-L1241) · [Before (L760-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L760-L763)

```diff
-   },
-   42213: (ZZ, fZ, QZ) => {
-     function aZ() {
-       return QZ(42221)
+     var Rb = Bh(1334),
+       nb = Bh(1342),
+       ob = Bh(419),
+       Wb = Bh(8262),
+       Tb = Bh(8254),
+       Hb = Bh(5002),
+       tb = Bh(6915),
+       fb = Bh(8231),
+       Xb = Bh(8199),
+       Kb = Bh(8246);
+     var mb = Bh(8208),
+       wb = Bh(1384);
+     const lb = "--touch-hotbar-moved-keys-reach";
+ 
+     function Cb(hh) {
+       var bh, Bh, xh;
+ ... (25 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L767` → after: `L1269-L1270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1269-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1269-L1270) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L767)

```diff
-       return QZ(42230)
+       var hh, bh;
+       return null !== (hh = null === (bh = Nb) || void 0 === bh ? void 0 : bh.state) && void 0 !== hh ? hh : null
```

#### 60. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L771-L787` → after: `L1274-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1274-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1274-L1286) · [Before (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L771-L787)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
-     }
-     QZ.d(fZ, {
-       c: () => GZ,
-       g: () => aZ,
-       h: () => sZ
-     })
-   },
-   42120: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (1 more removed lines; see GitHub link above)
+       const bh = function(hh) {
+           return ab.flatMap((bh => {
+             if ("draggedInfo" !== bh && "specialItemInfo" !== bh) return [hh[bh]];
+             const Bh = hh[bh];
+             return [Bh, ...Sb.map((hh => null === Bh || void 0 === Bh ? void 0 : Bh[hh]))]
+           }))
+         }(hh),
+         Bh = null === Nb || (xh = Nb.key, Vh = bh, !xh.every(((hh, bh) => Object.is(hh, Vh[bh]))));
+       var xh, Vh;
+       Nb = {
+         state: hh,
+         key: bh
+       }, Bh && Th.i.OW("inventoryDraggedItemUpdated", hh)
```

#### 61. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L802-L803` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1289-L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1289-L1290) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L802-L803)

```diff
-     function rZ(ZZ) {
-       return Array.from(ZZ).length
+     function sb() {
+       Nb = null
```

#### 62. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L807-L840` → after: `L1578-L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1578-L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1578-L1581) · [Before (L807-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L807-L840)

```diff
-       const fZ = [""];
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aZ = "";
-       const sZ = () => {
-         fZ.push(""), QZ = 0, aZ = ""
-       };
-       for (const GZ of ZZ.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(GZ)) sZ();
-         else if (/^\s+$/.test(GZ)) aZ += GZ;
-       else if (GZ.length > 0) {
-         const ZZ = Array.from(GZ);
-         QZ > 0 && QZ + aZ.length + ZZ.length > yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ += aZ.length, aZ = "";
-         for (const aZ of ZZ) QZ >= yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ++
-       }
-       return fZ[fZ.length - 1] += aZ, fZ
-     }
- ... (18 more removed lines; see GitHub link above)
+       let {
+         player: bh
+       } = hh;
+       return bh.some((hh => null !== hh && eh.mc.includes(hh.name)))
```

#### 63. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L844` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1585) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L844)

```diff
-       return "object" === typeof ZZ && null !== ZZ
+       hh.creative || lh.e.getItem("LogInInventoryRedDotTutorialComplete") || (Db(hh) ? (Th.i.OW("RedDotOpenInventoryIcon", !0), Th.i.OW("TouchTutorialOpenInventoryIcon", !0)) : (Th.i.OW("RedDotOpenInventoryIcon", !1), Th.i.OW("TouchTutorialOpenInventoryIcon", !1)))
```

#### 64. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L847-L849` → after: `L1588-L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1588-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1588-L1589) · [Before (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L847-L849)

```diff
-     function oZ(ZZ, fZ) {
-       const QZ = "number" === typeof ZZ ? ZZ : "string" === typeof ZZ ? Number(ZZ.replace("px", "")) : NaN;
-       return Number.isFinite(QZ) && QZ > 0 ? QZ : fZ
+     function eb() {
+       (0, Yb.i)(), Rb.f.toggleDialog("inventory")
```

#### 65. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L853` → after: `L1631-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1631-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1631-L1651) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L853)

```diff
-       return hZ(ZZ) ? ZZ : void 0
+       const [bh, Bh, xh] = function(hh) {
+         const bh = parseInt(hh.substring(1), 16),
+           Bh = (bh >> 16) / 255,
+           xh = (bh >> 8 & 255) / 255,
+           Vh = (255 & bh) / 255,
+           kh = Math.max(Bh, xh, Vh),
+           Oh = Math.min(Bh, xh, Vh),
+           vh = (kh + Oh) / 2,
+           Zh = kh - Oh;
+         if (0 === Zh) return [0, 0, vh];
+         const Rh = Zh / (1 - Math.abs(2 * vh - 1));
+         let nh;
+         nh = kh === Bh ? (xh - Vh) / Zh % 6 : kh === xh ? (Vh - Bh) / Zh + 2 : (Bh - xh) / Zh + 4;
+         return [(60 * nh + 360) % 360, Rh, vh]
+       }(hh), Vh = 0 === Bh ? 0 : Math.min(.6, Bh + .03), kh = xh > .5 ? -1 : 1, Oh = Ab(xh + .09 * kh);
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L857-L858` → after: `L1655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1655) · [Before (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L857-L858)

```diff
-       const fZ = "number" === typeof ZZ ? gZ.w[ZZ] : ZZ;
-       return "string" === typeof fZ && Object.hasOwn(gZ.i, fZ) ? gZ.i[fZ] : void 0
+       return Math.min(1, Math.max(0, hh))
```

#### 67. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L861-L862` → after: `L1658-L1665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1658-L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1658-L1665) · [Before (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L861-L862)

```diff
-     function cZ(ZZ, fZ) {
-       return "string" === typeof ZZ ? ZZ : hZ(ZZ) ? "string" === typeof ZZ.translationKey ? fZ.translate(ZZ.translationKey, ZZ.params).map((ZZ => "string" === typeof ZZ ? ZZ : ZZ.icon)).join("") : "string" === typeof ZZ.entityName ? fZ.shownPlayerName(ZZ.entityName) : "" : void 0 … [truncated]
+     function Mb(hh, bh, Bh) {
+       const xh = (1 - Math.abs(2 * Bh - 1)) * bh,
+         Vh = xh * (1 - Math.abs(hh / 60 % 2 - 1)),
+         kh = Bh - xh / 2;
+       let Oh;
+       return Oh = hh < 60 ? [xh, Vh, 0] : hh < 120 ? [Vh, xh, 0] : hh < 180 ? [0, xh, Vh] : hh < 240 ? [0, Vh, xh] : hh < 300 ? [Vh, 0, xh] : [xh, 0, Vh], "#" + Oh.map((hh => function(hh) {
+         return Math.round(255 * hh).toString(16).padStart(2, "0")
+       }(hh + kh))).join("")
```

#### 68. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L865-L925` → after: `L1671-L1687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1671-L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1671-L1687) · [Before (L865-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L865-L925)

```diff
-     function bZ(ZZ, fZ, QZ, aZ) {
-       if (!Array.isArray(ZZ)) return [];
-       const sZ = [];
-       for (const gZ of ZZ) {
-         var GZ, pZ, yZ, rZ, NZ;
-         if (hZ(gZ) && "chatTag" in gZ) {
-           sZ.push({
-             kind: "rank",
-             rank: gZ
-           });
-           continue
-         }
-         if (hZ(gZ) && "icon" in gZ && !("mainRGB" in gZ)) {
-           const ZZ = nZ(gZ.style);
-           sZ.push({
-             kind: "icon",
- ... (45 more removed lines; see GitHub link above)
+     function bB() {
+       (0, kh.useEffect)((() => function(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Bh = null,
+           xh = -1 / 0,
+           Vh = null;
+         const kh = () => {
+           Vh = null;
+           const kh = (0, ub.g)((0, hB.d)());
+           kh !== Bh && (Bh = kh, xh = bh(), hh(kh))
+         };
+         kh();
+         const Oh = (0, hB.i)((() => {
+           null === Vh && (Vh = setTimeout(kh, Math.max(0, xh + 500 - bh())))
+         }));
+         return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L927-L933` → after: `L1689-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1689-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1689-L1692) · [Before (L927-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L927-L933)

```diff
-         sZ.push({
-           kind: "text",
-           text: cZ(ZZ, QZ),
-           size: vZ,
-           colour: qZ,
-           face: zZ,
-           opacity: JZ
+       }((hh => {
+         Hh.gameBridge.send("setServerCookie", {
+           key: Eb.e,
+           value: hh
```

#### 70. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L935-L940` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1694) · [Before (L935-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L935-L940)

```diff
-       }
-       return sZ
-     }
- 
-     function AZ(ZZ) {
-       return void 0 !== ZZ && "rank" !== ZZ.kind
+       }))), [])
```

#### 71. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L944-L950` → after: `L1711-L1713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1711-L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1711-L1713) · [Before (L944-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L944-L950)

```diff
-       const QZ = AZ(ZZ),
-         aZ = AZ(fZ);
-       return void 0 === ZZ && !aZ || !QZ && void 0 === fZ ? 0 : QZ !== aZ ? .5 * uZ.HORIZONTAL_PADDING : 0
-     }
- 
-     function SZ(ZZ) {
-       return "bar" === ZZ.kind ? ZZ.height : "rank" === ZZ.kind ? uZ.DEFAULT_FONT_SIZE : ZZ.size
+       for (let Bh = 0; Bh < hh.length; Bh++)
+         if (hh[Bh].identifier === bh) return hh[Bh];
+       return null
```

#### 72. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L953-L957` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1716-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1716-L1717) · [Before (L953-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L953-L957)

```diff
-     function LZ(ZZ, fZ, QZ) {
-       return "icon" === ZZ.kind ? ZZ.size : "bar" === ZZ.kind ? ZZ.width : "rank" === ZZ.kind ? ZZ.rank.icon === gZ.j ? KZ.b + uZ.HORIZONTAL_PADDING : function(ZZ, fZ) {
-         const QZ = fZ.rankIcon(ZZ.rank.icon);
-         return QZ ? qZ * (QZ.width / QZ.height) : qZ
-       }(ZZ, QZ) + uZ.HORIZONTAL_PADDING : (QZ.glyphsShown(ZZ.text), fZ.font = zZ(ZZ), fZ.measureText(ZZ.text).width)
+     function fB(hh, bh) {
+       return null !== tB(hh, bh)
```

#### 73. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L959-L972` → after: `L1719-L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1719-L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1719-L1753) · [Before (L959-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L959-L972)

```diff
- 
-     function eZ(ZZ, fZ, QZ) {
-       if (0 === ZZ.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let aZ = 0;
-       for (const pZ of ZZ) aZ = Math.max(aZ, SZ(pZ));
-       const sZ = [];
-       let GZ = WZ(void 0, ZZ[0]);
-       for (let pZ = 0; pZ < ZZ.length; pZ++) {
-         const aZ = GZ;
-         GZ += LZ(ZZ[pZ], fZ, QZ), GZ += WZ(ZZ[pZ], ZZ[pZ + 1]), sZ.push({
+     var XB = Bh(7420),
+       KB = Bh(1561);
+     const mB = ["touchstart", "touchend", "touchcancel"];
+     const wB = new class {
+       constructor() {
+         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = hh => {
+           this.touchesDown = hh.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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

#### 74. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L974-L975` → after: `L1755-L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1755-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1755-L1764) · [Before (L974-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L974-L975)

```diff
-           width: GZ - aZ
-         })
+           y: bh,
+           viewportTop: Bh,
+           viewportLeft: xh
+         } = this.saved, Vh = window.visualViewport;
+         if (window.scrollX === hh && window.scrollY === bh && Vh.offsetTop === Bh && Vh.offsetLeft === xh || window.scrollTo(hh, bh), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const hh of mB) window.removeEventListener(hh, this.countTouches, {
+             capture: !0
+           })
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L977-L980` → after: `L1766-L1921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1766-L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1766-L1921) · [Before (L977-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L977-L980)

```diff
-       return {
-         width: GZ,
-         height: aZ + uZ.VERTICAL_PADDING,
-         sizes: sZ
+     };
+     XB.d.onRelease((() => {
+       wB.keyboardSettled()
+     }));
+     var lB = Bh(13517),
+       CB = Bh(13511),
+       iB = Bh(1114);
+ 
+     function YB() {
+       const {
+         t: hh
+       } = (0, Ch.D)(), [bh, Bh] = (0, kh.useState)(!1), [xh, Vh] = (0, kh.useState)(0), [Oh, Zh] = (0, kh.useState)(null), Rh = (0, kh.useRef)(null), nh = (0, kh.useRef)(null), Wh = (0, lB.q)(), Th = (0, lB.p)();
+       (0, kh.useEffect)((() => {
+         if (!bh) return;
+         const hh = hh => {
+           var bh;
+ ... (140 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L984-L989` → after: `L1928-L1935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1928-L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1928-L1935) · [Before (L984-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L984-L989)

```diff
-     function MZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       fZ += WZ(void 0, ZZ[0]);
-       for (let yZ = 0; yZ < ZZ.length; yZ++) {
-         const rZ = XZ(ZZ[yZ], fZ, QZ, aZ, sZ, GZ, pZ);
-         fZ += 0 === rZ ? 0 : rZ + WZ(ZZ[yZ], ZZ[yZ + 1])
-       }
+     function FB() {
+       var hh, bh;
+       (0, nB.e)();
+       const Bh = null !== (hh = null === (bh = (0, Pb.g)()) || void 0 === bh ? void 0 : bh.getBoundButton("keyboardChannel")) && void 0 !== hh ? hh : null;
+       return Bh ? (0, oh.jsx)(RB.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: Bh
+       }) : null
```

#### 77. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L992` → after: `L1938-L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1938-L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1938-L1952) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L992)

```diff
-     function XZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
+     function sB() {
+       const {
+         t: hh
+       } = (0, Ch.D)(), {
+         isTouchScreen: bh,
+         isChatFoldedByPostMatch: Bh,
+         isUiHiddenByPostMatch: xh,
+         isUiHiddenByCamera: Vh
+       } = (0, mh.m)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), Oh = (0, aB.e)("experimentalNewHud"), Zh = Oh && bh && !xh && !Bh, Wh = (0, Jb.b)(), Th = bh && Wh, th = (0, Ah.w)(), [Xh, Kh] = (0, kh.useState)(!1), wh = (0, kh.use … [truncated]
+         lh.current = hh, Kh(hh)
+       }, Yh = (0, kh.useRef)(null), Qh = (0, IB.d)(Yh), {
+         messages: Lh,
+         reportedPlayers: dh,
+         channel: Ih
+       } = (0, oB.n)(), Jh = (0, kh.useRef)(0), Sh = (0, kh.useRef)(""), ah = (0, kh.useRef)(null);
```

#### 78. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L994-L1005` → after: `L1954-L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1954-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1954-L1978) · [Before (L994-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L994-L1005)

```diff
-       if ("icon" === ZZ.kind) {
-         var NZ;
-         const aZ = QZ + uZ.VERTICAL_PADDING / 2,
-           yZ = null !== (NZ = ZZ.opacity) && void 0 !== NZ ? NZ : 1,
-           rZ = (0, vZ.c)(ZZ.icon);
-         var IZ;
-         if (rZ) return iZ(rZ, fZ, aZ, ZZ.size, null !== (IZ = ZZ.colour) && void 0 !== IZ ? IZ : "white", yZ, sZ), ZZ.size;
-         if ((0, vZ.j)(ZZ.icon, GZ.isItemName)) {
-           const QZ = GZ.rankIcon(ZZ.icon);
-           var hZ;
-           if (QZ) iZ(QZ, fZ, aZ, ZZ.size, null !== (hZ = ZZ.colour) && void 0 !== hZ ? hZ : "white", yZ, sZ);
-           return ZZ.size
+       Nh = ah, (0, kh.useEffect)((() => {
+         if (!(0, kB.isIOS)()) return;
+         const hh = Nh.current;
+         let bh = null;
+         const Bh = Bh => {
+             const xh = Bh.changedTouches[0];
+             bh = "none" === getComputedStyle(hh).pointerEvents ? {
+               id: xh.identifier,
+               y: xh.clientY
+             } : null
+           },
+           xh = Bh => {
+             const xh = bh,
+               Vh = xh && tB(Bh.changedTouches, xh.id);
+             Vh && (Bh.preventDefault(), hh.scrollBy({
+               top: xh.y - Vh.clientY,
+ ... (9 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1007-L1014` → after: `L1980-L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1980-L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1980-L1986) · [Before (L1007-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1007-L1014)

```diff
-         const gZ = GZ.iconImage(ZZ.icon);
-         return gZ && pZ.push({
-           image: gZ,
-           x: fZ,
-           y: aZ,
-           size: ZZ.size,
-           opacity: yZ
-         }), ZZ.size
+       }), [Nh]);
+       const [Fh, sh] = (0, kh.useState)(!1), [qh, zh] = (0, kh.useState)(!1), ch = (0, kh.useRef)(Fh), Dh = (0, kh.useRef)(null), jh = (0, kh.useRef)(!1), Gh = (0, kh.useRef)(null), yh = (0, kh.useRef)(null), Ph = (0, kh.useRef)(null), rh = (0, kh.useRef)(null), Uh = (0, kh.useRe … [truncated]
+       Uh.current = bb;
+       const Mh = (0, fh.m)();
+ 
+       function Eh() {
+         ih(!0), rh.current.style.display = "flex", (0, kB.isIOS)() && Ph.current.focus()
```

#### 80. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1016-L1039` → after: `L1988-L1990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1988-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1988-L1990) · [Before (L1016-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1016-L1039)

```diff
-       if ("bar" === ZZ.kind) return (0, CZ.m)(sZ, ZZ.bar, {
-         x: fZ,
-         y: QZ + (aZ - ZZ.height) / 2,
-         width: ZZ.width,
-         height: ZZ.height
-       }), ZZ.width;
-       if ("rank" === ZZ.kind) {
-         const pZ = null !== yZ && void 0 !== yZ ? yZ : LZ(ZZ, sZ, GZ);
-         return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-           var yZ, rZ;
-           const {
-             rank: NZ
-           } = ZZ;
-           if (NZ.icon === gZ.j) return void(0, KZ.g)(GZ, fZ, QZ, aZ, sZ, ((ZZ, fZ, QZ, aZ, sZ, pZ) => {
-             HZ(GZ, ZZ, fZ, QZ, aZ, sZ, pZ)
-           }));
- ... (8 more removed lines; see GitHub link above)
+ 
+       function uh() {
+         wh.current = !1, ih(!1), Ph.current.blur()
```

#### 81. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1041-L1045` → after: `L1992-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1992-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L1992-L2014) · [Before (L1041-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1041-L1045)

```diff
-       if (0 === ZZ.text.length) return 0;
-       const oZ = zZ(ZZ);
-       sZ.font = oZ;
-       const nZ = null !== yZ && void 0 !== yZ ? yZ : sZ.measureText(ZZ.text).width;
-       return (0, CZ.u)(sZ, null !== (rZ = ZZ.opacity) && void 0 !== rZ ? rZ : 1, (() => {
+ 
+       function hb(hh) {
+         ch.current = hh, sh(hh)
+       }
+ 
+       function bb() {
+         const hh = Ph.current.value;
+         Ph.current.value = "", Bb(hh)
+       }
+ 
+       function Bb(hh) {
+         (0, oB.m)(hh), (0, QB.g)(), Jh.current = 0, hb(!1)
+       }
+ 
+       function xb(hh, bh) {
+         0 === Jh.current && (Sh.current = Ph.current.value);
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1047-L1054` → after: `L2016-L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2016-L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2016-L2239) · [Before (L1047-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1047-L1054)

```diff
-         ! function(ZZ, fZ, QZ, aZ, sZ, GZ) {
-           const pZ = uZ.TEXT_SHADOW_WIDTH;
-           GZ.font = aZ, GZ.fillStyle = "black";
-           for (const yZ of [-1, 1])
-             for (const aZ of [-1, 1]) GZ.fillText(ZZ, fZ + pZ * yZ, QZ + pZ * aZ);
-           GZ.fillStyle = sZ, GZ.fillText(ZZ, fZ, QZ)
-         }(ZZ.text, fZ, dZ(QZ, aZ), oZ, null !== (GZ = ZZ.colour) && void 0 !== GZ ? GZ : "white", sZ)
-       })), nZ
+         let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         null === (hh = Gh.current) || void 0 === hh || hh.scroll(bh)
+       }
+       return (0, VB.b)(!0, Xh, "ChatComponent", !0), (0, dB.b)("ChatOpen", Xh), (0, kh.useEffect)((() => ((0, QB.t)(Xh), () => {
+           (0, QB.t)(!1)
+         })), [Xh]), (0, LB.l)(), (0, Rh.h)("appManagerUpdated|menuStack", (() => {
+           (0, vB.u)() && ih(!1)
+         })), (0, kh.useEffect)((() => {
+           Ph.current.addEventListener("blur", (hh => {
+             if (null === Ph.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((hh => hh.classList.contains("ChatInputChannel") || hh.classList.contains("ChatMsgSelectWrapper"))) || ((0, kB.isMobile)() && wh.current && "" !== Ph.current.value && Uh.current(), ih(!1))
+           }));
+           const hh = hh => {
+             Yh.current.contains(hh.target) || (0, ZB.k)(hh.target) || ih(!1)
+           };
+           document.addEventListener("touchstart", hh, {
+ ... (208 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1057-L1058` → after: `L2249-L2262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2249-L2262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2249-L2262) · [Before (L1057-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1057-L1058)

```diff
-     function dZ(ZZ, fZ) {
-       return ZZ + fZ - uZ.VERTICAL_PADDING + 5
+     function yB(hh, bh, Bh, xh) {
+       hh.style.display = "";
+       const Vh = hh.offsetWidth,
+         kh = hh.offsetHeight,
+         Oh = Math.min(Math.max((bh.left + bh.right) / 2 - Vh / 2, 8), window.innerWidth - 8 - Vh);
+       let vh = bh.top - Bh - kh;
+       const Zh = [...xh].sort(((hh, bh) => bh.top - hh.top));
+       for (const Rh of Zh) Oh < Rh.right && Oh + Vh > Rh.left && vh < Rh.bottom && vh + kh > Rh.top && (vh = Rh.top - 8 - kh);
+       return vh < 8 ? (hh.style.display = "none", null) : (hh.style.transform = `translate(${Oh-bh.left}px, ${vh-bh.top}px)`, {
+         left: Oh,
+         top: vh,
+         right: Oh + Vh,
+         bottom: vh + kh
+       })
```

#### 84. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1061-L1064` → after: `L2265-L2270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2265-L2270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2265-L2270) · [Before (L1061-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1061-L1064)

```diff
-     function EZ(ZZ, fZ, QZ, aZ) {
-       const sZ = dZ(fZ, QZ);
-       let GZ = fZ + QZ;
-       for (const pZ of ZZ) "text" === pZ.kind && pZ.text.length > 0 && (aZ.font = zZ(pZ), GZ = Math.max(GZ, sZ + Math.ceil(aZ.measureText(pZ.text).actualBoundingBoxDescent) + uZ.TEXT_SHADOW_WIDTH + 1));
+     function PB(hh) {
+       const bh = [];
+       for (const Bh of document.querySelectorAll(hh)) {
+         const hh = Bh.getBoundingClientRect();
+         hh.width > 0 && "visible" === getComputedStyle(Bh).visibility && bh.push(hh)
+       }
```

#### 85. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1069-L1078` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2275) · [Before (L1069-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1069-L1078)

```diff
-       for (const {
-           image: QZ,
-           x: aZ,
-           y: sZ,
-           size: GZ,
-           opacity: pZ
-         }
-         of ZZ) fZ.imageSmoothingEnabled = !1, (0, CZ.u)(fZ, pZ, (() => {
-         fZ.drawImage(QZ, aZ, sZ, GZ, GZ)
-       }))
+       return hh.clientX >= bh.left - 8 && hh.clientX <= bh.right + 8 && hh.clientY >= bh.top - 8 && hh.clientY <= bh.bottom + 8
```

#### 86. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1080-L1085` → after: `L2277-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2277-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2277-L2336) · [Before (L1080-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1080-L1085)

```diff
- 
-     function iZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = aZ / Math.max(ZZ.width, ZZ.height);
-       (0, CZ.u)(pZ, GZ, (() => {
-         HZ(pZ, new Path2D(ZZ.path), fZ + (aZ - ZZ.width * yZ) / 2, QZ + (aZ - ZZ.height * yZ) / 2, yZ, sZ, "black")
-       }))
+     var UB = Bh(13667);
+     const AB = 1e3;
+     class MB {
+       constructor(hh) {
+         this.deps = hh, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(hh) {
+         hh && "armed" === this.phase ? this.setPhase("ready") : hh || "ready" !== this.phase || this.setPhase("armed")
+       }
+       lift() {
+ ... (44 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1088-L1092` → after: `L2340-L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2340-L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2340-L2349) · [Before (L1088-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1088-L1092)

```diff
-     function HZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = uZ.TEXT_SHADOW_WIDTH;
-       for (const rZ of [-1, 1])
-         for (const GZ of [-1, 1]) PZ(ZZ, fZ, QZ + yZ * rZ, aZ + yZ * GZ, sZ, pZ);
-       PZ(ZZ, fZ, QZ, aZ, sZ, GZ)
+     function Bx(hh) {
+       return hh.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
```

#### 88. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1095-L1096` → after: `L2373-L2416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2373-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2373-L2416) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1095-L1096)

```diff
-     function PZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       ZZ.save(), ZZ.translate(QZ, aZ), ZZ.scale(sZ, sZ), ZZ.fillStyle = GZ, ZZ.fill(fZ), ZZ.restore()
+     function kx(hh, bh) {
+       const Bh = (0, kh.useRef)(bh);
+       Bh.current = bh;
+       const xh = (0, kh.useRef)(hh);
+       xh.current = hh, (0, kh.useEffect)((() => {
+         if (!hh) return;
+         const bh = hh => {
+             Bh.current(hh)
+           },
+           xh = () => {
+             "hidden" === document.visibilityState && bh({
+               cause: "hidden"
+             })
+           },
+           Vh = () => {
+             bh({
+ ... (28 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1099-L1180` → after: `L2419-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2419-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2419-L2444) · [Before (L1099-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1099-L1180)

```diff
-     function UZ(ZZ, fZ, QZ) {
-       const aZ = "object" === typeof ZZ && null !== ZZ ? ZZ : {},
-         sZ = function(ZZ, fZ, QZ) {
-           if (!Array.isArray(ZZ) || 0 === ZZ.length) return [];
-           const aZ = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const GZ of bZ(ZZ, uZ.DEFAULT_FONT_SIZE, QZ)) {
-             if ("text" !== GZ.kind) {
-               aZ[aZ.length - 1].items.push({
-                 content: GZ,
-                 chars: 1,
-                 size: {
- ... (66 more removed lines; see GitHub link above)
+     function Ox(hh, bh) {
+       const Bh = (0, kh.useRef)(null),
+         xh = (0, kh.useRef)(bh);
+       return xh.current = bh, (0, kh.useEffect)((() => {
+         if (!hh) return;
+         const {
+           create: bh,
+           elementRef: Vh,
+           ringRef: kh,
+           classPrefix: Oh
+         } = xh.current, vh = {
+           charging: `${Oh}Charging`,
+           armed: `${Oh}Armed`,
+           ready: `${Oh}Ready`,
+           locked: `${Oh}Locked`
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1183` → after: `L2451-L2453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2451-L2453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2451-L2453) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1183)

```diff
-           tZ(aZ, ZZ)
+         });
+         return Bh.current = Rh, () => {
+           Rh.cancel(), Bh.current = null
```

#### 91. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1187-L1196` → after: `L2504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2504) · [Before (L1187-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1187-L1196)

```diff
-     const kZ = [{
-       healthFraction: .25,
-       colour: "#ff0000"
-     }, {
-       healthFraction: .5,
-       colour: "#ffaa00"
-     }, {
-       healthFraction: 1,
-       colour: "#00ff00"
-     }];
+     var nx = Bh(4997);
```

#### 92. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1198-L1203` → after: `L2506-L2539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2506-L2539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2506-L2539) · [Before (L1198-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1198-L1203)

```diff
-     function VZ(ZZ, fZ) {
-       const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.foregroundColour;
-       if ("string" === typeof QZ) return QZ;
-       const aZ = [...Array.isArray(QZ) && QZ.length > 0 ? QZ : kZ].sort(((ZZ, fZ) => ZZ.healthFraction - fZ.healthFraction)),
-         sZ = aZ.find((ZZ => fZ <= ZZ.healthFraction));
-       return (null !== sZ && void 0 !== sZ ? sZ : aZ[aZ.length - 1]).colour
+     function ox(hh, bh, Bh) {
+       const xh = function(hh, bh, Bh) {
+         const xh = Bh.map((Bh => ({
+             left: Math.max(0, Bh.left),
+             top: Math.max(0, Bh.top),
+             right: Math.min(hh, Bh.right),
+             bottom: Math.min(bh, Bh.bottom)
+           }))).filter((hh => hh.right > hh.left && hh.bottom > hh.top)),
+           Vh = [...new Set([0, bh, ...xh.flatMap((hh => [hh.top, hh.bottom]))])].sort(((hh, bh) => hh - bh)),
+           kh = [];
+         for (let Oh = 0; Oh < Vh.length - 1; Oh++) {
+           const bh = Vh[Oh],
+             Bh = Vh[Oh + 1],
+             vh = xh.filter((hh => hh.top <= bh && hh.bottom >= Bh)).map((hh => [hh.left, hh.right])).sort(((hh, bh) => hh[0] - bh[0]));
+           let Zh = 0;
+           for (const [hh, xh] of vh) hh > Zh && kh.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1206-L1208` → after: `L2542-L2558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2542-L2558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/112.js#L2542-L2558) · [Before (L1206-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/112.js#L1206-L1208)

```diff
-     function DZ(ZZ, fZ) {
-       const QZ = ["#000000", "#ffffff"].map((QZ => (fZ.fillStyle = QZ, fZ.fillStyle = ZZ, fZ.fillStyle)));
-       return QZ[0] === QZ[1] && /^#[0-9a-f]{6}$/.test(QZ[0]) ? parseInt(`${QZ[0].slice(1)}ff`, 16) : null
+     function Wx(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const Vh = [],
+         kh = 2 * Bh / xh;
+       for (let Oh = 0; Oh < xh; Oh++) {
+         const xh = bh - Bh + Oh * kh,
+           vh = xh + kh,
+           Zh = Math.min(Math.max(bh, xh), vh) - bh,
+           Rh = Math.sqrt(Math.max(0, Bh * Bh - Zh * Zh));
+         Vh.push({
+           left: hh - Rh,
+           top: xh,
+           right: hh + Rh,
+           bottom: vh
+         })
+       }
+ ... (1 more added lines; see GitHub link above)
```
