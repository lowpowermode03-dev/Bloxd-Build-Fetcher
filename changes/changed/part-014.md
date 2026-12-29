# Changed — Bundle Modifications Report (Part 014 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `14 / 100` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L139-L140` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L139-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L139-L148) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L139-L140)

```diff
-     const HZ = (0, aZ.memo)((function(ZZ) {
-       var fZ;
+     const Nh = ["mod", "coOwner"],
+       gh = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
+ 
+     function Fh(hh) {
+       var bh, Bh, kh, Oh;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L142-L143` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L150-L156) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L142-L143)

```diff
-         player: QZ,
-         games: aZ
+         name: vh,
+         place: Rh,
+         openedIn: nh,
+         isYou: Wh,
+         manage: Hh,
+         hiddenNames: th,
+         zIndex: fh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L146-L160` → after: `L159-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L159-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L159-L343) · [Before (L146-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L146-L160)

```diff
-         t: sZ
-       } = (0, GZ.J)(), yZ = "fulfilled" === QZ.status ? QZ.value : null, rZ = "fulfilled" === aZ.status ? aZ.value : [], NZ = null === yZ && 0 === rZ.length, gZ = "rejected" === QZ.status && "rejected" === aZ.status, IZ = [NZ && !gZ ? (CZ = "rejected" === QZ.status, KZ = "rejecte … [truncated]
-       var CZ, KZ;
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [!NZ && (0, MZ.jsxs)("ul", {
-           className: "StudioMonetiseGames",
-           children: [null !== yZ && (0, MZ.jsx)("li", {
-             children: (0, MZ.jsxs)(bZ.LinkPreserveSearch, {
-               className: "StudioMonetiseGame",
-               to: (0, zZ.e)(yZ.dbId, !0),
-               children: [(0, MZ.jsxs)("span", {
-                 className: "StudioMonetiseGameText",
-                 children: [(0, MZ.jsx)("span", {
-                   className: "StudioMonetiseGameTitle",
-                   children: null !== (fZ = yZ.name) && void 0 !== fZ ? fZ : yZ.dbId
+         t: Xh,
+         selectedLanguage: ph
+       } = (0, oh.D)(), [dh, Sh] = (0, xh.useState)(null), {
+         state: ah
+       } = Hh, Fh = `player:${vh}`, sh = (0, mh.d)(Rh, null !== ah.gamemodes), qh = Hh.statusOf(Fh), zh = Hh.isPending(Fh), ch = (0, Zh.f)(), Dh = Date.now(), jh = hh => {
+         var bh, Bh;
+         return null !== (bh = null === (Bh = (hh => ah.roles.find((bh => bh.role === hh)))(hh)) || void 0 === Bh ? void 0 : Bh.label) && void 0 !== bh ? bh : hh
+       }, eh = hh => {
+         const bh = gh[hh];
+         return void 0 === bh ? void 0 : Xh(bh)
+       }, Gh = "here" === Rh.section || "away" === Rh.section ? Rh.player : null, yh = null !== (bh = ch.get("role")) && void 0 !== bh ? bh : null === Gh || void 0 === Gh ? void 0 : Gh.role, Ph = "here" === Rh.section ? Rh.player.id : null, rh = (0, Ch.b)(vh), Uh = null === Ph ? n … [truncated]
+         Hh.send(...arguments)
+       }, Mh = (hh, bh) => {
+         ch.hold("role", hh, Hh.send({
+           type: "setRole",
+           name: vh,
+ ... (169 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L162-L163` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L345-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L345-L346) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L162-L163)

```diff
-                   className: "StudioMonetiseGameCounts",
-                   children: sZ("creatorMonetise:findPlayer")
+                   className: "LobbyManageButtonLabel",
+                   children: Xh("lobbyManageEntry:unban")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L168-L170` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L349) · [Before (L168-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L168-L170)

```diff
-             })
-           }), (0, MZ.jsx)(iZ, {
-             games: rZ
+             })]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L172-L175` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L351) · [Before (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L172-L175)

```diff
-         }), IZ.map((ZZ => null !== ZZ && (0, MZ.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: sZ(ZZ)
-         }, ZZ)))]
+         })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L177` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L353-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L353-L354) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L177)

```diff
-     }));
+     }
+     var sh = Bh(3880);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L179-L180` → after: `L356-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L356-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L356-L362) · [Before (L179-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L179-L180)

```diff
-     function PZ() {
-       var ZZ, fZ;
+     function qh(hh) {
+       var bh, Bh, Vh, kh;
+       let {
+         manage: Oh,
+         focusRequest: vh,
+         onFocused: Zh
+       } = hh;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L183-L219` → after: `L365-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L365-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L365-L449) · [Before (L183-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L183-L219)

```diff
-       } = (0, GZ.J)(), {
-         userContext: sZ
-       } = (0, gZ.d)(), [yZ, NZ] = (0, cZ.m)(), IZ = null !== (ZZ = null === (fZ = yZ.get(dZ)) || void 0 === fZ ? void 0 : fZ.trim()) && void 0 !== ZZ ? ZZ : "", [CZ, KZ] = (0, aZ.useState)(IZ), [uZ, qZ] = (0, aZ.useState)(!1), [zZ, hZ] = (0, aZ.useState)(null), nZ = (0, aZ.useRef … [truncated]
-         const fZ = ++nZ.current;
-         qZ(!0), async function(ZZ, fZ) {
-           const [QZ, aZ] = await Promise.allSettled([fZ.length > oZ.k ? null : (0, vZ.q)(ZZ, fZ), EZ(ZZ, fZ)]);
-           for (const sZ of [QZ, aZ]) "rejected" === sZ.status && console.error("Failed to search for a creator", sZ.reason);
-           return {
-             player: QZ,
-             games: aZ
-           }
-         }(sZ, ZZ).then((ZZ => {
-           fZ === nZ.current && (hZ({
-             ...ZZ,
-             search: fZ
-           }), qZ(!1))
- ... (21 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), nh = (0, fh.m)("players"), Wh = (0, fh.m)("hiddenPlayerNames"), Hh = (0, xh.useRef)(null), {
+         state: th
+       } = Oh, wh = null === nh.localId ? null : null !== (bh = null === (Bh = nh.byId[nh.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, [lh] = (0, xh.useState)((() => (0, mh.k)(th, wh))), Ch = (0, mh.g)(lh, th, wh), [ih, Yh] = (0, xh.useState)(!1), Q … [truncated]
+       (0, xh.useEffect)((() => {
+         var hh, bh;
+         if (null === vh) return;
+         const Bh = null === (hh = Hh.current) || void 0 === hh ? void 0 : hh.querySelector(`[data-lobby-manage-row="${CSS.escape(vh.name)}"]`);
+         null === Bh || void 0 === Bh || Bh.scrollIntoView({
+           block: "center"
+         }), null === Bh || void 0 === Bh || null === (bh = Bh.querySelector(".ProfilePreview")) || void 0 === bh || bh.focus({
+           preventScroll: !0
+         }), Zh(vh.seq)
+       }), [null === vh || void 0 === vh ? void 0 : vh.seq]);
+       const ph = hh => (bh, Bh) => (0, Ih.jsx)(Fh, {
+         name: bh,
+         place: (0, mh.b)(th, bh),
+ ... (69 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L221-L232` → after: `L451-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L451-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L451-L476) · [Before (L221-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L221-L232)

```diff
-             domRef: JZ,
-             defaultValue: IZ,
-             placeholderText: QZ("creatorMonetise:findPlaceholder"),
-             ariaLabel: QZ("creatorMonetise:findPlaceholder"),
-             onValueChange: KZ,
-             onEnter: eZ,
-             enterKeyHint: "search"
-           }), (0, MZ.jsx)(rZ.d, {
-             disabled: "" === CZ.trim() && "" === IZ,
-             loading: uZ,
-             onClick: eZ,
-             children: QZ("general:search")
+             label: Rh("lobbyManage:notHere"),
+             meta: Ch.away.length
+           }), (0, Ih.jsx)(Sh, {
+             names: Ch.away,
+             cap: 5,
+             filterFrom: null,
+             moreLabel: Rh("lobbyManage:allCount", {
+               count: Ch.away.length
+             }),
+             reveal: null !== (Vh = null === vh || void 0 === vh ? void 0 : vh.name) && void 0 !== Vh ? Vh : null,
+             renderRow: ph("away")
+           })]
+         }), Ch.banned.length > 0 && (0, Ih.jsxs)(sh.e, {
+           className: "LobbyManageBox",
+           children: [(0, Ih.jsx)(Xh.e, {
+             label: Rh("lobbyManage:banned"),
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L244-L249` → after: `L481-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L481-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L481-L494) · [Before (L244-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L244-L249)

```diff
-     var UZ = QZ(10230),
-       kZ = QZ(1994),
-       VZ = QZ(10236),
-       DZ = QZ(10223),
-       YZ = QZ(10409);
-     const OZ = UZ.j - 5;
+     var zh = Bh(8533),
+       ch = Bh(42899),
+       Dh = Bh(42911),
+       jh = Bh(42908),
+       eh = Bh(42905),
+       Gh = Bh(3118),
+       yh = Bh(42916),
+       Ph = Bh(42921);
+ 
+     function rh(hh) {
+       const bh = new Set;
+       for (const Bh of hh) bh.add(Bh.toLowerCase());
+       return bh
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L253` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L499-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L499-L505) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L253)

```diff
-         canEdit: fZ
+         state: Vh,
+         lobbyName: kh,
+         listed: Oh,
+         isListed: vh,
+         ZC: Zh,
+         kS: Rh,
+         statusOf: nh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L256-L276` → after: `L508-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L508-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L508-L605) · [Before (L256-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L256-L276)

```diff
-         t: QZ
-       } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = (0, MZ.jsxs)(MZ.Fragment, {
-         children: [QZ("creatorMonetise:noGamesLink"), (0, MZ.jsx)(pZ.d, {
-           name: "arrow-right"
-         })]
-       });
-       return (0, MZ.jsxs)(WZ.d, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, MZ.jsx)(pZ.d, {
-           name: "gamepad"
-         }), (0, MZ.jsx)("p", {
-           children: QZ(fZ ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), fZ && aZ && (0, MZ.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
- ... (5 more removed lines; see GitHub link above)
+         t: Wh,
+         selectedLanguage: Th
+       } = (0, oh.D)(), Hh = (0, Yh.n)(), th = (0, fh.m)("players"), Kh = null === th.localId ? null : null !== (bh = null === (Bh = th.byId[th.localId]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null, mh = (0, xh.useMemo)((() => (0, eh.j)(Hh.friends, kh, Vh.her … [truncated]
+         let {
+           refused: bh,
+           listed: Bh,
+           here: xh,
+           friends: Vh,
+           excluded: kh
+         } = hh;
+         const Oh = rh(kh),
+           vh = hh => hh.filter((hh => {
+             const bh = hh.toLowerCase();
+             return !Oh.has(bh) && (Oh.add(bh), !0)
+           }));
+         return {
+ ... (82 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L283` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L612-L613) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L283)

```diff
-         game: fZ
+         manage: bh,
+         listing: Bh
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L287-L318` → after: `L617-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L617-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L617-L630) · [Before (L287-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L287-L318)

```diff
-       } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = fZ.products.filter((ZZ => "membership" === ZZ.kind)).length, yZ = fZ.products.filter(UZ.e).length, rZ = fZ.products.filter(YZ.w).length;
-       return (0, MZ.jsx)("li", {
-         children: (0, MZ.jsxs)(bZ.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, zZ.g)(fZ.schematicId, aZ),
-           children: [(0, MZ.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, MZ.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: fZ.published ? fZ.name : QZ("creatorMonetise:gameDraft", {
-                 name: fZ.name
-               })
-             }), (0, MZ.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
-               children: [QZ("creatorMonetise:gameCounts", {
-                 products: fZ.products.length - sZ,
- ... (16 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), kh = (hh, Bh) => ((0, Vh.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: hh
+       }), bh.send({
+         type: "setListing",
+         field: hh,
+         value: Bh
+       }, `listing:${hh}`)), Oh = hh => {
+         const Bh = bh.statusOf(`listing:${hh}`);
+         return Bh && !Bh.ok && (0, Ih.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, Ih.jsx)(Jh, {
+             status: Bh
+           })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L325-L327` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L676-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L676-L678) · [Before (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L325-L327)

```diff
-         owner: fZ,
-         justAccepted: QZ,
-         state: aZ
+         value: bh,
+         ariaLabel: Bh,
+         onSave: Vh
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L329-L375` → after: `L680-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L680-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L680-L715) · [Before (L329-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L329-L375)

```diff
-       const {
-         t: sZ
-       } = (0, GZ.J)(), rZ = null === fZ, NZ = "loaded" === aZ.status ? aZ.data : null, gZ = null === NZ ? 0 : (0, DZ.d)(NZ);
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [QZ && (0, MZ.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, MZ.jsx)(pZ.d, {
-             name: "circle-check"
-           }), sZ("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === fZ || void 0 === fZ ? void 0 : fZ.tab) && (0, MZ.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, MZ.jsx)(pZ.d, {
-             name: "ban"
-           }), sZ("creatorMonetise:offForCreator")]
-         }), "loading" === aZ.status && (0, MZ.jsx)("div", {
-           className: "StudioPageLoader",
- ... (31 more removed lines; see GitHub link above)
+       const kh = (0, xh.useRef)(null),
+         Oh = (0, xh.useRef)({
+           value: bh,
+           onSave: Vh
+         });
+       Oh.current = {
+         value: bh,
+         onSave: Vh
+       };
+       const vh = (0, xh.useRef)(null),
+         Zh = (0, xh.useRef)(!1),
+         Rh = hh => {
+           Zh.current && hh.value !== Oh.current.value && hh.value !== vh.current && (vh.current = hh.value, Oh.current.onSave(hh.value))
+         };
+       return (0, xh.useEffect)((() => {
+         kh.current && document.activeElement !== kh.current && (kh.current.value = bh)
+ ... (20 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L389-L390` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L721) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L389-L390)

```diff
-         items: fZ,
-         games: QZ
+         manage: bh
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L392-L398` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L723-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L723-L734) · [Before (L392-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L392-L398)

```diff
-       return QZ.flatMap((ZZ => {
-         const QZ = fZ.filter((fZ => fZ.product.schematicId === ZZ));
-         return 0 === QZ.length ? [] : [{
-           schematicId: ZZ,
-           items: QZ
-         }]
-       }))
+       const {
+         lobbyName: Bh,
+         shownLobbyName: xh
+       } = (0, fh.m)("connectedGame");
+       return bh.state.you.canSetVisibility && null !== Bh ? (0, Ih.jsx)(hb, {
+         manage: bh,
+         lobbyName: Bh,
+         worldCode: null !== xh && void 0 !== xh ? xh : Bh
+       }, Bh) : (0, Ih.jsx)(bb, {
+         manage: bh,
+         lobbyName: null !== Bh && void 0 !== Bh ? Bh : ""
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L402-L407` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L738) · [Before (L402-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L402-L407)

```diff
-       var fZ;
-       let {
-         schematicId: QZ,
-         items: aZ
-       } = ZZ;
-       return null !== (fZ = aZ[0].gameName) && void 0 !== fZ ? fZ : QZ
+       return hh.map((hh => hh.toLowerCase())).sort().join(",")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L412-L414` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L744-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L744-L746) · [Before (L412-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L412-L414)

```diff
-         items: fZ,
-         gamesWithMore: QZ,
-         cursor: aZ
+         manage: Bh,
+         lobbyName: kh,
+         worldCode: Oh
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L416-L427` → after: `L748-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L748-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L748-L881) · [Before (L416-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L416-L427)

```diff
-       return {
-         games: wZ({
-           items: fZ,
-           games: xZ([], fZ)
-         }).map((ZZ => ({
-           ...ZZ,
-           more: QZ.includes(ZZ.schematicId) ? {
-             from: null
-           } : null
-         }))),
-         cursor: aZ
-       }
+       const {
+         t: vh
+       } = (0, oh.D)(), {
+         settings: Zh,
+         loading: Rh,
+         change: nh,
+         retry: Wh,
+         refresh: Th
+       } = (0, ch.k)(kh), th = (0, Yh.n)(), {
+         state: fh
+       } = Bh, mh = (0, xh.useRef)(Zh);
+       mh.current = Zh;
+       const wh = uh(null !== (bh = fh.whitelist) && void 0 !== bh ? bh : []),
+         lh = null !== fh.whitelist;
+       (0, xh.useEffect)((() => {
+         const hh = mh.current;
+ ... (118 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L431-L432` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L884-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L884-L885) · [Before (L431-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L431-L432)

```diff
-     function ff() {}
-     const Qf = (0, aZ.memo)((function(ZZ) {
+     function bb(hh) {
+       var bh;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L434-L437` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L887-L888) · [Before (L434-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L434-L437)

```diff
-         game: fZ,
-         assets: QZ,
-         review: aZ,
-         footer: sZ
+         manage: Bh,
+         lobbyName: xh
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L441-L457` → after: `L892-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L892-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L892-L903) · [Before (L441-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L441-L457)

```diff
-       } = (0, GZ.J)(), {
-         schematicId: rZ,
-         items: NZ
-       } = fZ, [{
-         product: gZ,
-         ownerName: IZ
-       }] = NZ, CZ = void 0 !== aZ;
-       return (0, MZ.jsxs)("li", {
-         className: "StudioMonetiseProductGame",
-         children: [(0, MZ.jsxs)(bZ.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           to: (0, zZ.g)(rZ),
-           children: [yZ("creatorMonetise:queueOpen", {
-             game: jZ(fZ),
-             creator: null !== IZ && void 0 !== IZ ? IZ : gZ.ownerDbId
-           }), (0, MZ.jsx)(pZ.d, {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), {
+         state: Oh
+       } = Bh, vh = (0, Zh.f)(), Rh = null !== (bh = Oh.whitelist) && void 0 !== bh ? bh : [];
+       return (0, Ih.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, Ih.jsxs)(sh.e, {
+           className: "LobbyManageBox",
+           children: [(0, Ih.jsx)(Xh.e, {
+             label: kh("worldSocial:whoCanJoin")
+           }), (0, Ih.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: kh(`worldSocial:${Oh.visibility}`)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L459-L473` → after: `L905-L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L905-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L905-L951) · [Before (L459-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L459-L473)

```diff
-         }), (0, MZ.jsx)("ul", {
-           className: "CreatorProductRows",
-           children: NZ.map((ZZ => {
-             var fZ, sZ;
-             return (0, MZ.jsx)(Zf.c, {
-               product: ZZ.product,
-               count: null,
-               assets: QZ,
-               isDeveloper: CZ,
-               onProduct: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.onProduct) && void 0 !== fZ ? fZ : ff,
-               onDeleted: null !== (sZ = null === aZ || void 0 === aZ ? void 0 : aZ.onDeleted) && void 0 !== sZ ? sZ : ff,
-               inReviewQueue: CZ
-             }, ZZ.product.sku)
-           }))
-         }), sZ]
+         }), "whitelist" === Oh.visibility && Oh.you.canEditWhitelist && (0, Ih.jsx)(Uh, {
+           state: Oh,
+           lobbyName: xh,
+           listed: Rh,
+           isListed: hh => {
+             var bh;
+             return null !== (bh = vh.get(hh.toLowerCase())) && void 0 !== bh ? bh : (0, eh.l)(Rh, hh)
+           },
+           ZC: (hh, bh) => {
+             (0, Vh.reportAnalyticsClick)(bh ? {
+               id: "lobby_manage.whitelist_add",
+               value: "pW"
+             } : {
+               id: "lobby_manage.whitelist_remove"
+             });
+             const xh = hh.toLowerCase();
+ ... (31 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L475-L477` → after: `L953-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L953-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L953-L958) · [Before (L475-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L475-L477)

```diff
-     }));
- 
-     function af(ZZ) {
+     }
+     var Bb = Bh(10949),
+       xb = Bh(1815);
+     const Vb = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const kb = (0, xh.memo)((function(hh) {
+       var bh;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L479-L483` → after: `L960-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L960-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L960-L961) · [Before (L479-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L479-L483)

```diff
-         icon: fZ,
-         title: QZ,
-         failed: aZ,
-         empty: sZ,
-         more: GZ,
+         rule: Bh,
+         value: xh,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L485-L488` → after: `L963-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L963-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L963-L966) · [Before (L485-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L485-L488)

```diff
-         hasGames: gZ,
-         loadingMore: IZ,
-         onMore: CZ,
-         children: KZ
+         pending: kh,
+         hiddenNames: Oh,
+         rM: vh,
+         onAction: Zh
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L490-L516` → after: `L968-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L968-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L968-L988) · [Before (L490-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L490-L516)

```diff
-       return (0, MZ.jsxs)(WZ.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseProductsByGame",
-         children: [(0, MZ.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, MZ.jsx)(pZ.d, {
-             name: fZ
-           }), QZ]
-         }), "loading" === NZ && (0, MZ.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, MZ.jsx)(yZ.d, {})
-         }), "error" === NZ && (0, MZ.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
-           children: aZ
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: Rh
+       } = (0, oh.D)(), nh = hh => vh(Bh, hh), Wh = (hh, bh) => {
+         Zh(Bh, hh, bh)
+       }, Th = (0, Lh.c)(Rh, Bh.label, Oh), Hh = Bh.info ? (0, Lh.c)(Rh, Bh.info, Oh) : void 0, th = Bh.placeholder ? (0, Lh.c)(Rh, Bh.placeholder, Oh) : void 0, fh = (null !== (bh = Bh.options) && void 0 !== bh ? bh : []).map((hh => ({
+         value: hh.value,
+         label: (0, Lh.c)(Rh, hh.label, Oh)
+       }))), Xh = Math.max(0, ...fh.map((hh => function(hh) {
+         let bh = 0;
+         for (const Bh of hh) bh += Vb.test(Bh) ? 2 : 1;
+         return bh
+       }(hh.label)))), mh = Vh && (0, Ih.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, Ih.jsx)(Jh, {
+           status: Vh
+         })
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L518-L527` → after: `L990-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L990-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L990-L1021) · [Before (L518-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L518-L527)

```diff
-       })
-     }
-     var sf = QZ(1782);
- 
-     function Gf(ZZ) {
-       const [fZ, QZ] = (0, aZ.useState)(!1);
-       return [fZ, (0, aZ.useCallback)((fZ => {
-         QZ(!0), fZ.catch((fZ => {
-           console.error(`Failed to load more: ${ZZ}`, fZ), sf.NotificationProvider.showAlertPopup({
-             title: ZZ
+       });
+       return "toggle" === Bh.kind ? (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsx)(Bb.b, {
+           label: Th,
+           checked: !0 === xh,
+           circleInfoText: Hh,
+           disabled: kh,
+           onClick: nh
+         }), mh]
+       }) : "choice" === Bh.kind && fh.length <= 3 ? (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsx)(Bb.f, {
+           label: Th,
+           options: fh,
+           value: String(xh),
+           circleInfoText: Hh,
+           onChange: nh
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L529-L534` → after: `L1023-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1023-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1023-L1066) · [Before (L529-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L529-L534)

```diff
-         })).finally((() => {
-           QZ(!1)
-         }))
-       }), [ZZ])]
-     }
-     const pf = 1500;
+         }), ("number" === Bh.kind || "text" === Bh.kind) && (0, Ih.jsx)(ah, {
+           value: null === xh ? "" : String(xh),
+           placeholder: th,
+           ariaLabel: Th,
+           onSave: hh => {
+             const bh = hh.trim(),
+               xh = Number(bh);
+             return nh("number" === Bh.kind && "" !== bh && Number.isFinite(xh) ? xh : bh)
+           }
+         }), "action" === Bh.kind && (0, Ih.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [fh.length > 3 && (0, Ih.jsx)(Qh.e, {
+             options: fh,
+             value: {
+               value: "",
+               label: null !== th && void 0 !== th ? th : Th
+ ... (28 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L538-L612` → after: `L1075-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1075-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1075-L1092) · [Before (L538-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L538-L612)

```diff
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, gZ.d)(), [sZ, GZ] = (0, aZ.useState)(0), [pZ, yZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         const ZZ = setTimeout((() => {
-           yZ(sZ)
-         }), pf);
-         return () => {
-           clearTimeout(ZZ)
-         }
-       }), [sZ]);
-       const [rZ, NZ] = (0, lZ.k)((async () => BZ(await (0, uZ.j)(fZ, null))), [fZ, pZ], ZZ && !QZ, "Failed to load creator products on sale", {
-         keepOnReload: () => !0,
-         keepOnFailedReload: !0
-       }), IZ = (0, aZ.useCallback)((async ZZ => {
-         const QZ = await (0, uZ.j)(fZ, ZZ);
- ... (59 more removed lines; see GitHub link above)
+         t: kh
+       } = (0, oh.D)(), Oh = (0, xh.useRef)(null), [vh, Zh] = (0, xh.useState)(""), Rh = () => {
+         const hh = vh.trim();
+         "" !== hh && (Vh(hh, "add"), Oh.current && (Oh.current.value = ""), Zh(""))
+       };
+       return (0, Ih.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [bh.map((hh => (0, Ih.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, Ih.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: hh
+           }), (0, Ih.jsx)(Kh.f, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: kh("lobbyManage:removeName", {
+               name: hh
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L614` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1094) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L614)

```diff
-               yZ(aZ(NZ, gZ.from))
+               Vh(hh, "remove")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L616-L617` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1096-L1097) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L616-L617)

```diff
-             children: sZ("creatorMonetise:onSaleMoreOfGame", {
-               game: jZ(fZ)
+             children: (0, Ih.jsx)(Th.b, {
+               name: "xmark"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L619-L657` → after: `L1099-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1099-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1099-L1119) · [Before (L619-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L619-L657)

```diff
-           })
-         })
-       })),
-       Nf = (0, aZ.memo)((function(ZZ) {
-         let {
-           load: {
-             state: fZ,
-             loadMoreGames: QZ,
-             loadMoreOfGame: aZ
-           }
-         } = ZZ;
-         const {
-           t: sZ
-         } = (0, GZ.J)(), pZ = (0, mZ.d)(), [yZ, rZ] = Gf("creatorMonetise:onSaleFailed"), NZ = "loaded" === fZ.status ? fZ.data.games : [], gZ = "loaded" === fZ.status ? fZ.data.cursor : null;
-         return (0, MZ.jsx)(af, {
-           icon: "store",
- ... (23 more removed lines; see GitHub link above)
+           })]
+         }, hh))), (0, Ih.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, Ih.jsx)(dh.b, {
+             domRef: Oh,
+             placeholderText: kh("lobbyManage:namePlaceholder"),
+             ariaLabel: kh("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: hh => {
+               Zh(hh)
+             },
+             onEnter: Rh
+           }), (0, Ih.jsx)(Kh.f, {
+             className: "SmallTextLight",
+             disabled: Bh || "" === vh.trim(),
+             onClick: Rh,
+ ... (5 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L659-L666` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1121-L1122) · [Before (L659-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L659-L666)

```diff
-       id: "Products",
-       icon: (0, MZ.jsx)("img", {
-         src: uf.e[0],
-         alt: "",
-         draggable: !1
-       }),
-       titleKey: "creatorMonetise:productsTitle",
-       bodyKey: "creatorMonetise:productsBody"
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L668-L671` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1124-L1125) · [Before (L668-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L668-L671)

```diff
-       id: "Memberships",
-       icon: (0, MZ.jsx)(vf.e, {}),
-       titleKey: "creatorMonetise:membershipsTitle",
-       bodyKey: "creatorMonetise:membershipsBody"
+       group: "world",
+       title: "lobbyManage:world"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L674-L689` → after: `L1128-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1128-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1128-L1146) · [Before (L674-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L674-L689)

```diff
-     function zf() {
-       const {
-         t: ZZ
-       } = (0, GZ.J)(), {
-         userContext: fZ
-       } = (0, gZ.d)(), QZ = (0, qZ.k)(), aZ = fZ.isLoggedIn();
-       return (0, MZ.jsx)(rZ.U, {
-         className: "StudioMonetiseFix",
-         disabled: QZ,
-         onClick: QZ ? void 0 : () => {
-           aZ ? Cf.f.openAccountSettings() : (0, Kf.e)({
-             titleKey: "creatorMonetise:logInTitle"
-           })
-         },
-         children: ZZ(aZ ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
-       })
+     function Zb(hh, bh) {
+       return vb.map((Bh => {
+         let {
+           group: xh,
+           title: Vh
+         } = Bh;
+         const kh = hh.filter((hh => hh.group === xh && void 0 === hh.parent)).map((Bh => {
+           const xh = !0 === bh(Bh) ? hh.filter((hh => hh.parent === Bh.key)) : [];
+           return {
+             rule: Bh,
+             children: xh
+           }
+         }));
+         return {
+           group: xh,
+           title: Vh,
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L692-L704` → after: `L1149-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1149-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1149-L1161) · [Before (L692-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L692-L704)

```diff
-     function hf() {
-       const {
-         t: ZZ
-       } = (0, GZ.J)(), fZ = (0, qZ.k)();
-       return (0, MZ.jsx)(rZ.U, {
-         className: "StudioMonetiseFix",
-         disabled: fZ,
-         href: kZ.A.myGames,
-         onClick: () => {
-           (0, bZ.navigatePreserveSearch)(kZ.A.myGames)
-         },
-         children: ZZ("studio:myGames")
-       })
+     function Rb(hh) {
+       return hh.flatMap((hh => {
+         let {
+           items: bh
+         } = hh;
+         return bh.flatMap((hh => {
+           let {
+             rule: bh,
+             children: Bh
+           } = hh;
+           return [bh, ...Bh]
+         }))
+       }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L707` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1164) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L707)

```diff
-     function of(ZZ) {
+     function nb(hh) {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L709-L710` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1166-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1166-L1167) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L709-L710)

```diff
-         status: fZ,
-         isOwn: QZ
+         manage: bh,
+         rowsShown: Bh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L714-L740` → after: `L1171-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1171-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1171-L1241) · [Before (L714-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L714-L740)

```diff
-       } = (0, GZ.J)();
-       return (0, MZ.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: vZ.j.map((ZZ => {
-           const sZ = fZ.requirements[ZZ];
-           return (0, MZ.jsxs)(WZ.d, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: If()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: sZ
-             }),
-             children: [(0, MZ.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, MZ.jsx)(pZ.d, {
-                 name: sZ ? "check" : "xmark"
- ... (11 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), Oh = (0, fh.m)("hiddenPlayerNames"), {
+         rules: vh
+       } = bh.state, Rh = (0, Zh.f)(), nh = hh => {
+         const bh = Rh.get(hh.key);
+         return void 0 === bh ? hh.value : bh
+       }, Wh = Zb(vh, nh), [Th] = (0, xh.useState)((() => Rb(Wh).map((hh => hh.key)))), Hh = Bh === 1 / 0 ? null : new Set(Th.slice(0, Bh)), th = hh => null === Hh || Hh.has(hh.key), {
+         hold: Kh
+       } = Rh, mh = (0, xh.useCallback)(((hh, Bh) => {
+         (0, Vh.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: hh.key
+         });
+         const xh = bh.send({
+           type: "setRule",
+           key: hh.key,
+           value: Bh
+ ... (55 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L748-L750` → after: `L1251-L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1251-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1251-L1254) · [Before (L748-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L748-L750)

```diff
-         status: fZ,
-         isOwn: QZ,
-         onAccepted: sZ
+         sectionRef: bh,
+         held: Bh,
+         heading: xh,
+         children: Vh
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L752-L830` → after: `L1256-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1256-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1256-L1267) · [Before (L752-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L752-L830)

```diff
-       const {
-         t: yZ
-       } = (0, GZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), IZ = null !== fZ.agreement, KZ = (0, qZ.k)(), {
-         unmetCount: uZ,
-         canAccept: zZ
-       } = (0, vZ.x)(fZ, QZ && !KZ), hZ = function(ZZ) {
-         return 0 === ZZ ? null : 1 === ZZ ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(uZ);
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsxs)(WZ.d, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, MZ.jsx)(rZ.H, {}), (0, MZ.jsxs)("header", {
-             className: "StudioMonetiseHero",
- ... (63 more removed lines; see GitHub link above)
+       return (0, Ih.jsxs)("section", {
+         ref: bh,
+         className: "ScrollSection",
+         "data-pad-initial-area": Bh || void 0,
+         children: [xh && (0, Ih.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": Bh || void 0,
+           "data-pad-unavailable": Bh || void 0,
+           children: (0, Ih.jsx)(Xh.e, {
+             label: xh
+           })
+         }), Vh]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L833-L847` → after: `L1270-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1270-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1270-L1315) · [Before (L833-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L833-L847)

```diff
-     var Jf = QZ(1791),
-       bf = QZ(8533);
-     const Af = [{
-       icon: "store",
-       key: "creatorPayout:helpStores"
-     }, {
-       icon: "globe",
-       key: "creatorPayout:helpServers"
-     }, {
-       icon: "rocket-launch",
-       key: "creatorPayout:helpMarketing"
-     }, {
-       icon: "house",
-       key: "creatorPayout:helpTeam"
-     }];
+     var Hb = Bh(44987);
+     const tb = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+ ... (30 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L849` → after: `L1317-L1320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1317-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1317-L1320) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L849)

```diff
-     function Wf() {
+     function Kb(hh) {
+       let {
+         page: bh
+       } = hh;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L852-L854` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1323) · [Before (L852-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L852-L854)

```diff
-       } = (0, GZ.J)(), [fZ, QZ] = (0, aZ.useState)(!1), sZ = () => {
-         QZ(!1)
-       };
+       } = (0, oh.D)(), xh = tb[bh];
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L856-L900` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1325-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1325-L1327) · [Before (L856-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L856-L900)

```diff
-         children: [(0, MZ.jsx)("button", {
-           type: "button",
-           className: "CreatorPayoutHelpButton",
-           "aria-label": ZZ("creatorPayout:help"),
-           onClick: () => {
-             QZ(!0)
-           },
-           children: (0, MZ.jsx)(pZ.d, {
-             name: "circle-question"
-           })
-         }), fZ && (0, MZ.jsx)(Jf.f, {
-           close: sZ,
-           exitButton: !0,
-           tone: "neutral",
-           title: "creatorPayout:helpTitle",
-           className: "CreatorPayoutHelpPopup",
- ... (29 more removed lines; see GitHub link above)
+         children: [(0, Ih.jsx)(Th.b, {
+           name: xh.icon
+         }), " ", Bh(xh.title)]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L917-L918` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1332) · [Before (L917-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L917-L918)

```diff
-       const fZ = Xf.find((fZ => fZ > ZZ));
-       if (void 0 !== fZ) return fZ;
+       var bh;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L920-L927` → after: `L1334-L1424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1334-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1334-L1424) · [Before (L920-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L920-L927)

```diff
-         fromUsd: QZ,
-         stepUsd: aZ
-       } = df.reduce(((fZ, QZ) => QZ.fromUsd <= ZZ ? QZ : fZ));
-       return QZ + (Math.floor((ZZ - QZ) / aZ) + 1) * aZ
-     }
- 
-     function tf(ZZ) {
-       return Math.round(ZZ * ef)
+         t: Bh
+       } = (0, oh.D)(), {
+         pages: kh,
+         landing: Oh
+       } = hh, vh = (0, xh.useRef)(null), Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(null), [Th] = (0, xh.useState)(null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.page) && void 0 !== bh ? bh : null), Hh = null !== Th && kh.includes(Th) ? [Th, ...kh.filter((hh => hh  … [truncated]
+         const bh = Rb(Zb(hh.manage.state.rules, (hh => hh.value)));
+         return Math.max(1, Math.ceil(bh.length / fb))
+       })), Xh = Hh.flatMap((hh => "rules" === hh ? Array(fh).fill(hh) : [hh])), Kh = function(hh, bh) {
+         const [Bh, Vh] = (0, xh.useState)(hh), kh = Bh >= bh;
+         return kh && Bh !== 1 / 0 && Vh(1 / 0), (0, xh.useLayoutEffect)((() => {
+           if (kh) return;
+           let hh = !0;
+           return (0, th.g)().then((() => {
+             hh && Vh((hh => hh + 1))
+           })), () => {
+             hh = !1
+ ... (75 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L931-L939` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1428-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1428-L1430) · [Before (L931-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L931-L939)

```diff
-       const fZ = [];
-       for (let QZ = Ef(0);; QZ = Ef(QZ)) {
-         const aZ = tf(QZ),
-           sZ = ZZ >= aZ;
-         if (fZ.push({
-             payoutUsd: QZ,
-             barSuperGems: aZ,
-             reached: sZ
-           }), !sZ) return fZ
+       return void 0 === (null === hh || void 0 === hh ? void 0 : hh.page) ? null : {
+         page: hh.page,
+         seq: hh.seq
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L954` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1434) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L954)

```diff
-     function Vf(ZZ, fZ) {
+     function lb(hh) {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L956-L957` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1436) · [Before (L956-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L956-L957)

```diff
-         visible: QZ,
-         fading: aZ
+         leaderboard: bh
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L959-L974` → after: `L1438-L1446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1438-L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1438-L1446) · [Before (L959-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L959-L974)

```diff
-       const {
-         milestones: sZ,
-         rolledOver: GZ,
-         barPosition: pZ
-       } = ZZ, yZ = sZ.length - 1, rZ = Math.max(0, yZ - (QZ - 1)), NZ = 0 === rZ ? 0 : sZ[rZ - 1].payoutUsd, gZ = 0 === rZ ? 0 : sZ[rZ - 1].barSuperGems, IZ = QZ + aZ, CZ = [];
-       for (let bZ = rZ, AZ = NZ; CZ.length < IZ; bZ++) {
-         var KZ, vZ;
-         const ZZ = bZ < sZ.length ? sZ[bZ] : null;
-         AZ = null !== (KZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.payoutUsd) && void 0 !== KZ ? KZ : Ef(AZ);
-         const fZ = bZ < yZ ? "reached" : bZ === yZ ? "next" : "ahead",
-           aZ = Math.max(0, CZ.length + 1 - QZ);
-         CZ.push({
-           usd: AZ,
-           barSuperGems: null !== (vZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.barSuperGems) && void 0 !== vZ ? vZ : tf(AZ),
-           state: fZ,
-           distance: aZ
+       const Bh = (0, Zh.b)(),
+         Rh = (0, vh.l)((0, kh.d)()),
+         nh = (0, Oh.j)(),
+         [oh, Wh] = (0, xh.useState)((() => wb(nh))),
+         [Th, Hh] = (0, xh.useState)(null);
+       return (0, xh.useEffect)((() => {
+         null === nh && (0, Vh.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L977-L1003` → after: `L1507-L1551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1507-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1507-L1551) · [Before (L977-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L977-L1003)

```diff
-       const uZ = ZZ => {
-           let fZ = gZ;
-           for (const [QZ, aZ] of CZ.entries()) {
-             if (ZZ < aZ.barSuperGems) return (0, Pf.e)((QZ + (ZZ - fZ) / (aZ.barSuperGems - fZ)) / IZ, 0, 1);
-             fZ = aZ.barSuperGems
-           }
-           return 1
-         },
-         qZ = uZ(pZ),
-         zZ = Math.min(qZ, uZ(GZ)),
-         hZ = Math.max(0, ZZ.superGems),
-         oZ = (nZ = ZZ.memberCoreDays, Math.round(nZ * Mf * Lf / 7));
-       var nZ;
-       const JZ = hZ + oZ === 0 ? 0 : oZ / (hZ + oZ),
-         cZ = qZ - zZ;
-       return {
- ... (11 more removed lines; see GitHub link above)
+       send(hh, bh, Bh) {
+         var xh;
+         return this.statuses.delete(bh), this.pending.set(bh, (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 0) + 1), this.sendAction(hh).then((hh => {
+           var xh;
+           const Vh = null !== hh && void 0 !== hh ? hh : {
+               requestId: -1,
+               ok: !1,
+               message: Rh
+             },
+             kh = (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 1) - 1;
+           kh > 0 ? this.pending.set(bh, kh) : this.pending.delete(bh);
+           const Oh = !Vh.ok || Vh.message.length > 0 ? Vh.message : null === Bh ? null : [Bh];
+           return null !== Oh && this.statuses.set(bh, {
+             ok: Vh.ok,
+             text: Oh,
+             until: Date.now() + 4e3
+ ... (29 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1007-L1008` → after: `L1563-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1563-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1563-L1568) · [Before (L1007-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1007-L1008)

```diff
-     function Df(ZZ) {
-       return ZZ < 1e4 ? ZZ.toLocaleString() : (0, Uf.d)(ZZ)
+     function kh(hh, bh, Bh) {
+       return bh.map((bh => {
+         if ("string" === typeof bh) return bh;
+         const xh = "str" in bh ? bh.str : bh;
+         return "string" === typeof xh ? xh : "entityName" in xh ? xh.entityName : "translationKey" in xh ? hh(xh.translationKey, (0, Vh.t)(xh.params, Bh)) : ""
+       })).join("")
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1013-L1032` → after: `L1571-L1573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1571-L1573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1571-L1573) · [Before (L1013-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1013-L1032)

```diff
-     function Ff(ZZ) {
-       let {
-         line: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, GZ.J)(), aZ = function(ZZ) {
-         return null !== ZZ.priceSuperGems && ZZ.barSuperGems < ZZ.priceSuperGems ? ZZ.priceSuperGems : null
-       }(fZ);
-       return (0, MZ.jsxs)("span", {
-         className: If()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== aZ && fZ.barSuperGems <= 0
-         }),
-         children: [(0, MZ.jsx)(vf.g, {}), null !== aZ && (0, MZ.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: aZ.toLocaleString()
- ... (4 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh, kh, Oh) {
+       return Oh - kh < 6e4 ? hh(`${Bh}JustNow`) : hh(Bh, {
+         time: (0, xh.R)((0, Vh.p)(bh, Bh), kh, Oh)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1036-L1043` → after: `L1589-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1589-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1589-L1593) · [Before (L1036-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1036-L1043)

```diff
-     function Tf(ZZ, fZ) {
-       var QZ, aZ;
-       switch (fZ.kind) {
-         case "adjustment":
-           return null !== (QZ = fZ.note) && void 0 !== QZ ? QZ : ZZ("creatorPayout:lineAdjustment");
-         case "superGemSale":
-           return null !== (aZ = fZ.productName) && void 0 !== aZ ? aZ : fZ.sku
-       }
+     function Vh(hh, bh, Bh) {
+       const xh = hh.filter((hh => hh.name !== bh)),
+         Vh = xh.filter((hh => "none" === hh.role)).sort(((hh, bh) => bh.at - hh.at)),
+         kh = xh.filter((hh => "none" !== hh.role)).sort(((hh, bh) => Bh.indexOf(hh.role) - Bh.indexOf(bh.role) || bh.at - hh.at));
+       return [...hh.some((hh => hh.name === bh)) && null !== bh ? [bh] : [], ...[...Vh, ...kh].map((hh => hh.name))]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1089-L1095` → after: `L1596-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1596-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1596-L1603) · [Before (L1089-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1089-L1095)

```diff
-     function xf(ZZ) {
-       let {
-         children: fZ
-       } = ZZ;
-       return (0, MZ.jsx)(MZ.Fragment, {
-         children: (0, Sf.c)() && fZ
-       })
+     function kh(hh, bh) {
+       const Bh = hh.banned.map((hh => hh.name)),
+         xh = new Set(Bh);
+       return {
+         here: Vh(hh.here, bh, hh.roles.map((hh => hh.role))),
+         away: hh.away.filter((hh => !xh.has(hh.name))).map((hh => hh.name)),
+         banned: Bh
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1099-L1102` → after: `L1607-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1607-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1607-L1618) · [Before (L1099-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1099-L1102)

```diff
-       return (0, MZ.jsx)(Rf, {
-         line: ZZ,
-         isOwn: QZ
-       }, fZ)
+       const xh = new Set([...hh.here, ...hh.away, ...hh.banned]),
+         Vh = kh(bh, Bh),
+         Oh = bh => {
+           const Bh = Vh[bh].filter((hh => !xh.has(hh)));
+           for (const hh of Bh) xh.add(hh);
+           return [...hh[bh], ...Bh]
+         };
+       return {
+         here: Oh("here"),
+         away: Oh("away"),
+         banned: Oh("banned")
+       }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1105-L1145` → after: `L1621-L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1621-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1621-L1638) · [Before (L1105-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1105-L1145)

```diff
-     function jf(ZZ) {
-       let {
-         progress: fZ,
-         isOwn: QZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, GZ.J)(), [yZ, rZ] = (0, aZ.useState)(!1), {
-         transactions: NZ
-       } = fZ, gZ = NZ.slice(0, yZ ? lf : mf);
-       return (0, MZ.jsxs)("div", {
-         className: "CreatorPayoutSales",
-         children: [(0, MZ.jsx)("h3", {
-           className: "CreatorPayoutSubTitle",
-           children: sZ(null === fZ.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
-         }), 0 === NZ.length && (0, MZ.jsx)("p", {
- ... (25 more removed lines; see GitHub link above)
+     function vh(hh, bh) {
+       const Bh = hh.here.find((hh => hh.name === bh));
+       if (Bh) return {
+         section: "here",
+         player: Bh
+       };
+       const xh = hh.banned.find((hh => hh.name === bh));
+       if (xh) return {
+         section: "banned",
+         bannedAt: xh.at
+       };
+       const Vh = hh.away.find((hh => hh.name === bh));
+       return Vh ? {
+         section: "away",
+         player: Vh
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1148-L1150` → after: `L1641-L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1641-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1641-L1646) · [Before (L1148-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1148-L1150)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1154-L1159` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1650-L1651) · [Before (L1154-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1154-L1159)

```diff
-       let {
-         part: fZ
-       } = ZZ;
-       return (0, MZ.jsx)("span", {
-         className: Bf[fZ]
-       })
+       const bh = hh.can.roles.filter((bh => "none" !== bh || "none" !== hh.role));
+       return bh.some((bh => bh !== hh.role)) ? bh : []
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1161-L1169` → after: `L1653-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1653-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1653-L1657) · [Before (L1161-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1161-L1169)

```diff
-     var fQ = QZ(1932);
-     const QQ = 4,
-       aQ = {
-         visible: 7,
-         fading: 2
-       },
-       sQ = {
-         visible: 3,
-         fading: 1
+ 
+     function nh(hh, bh) {
+       if ("banned" === hh.section) return {
+         ...Zh,
+         unban: !0
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1171-L1178` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1659) · [Before (L1171-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1171-L1178)

```diff
-     const GQ = (0, aZ.memo)((function(ZZ) {
-       let {
-         usd: fZ,
-         barSuperGems: QZ,
-         state: sZ,
-         leftPercent: yZ,
-         distance: rZ
-       } = ZZ;
+       if ("gone" === hh.section) return Zh;
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1180-L1186` → after: `L1661-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1661-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1661-L1703) · [Before (L1180-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1180-L1186)

```diff
-         t: NZ
-       } = (0, GZ.J)(), gZ = (0, aZ.useRef)(null), IZ = "next" === sZ;
-       return (0, fQ.e)(gZ, IZ), (0, MZ.jsxs)("li", {
-         ref: gZ,
-         className: If()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${sZ}`, rZ > 0 && `CreatorPayoutTrackMilestone_far${rZ}`),
-         style: {
-           left: `${yZ}%`
+         player: Bh
+       } = hh, xh = "here" === hh.section, Vh = Rh(Bh), kh = xh && bh && null !== Bh.gamemode && Bh.can.gamemode;
+       return {
+         gamemode: kh,
+         roles: Vh,
+         fixedRole: 0 !== Vh.length || "none" === Bh.role && !kh ? null : Bh.role,
+         kick: xh && Bh.can.kick,
+         ban: Bh.can.ban,
+         unban: !1
+       }
+     }
+ 
+     function oh(hh, bh) {
+       return hh.here.filter((hh => hh.name !== bh && "none" === hh.role && hh.can.kick)).length
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1188-L1205` → after: `L1705-L1732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1705-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1705-L1732) · [Before (L1188-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1188-L1205)

```diff
-         children: [IZ && (0, MZ.jsx)("span", {
-           className: "CreatorPayoutTrackRays"
-         }), (0, MZ.jsx)("span", {
-           className: "CreatorPayoutTrackUsd",
-           children: NZ("creatorPayout:usd", {
-             amount: Df(fZ)
-           })
-         }), (0, MZ.jsx)("span", {
-           className: "CreatorPayoutTrackMarker",
-           children: "reached" === sZ && (0, MZ.jsx)(pZ.d, {
-             name: "check"
-           })
-         }), (0, MZ.jsxs)("span", {
-           className: "CreatorPayoutTrackGems",
-           children: [(0, MZ.jsx)(vf.g, {}), (0, Uf.d)(QZ)]
-         })]
- ... (2 more removed lines; see GitHub link above)
+         statusOf: hh => Oh.statusOf(hh, Date.now()),
+         showStatus: (hh, bh) => {
+           Oh.show(hh, bh)
+         },
+         isPending: hh => Oh.isPending(hh)
+       }), [hh, bh, Oh])
+     }
+ 
+     function vh() {
+       const [hh, bh] = (0, xh.useState)(new Map);
+       return {
+         get: bh => hh.get(bh),
+         hold: (0, xh.useCallback)(((hh, Bh, xh) => {
+           bh((bh => new Map(bh).set(hh, Bh))), xh.then((() => {
+             bh((bh => {
+               const Bh = new Map(bh);
+ ... (12 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1209` → after: `L1736-L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1736-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1736-L1742) · [Before (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1209)

```diff
-         track: fZ
+         pages: bh,
+         bodyRef: Bh,
+         innerRef: Vh,
+         tabsRef: kh,
+         mountedCount: Oh,
+         lastMounted: vh,
+         placeFocused: Zh
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1211-L1305` → after: `L1744-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1744-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1744-L1822) · [Before (L1211-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1211-L1305)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)(), {
-         milestones: aZ,
-         fill: sZ,
-         filled: yZ,
-         startUsd: rZ,
-         fadeFrom: NZ,
-         nextUsd: gZ
-       } = fZ, IZ = aZ.length, CZ = {
-         transform: `translateX(${0===yZ?"-100%":`max(${100*(yZ-1)}%, -100% + ${QQ}px)`})`
-       };
-       return (0, MZ.jsx)("div", {
-         className: "CreatorPayoutTrack",
-         children: (0, MZ.jsxs)("div", {
-           className: "CreatorPayoutTrackRoad",
- ... (79 more removed lines; see GitHub link above)
+       const Rh = (0, xh.useRef)(new Map),
+         [nh, oh] = (0, xh.useState)(null),
+         Wh = (0, xh.useRef)(nh),
+         Th = (0, xh.useRef)(0),
+         [Hh, th] = (0, xh.useState)(bh[0]),
+         fh = null !== nh && void 0 !== nh ? nh : bh.includes(Hh) ? Hh : bh[0],
+         Xh = (0, xh.useRef)(Zh);
+       Xh.current = Zh;
+       const Kh = hh => {
+           Wh.current = hh, oh(hh)
+         },
+         mh = hh => {
+           var bh;
+           const xh = Bh.current,
+             Vh = Rh.current.get(hh);
+           void 0 !== Vh && (!0 !== (null === (bh = Xh.current) || void 0 === bh ? void 0 : bh.call(Xh, Vh)) && (null === Vh.previousElementSibling ? xh.scrollTop = 0 : Vh.scrollIntoView({
+ ... (63 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1310-L1317` → after: `L1840-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1840-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1840-L1843) · [Before (L1310-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1310-L1317)

```diff
-         progress: fZ,
-         joined: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, GZ.J)(), sZ = Vf(fZ, (0, IZ.o)(NZ.p) ? sQ : aQ), {
-         fill: yZ,
-         unlockedUsd: gZ
+         label: bh,
+         icon: Bh,
+         placeholder: Vh,
+         onSubmit: oh
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1319-L1361` → after: `L1845-L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1845-L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1845-L1893) · [Before (L1319-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1319-L1361)

```diff
-       return (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsx)(pQ, {
-           track: sZ
-         }), QZ && (0, MZ.jsxs)("div", {
-           className: "CreatorPayoutFoot",
-           children: [(0, MZ.jsxs)("span", {
-             className: "CreatorPayoutLegend",
-             children: [yZ.rolledOver > 0 && (0, MZ.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, MZ.jsx)(ZQ, {
-                 part: "rolledOver"
-               }), aZ("creatorPayout:legendRolledOver")]
-             }), (0, MZ.jsxs)("span", {
-               className: "CreatorPayoutLegendItem",
-               children: [(0, MZ.jsx)(ZQ, {
-                 part: "gems"
- ... (27 more removed lines; see GitHub link above)
+       const Wh = (0, xh.useRef)(null),
+         [Th, Hh] = (0, xh.useState)(""),
+         [th, fh] = (0, xh.useState)("Enter"),
+         [Xh, Kh] = (0, xh.useState)(null);
+       (0, xh.useEffect)((() => {
+         if ("Success" !== th && "Error" !== th) return;
+         const hh = setTimeout((() => {
+           "Success" === th && Wh.current && (Wh.current.value = "", Hh("")), fh("Enter")
+         }), "Success" === th ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(hh)
+         }
+       }), [th]);
+       const mh = () => {
+         const hh = Th.trim();
+         "" !== hh && "Enter" === th && (fh("Loading"), oh(hh).then((hh => {
+ ... (33 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1369-L1371` → after: `L1919-L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1919-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1919-L1920) · [Before (L1369-L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1369-L1371)

```diff
-         isOwn: fZ,
-         joined: QZ,
-         state: aZ
+         visibility: bh,
+         onPick: Bh
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1375-L1407` → after: `L1924-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1924-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1924-L1967) · [Before (L1375-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1375-L1407)

```diff
-       } = (0, GZ.J)();
-       let rZ = kf;
-       return QZ && (rZ = "loaded" === aZ.status ? aZ.data : null), (0, MZ.jsxs)(WZ.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetisePayout",
-         children: [(0, MZ.jsxs)("div", {
-           className: "CreatorPayoutTitleRow",
-           children: [(0, MZ.jsxs)("h2", {
-             className: "StudioMonetiseSectionTitle",
-             children: [(0, MZ.jsx)(pZ.d, {
-               name: "coins"
-             }), sZ(fZ ? "creatorPayout:title" : "creatorPayout:titleDev")]
-           }), (0, MZ.jsx)(Wf, {})]
-         }), (0, MZ.jsx)("p", {
- ... (17 more removed lines; see GitHub link above)
+       } = (0, Oh.D)(), oh = (0, xh.useRef)([]);
+       return (0, Zh.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Vh("worldSocial:whoCanJoin"),
+         children: nh.map(((hh, xh) => {
+           const Oh = hh === bh;
+           return (0, Zh.jsxs)("button", {
+             ref: hh => {
+               oh.current[xh] = hh
+             },
+             type: "button",
+             className: kh()("WorldSocialTile", {
+               WorldSocialTileSelected: Oh
+             }),
+             "aria-pressed": Oh,
+ ... (28 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1414-L1420` → after: `L1982-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1982-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1982-L1984) · [Before (L1414-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1414-L1420)

```diff
-         load: {
-           state: QZ,
-           loadingMore: sZ,
-           loadMore: pZ,
-           onProduct: yZ,
-           onDeleted: rZ
-         }
+         pW: bh,
+         children: Bh,
+         ...vh
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1424-L1438` → after: `L1988-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1988-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1988-L1993) · [Before (L1424-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1424-L1438)

```diff
-       } = (0, GZ.J)(), gZ = (0, mZ.d)(), IZ = "loaded" === QZ.status ? QZ.data : null, CZ = (0, aZ.useMemo)((() => null === IZ ? [] : wZ(IZ)), [IZ]), KZ = (0, aZ.useMemo)((() => ({
-         onProduct: yZ,
-         onDeleted: rZ
-       })), [yZ, rZ]), vZ = null !== (fZ = null === IZ || void 0 === IZ ? void 0 : IZ.cursor) && void 0 !== fZ ? fZ : null;
-       return (0, MZ.jsx)(af, {
-         icon: "shield-halved",
-         title: NZ("creatorMonetise:queueTitle"),
-         failed: NZ("creatorMonetise:queueFailed"),
-         empty: NZ("creatorMonetise:queueEmpty"),
-         more: NZ("creatorMonetise:queueMore"),
-         status: QZ.status,
-         hasGames: CZ.length > 0,
-         loadingMore: sZ,
-         onMore: null === vZ ? null : () => {
-           pZ(vZ)
+       } = (0, xh.D)();
+       return (0, Oh.jsx)("div", {
+         className: "WhitelistTickRow",
+         "data-click-sound": "on",
+         onClick: () => {
+           bh.onChange(!bh.on)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1440-L1456` → after: `L1995-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1995-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L1995-L2018) · [Before (L1440-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1440-L1456)

```diff
-         children: CZ.map((ZZ => (0, MZ.jsx)(Qf, {
-           game: ZZ,
-           assets: gZ,
-           review: KZ
-         }, ZZ.schematicId)))
-       })
-     }
- 
-     function gQ() {
-       const {
-         dbId: ZZ
-       } = (0, sZ.H)(), fZ = (0, qZ.h)() && void 0 !== ZZ;
-       return (0, MZ.jsx)(qZ.d.Provider, {
-         value: fZ,
-         children: (0, MZ.jsx)(IQ, {
-           dbId: ZZ
- ... (1 more removed lines; see GitHub link above)
+         children: (0, Oh.jsx)(Vh.g, {
+           ...vh,
+           opensProfileCard: !1,
+           children: (0, Oh.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             "data-click-sound": "off",
+             onClick: hh => {
+               hh.stopPropagation()
+             },
+             children: [Bh, (0, Oh.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, Oh.jsx)(kh.c, {
+                 checked: bh.on,
+                 disabled: !1,
+                 ariaLabel: Zh("worldSocial:letJoin", {
+                   playerName: vh.playerSocialPreview.name
+ ... (8 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1462` → after: `L2044-L2047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2044-L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2044-L2047) · [Before (L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1462)

```diff
-         dbId: fZ
+         worldCode: bh,
+         message: Bh,
+         discordInvite: Vh,
+         pending: Kh
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1466-L1570` → after: `L2051-L2059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2051-L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2051-L2059) · [Before (L1466-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1466-L1570)

```diff
-       } = (0, GZ.J)(), sZ = (0, qZ.k)(), {
-         userContext: hZ
-       } = (0, gZ.d)(), oZ = (0, vZ.A)(fZ, {
-         refresh: !0
-       }), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), AZ = (0, aZ.useRef)(null), WZ = () => {
-         AZ.current ??= vZ.h.prefetch(hZ)
-       };
-       (0, aZ.useEffect)((() => () => {
-         var ZZ;
-         null === (ZZ = AZ.current) || void 0 === ZZ || ZZ.call(AZ)
-       }), []);
-       const SZ = void 0 === fZ,
-         LZ = SZ || sZ,
-         eZ = "loaded" === oZ.kind ? oZ.status.tab : null,
-         XZ = "loaded" === oZ.kind && "monetiseOnboarding" === eZ && null !== oZ.status.agreement,
-         dZ = "monetiseManage" === eZ || "monetiseRevoked" === eZ || XZ,
- ... (89 more removed lines; see GitHub link above)
+       } = (0, Oh.D)(), {
+         isTouchScreen: wh
+       } = (0, Rh.m)(["isTouchScreen"]), [lh] = (0, xh.useState)(wh), Ch = Zh.featureFlags.canUseInviteLinks || (0, oh.c)(), ih = (0, Th.j)(Ch && null === Bh), [Yh, Qh] = (0, oh.k)(), Lh = (0, xh.useRef)(null);
+       if (null !== Bh) return (0, Xh.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, Xh.jsx)(th.b, {
+           name: "lock"
+         }), (0, Xh.jsx)("span", {
+           children: Bh
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1573-L1591` → after: `L2062-L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2062-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2062-L2081) · [Before (L1573-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1573-L1591)

```diff
-       const {
-         status: Qf
-       } = oZ, af = LZ && "monetiseManage" === Qf.tab ? Qf.agreement : null, sf = {
-         onPointerEnter: WZ,
-         onPointerDown: WZ,
-         onClick: () => {
-           WZ(), AZ.current = null, bZ(!0)
-         }
-       }, pf = (0, MZ.jsxs)(MZ.Fragment, {
-         children: [(0, MZ.jsx)(pZ.d, {
-           name: "file-lines"
-         }), QZ("creatorMonetise:agreementTitle")]
-       }), rf = (0, MZ.jsx)(NQ, {
-         load: jZ
-       }), gf = EZ && (0, MZ.jsx)(RZ, {
-         owner: LZ ? null : Qf,
- ... (3 more removed lines; see GitHub link above)
+       const ph = Ch ? ih : bh,
+         dh = lh && Ch && (0, oh.d)(),
+         Ih = hh => {
+           null !== ph && (0, oh.g)(ph, {
+             useShareSheet: hh,
+             shareText: mh("socialBar:worldLinkShareText"),
+             onOutcome: hh => {
+               if ((0, nh.reportAnalyticsClick)({
+                   id: "world_social.copy_link",
+                   value: "copied" !== hh || Ch ? hh : "code"
+                 }), "copied" === hh) Qh();
+               else if ("failed" === hh) {
+                 var bh;
+                 null === (bh = Lh.current) || void 0 === bh || bh.focus(), vh.f.showMessage({
+                   translationKey: "partyBar:copyFailed"
+                 })
+ ... (4 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1593-L1616` → after: `L2083-L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2083-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2083-L2099) · [Before (L1593-L1616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1593-L1616)

```diff
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [ff, EZ && (0, MZ.jsxs)("div", {
-           className: "StudioPageHeader",
-           children: [(0, MZ.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: LZ ? QZ("creatorMonetise:tab") : (0, vZ.r)(QZ, Qf)
-           }), af && !sZ && (0, MZ.jsx)(rZ.g, {
-             ...sf,
-             children: pf
-           }), af && sZ && (0, MZ.jsxs)("div", {
-             className: "CreatorViewAgreement",
-             children: [(0, MZ.jsx)(rZ.g, {
-               disabled: !0,
-               children: pf
-             }), (0, MZ.jsx)("span", {
-               className: "CreatorViewNote",
- ... (8 more removed lines; see GitHub link above)
+         className: kh()("WorldSocialLinkRow", {
+           WorldSocialLinkRowShares: dh
+         }),
+         children: [!Ch && (0, Xh.jsx)("span", {
+           className: "WorldSocialCodeLabel",
+           children: mh("worldSocial:worldCode")
+         }), (0, Xh.jsx)(fh.c, {
+           as: "input",
+           level: 2,
+           surface: "input",
+           ref: Lh,
+           className: "WorldSocialLink",
+           readOnly: !0,
+           value: null !== ph && void 0 !== ph ? ph : "",
+           "aria-label": mh(Ch ? "worldSocial:worldLink" : "worldSocial:worldCode"),
+           onFocus: hh => {
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1618-L1627` → after: `L2101-L2104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2101-L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2101-L2104) · [Before (L1618-L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1618-L1627)

```diff
-         }), "monetiseRevoked" === Qf.tab && LZ && (0, MZ.jsx)(KZ.d, {
-           status: Qf
-         }), DZ && gf, (dZ || "monetiseOnboarding" === Qf.tab && LZ) && (0, MZ.jsx)(rQ, {
-           isOwn: LZ,
-           joined: dZ,
-           state: iZ
-         }), !DZ && gf, FZ && !BZ && rf, FZ && (0, MZ.jsx)(Nf, {
-           load: TZ
-         }), cZ && af && (0, MZ.jsx)(CZ.d, {
-           close: () => {
+         }), (0, Xh.jsxs)(Hh.c, {
+           className: "WorldSocialCopy",
+           disabled: Kh || null === ph,
+           onClick: () => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1630-L1633` → after: `L2107-L2125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2107-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2107-L2125) · [Before (L1630-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1630-L1633)

```diff
-           mode: {
-             kind: "read",
-             accepted: af
-           }
+           children: [(0, Xh.jsx)(th.b, {
+             name: Yh ? "check" : "copy"
+           }), " ", mh(Yh ? "general:copied" : "general:copy")]
+         }), Vh && (0, Xh.jsxs)(Hh.c, {
+           className: "WorldSocialCopy",
+           disabled: Kh,
+           onClick: Wh.openDiscordInvite,
+           children: [(0, Xh.jsx)(th.b, {
+             name: "user-plus"
+           }), " ", mh("general:invite")]
+         }), dh && (0, Xh.jsxs)(Hh.c, {
+           className: "WorldSocialShare",
+           disabled: Kh || null === ph,
+           onClick: () => {
+             Ih(!0)
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1638` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2130) · [Before (L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1638)

```diff
-   8533: (ZZ, fZ, QZ) => {
+   42913: (hh, bh, Bh) => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1640` → after: `L2132-L2134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2132-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2132-L2134) · [Before (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1640)

```diff
-       d: () => rZ
+       e: () => Th,
+       h: () => Wh,
+       i: () => oh
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1642-L1646` → after: `L2136-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2136-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2136-L2157) · [Before (L1642-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1642-L1646)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(2269),
-       yZ = QZ(1395);
+     var xh = Bh(391),
+       Vh = Bh(1467),
+       kh = Bh(2139),
+       Oh = Bh(3860),
+       vh = Bh(3306),
+       Zh = Bh(1924),
+       Rh = Bh(42916),
+       nh = Bh(1364);
+ 
+     function oh(hh, bh) {
+       var Bh;
+       return {
+         isError: !1,
+         name: hh,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== bh && void 0 !== bh ? bh : {},
+ ... (6 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1650-L1653` → after: `L2161-L2168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2161-L2168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2161-L2168) · [Before (L1650-L1653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1650-L1653)

```diff
-         children: fZ,
-         className: QZ,
-         padDefaultFocus: sZ = !1,
-         onScrolledToEnd: rZ
+         player: bh,
+         isFriend: Bh = !1,
+         status: xh,
+         showLocation: Zh = void 0 === xh,
+         pW: oh,
+         onSendFriendRequest: Wh,
+         actions: Th,
+         zIndex: Hh
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1655-L1668` → after: `L2170-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2170-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2170-L2196) · [Before (L1655-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1655-L1668)

```diff
-       const NZ = (0, aZ.useRef)(null),
-         {
-           after: gZ
-         } = (0, pZ.k)(NZ, "y");
-       return (0, aZ.useEffect)((() => {
-         gZ || null === rZ || void 0 === rZ || rZ()
-       }), [gZ, rZ]), (0, yZ.jsx)("div", {
-         ref: NZ,
-         className: GZ()("ScrollToEndText", QZ, {
-           ScrollToEndTextMoreBelow: gZ
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-pad-default-focus": sZ || void 0,
+       const {
+         t: th
+       } = (0, Vh.D)();
+       let fh = xh;
+       null !== oh && void 0 !== oh && oh.on && (fh = (0, nh.jsxs)(nh.Fragment, {
+         children: [null !== xh && void 0 !== xh ? xh : (0, nh.jsx)(vh.c, {
+           socialPreview: bh
+         }), (0, nh.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", th("worldSocial:canJoin")]
+         })]
+       }));
+       const Xh = {
+         playerSocialPreview: bh,
+         isFriend: Bh,
+         hideFriendBadge: !0,
+ ... (11 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1900` → after: `L2207-L2213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2207-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2207-L2213) · [Before (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1900)

```diff
-         threshold: fZ
+         row: bh,
+         pW: Bh,
+         canInvite: xh,
+         pending: kh,
+         invited: Oh,
+         onInvite: vh,
+         zIndex: Rh
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1902-L1918` → after: `L2215-L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2215-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2215-L2232) · [Before (L1902-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1902-L1918)

```diff
-       return Number.isFinite(fZ)
-     }));
- 
-     function pZ(ZZ) {
-       const fZ = Math.abs(ZZ),
-         QZ = ZZ < 0 ? "-" : "";
-       for (const {
-           threshold: aZ,
-           suffix: sZ
-         }
-         of GZ)
-         if (fZ >= aZ) {
-           const ZZ = fZ / aZ;
-           if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
-           let GZ;
-           return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
- ... (1 more removed lines; see GitHub link above)
+       const {
+         t: oh
+       } = (0, Vh.D)(), Th = "online" === bh.place ? Zh.c : Zh.f;
+       return (0, nh.jsx)(Wh, {
+         player: bh.friend,
+         isFriend: !0,
+         status: "here" === bh.place ? oh("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+         pW: Bh,
+         zIndex: Rh,
+         actions: xh && (0, nh.jsx)(Th, {
+           className: "WorldSocialInvite SmallTextLight",
+           disabled: kh || Oh,
+           onClick: vh,
+           ariaLabel: `${oh("worldSocial:invite")} ${bh.friend.name}`,
+           children: oh(Oh ? "worldSocial:invited" : "worldSocial:invite")
+ ... (2 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1921` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2235) · [Before (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1921)

```diff
-   10036: (ZZ, fZ, QZ) => {
+   42899: (hh, bh, Bh) => {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1934-L1939` → after: `L2238-L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2238-L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2238-L2239) · [Before (L1934-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1934-L1939)

```diff
-       g: () => uZ,
-       i: () => CZ,
-       m: () => gZ,
-       p: () => GZ,
-       t: () => sZ,
-       w: () => nZ
+       h: () => Zh,
+       k: () => Th
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1941-L1943` → after: `L2241-L2245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2241-L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2241-L2245) · [Before (L1941-L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1941-L1943)

```diff
-     var aZ = QZ(8460);
-     const sZ = 2e3,
-       GZ = 2e4;
+     var xh = Bh(52),
+       Vh = Bh(3127),
+       kh = Bh(2678),
+       Oh = Bh(1391),
+       vh = Bh(2150);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1946` → after: `L2248-L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2248-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2248-L2255) · [Before (L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1946)

```diff
-       return ZZ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       const bh = {
+         lobbyName: hh,
+         answer: null,
+         response: Vh.e.getSocialSettings(hh)
+       };
+       return bh.response.then((hh => {
+         bh.answer = hh
+       })), bh
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1950` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2260) · [Before (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1950)

```diff
-       return ZZ.replace(/\$/g, "\\$")
+       Rh.set(hh.lobbyName, hh)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1952` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2262) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1952)

```diff
-     const rZ = /[.!?](?=\s|\*|_|$)|\n|$/g;
+     const oh = new Map;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1954-L1957` → after: `L2264-L2266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2264-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2264-L2266) · [Before (L1954-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1954-L1957)

```diff
-     function NZ(ZZ, fZ) {
-       rZ.lastIndex = fZ;
-       const QZ = rZ.exec(ZZ);
-       return QZ.index + QZ[0].length
+     function Wh() {
+       var hh, bh;
+       return null !== (hh = null === (bh = Oh.userContextManager.peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1961` → after: `L2270-L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2270-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2270-L2365) · [Before (L1961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1961)

```diff
-       return (0, aZ.t)(ZZ, /\s+/g, (0, aZ.q)(".!?")).flatMap((ZZ => ZZ.split("\n")))
+       const [bh] = (0, xh.useState)((() => function(hh) {
+         var bh;
+         const Bh = null !== (bh = Rh.get(hh)) && void 0 !== bh ? bh : null;
+         return null !== Bh && void 0 !== Bh && Bh.answer && "error" in Bh.answer ? null : Bh
+       }(hh))), [Bh] = (0, xh.useState)((() => function(hh, bh) {
+         if (null !== bh && void 0 !== bh && bh.answer && "settings" in bh.answer) return {
+           settings: bh.answer.settings,
+           cached: !1
+         };
+         const Bh = function(hh) {
+           var bh;
+           if (!hh) return null;
+           const Bh = "owner" === hh.you.role || "coOwner" === hh.you.role;
+           return {
+             visibility: hh.visibility,
+             canManage: Bh,
+ ... (80 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1963` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2367-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2367-L2368) · [Before (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1963)

```diff
- 
+   },
+   42905: (hh, bh, Bh) => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1965-L1969` → after: `L2370-L2373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2370-L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2370-L2373) · [Before (L1965-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1965-L1969)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
-       const aZ = [...ZZ.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ZZ => ZZ.index)),
-         sZ = aZ.filter((ZZ => ZZ < fZ)),
-         GZ = aZ.find((ZZ => ZZ >= QZ));
-       return [0 === sZ.length ? 0 : sZ.at(-1) + 1, void 0 === GZ ? ZZ.length : GZ + 1]
+       const Bh = bh.toLowerCase();
+       for (const xh of hh)
+         if (xh.toLowerCase() === Bh) return !0;
+       return !1
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1972-L1974` → after: `L2376-L2390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2376-L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2376-L2390) · [Before (L1972-L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1972-L1974)

```diff
-     function CZ(ZZ, fZ) {
-       const QZ = ZZ.charCodeAt(fZ - 1);
-       return ZZ.slice(0, fZ > 0 && fZ < ZZ.length && QZ >= 55296 && QZ <= 56319 ? fZ - 1 : fZ)
+     function Vh(hh, bh, Bh) {
+       const Vh = [],
+         kh = [],
+         Oh = [];
+       for (const vh of hh) !vh.isError && vh.name && ("inGame" === vh.location.status && vh.location.inLobbyName === bh || xh(Bh, vh.name) ? kh.push({
+         friend: vh,
+         place: "here"
+       }) : "offline" === vh.location.status ? Oh.push({
+         friend: vh,
+         place: "offline"
+       }) : Vh.push({
+         friend: vh,
+         place: "online"
+       }));
+       return [...Vh, ...kh, ...Oh]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1977-L1978` → after: `L2393-L2397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2393-L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2393-L2397) · [Before (L1977-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1977-L1978)

```diff
-     function KZ(ZZ, fZ) {
-       return `${fZ}${ZZ.replace(/\\/g,"\\\\").split(fZ).join(`\\${fZ}`)}${fZ}`
+     function kh(hh, bh, Bh) {
+       const Vh = [],
+         kh = hh.flatMap((hh => "here" === hh.place ? [hh.friend.name] : []));
+       for (const Oh of [...kh, ...bh]) xh(Vh, Oh) || xh(Bh, Oh) || Vh.push(Oh);
+       return Vh
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L1982` → after: `L2400-L2401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2400-L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2400-L2401) · [Before (L1981-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1981-L1982)

```diff
-     function vZ(ZZ) {
-       return ZZ.charAt(0).toUpperCase() + ZZ.slice(1)
+     function Oh(hh, bh) {
+       return null === hh || void 0 === hh || !hh.canManage || xh(hh.whitelist, bh) ? "none" : "whitelist" === hh.visibility ? "required" : "quiet"
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1986` → after: `L2405-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2405-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2405-L2409) · [Before (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1986)

```diff
-       return Math.round(ZZ).toLocaleString("en-US")
+       if (null === hh) return !0;
+       const {
+         visibility: bh
+       } = hh;
+       return "public" === bh || "unlisted" === bh || "whitelist" === bh && hh.canManage
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1989-L1990` → after: `L2412-L2423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2412-L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2412-L2423) · [Before (L1989-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1989-L1990)

```diff
-     function qZ(ZZ) {
-       return ZZ.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ZZ => "" !== ZZ))
+     function Zh(hh, bh, Bh) {
+       if (Bh) {
+         const Bh = bh.filter((bh => !xh(hh.whitelist, bh)));
+         return {
+           ...hh,
+           whitelist: [...hh.whitelist, ...Bh]
+         }
+       }
+       return {
+         ...hh,
+         whitelist: hh.whitelist.filter((hh => !xh(bh, hh)))
+       }
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1995-L1999` → after: `L2427-L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2427-L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2427-L2429) · [Before (L1995-L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L1995-L1999)

```diff
-       return qZ(ZZ).filter((ZZ => ZZ.length >= zZ && !/\d/.test(ZZ))).map((ZZ => `${ZZ} ${fZ}`))
-     }
- 
-     function oZ(ZZ) {
-       return ZZ.split(/[\s:_]+/).filter((ZZ => "" !== ZZ)).map(pZ).join("[`:_\\s]+")
+       const Bh = [];
+       for (let xh = 0; xh < hh.length; xh += bh) Bh.push(hh.slice(xh, xh + bh));
+       return Bh
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2002-L2003` → after: `L2448-L2461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2448-L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2448-L2461) · [Before (L2002-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L2002-L2003)

```diff
-     function nZ(ZZ) {
-       return qZ(ZZ.split(".").pop())
+     function kh() {
+       const hh = (0, Vh.h)("lobbyLeaderboardInfo");
+       return (0, xh.useMemo)((() => function(hh) {
+         if (null === hh) return null;
+         const bh = Object.entries(hh),
+           Bh = bh.filter((hh => {
+             let [, bh] = hh;
+             return void 0 !== bh
+           }));
+         if (Bh.length === bh.length) return hh;
+         const xh = Object.fromEntries(Bh),
+           Vh = Object.keys(hh).filter((hh => !Object.hasOwn(xh, hh)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vh.join(", ")}`), xh
+       }(hh)), [hh])
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2007` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2510) · [Before (L2007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L2007)

```diff
-       return ZZ.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       return nh.includes(hh)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2011-L2017` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/153.js#L2514) · [Before (L2011-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/153.js#L2011-L2017)

```diff
-       let fZ = null;
-       return () => {
-         const QZ = fZ ??= ZZ();
-         return QZ.catch((() => {
-           fZ === QZ && (fZ = null)
-         })), QZ
-       }
+       return oh.includes(hh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L6) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L21)

```diff
-   8575: (ZZ, fZ) => {
-     fZ.e = function(ZZ, fZ) {
-       if (ZZ && fZ) {
-         var QZ = Array.isArray(fZ) ? fZ : fZ.split(","),
-           aZ = ZZ.name || "",
-           sZ = (ZZ.type || "").toLowerCase(),
-           GZ = sZ.replace(/\/.*$/, "");
-         return QZ.some((function(ZZ) {
-           var fZ = ZZ.trim().toLowerCase();
-           return "." === fZ.charAt(0) ? aZ.toLowerCase().endsWith(fZ) : fZ.endsWith("/*") ? GZ === fZ.replace(/\/.*$/, "") : sZ === fZ
-         }))
-       }
-       return !0
-     }
-   },
-   8552: (ZZ, fZ, QZ) => {
- ... (2 more removed lines; see GitHub link above)
+   10222: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => oB
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L23-L25` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L51) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L23-L25)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(8558),
-       GZ = QZ.n(sZ);
+     Bh(8482);
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(1467),
+       Oh = Bh(1835),
+       vh = Bh(1937),
+       Zh = Bh(1924),
+       Rh = Bh(1384),
+       nh = Bh(1388),
+       oh = Bh(1114),
+       Wh = Bh(10226),
+       Th = Bh(10229),
+       Hh = Bh(7804),
+       th = Bh(10240),
+       fh = Bh(10183),
+       Xh = Bh(10199),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L27-L35` → after: `L53-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L53-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L53-L106) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L27-L35)

```diff
-     function pZ(ZZ, fZ, QZ, aZ) {
-       return new(QZ || (QZ = Promise))((function(sZ, GZ) {
-         function pZ(ZZ) {
-           try {
-             rZ(aZ.next(ZZ))
-           } catch (fZ) {
-             GZ(fZ)
-           }
-         }
+     function Nh(hh) {
+       var bh, Bh;
+       let {
+         game: xh,
+         opening: Vh,
+         dimmed: Zh,
+         failed: Rh,
+         onOpen: nh
+       } = hh;
+       const {
+         t: oh
+       } = (0, kh.D)();
+       return (0, Ih.jsxs)("li", {
+         children: [(0, Ih.jsxs)("button", {
+           type: "button",
+           className: "StudioMonetiseGame",
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L37-L41` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L108-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L108-L134) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L37-L41)

```diff
-         function yZ(ZZ) {
-           try {
-             rZ(aZ.throw(ZZ))
-           } catch (fZ) {
-             GZ(fZ)
+     function gh(hh) {
+       let {
+         games: bh
+       } = hh;
+       const {
+         userContext: Bh
+       } = (0, nh.e)(), Vh = (0, ih.useNavigatePreserveSearch)(), [kh, Oh] = (0, xh.useState)(null), [vh, Zh] = (0, xh.useState)(null), Rh = (0, dh.b)();
+       return (0, Ih.jsx)(Ih.Fragment, {
+         children: bh.map((hh => (0, Ih.jsx)(Nh, {
+           game: hh,
+           opening: kh === hh.schematicId,
+           dimmed: null !== kh && kh !== hh.schematicId,
+           failed: vh === hh.schematicId,
+           onOpen: () => {
+             (async hh => {
+               if (null === kh) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L43-L52` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L136-L137) · [Before (L43-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L43-L52)

```diff
-         }
- 
-         function rZ(ZZ) {
-           var fZ;
-           ZZ.done ? sZ(ZZ.value) : (fZ = ZZ.value, fZ instanceof QZ ? fZ : new QZ((function(ZZ) {
-             ZZ(fZ)
-           }))).then(pZ, yZ)
-         }
-         rZ((aZ = aZ.apply(ZZ, fZ || [])).next())
-       }))
+         }, hh.schematicId)))
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L55-L63` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L179-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L179-L204) · [Before (L55-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L55-L63)

```diff
-     function yZ(ZZ, fZ) {
-       var QZ, aZ, sZ, GZ, pZ = {
-         label: 0,
-         sent: function() {
-           if (1 & sZ[0]) throw sZ[1];
-           return sZ[1]
-         },
-         trys: [],
-         ops: []
+     function sh() {
+       var hh, bh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), {
+         userContext: Vh
+       } = (0, nh.e)(), [vh, Rh] = (0, Ch.l)(), oh = null !== (hh = null === (bh = vh.get(Sh)) || void 0 === bh ? void 0 : bh.trim()) && void 0 !== hh ? hh : "", [Wh, Th] = (0, xh.useState)(oh), [th, fh] = (0, xh.useState)(!1), [Xh, Kh] = (0, xh.useState)(null), wh = (0, xh.useRef … [truncated]
+         const bh = ++wh.current;
+         fh(!0), async function(hh, bh) {
+           const [Bh, xh] = await Promise.allSettled([bh.length > mh.h ? null : (0, Hh.n)(hh, bh), ah(hh, bh)]);
+           for (const Vh of [Bh, xh]) "rejected" === Vh.status && console.error("Failed to search for a creator", Vh.reason);
+           return {
+             player: Bh,
+             games: xh
+           }
+         }(Vh, hh).then((hh => {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L65-L71` → after: `L206-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L206-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L206-L249) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L65-L71)

```diff
-       return GZ = {
-         next: yZ(0),
-         throw: yZ(1),
-         return: yZ(2)
-       }, "function" === typeof Symbol && (GZ[Symbol.iterator] = function() {
-         return this
-       }), GZ;
+       return (0, xh.useEffect)((() => {
+         Th(oh), null !== lh.current && (lh.current.value = oh), "" === oh ? (wh.current++, Kh(null), fh(!1)) : Yh(oh)
+       }), [oh]), (0, ph.b)(ih, th), (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
+         children: [(0, Ih.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, Ih.jsx)(Oh.b, {
+             name: "magnifying-glass"
+           }), Bh("creatorMonetise:findTitle")]
+         }), (0, Ih.jsxs)("div", {
+           className: "StudioMonetiseCreatorFinderSearch",
+           children: [(0, Ih.jsx)(Lh.b, {
+             domRef: lh,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L73-L128` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L251-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L251-L278) · [Before (L73-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L73-L128)

```diff
-       function yZ(yZ) {
-         return function(rZ) {
-           return function(yZ) {
-             if (QZ) throw new TypeError("Generator is already executing.");
-             for (; GZ && (GZ = 0, yZ[0] && (pZ = 0)), pZ;) try {
-               if (QZ = 1, aZ && (sZ = 2 & yZ[0] ? aZ.return : yZ[0] ? aZ.throw || ((sZ = aZ.return) && sZ.call(aZ), 0) : aZ.next) && !(sZ = sZ.call(aZ, yZ[1])).done) return sZ;
-               switch (aZ = 0, sZ && (yZ = [2 & yZ[0], sZ.value]), yZ[0]) {
-                 case 0:
-                 case 1:
-                   sZ = yZ;
-                   break;
-                 case 4:
-                   return pZ.label++, {
-                     value: yZ[1],
-                     done: !1
-                   };
- ... (40 more removed lines; see GitHub link above)
+     function Gh(hh) {
+       let {
+         canEdit: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = (0, Ih.jsxs)(Ih.Fragment, {
+         children: [Bh("creatorMonetise:noGamesLink"), (0, Ih.jsx)(Oh.b, {
+           name: "arrow-right"
+         })]
+       });
+       return (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, Ih.jsx)(Oh.b, {
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L132-L151` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L281-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L281-L320) · [Before (L132-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L132-L151)

```diff
-     function rZ(ZZ, fZ) {
-       var QZ = "function" === typeof Symbol && ZZ[Symbol.iterator];
-       if (!QZ) return ZZ;
-       var aZ, sZ, GZ = QZ.call(ZZ),
-         pZ = [];
-       try {
-         for (;
-           (void 0 === fZ || fZ-- > 0) && !(aZ = GZ.next()).done;) pZ.push(aZ.value)
-       } catch (yZ) {
-         sZ = {
-           error: yZ
-         }
-       } finally {
-         try {
-           aZ && !aZ.done && (QZ = GZ.return) && QZ.call(GZ)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function yh(hh) {
+       let {
+         game: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), xh = (0, fh.l)(), Vh = bh.products.filter((hh => "membership" === hh.kind)).length, vh = bh.products.filter(qh.m).length, Zh = bh.products.filter(jh.s).length;
+       return (0, Ih.jsx)("li", {
+         children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, Xh.g)(bh.schematicId, xh),
+           children: [(0, Ih.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, Ih.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: bh.published ? bh.name : Bh("creatorMonetise:gameDraft", {
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L154-L157` → after: `L323-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L323-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L323-L376) · [Before (L154-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L154-L157)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       if (QZ || 2 === arguments.length)
-         for (var aZ, sZ = 0, GZ = fZ.length; sZ < GZ; sZ++) !aZ && sZ in fZ || (aZ || (aZ = Array.prototype.slice.call(fZ, 0, sZ)), aZ[sZ] = fZ[sZ]);
-       return ZZ.concat(aZ || Array.prototype.slice.call(fZ))
+     function Ph(hh) {
+       let {
+         owner: bh,
+         justAccepted: Bh,
+         state: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)(), Zh = null === bh, Rh = "loaded" === xh.status ? xh.data : null, nh = null === Rh ? 0 : (0, Dh.c)(Rh);
+       return (0, Ih.jsxs)(Ih.Fragment, {
+         children: [Bh && (0, Ih.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, Ih.jsx)(Oh.b, {
+             name: "circle-check"
+           }), Vh("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === bh || void 0 === bh ? void 0 : bh.tab) && (0, Ih.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L159-L242` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L378-L380) · [Before (L159-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var gZ = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
-       ["bz", "application/x-bzip"],
-       ["bz2", "application/x-bzip2"],
-       ["cda", "application/x-cdf"],
-       ["csh", "application/x-csh"],
-       ["css", "text/css"],
- ... (68 more removed lines; see GitHub link above)
+     var rh = Bh(8411),
+       Uh = Bh(10051),
+       Ah = Bh(10456);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L245-L268` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L383-L385) · [Before (L245-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L245-L268)

```diff
-       var QZ = function(ZZ) {
-         var fZ = ZZ.name;
-         if (fZ && -1 !== fZ.lastIndexOf(".") && !ZZ.type) {
-           var QZ = fZ.split(".").pop().toLowerCase(),
-             aZ = gZ.get(QZ);
-           aZ && Object.defineProperty(ZZ, "type", {
-             value: aZ,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return ZZ
-       }(ZZ);
-       if ("string" !== typeof QZ.path) {
-         var aZ = ZZ.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       const Bh = new Set(hh);
+       for (const xh of bh) Bh.add(xh.product.schematicId);
+       return [...Bh]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L273` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L389-L399) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L273)

```diff
-       return "object" === typeof ZZ && null !== ZZ
+       let {
+         items: bh,
+         games: Bh
+       } = hh;
+       return Bh.flatMap((hh => {
+         const Bh = bh.filter((bh => bh.product.schematicId === hh));
+         return 0 === Bh.length ? [] : [{
+           schematicId: hh,
+           items: Bh
+         }]
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L277-L279` → after: `L403-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L403-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L403-L408) · [Before (L277-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L277-L279)

```diff
-       return hZ(ZZ.target.files).map((function(ZZ) {
-         return IZ(ZZ)
-       }))
+       var bh;
+       let {
+         schematicId: Bh,
+         items: xh
+       } = hh;
+       return null !== (bh = xh[0].gameName) && void 0 !== bh ? bh : Bh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L283-L296` → after: `L412-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L412-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L412-L428) · [Before (L283-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L283-L296)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           switch (fZ.label) {
-             case 0:
-               return [4, Promise.all(ZZ.map((function(ZZ) {
-                 return ZZ.getFile()
-               })))];
-             case 1:
-               return [2, fZ.sent().map((function(ZZ) {
-                 return IZ(ZZ)
-               }))]
-           }
-         }))
-       }))
+       let {
+         items: bh,
+         gamesWithMore: Bh,
+         cursor: xh
+       } = hh;
+       return {
+         games: Eh({
+           items: bh,
+           games: Mh([], bh)
+         }).map((hh => ({
+           ...hh,
+           more: Bh.includes(hh.schematicId) ? {
+             from: null
+           } : null
+         }))),
+         cursor: xh
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L317` → after: `L434-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L434-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L434-L499) · [Before (L299-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L299-L317)

```diff
-     function qZ(ZZ, fZ) {
-       return pZ(this, void 0, void 0, (function() {
-         var QZ;
-         return yZ(this, (function(aZ) {
-           switch (aZ.label) {
-             case 0:
-               return ZZ.items ? (QZ = hZ(ZZ.items).filter((function(ZZ) {
-                 return "file" === ZZ.kind
-               })), "drop" !== fZ ? [2, QZ] : [4, Promise.all(QZ.map(oZ))]) : [3, 2];
-             case 1:
-               return [2, zZ(nZ(aZ.sent()))];
-             case 2:
-               return [2, zZ(hZ(ZZ.files).map((function(ZZ) {
-                 return IZ(ZZ)
-               })))]
-           }
- ... (3 more removed lines; see GitHub link above)
+     function Vb() {}
+     const kb = (0, xh.memo)((function(hh) {
+       var bh, Bh;
+       let {
+         game: xh,
+         counts: Vh,
+         players: vh,
+         assets: Zh,
+         review: Rh,
+         footer: nh
+       } = hh;
+       const {
+         t: oh
+       } = (0, kh.D)(), {
+         schematicId: Wh,
+         items: Th
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L320-L322` → after: `L502-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L502-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L502-L542) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L320-L322)

```diff
-       return ZZ.filter((function(ZZ) {
-         return -1 === CZ.indexOf(ZZ.name)
-       }))
+       let {
+         icon: bh,
+         title: Bh,
+         failed: xh,
+         empty: Vh,
+         more: kh,
+         status: Rh,
+         hasGames: nh,
+         loadingMore: oh,
+         onMore: Wh,
+         children: Th
+       } = hh;
+       return (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L326-L331` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L547-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L547-L556) · [Before (L326-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L326-L331)

```diff
-       if (null === ZZ) return [];
-       for (var fZ = [], QZ = 0; QZ < ZZ.length; QZ++) {
-         var aZ = ZZ[QZ];
-         fZ.push(aZ)
-       }
-       return fZ
+       const [bh, Bh] = (0, xh.useState)(!1);
+       return [bh, (0, xh.useCallback)((bh => {
+         Bh(!0), bh.catch((bh => {
+           console.error(`Failed to load more: ${hh}`, bh), vb.NotificationProvider.showAlertPopup({
+             title: hh
+           })
+         })).finally((() => {
+           Bh(!1)
+         }))
+       }), [hh])]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L335-L337` → after: `L561-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L561-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L561-L617) · [Before (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L335-L337)

```diff
-       if ("function" !== typeof ZZ.webkitGetAsEntry) return JZ(ZZ);
-       var fZ = ZZ.webkitGetAsEntry();
-       return fZ && fZ.isDirectory ? bZ(fZ) : JZ(ZZ)
+       const {
+         userContext: bh,
+         isUserContextUpdating: Bh
+       } = (0, nh.e)(), [Vh, kh] = (0, xh.useState)(0), [Oh, vh] = (0, xh.useState)(0);
+       (0, xh.useEffect)((() => {
+         const hh = setTimeout((() => {
+           vh(Vh)
+         }), Rb);
+         return () => {
+           clearTimeout(hh)
+         }
+       }), [Vh]);
+       const [Zh, Rh] = (0, Uh.g)((async () => hb(await (0, th.v)(bh, null))), [bh, Oh], hh && !Bh, "Failed to load creator products on sale", {
+         keepOnReload: () => !0,
+         keepOnFailedReload: !0
+       }), oh = (0, xh.useCallback)((async hh => {
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L340-L343` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L703-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L703-L718) · [Before (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L340-L343)

```diff
-     function nZ(ZZ) {
-       return ZZ.reduce((function(ZZ, fZ) {
-         return NZ(NZ([], rZ(ZZ), !1), rZ(Array.isArray(fZ) ? nZ(fZ) : [fZ]), !1)
-       }), [])
+     function wb() {
+       const {
+         t: hh
+       } = (0, kh.D)(), {
+         userContext: bh
+       } = (0, nh.e)(), Bh = (0, fh.l)(), xh = bh.isLoggedIn();
+       return (0, Ih.jsx)(Zh._, {
+         className: "StudioMonetiseFix",
+         disabled: Bh,
+         onClick: Bh ? void 0 : () => {
+           xh ? tb.f.openAccountSettings() : (0, fb.e)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: hh(xh ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L346-L350` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L721-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L721-L733) · [Before (L346-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L346-L350)

```diff
-     function JZ(ZZ) {
-       var fZ = ZZ.getAsFile();
-       if (!fZ) return Promise.reject("".concat(ZZ, " is not a File"));
-       var QZ = IZ(fZ);
-       return Promise.resolve(QZ)
+     function lb() {
+       const {
+         t: hh
+       } = (0, kh.D)(), bh = (0, fh.l)();
+       return (0, Ih.jsx)(Zh._, {
+         className: "StudioMonetiseFix",
+         disabled: bh,
+         href: zh.p.myGames,
+         onClick: () => {
+           (0, ih.navigatePreserveSearch)(zh.p.myGames)
+         },
+         children: hh("studio:myGames")
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L354-L356` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L737-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L737-L770) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L354-L356)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           return [2, ZZ.isDirectory ? bZ(ZZ) : AZ(ZZ)]
+       let {
+         status: bh,
+         isOwn: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)();
+       return (0, Ih.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: Hh.h.map((hh => {
+           const Vh = bh.requirements[hh];
+           return (0, Ih.jsxs)(Qh.c, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: Hb()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L358` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L772) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L358)

```diff
-       }))
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L362-L388` → after: `L776-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L776-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L776-L830) · [Before (L362-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L362-L388)

```diff
-       var fZ = ZZ.createReader();
-       return new Promise((function(ZZ, QZ) {
-         var aZ = [];
-         ! function sZ() {
-           var GZ = this;
-           fZ.readEntries((function(fZ) {
-             return pZ(GZ, void 0, void 0, (function() {
-               var GZ, pZ, rZ;
-               return yZ(this, (function(yZ) {
-                 switch (yZ.label) {
-                   case 0:
-                     if (fZ.length) return [3, 5];
-                     yZ.label = 1;
-                   case 1:
-                     return yZ.trys.push([1, 3, , 4]), [4, Promise.all(aZ)];
-                   case 2:
- ... (11 more removed lines; see GitHub link above)
+       let {
+         status: bh,
+         isOwn: Bh,
+         onAccepted: Vh
+       } = hh;
+       const {
+         t: vh
+       } = (0, kh.D)(), [Rh, nh] = (0, xh.useState)(!1), oh = null !== bh.agreement, Th = (0, fh.l)(), {
+         unmetCount: th,
+         canAccept: Xh
+       } = (0, Hh.v)(bh, Bh && !Th), Kh = function(hh) {
+         return 0 === hh ? null : 1 === hh ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(th);
+       return (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsxs)(Qh.c, {
+           level: 2,
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L390-L394` → after: `L832-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L832-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L832-L930) · [Before (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L390-L394)

```diff
-           }), (function(ZZ) {
-             QZ(ZZ)
-           }))
-         }()
-       }))
+           }), Bh && oh && (0, Ih.jsx)("p", {
+             className: "StudioMonetiseReaccept",
+             children: vh("creatorMonetise:reacceptLine")
+           }), !oh && (th > 0 || !Bh) && (0, Ih.jsx)(Cb, {
+             status: bh,
+             isOwn: Bh
+           }), Bh && (0, Ih.jsx)("div", {
+             className: "StudioMonetiseAcceptRow",
+             children: (0, Ih.jsxs)(Zh.l, {
+               className: "StudioMonetiseAccept",
+               disabled: !Xh,
+               onClick: Th ? void 0 : () => {
+                 nh(!0)
+               },
+               children: [(0, Ih.jsx)(Oh.b, {
+                 name: 0 === th ? Hh.s.icon : "lock"
+ ... (83 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L398-L409` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L946-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L946-L952) · [Before (L398-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L398-L409)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           return [2, new Promise((function(fZ, QZ) {
-             ZZ.file((function(QZ) {
-               var aZ = IZ(QZ, ZZ.fullPath);
-               fZ(aZ)
-             }), (function(ZZ) {
-               QZ(ZZ)
-             }))
-           }))]
-         }))
-       }))
+       const bh = ab.find((bh => bh > hh));
+       if (void 0 !== bh) return bh;
+       const {
+         fromUsd: Bh,
+         stepUsd: xh
+       } = Nb.reduce(((bh, Bh) => Bh.fromUsd <= hh ? Bh : bh));
+       return Bh + (Math.floor((hh - Bh) / xh) + 1) * xh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L414-L420` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L956) · [Before (L414-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L414-L420)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return EZ(ZZ)
-       }(ZZ) || function(ZZ) {
-         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
-       }(ZZ) || dZ(ZZ) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Math.round(hh * Jb)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L423-L429` → after: `L959-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L959-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L959-L968) · [Before (L423-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L423-L429)

```diff
-     function LZ(ZZ, fZ) {
-       var QZ = Object.keys(ZZ);
-       if (Object.getOwnPropertySymbols) {
-         var aZ = Object.getOwnPropertySymbols(ZZ);
-         fZ && (aZ = aZ.filter((function(fZ) {
-           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
-         }))), QZ.push.apply(QZ, aZ)
+     function sb(hh) {
+       const bh = [];
+       for (let Bh = gb(0);; Bh = gb(Bh)) {
+         const xh = Fb(Bh),
+           Vh = hh >= xh;
+         if (bh.push({
+             payoutUsd: Bh,
+             barSuperGems: xh,
+             reached: Vh
+           }), !Vh) return bh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L441` → after: `L983-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L983-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L983-L1032) · [Before (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L434-L441)

```diff
-     function eZ(ZZ) {
-       for (var fZ = 1; fZ < arguments.length; fZ++) {
-         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
-         fZ % 2 ? LZ(Object(QZ), !0).forEach((function(fZ) {
-           MZ(ZZ, fZ, QZ[fZ])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : LZ(Object(QZ)).forEach((function(fZ) {
-           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
-         }))
+     function Db(hh, bh) {
+       let {
+         visible: Bh,
+         fading: xh
+       } = bh;
+       const {
+         milestones: Vh,
+         rolledOver: kh,
+         barPosition: Oh
+       } = hh, vh = Vh.length - 1, Zh = Math.max(0, vh - (Bh - 1)), Rh = 0 === Zh ? 0 : Vh[Zh - 1].payoutUsd, nh = 0 === Zh ? 0 : Vh[Zh - 1].barSuperGems, oh = Bh + xh, Wh = [];
+       for (let ih = Zh, Yh = Rh; Wh.length < oh; ih++) {
+         var Th, Hh;
+         const hh = ih < Vh.length ? Vh[ih] : null;
+         Yh = null !== (Th = null === hh || void 0 === hh ? void 0 : hh.payoutUsd) && void 0 !== Th ? Th : gb(Yh);
+         const bh = ih < vh ? "reached" : ih === vh ? "next" : "ahead",
+           xh = Math.max(0, Wh.length + 1 - Bh);
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L446-L452` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1036-L1037) · [Before (L446-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L446-L452)

```diff
-     function MZ(ZZ, fZ, QZ) {
-       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
-         value: QZ,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ZZ[fZ] = QZ, ZZ
+     function jb(hh) {
+       return hh < 1e4 ? hh.toLocaleString() : (0, zb.d)(hh)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L455-L478` → after: `L1042-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1042-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1042-L1062) · [Before (L455-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L455-L478)

```diff
-     function XZ(ZZ, fZ) {
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return ZZ
-       }(ZZ) || function(ZZ, fZ) {
-         var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
-         if (null == QZ) return;
-         var aZ, sZ, GZ = [],
-           pZ = !0,
-           yZ = !1;
-         try {
-           for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
-         } catch (rZ) {
-           yZ = !0, sZ = rZ
-         } finally {
-           try {
-             pZ || null == QZ.return || QZ.return()
- ... (8 more removed lines; see GitHub link above)
+     function yb(hh) {
+       let {
+         line: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), xh = function(hh) {
+         return null !== hh.priceSuperGems && hh.barSuperGems < hh.priceSuperGems ? hh.priceSuperGems : null
+       }(bh);
+       return (0, Ih.jsxs)("span", {
+         className: Hb()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== xh && bh.barSuperGems <= 0
+         }),
+         children: [(0, Ih.jsx)(Xb.n, {}), null !== xh && (0, Ih.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: xh.toLocaleString()
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L482-L485` → after: `L1066-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1066-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1066-L1071) · [Before (L482-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L482-L485)

```diff
-       if (ZZ) {
-         if ("string" === typeof ZZ) return EZ(ZZ, fZ);
-         var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
-         return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? EZ(ZZ, fZ) : void 0
+       var Bh, xh;
+       switch (bh.kind) {
+         case "adjustment":
+           return null !== (Bh = bh.note) && void 0 !== Bh ? Bh : hh("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (xh = bh.productName) && void 0 !== xh ? xh : bh.sku
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L489-L492` → after: `L1118-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1118-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1118-L1124) · [Before (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L489-L492)

```diff
-     function EZ(ZZ, fZ) {
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
-       return aZ
+     function Mb(hh) {
+       let {
+         children: bh
+       } = hh;
+       return (0, Ih.jsx)(Ih.Fragment, {
+         children: (0, db.b)() && bh
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L494-L516` → after: `L1126-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1126-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1126-L1194) · [Before (L494-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L494-L516)

```diff
-     var tZ = "file-invalid-type",
-       iZ = "file-too-large",
-       HZ = "file-too-small",
-       PZ = "too-many-files",
-       UZ = function(ZZ) {
-         ZZ = Array.isArray(ZZ) && 1 === ZZ.length ? ZZ[0] : ZZ;
-         var fZ = Array.isArray(ZZ) ? "one of ".concat(ZZ.join(", ")) : ZZ;
-         return {
-           code: tZ,
-           message: "File type must be ".concat(fZ)
-         }
-       },
-       kZ = function(ZZ) {
-         return {
-           code: iZ,
-           message: "File is larger than ".concat(ZZ, " ").concat(1 === ZZ ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Eb(hh, bh, Bh) {
+       return (0, Ih.jsx)(rb, {
+         line: hh,
+         isOwn: Bh
+       }, bh)
+     }
+ 
+     function ub(hh) {
+       let {
+         progress: bh,
+         isOwn: Bh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)(), [vh, Zh] = (0, xh.useState)(!1), {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L519-L520` → after: `L1197-L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1197-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1197-L1198) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L519-L520)

```diff
-         code: PZ,
-         message: "Too many files"
+         visible: 3,
+         fading: 1
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L523-L525` → after: `L1236-L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1236-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1236-L1334) · [Before (L523-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L523-L525)

```diff
-     function YZ(ZZ, fZ) {
-       var QZ = "application/x-moz-file" === ZZ.type || (0, WZ.e)(ZZ, fZ);
-       return [QZ, QZ ? null : UZ(fZ)]
+     function vB(hh) {
+       let {
+         track: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), {
+         milestones: xh,
+         fill: Vh,
+         filled: vh,
+         startUsd: Zh,
+         fadeFrom: Rh,
+         nextUsd: nh
+       } = bh, oh = xh.length, Wh = {
+         transform: `translateX(${0===vh?"-100%":`max(${100*(vh-1)}%, -100% + ${xB}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L528-L536` → after: `L1337-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1337-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1337-L1393) · [Before (L528-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L528-L536)

```diff
-     function OZ(ZZ, fZ, QZ) {
-       if (FZ(ZZ.size))
-         if (FZ(fZ) && FZ(QZ)) {
-           if (ZZ.size > QZ) return [!1, kZ(QZ)];
-           if (ZZ.size < fZ) return [!1, VZ(fZ)]
-         } else {
-           if (FZ(fZ) && ZZ.size < fZ) return [!1, VZ(fZ)];
-           if (FZ(QZ) && ZZ.size > QZ) return [!1, kZ(QZ)]
-         } return [!0, null]
+     function ZB(hh) {
+       let {
+         progress: bh,
+         joined: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)(), Vh = Db(bh, (0, oh.k)(Rh.p) ? kB : VB), {
+         fill: vh,
+         unlockedUsd: nh
+       } = Vh;
+       return (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsx)(vB, {
+           track: Vh
+         }), Bh && (0, Ih.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+ ... (41 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L540` → after: `L1397-L1437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1397-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1397-L1437) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L540)

```diff
-       return void 0 !== ZZ && null !== ZZ
+       let {
+         isOwn: bh,
+         joined: Bh,
+         state: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)();
+       let Zh = cb;
+       return Bh && (Zh = "loaded" === xh.status ? xh.data : null), (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, Ih.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L544` → after: `L1441-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1441-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1441-L1487) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L544)

```diff
-       return "function" === typeof ZZ.isPropagationStopped ? ZZ.isPropagationStopped() : "undefined" !== typeof ZZ.cancelBubble && ZZ.cancelBubble
+       var bh;
+       let {
+         load: {
+           state: Bh,
+           loadingMore: Vh,
+           loadMore: Oh,
+           onProduct: vh,
+           onDeleted: Zh
+         }
+       } = hh;
+       const {
+         t: Rh
+       } = (0, kh.D)(), nh = (0, rh.c)(), oh = "loaded" === Bh.status ? Bh.data : null, Wh = (0, xh.useMemo)((() => null === oh ? [] : Eh(oh)), [oh]), Th = (0, Ah.e)(Wh), Hh = (0, xh.useMemo)((() => ({
+         onProduct: vh,
+         onDeleted: Zh
+       })), [vh, Zh]), th = null !== (bh = null === oh || void 0 === oh ? void 0 : oh.cursor) && void 0 !== bh ? bh : null;
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L548-L550` → after: `L1491-L1665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1491-L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1491-L1665) · [Before (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L548-L550)

```diff
-       return ZZ.dataTransfer ? Array.prototype.some.call(ZZ.dataTransfer.types, (function(ZZ) {
-         return "Files" === ZZ || "application/x-moz-file" === ZZ
-       })) : !!ZZ.target && !!ZZ.target.files
+       let {
+         dbId: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), Vh = (0, fh.l)(), {
+         userContext: Kh
+       } = (0, nh.e)(), mh = (0, Hh.x)(bh, {
+         refresh: !0
+       }), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), Yh = (0, xh.useRef)(null), Qh = () => {
+         Yh.current ??= Hh.f.prefetch(Kh)
+       };
+       (0, xh.useEffect)((() => () => {
+         var hh;
+         null === (hh = Yh.current) || void 0 === hh || hh.call(Yh)
+       }), []);
+ ... (159 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L554` → after: `L1679-L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1679-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1679-L1701) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L554)

```diff
-       ZZ.preventDefault()
+       let {
+         children: bh,
+         className: Bh,
+         padDefaultFocus: Vh = !1,
+         onScrolledToEnd: Zh
+       } = hh;
+       const Rh = (0, xh.useRef)(null),
+         {
+           after: nh
+         } = (0, Oh.k)(Rh, "y");
+       return (0, xh.useEffect)((() => {
+         nh || null === Zh || void 0 === Zh || Zh()
+       }), [nh, Zh]), (0, vh.jsx)("div", {
+         ref: Rh,
+         className: kh()("ScrollToEndText", Bh, {
+           ScrollToEndTextMoreBelow: nh
+ ... (7 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L557-L563` → after: `L1891-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1891-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1891-L1911) · [Before (L557-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L557-L563)

```diff
-     function lZ() {
-       for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-       return function(ZZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         return fZ.some((function(fZ) {
-           return !TZ(ZZ) && fZ && fZ.apply(void 0, [ZZ].concat(aZ)), TZ(ZZ)
-         }))
+     function Vh(hh) {
+       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof hh) {
+         if (!Number.isFinite(hh)) return "0";
+         if (Math.abs(hh) < 100) {
+           const bh = hh < 0 ? "-" : "",
+             Bh = Math.abs(hh);
+           return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         bh = BigInt(Math.floor(hh))
+       } else bh = hh;
+       const Vh = bh < 0n ? -bh : bh,
+         kh = bh < 0n ? "-" : "",
+         Oh = Vh.toString();
+       if (Oh.length <= Bh) return `${kh}${Oh}`;
+       const vh = 3 * Math.floor((Oh.length - 1) / 3);
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L568` → after: `L1937-L1949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1937-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1937-L1949) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L568)

```diff
-       return "audio/*" === ZZ || "video/*" === ZZ || "image/*" === ZZ || "text/*" === ZZ || /\w+\/[-+.\w]+/g.test(ZZ)
+       const bh = Math.abs(hh),
+         Bh = hh < 0 ? "-" : "";
+       for (const {
+           threshold: xh,
+           suffix: Vh
+         }
+         of kh)
+         if (bh >= xh) {
+           const hh = bh / xh;
+           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
+           let kh;
+           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
+         } return `${Bh}${bh}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L572` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1977) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(ZZ)
+       return hh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L580-L586` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1981) · [Before (L580-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L580-L586)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return Gf(ZZ)
-       }(ZZ) || function(ZZ) {
-         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
-       }(ZZ) || sf(ZZ) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return hh.replace(/\$/g, "\\$")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L590-L612` → after: `L1986-L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1986-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1986-L1992) · [Before (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L590-L612)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return ZZ
-       }(ZZ) || function(ZZ, fZ) {
-         var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
-         if (null == QZ) return;
-         var aZ, sZ, GZ = [],
-           pZ = !0,
-           yZ = !1;
-         try {
-           for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
-         } catch (rZ) {
-           yZ = !0, sZ = rZ
-         } finally {
-           try {
-             pZ || null == QZ.return || QZ.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       Zh.lastIndex = bh;
+       const Bh = Zh.exec(hh);
+       return Bh.index + Bh[0].length
+     }
+ 
+     function nh(hh) {
+       return (0, xh.z)(hh, /\s+/g, (0, xh.s)(".!?")).flatMap((hh => hh.split("\n")))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L616-L620` → after: `L1996-L2000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1996-L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L1996-L2000) · [Before (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L616-L620)

```diff
-       if (ZZ) {
-         if ("string" === typeof ZZ) return Gf(ZZ, fZ);
-         var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
-         return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? Gf(ZZ, fZ) : void 0
-       }
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
+       const xh = [...hh.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((hh => hh.index)),
+         Vh = xh.filter((hh => hh < bh)),
+         kh = xh.find((hh => hh >= Bh));
+       return [0 === Vh.length ? 0 : Vh.at(-1) + 1, void 0 === kh ? hh.length : kh + 1]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L624-L626` → after: `L2004-L2005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2004-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2004-L2005) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L624-L626)

```diff
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
-       return aZ
+       const Bh = hh.charCodeAt(bh - 1);
+       return hh.slice(0, bh > 0 && bh < hh.length && Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L630-L637` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2009) · [Before (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L630-L637)

```diff
-       var QZ = Object.keys(ZZ);
-       if (Object.getOwnPropertySymbols) {
-         var aZ = Object.getOwnPropertySymbols(ZZ);
-         fZ && (aZ = aZ.filter((function(fZ) {
-           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
-         }))), QZ.push.apply(QZ, aZ)
-       }
-       return QZ
+       return `${bh}${hh.replace(/\\/g,"\\\\").split(bh).join(`\\${bh}`)}${bh}`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L641-L649` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2013) · [Before (L641-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L641-L649)

```diff
-       for (var fZ = 1; fZ < arguments.length; fZ++) {
-         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
-         fZ % 2 ? pf(Object(QZ), !0).forEach((function(fZ) {
-           rf(ZZ, fZ, QZ[fZ])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : pf(Object(QZ)).forEach((function(fZ) {
-           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
-         }))
-       }
-       return ZZ
+       return hh.charAt(0).toUpperCase() + hh.slice(1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L652-L658` → after: `L2016-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2016-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2016-L2017) · [Before (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L652-L658)

```diff
-     function rf(ZZ, fZ, QZ) {
-       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
-         value: QZ,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ZZ[fZ] = QZ, ZZ
+     function th(hh) {
+       return Math.round(hh).toLocaleString("en-US")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L662-L674` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2026) · [Before (L662-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L662-L674)

```diff
-       if (null == ZZ) return {};
-       var QZ, aZ, sZ = function(ZZ, fZ) {
-         if (null == ZZ) return {};
-         var QZ, aZ, sZ = {},
-           GZ = Object.keys(ZZ);
-         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || (sZ[QZ] = ZZ[QZ]);
-         return sZ
-       }(ZZ, fZ);
-       if (Object.getOwnPropertySymbols) {
-         var GZ = Object.getOwnPropertySymbols(ZZ);
-         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || Object.prototype.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
-       }
-       return sZ
+       return fh(hh).filter((hh => hh.length >= Xh && !/\d/.test(hh))).map((hh => `${hh} ${bh}`))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L753-L1076` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2029-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2029-L2030) · [Before (L753-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L753-L1076)

```diff
-     function Kf() {
-       var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         fZ = yf(yf({}, If), ZZ),
-         QZ = fZ.accept,
-         sZ = fZ.disabled,
-         GZ = fZ.getFilesFromEvent,
-         pZ = fZ.maxSize,
-         yZ = fZ.minSize,
-         rZ = fZ.multiple,
-         NZ = fZ.maxFiles,
-         gZ = fZ.onDragEnter,
-         IZ = fZ.onDragLeave,
-         CZ = fZ.onDragOver,
-         KZ = fZ.onDrop,
-         vZ = fZ.onDropAccepted,
-         uZ = fZ.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function mh(hh) {
+       return hh.split(/[\s:_]+/).filter((hh => "" !== hh)).map(Oh).join("[`:_\\s]+")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1079-L1112` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2033-L2034) · [Before (L1079-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L1079-L1112)

```diff
-     function vf(ZZ, fZ) {
-       switch (fZ.type) {
-         case "focus":
-           return yf(yf({}, ZZ), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return yf(yf({}, ZZ), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return yf(yf({}, Cf), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return yf(yf({}, ZZ), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function wh(hh) {
+       return fh(hh.split(".").pop())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1115` → after: `L2037-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2037-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/154.js#L2037-L2049) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/154.js#L1115)

```diff
-     function uf() {}
+     function lh(hh) {
+       return hh.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function Ch(hh) {
+       let bh = null;
+       return () => {
+         const Bh = bh ??= hh();
+         return Bh.catch((() => {
+           bh === Bh && (bh = null)
+         })), Bh
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L14) · [Before (L5-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L5-L42)

```diff
-   9788: function(ZZ, fZ, QZ) {
-     var aZ;
-     ! function() {
-       var sZ, GZ = 1e9,
-         pZ = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         yZ = !0,
-         rZ = "[DecimalError] ",
-         NZ = rZ + "Invalid argument: ",
-         gZ = rZ + "Exponent out of range: ",
-         IZ = Math.floor,
- ... (22 more removed lines; see GitHub link above)
+   8582: (hh, bh) => {
+     bh.b = function(hh, bh) {
+       if (hh && bh) {
+         var Bh = Array.isArray(bh) ? bh : bh.split(","),
+           xh = hh.name || "",
+           Vh = (hh.type || "").toLowerCase(),
+           kh = Vh.replace(/\/.*$/, "");
+         return Bh.some((function(hh) {
+           var bh = hh.trim().toLowerCase();
+           return "." === bh.charAt(0) ? xh.toLowerCase().endsWith(bh) : bh.endsWith("/*") ? kh === bh.replace(/\/.*$/, "") : Vh === bh
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L27-L33) · [Before (L45-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L45-L196)

```diff
-       function nZ(ZZ) {
-         var fZ, QZ, aZ, sZ = ZZ.length - 1,
-           GZ = "",
-           pZ = ZZ[0];
-         if (sZ > 0) {
-           for (GZ += pZ, fZ = 1; fZ < sZ; fZ++)(QZ = 7 - (aZ = ZZ[fZ] + "").length) && (GZ += WZ(QZ)), GZ += aZ;
-           (QZ = 7 - (aZ = (pZ = ZZ[fZ]) + "").length) && (GZ += WZ(QZ))
-         } else if (0 === pZ) return "0";
-         for (; pZ % 10 === 0;) pZ /= 10;
-         return GZ + pZ
-       }
-       zZ.absoluteValue = zZ.abs = function() {
-         var ZZ = new this.constructor(this);
-         return ZZ.s && (ZZ.s = 1), ZZ
-       }, zZ.comparedTo = zZ.cmp = function(ZZ) {
-         var fZ, QZ, aZ, sZ, GZ = this;
- ... (136 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh, xh) {
+       return new(Bh || (Bh = Promise))((function(Vh, kh) {
+         function Oh(hh) {
+           try {
+             Zh(xh.next(hh))
+           } catch (bh) {
+             kh(bh)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L37-L41) · [Before (L232-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L232-L253)

```diff
-         function QZ(ZZ, fZ, QZ) {
-           for (var aZ = 0; QZ--;) ZZ[QZ] -= aZ, aZ = ZZ[QZ] < fZ[QZ] ? 1 : 0, ZZ[QZ] = aZ * vZ + ZZ[QZ] - fZ[QZ];
-           for (; !ZZ[0] && ZZ.length > 1;) ZZ.shift()
-         }
-         return function(aZ, sZ, GZ, pZ) {
-           var yZ, NZ, gZ, IZ, CZ, KZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, AZ, WZ, SZ, LZ, MZ = aZ.constructor,
-             XZ = aZ.s == sZ.s ? 1 : -1,
-             dZ = aZ.d,
-             EZ = sZ.d;
-           if (!aZ.s) return new MZ(aZ);
-           if (!sZ.s) throw Error(rZ + "Division by zero");
-           for (NZ = aZ.e - sZ.e, SZ = EZ.length, AZ = dZ.length, qZ = (uZ = new MZ(XZ)).d = [], gZ = 0; EZ[gZ] == (dZ[gZ] || 0);) ++gZ;
-           if (EZ[gZ] > (dZ[gZ] || 0) && --NZ, (nZ = null == GZ ? GZ = MZ.precision : pZ ? GZ + (bZ(aZ) - bZ(sZ)) + 1 : GZ) < 0) return new MZ(0);
-           if (nZ = nZ / 7 + 2 | 0, gZ = 0, 1 == SZ)
-             for (IZ = 0, EZ = EZ[0], nZ++;
-               (gZ < AZ || IZ) && nZ--; gZ++) JZ = IZ * vZ + (dZ[gZ] || 0), qZ[gZ] = JZ / EZ | 0, IZ = JZ % EZ | 0;
- ... (6 more removed lines; see GitHub link above)
+         function vh(hh) {
+           try {
+             Zh(xh.throw(hh))
+           } catch (bh) {
+             kh(bh)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L45-L49) · [Before (L259-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L259-L272)

```diff
-       function cZ(ZZ, fZ) {
-         var QZ, aZ, GZ, pZ, rZ, NZ = 0,
-           IZ = 0,
-           KZ = ZZ.constructor,
-           vZ = KZ.precision;
-         if (bZ(ZZ) > 16) throw Error(gZ + bZ(ZZ));
-         if (!ZZ.s) return new KZ(sZ);
-         for (null == fZ ? (yZ = !1, rZ = vZ) : rZ = fZ, pZ = new KZ(.03125); ZZ.abs().gte(.1);) ZZ = ZZ.times(pZ), IZ += 5;
-         for (rZ += Math.log(CZ(2, IZ)) / Math.LN10 * 2 + 5 | 0, QZ = aZ = GZ = new KZ(sZ), KZ.precision = rZ;;) {
-           if (aZ = eZ(aZ.times(ZZ), rZ), QZ = QZ.times(++NZ), nZ((pZ = GZ.plus(JZ(aZ, QZ, rZ))).d).slice(0, rZ) === nZ(GZ.d).slice(0, rZ)) {
-             for (; IZ--;) GZ = eZ(GZ.times(GZ), rZ);
-             return KZ.precision = vZ, null == fZ ? (yZ = !0, eZ(GZ, vZ)) : GZ
-           }
-           GZ = pZ
+         function Zh(hh) {
+           var bh;
+           hh.done ? Vh(hh.value) : (bh = hh.value, bh instanceof Bh ? bh : new Bh((function(hh) {
+             hh(bh)
+           }))).then(Oh, vh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L51-L53) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L274-L279)

```diff
-       }
- 
-       function bZ(ZZ) {
-         for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
-         return fZ
-       }
+         Zh((xh = xh.apply(hh, bh || [])).next())
+       }))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L55-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L55-L71) · [Before (L281-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L281-L284)

```diff
-       function AZ(ZZ, fZ, QZ) {
-         if (fZ > ZZ.LN10.sd()) throw yZ = !0, QZ && (ZZ.precision = QZ), Error(rZ + "LN10 precision limit exceeded");
-         return eZ(new ZZ(ZZ.LN10), fZ)
-       }
+     function vh(hh, bh) {
+       var Bh, xh, Vh, kh, Oh = {
+         label: 0,
+         sent: function() {
+           if (1 & Vh[0]) throw Vh[1];
+           return Vh[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return kh = {
+         next: vh(0),
+         throw: vh(1),
+         return: vh(2)
+       }, "function" === typeof Symbol && (kh[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L74-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L74-L126) · [Before (L287-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L287-L304)

```diff
-         for (var fZ = ""; ZZ--;) fZ += "0";
-         return fZ
-       }
- 
-       function SZ(ZZ, fZ) {
-         var QZ, aZ, GZ, pZ, NZ, gZ, IZ, CZ, KZ, vZ = 1,
-           uZ = ZZ,
-           qZ = uZ.d,
-           zZ = uZ.constructor,
-           hZ = zZ.precision;
-         if (uZ.s < 1) throw Error(rZ + (uZ.s ? "NaN" : "-Infinity"));
-         if (uZ.eq(sZ)) return new zZ(0);
-         if (null == fZ ? (yZ = !1, CZ = hZ) : CZ = fZ, uZ.eq(10)) return null == fZ && (yZ = !0), AZ(zZ, CZ);
-         if (CZ += 10, zZ.precision = CZ, aZ = (QZ = nZ(qZ)).charAt(0), pZ = bZ(uZ), !(Math.abs(pZ) < 15e14)) return IZ = AZ(zZ, CZ + 2, hZ).times(pZ + ""), uZ = SZ(new zZ(aZ + "." + QZ.slice(1)), CZ - 10).plus(IZ), zZ.precision = hZ, null == fZ ? (yZ = !0, eZ(uZ, hZ)) : uZ;
-         for (; aZ < 7 && 1 != aZ || 1 == aZ && QZ.charAt(1) > 3;) aZ = (QZ = nZ((uZ = uZ.times(ZZ)).d)).charAt(0), vZ++;
-         for (pZ = bZ(uZ), aZ > 1 ? (uZ = new zZ("0." + QZ), pZ++) : uZ = new zZ(aZ + "." + QZ.slice(1)), gZ = NZ = uZ = JZ(uZ.minus(sZ), uZ.plus(sZ), CZ), KZ = eZ(uZ.times(uZ), CZ), GZ = 3;;) {
- ... (2 more removed lines; see GitHub link above)
+         return function(Zh) {
+           return function(vh) {
+             if (Bh) throw new TypeError("Generator is already executing.");
+             for (; kh && (kh = 0, vh[0] && (Oh = 0)), Oh;) try {
+               if (Bh = 1, xh && (Vh = 2 & vh[0] ? xh.return : vh[0] ? xh.throw || ((Vh = xh.return) && Vh.call(xh), 0) : xh.next) && !(Vh = Vh.call(xh, vh[1])).done) return Vh;
+               switch (xh = 0, Vh && (vh = [2 & vh[0], Vh.value]), vh[0]) {
+                 case 0:
+                 case 1:
+                   Vh = vh;
+                   break;
+                 case 4:
+                   return Oh.label++, {
+                     value: vh[1],
+                     done: !1
+                   };
+                 case 5:
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L132-L142) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L308-L330)

```diff
-       function LZ(ZZ, fZ) {
-         var QZ, aZ, sZ;
-         for ((QZ = fZ.indexOf(".")) > -1 && (fZ = fZ.replace(".", "")), (aZ = fZ.search(/e/i)) > 0 ? (QZ < 0 && (QZ = aZ), QZ += +fZ.slice(aZ + 1), fZ = fZ.substring(0, aZ)) : QZ < 0 && (QZ = fZ.length), aZ = 0; 48 === fZ.charCodeAt(aZ);) ++aZ;
-         for (sZ = fZ.length; 48 === fZ.charCodeAt(sZ - 1);) --sZ;
-         if (fZ = fZ.slice(aZ, sZ)) {
-           if (sZ -= aZ, QZ = QZ - aZ - 1, ZZ.e = IZ(QZ / 7), ZZ.d = [], aZ = (QZ + 1) % 7, QZ < 0 && (aZ += 7), aZ < sZ) {
-             for (aZ && ZZ.d.push(+fZ.slice(0, aZ)), sZ -= 7; aZ < sZ;) ZZ.d.push(+fZ.slice(aZ, aZ += 7));
-             aZ = 7 - (fZ = fZ.slice(aZ)).length
-           } else aZ -= sZ;
-           for (; aZ--;) fZ += "0";
-           if (ZZ.d.push(+fZ), yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + QZ)
-         } else ZZ.s = 0, ZZ.e = 0, ZZ.d = [0];
-         return ZZ
-       }
- 
-       function eZ(ZZ, fZ, QZ) {
- ... (7 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       var Bh = "function" === typeof Symbol && hh[Symbol.iterator];
+       if (!Bh) return hh;
+       var xh, Vh, kh = Bh.call(hh),
+         Oh = [];
+       try {
+         for (;
+           (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
+       } catch (vh) {
+         Vh = {
+           error: vh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L144-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L144-L242) · [Before (L332-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L332-L345)

```diff
-         if (void 0 !== QZ && (rZ = KZ / (GZ = CZ(10, pZ - sZ - 1)) % 10 | 0, NZ = fZ < 0 || void 0 !== zZ[uZ + 1] || KZ % GZ, NZ = QZ < 4 ? (rZ || NZ) && (0 == QZ || QZ == (ZZ.s < 0 ? 3 : 2)) : rZ > 5 || 5 == rZ && (4 == QZ || NZ || 6 == QZ && (aZ > 0 ? sZ > 0 ? KZ / CZ(10, pZ -  … [truncated]
-         if (0 == aZ ? (zZ.length = uZ, GZ = 1, uZ--) : (zZ.length = uZ + 1, GZ = CZ(10, 7 - aZ), zZ[uZ] = sZ > 0 ? (KZ / CZ(10, pZ - sZ) % CZ(10, sZ) | 0) * GZ : 0), NZ)
-           for (;;) {
-             if (0 == uZ) {
-               (zZ[0] += GZ) == vZ && (zZ[0] = 1, ++ZZ.e);
-               break
-             }
-             if (zZ[uZ] += GZ, zZ[uZ] != vZ) break;
-             zZ[uZ--] = 0, GZ = 1
-           }
-         for (aZ = zZ.length; 0 === zZ[--aZ];) zZ.pop();
-         if (yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + bZ(ZZ));
-         return ZZ
-       }
+       } finally {
+         try {
+           xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
+         } finally {
+           if (Vh) throw Vh.error
+         }
+       }
+       return Oh
+     }
+ 
+     function Rh(hh, bh, Bh) {
+       if (Bh || 2 === arguments.length)
+         for (var xh, Vh = 0, kh = bh.length; Vh < kh; Vh++) !xh && Vh in bh || (xh || (xh = Array.prototype.slice.call(bh, 0, Vh)), xh[Vh] = bh[Vh]);
+       return hh.concat(xh || Array.prototype.slice.call(bh))
+     }
+     Object.create;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L244-L255) · [Before (L347-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L367)

```diff
-       function MZ(ZZ, fZ) {
-         var QZ, aZ, sZ, GZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ = ZZ.constructor,
-           uZ = KZ.precision;
-         if (!ZZ.s || !fZ.s) return fZ.s ? fZ.s = -fZ.s : fZ = new KZ(ZZ), yZ ? eZ(fZ, uZ) : fZ;
-         if (NZ = ZZ.d, CZ = fZ.d, aZ = fZ.e, gZ = ZZ.e, NZ = NZ.slice(), pZ = gZ - aZ) {
-           for ((IZ = pZ < 0) ? (QZ = NZ, pZ = -pZ, rZ = CZ.length) : (QZ = CZ, aZ = gZ, rZ = NZ.length), pZ > (sZ = Math.max(Math.ceil(uZ / 7), rZ) + 2) && (pZ = sZ, QZ.length = 1), QZ.reverse(), sZ = pZ; sZ--;) QZ.push(0);
-           QZ.reverse()
-         } else {
-           for ((IZ = (sZ = NZ.length) < (rZ = CZ.length)) && (rZ = sZ), sZ = 0; sZ < rZ; sZ++)
-             if (NZ[sZ] != CZ[sZ]) {
-               IZ = NZ[sZ] < CZ[sZ];
-               break
-             } pZ = 0
-         }
-         for (IZ && (QZ = NZ, NZ = CZ, CZ = QZ, fZ.s = -fZ.s), rZ = NZ.length, sZ = CZ.length - rZ; sZ > 0; --sZ) NZ[rZ++] = 0;
-         for (sZ = CZ.length; sZ > pZ;) {
- ... (5 more removed lines; see GitHub link above)
+     function oh(hh, bh) {
+       var Bh = function(hh) {
+         var bh = hh.name;
+         if (bh && -1 !== bh.lastIndexOf(".") && !hh.type) {
+           var Bh = bh.split(".").pop().toLowerCase(),
+             xh = nh.get(Bh);
+           xh && Object.defineProperty(hh, "type", {
+             value: xh,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L257-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L257-L266) · [Before (L369-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L369-L371)

```diff
-         for (; 0 === NZ[--rZ];) NZ.pop();
-         for (; 0 === NZ[0]; NZ.shift()) --aZ;
-         return NZ[0] ? (fZ.d = NZ, fZ.e = aZ, yZ ? eZ(fZ, uZ) : fZ) : new KZ(0)
+         return hh
+       }(hh);
+       if ("string" !== typeof Bh.path) {
+         var xh = hh.webkitRelativePath;
+         Object.defineProperty(Bh, "path", {
+           value: "string" === typeof bh ? bh : "string" === typeof xh && xh.length > 0 ? xh : hh.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L272-L274) · [Before (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L374-L379)

```diff
-       function XZ(ZZ, fZ, QZ) {
-         var aZ, sZ = bZ(ZZ),
-           GZ = nZ(ZZ.d),
-           pZ = GZ.length;
-         return fZ ? (QZ && (aZ = QZ - pZ) > 0 ? GZ = GZ.charAt(0) + "." + GZ.slice(1) + WZ(aZ) : pZ > 1 && (GZ = GZ.charAt(0) + "." + GZ.slice(1)), GZ = GZ + (sZ < 0 ? "e" : "e+") + sZ) : sZ < 0 ? (GZ = "0." + WZ(-sZ - 1) + GZ, QZ && (aZ = QZ - pZ) > 0 && (GZ += WZ(aZ))) : sZ >=  … [truncated]
-       }
+     function Th(hh) {
+       return "object" === typeof hh && null !== hh
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L381-L383` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L280) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L381-L383)

```diff
-       function dZ(ZZ, fZ) {
-         if (ZZ.length > fZ) return ZZ.length = fZ, !0
-       }
+     function Hh(hh) {
+       return Kh(hh.target.files).map((function(hh) {
+         return oh(hh)
+       }))
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L385-L399` → after: `L282-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L282-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L282-L297) · [Before (L385-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L385-L399)

```diff
-       function EZ(ZZ) {
-         if (!ZZ || "object" !== typeof ZZ) throw Error(rZ + "Object expected");
-         var fZ, QZ, aZ, sZ = ["precision", 1, GZ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (fZ = 0; fZ < sZ.length; fZ += 3)
-           if (void 0 !== (aZ = ZZ[QZ = sZ[fZ]])) {
-             if (!(IZ(aZ) === aZ && aZ >= sZ[fZ + 1] && aZ <= sZ[fZ + 2])) throw Error(NZ + QZ + ": " + aZ);
-             this[QZ] = aZ
-           } if (void 0 !== (aZ = ZZ[QZ = "LN10"])) {
-           if (aZ != Math.LN10) throw Error(NZ + QZ + ": " + aZ);
-           this[QZ] = new this(aZ)
-         }
-         return this
-       }
-       pZ = function ZZ(fZ) {
-         var QZ, aZ, sZ;
+     function th(hh) {
+       return Oh(this, void 0, void 0, (function() {
+         return vh(this, (function(bh) {
+           switch (bh.label) {
+             case 0:
+               return [4, Promise.all(hh.map((function(hh) {
+                 return hh.getFile()
+               })))];
+             case 1:
+               return [2, bh.sent().map((function(hh) {
+                 return oh(hh)
+               }))]
+           }
+         }))
+       }))
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L401-L412` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L299-L313) · [Before (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L401-L412)

```diff
-         function GZ(ZZ) {
-           var fZ = this;
-           if (!(fZ instanceof GZ)) return new GZ(ZZ);
-           if (fZ.constructor = GZ, ZZ instanceof GZ) return fZ.s = ZZ.s, fZ.e = ZZ.e, void(fZ.d = (ZZ = ZZ.d) ? ZZ.slice() : ZZ);
-           if ("number" === typeof ZZ) {
-             if (0 * ZZ !== 0) throw Error(NZ + ZZ);
-             if (ZZ > 0) fZ.s = 1;
-             else {
-               if (!(ZZ < 0)) return fZ.s = 0, fZ.e = 0, void(fZ.d = [0]);
-               ZZ = -ZZ, fZ.s = -1
-             }
-             return ZZ === ~~ZZ && ZZ < 1e7 ? (fZ.e = 0, void(fZ.d = [ZZ])) : LZ(fZ, ZZ.toString())
+     function fh(hh, bh) {
+       return Oh(this, void 0, void 0, (function() {
+         var Bh;
+         return vh(this, (function(xh) {
+           switch (xh.label) {
+             case 0:
+               return hh.items ? (Bh = Kh(hh.items).filter((function(hh) {
+                 return "file" === hh.kind
+               })), "drop" !== bh ? [2, Bh] : [4, Promise.all(Bh.map(mh))]) : [3, 2];
+             case 1:
+               return [2, Xh(wh(xh.sent()))];
+             case 2:
+               return [2, Xh(Kh(hh.files).map((function(hh) {
+                 return oh(hh)
+               })))]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L414-L435` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L315-L317) · [Before (L414-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L414-L435)

```diff
-           if ("string" !== typeof ZZ) throw Error(NZ + ZZ);
-           if (45 === ZZ.charCodeAt(0) ? (ZZ = ZZ.slice(1), fZ.s = -1) : fZ.s = 1, !KZ.test(ZZ)) throw Error(NZ + ZZ);
-           LZ(fZ, ZZ)
-         }
-         if (GZ.prototype = zZ, GZ.ROUND_UP = 0, GZ.ROUND_DOWN = 1, GZ.ROUND_CEIL = 2, GZ.ROUND_FLOOR = 3, GZ.ROUND_HALF_UP = 4, GZ.ROUND_HALF_DOWN = 5, GZ.ROUND_HALF_EVEN = 6, GZ.ROUND_HALF_CEIL = 7, GZ.ROUND_HALF_FLOOR = 8, GZ.clone = ZZ, GZ.config = GZ.set = EZ, void 0 === fZ & … [truncated]
-           for (sZ = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], QZ = 0; QZ < sZ.length;) fZ.hasOwnProperty(aZ = sZ[QZ++]) || (fZ[aZ] = this[aZ]);
-         return GZ.config(fZ), GZ
-       }(pZ), pZ.default = pZ.Decimal = pZ, sZ = new pZ(1), void 0 === (aZ = function() {
-         return pZ
-       }.call(fZ, QZ, fZ, ZZ)) || (ZZ.exports = aZ)
-     }()
-   },
-   9383: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8860)(QZ(8696), "DataView");
-     ZZ.exports = aZ
-   },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }))
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L438-L443` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L322) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L438-L443)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
-         var aZ = ZZ[fZ];
-         this.set(aZ[0], aZ[1])
-       }
+       return hh.filter((function(hh) {
+         return -1 === Wh.indexOf(hh.name)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L455-L457` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L326-L327) · [Before (L455-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L455-L457)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
+       if (null === hh) return [];
+       for (var bh = [], Bh = 0; Bh < hh.length; Bh++) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L459` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L329) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L459)

```diff
-         this.set(aZ[0], aZ[1])
+         bh.push(xh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L476-L481` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L335-L337) · [Before (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L476-L481)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
-         var aZ = ZZ[fZ];
-         this.set(aZ[0], aZ[1])
-       }
+       if ("function" !== typeof hh.webkitGetAsEntry) return lh(hh);
+       var bh = hh.webkitGetAsEntry();
+       return bh && bh.isDirectory ? ih(bh) : lh(hh)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L499-L501` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L341-L343) · [Before (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L499-L501)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.__data__ = new aZ; ++fZ < QZ;) this.add(ZZ[fZ])
+       return hh.reduce((function(hh, bh) {
+         return Rh(Rh([], Zh(hh), !1), Zh(Array.isArray(bh) ? wh(bh) : [bh]), !1)
+       }), [])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L514-L550` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L350) · [Before (L514-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L550)

```diff
-       var fZ = this.__data__ = new aZ(ZZ);
-       this.size = fZ.size
-     }
-     NZ.prototype.clear = sZ, NZ.prototype.delete = GZ, NZ.prototype.get = pZ, NZ.prototype.has = yZ, NZ.prototype.set = rZ, ZZ.exports = NZ
-   },
-   8743: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8696).Symbol;
-     ZZ.exports = aZ
-   },
-   9254: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8696).Uint8Array;
-     ZZ.exports = aZ
-   },
-   9399: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8860)(QZ(8696), "WeakMap");
-     ZZ.exports = aZ
- ... (21 more removed lines; see GitHub link above)
+       var bh = hh.getAsFile();
+       if (!bh) return Promise.reject("".concat(hh, " is not a File"));
+       var Bh = oh(bh);
+       return Promise.resolve(Bh)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L552-L559` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L352-L358) · [Before (L552-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L552-L559)

```diff
-   },
-   9289: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = 0, GZ = []; ++QZ < aZ;) {
-         var pZ = ZZ[QZ];
-         fZ(pZ, QZ, ZZ) && (GZ[sZ++] = pZ)
-       }
-       return GZ
+ 
+     function Ch(hh) {
+       return Oh(this, void 0, void 0, (function() {
+         return vh(this, (function(bh) {
+           return [2, hh.isDirectory ? ih(hh) : Yh(hh)]
+         }))
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L561-L565` → after: `L360-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L360-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L360-L394) · [Before (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L561-L565)

```diff
-   },
-   9608: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9611);
-     ZZ.exports = function(ZZ, fZ) {
-       return !!(null == ZZ ? 0 : ZZ.length) && aZ(ZZ, fZ, 0) > -1
+ 
+     function ih(hh) {
+       var bh = hh.createReader();
+       return new Promise((function(hh, Bh) {
+         var xh = [];
+         ! function Vh() {
+           var kh = this;
+           bh.readEntries((function(bh) {
+             return Oh(kh, void 0, void 0, (function() {
+               var kh, Oh, Zh;
+               return vh(this, (function(vh) {
+                 switch (vh.label) {
+                   case 0:
+                     if (bh.length) return [3, 5];
+                     vh.label = 1;
+                   case 1:
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L567-L572` → after: `L396-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L396-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L396-L409) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L567-L572)

```diff
-   },
-   9635: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ) {
-       for (var aZ = -1, sZ = null == ZZ ? 0 : ZZ.length; ++aZ < sZ;)
-         if (QZ(fZ, ZZ[aZ])) return !0;
-       return !1
+ 
+     function Yh(hh) {
+       return Oh(this, void 0, void 0, (function() {
+         return vh(this, (function(bh) {
+           return [2, new Promise((function(bh, Bh) {
+             hh.file((function(Bh) {
+               var xh = oh(Bh, hh.fullPath);
+               bh(xh)
+             }), (function(hh) {
+               Bh(hh)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L574-L592` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L411-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L411-L420) · [Before (L574-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L574-L592)

```diff
-   },
-   9306: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9311),
-       sZ = QZ(9144),
-       GZ = QZ(8778),
-       pZ = QZ(9317),
-       yZ = QZ(9108),
-       rZ = QZ(9326),
-       NZ = Object.prototype.hasOwnProperty;
-     ZZ.exports = function(ZZ, fZ) {
-       var QZ = GZ(ZZ),
-         gZ = !QZ && sZ(ZZ),
-         IZ = !QZ && !gZ && pZ(ZZ),
-         CZ = !QZ && !gZ && !IZ && rZ(ZZ),
-         KZ = QZ || gZ || IZ || CZ,
-         vZ = KZ ? aZ(ZZ.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var Qh = Bh(8582);
+ 
+     function Lh(hh) {
+       return function(hh) {
+         if (Array.isArray(hh)) return ah(hh)
+       }(hh) || function(hh) {
+         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
+       }(hh) || Sh(hh) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L594-L597` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L422-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L422-L430) · [Before (L594-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L594-L597)

```diff
-   },
-   9016: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = Array(aZ); ++QZ < aZ;) sZ[QZ] = fZ(ZZ[QZ], QZ, ZZ);
+ 
+     function ph(hh, bh) {
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L600-L603` → after: `L433-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L433-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L433-L442) · [Before (L600-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L600-L603)

```diff
-   },
-   9135: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = fZ.length, sZ = ZZ.length; ++QZ < aZ;) ZZ[sZ + QZ] = fZ[QZ];
+ 
+     function dh(hh) {
+       for (var bh = 1; bh < arguments.length; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? ph(Object(Bh), !0).forEach((function(bh) {
+           Ih(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : ph(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
+         }))
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L606-L632` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L445-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L445-L447) · [Before (L606-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L606-L632)

```diff
-   },
-   9247: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
-         if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
-       return !1
-     }
-   },
-   9687: ZZ => {
-     ZZ.exports = function(ZZ) {
-       return ZZ.split("")
-     }
-   },
-   8943: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8946);
-     ZZ.exports = function(ZZ, fZ) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Ih(hh, bh, Bh) {
+       return bh in hh ? Object.defineProperty(hh, bh, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L635` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L452) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L635)

```diff
-       }) : ZZ[fZ] = QZ
+       }) : hh[bh] = Bh, hh
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L637-L649` → after: `L454-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L454-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L454-L478) · [Before (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L637-L649)

```diff
-   },
-   9471: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9477),
-       sZ = QZ(9493)(aZ);
-     ZZ.exports = sZ
-   },
-   9847: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9471);
-     ZZ.exports = function(ZZ, fZ) {
-       var QZ = !0;
-       return aZ(ZZ, (function(ZZ, aZ, sZ) {
-         return QZ = !!fZ(ZZ, aZ, sZ)
-       })), QZ
+ 
+     function Jh(hh, bh) {
+       return function(hh) {
+         if (Array.isArray(hh)) return hh
+       }(hh) || function(hh, bh) {
+         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
+         if (null == Bh) return;
+         var xh, Vh, kh = [],
+           Oh = !0,
+           vh = !1;
+         try {
+           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
+         } catch (Zh) {
+           vh = !0, Vh = Zh
+         } finally {
+           try {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L651-L659` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L480-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L480-L485) · [Before (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L651-L659)

```diff
-   },
-   9756: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8735);
-     ZZ.exports = function(ZZ, fZ, QZ) {
-       for (var sZ = -1, GZ = ZZ.length; ++sZ < GZ;) {
-         var pZ = ZZ[sZ],
-           yZ = fZ(pZ);
-         if (null != yZ && (void 0 === rZ ? yZ === yZ && !aZ(yZ) : QZ(yZ, rZ))) var rZ = yZ,
-           NZ = pZ
+ 
+     function Sh(hh, bh) {
+       if (hh) {
+         if ("string" === typeof hh) return ah(hh, bh);
+         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
+         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? ah(hh, bh) : void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L663-L19343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L494-L497) · [Before (L663-L19343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L663-L19343)

```diff
-   },
-   9617: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       for (var sZ = ZZ.length, GZ = QZ + (aZ ? 1 : -1); aZ ? GZ-- : ++GZ < sZ;)
-         if (fZ(ZZ[GZ], GZ, ZZ)) return GZ;
-       return -1
-     }
-   },
-   9130: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9135),
-       sZ = QZ(9140);
-     ZZ.exports = function ZZ(fZ, QZ, GZ, pZ, yZ) {
-       var rZ = -1,
-         NZ = fZ.length;
-       for (GZ || (GZ = sZ), yZ || (yZ = []); ++rZ < NZ;) {
-         var gZ = fZ[rZ];
- ... (18665 more removed lines; see GitHub link above)
+     var Nh = "file-invalid-type",
+       gh = "file-too-large",
+       Fh = "file-too-small",
+       sh = "too-many-files",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19346-L19347` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L502-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L502-L503) · [Before (L19346-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19346-L19347)

```diff
-           top: ZZ.top + window.scrollY - document.documentElement.clientTop,
-           left: ZZ.left + window.scrollX - document.documentElement.clientLeft
+           code: Nh,
+           message: "File type must be ".concat(bh)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19438-L19441` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L508-L509) · [Before (L19438-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19438-L19441)

```diff
-           xmin: pZ,
-           xmax: yZ,
-           a: IZ,
-           b: (aZ - IZ * QZ) / fZ
+           code: gh,
+           message: "File is larger than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19551-L19625` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L515) · [Before (L19551-L19625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19551-L19625)

```diff
-           x: ZZ + Math.cos(-yZ * aZ) * QZ,
-           y: fZ + Math.sin(-yZ * aZ) * QZ
-         }
-       },
-       gZ = function(ZZ, fZ) {
-         var QZ = ZZ.x,
-           aZ = ZZ.y,
-           sZ = fZ.cx,
-           GZ = fZ.cy,
-           pZ = function(ZZ, fZ) {
-             var QZ = ZZ.x,
-               aZ = ZZ.y,
-               sZ = fZ.x,
-               GZ = fZ.y;
-             return Math.sqrt(Math.pow(QZ - sZ, 2) + Math.pow(aZ - GZ, 2))
-           }({
- ... (59 more removed lines; see GitHub link above)
+           code: Fh,
+           message: "File is smaller than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19705-L19715` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L518-L520) · [Before (L19705-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19705-L19715)

```diff
-       bZ = function(ZZ) {
-         return "string" === typeof ZZ ? ZZ : ZZ ? ZZ.displayName || ZZ.name || "Component" : ""
-       },
-       AZ = null,
-       WZ = null,
-       SZ = function ZZ(fZ) {
-         if (fZ === AZ && Array.isArray(WZ)) return WZ;
-         var QZ = [];
-         return KZ.Children.forEach(fZ, (function(fZ) {
-           pZ()(fZ) || ((0, vZ.isFragment)(fZ) ? QZ = QZ.concat(ZZ(fZ.props.children)) : QZ.push(fZ))
-         })), WZ = QZ, AZ = fZ, QZ
+       Dh = {
+         code: sh,
+         message: "Too many files"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19719-L19922` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L524-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L524-L525) · [Before (L19719-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19719-L19922)

```diff
-       var QZ = [],
-         aZ = [];
-       return aZ = Array.isArray(fZ) ? fZ.map((function(ZZ) {
-         return bZ(ZZ)
-       })) : [bZ(fZ)], SZ(ZZ).forEach((function(ZZ) {
-         var fZ = sZ()(ZZ, "type.displayName") || sZ()(ZZ, "type.name"); - 1 !== aZ.indexOf(fZ) && QZ.push(ZZ)
-       })), QZ
-     }
- 
-     function eZ(ZZ, fZ) {
-       var QZ = LZ(ZZ, fZ);
-       return QZ && QZ[0]
-     }
-     var MZ = function(ZZ) {
-         if (!ZZ || !ZZ.props) return !1;
-         var fZ = ZZ.props,
- ... (188 more removed lines; see GitHub link above)
+       var Bh = "application/x-moz-file" === hh.type || (0, Qh.b)(hh, bh);
+       return [Bh, Bh ? null : qh(bh)]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19935` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L529-L536) · [Before (L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19935)

```diff
-       return !0 === fZ ? sZ()(ZZ, QZ) : pZ()(fZ) ? sZ()(ZZ, fZ) : ZZ
+       if (Gh(hh.size))
+         if (Gh(bh) && Gh(Bh)) {
+           if (hh.size > Bh) return [!1, zh(Bh)];
+           if (hh.size < bh) return [!1, ch(bh)]
+         } else {
+           if (Gh(bh) && hh.size < bh) return [!1, ch(bh)];
+           if (Gh(Bh) && hh.size > Bh) return [!1, zh(Bh)]
+         } return [!0, null]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19951-L19955` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L540) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L19951-L19955)

```diff
-       return pZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
-         return typeof ZZ
-       } : function(ZZ) {
-         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
-       }, pZ(ZZ)
+       return void 0 !== hh && null !== hh
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20006-L20036` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L544) · [Before (L20006-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20006-L20036)

```diff
-       if ("object" === typeof ZZ && null !== ZZ) {
-         var fZ = ZZ.$$typeof;
-         switch (fZ) {
-           case aZ:
-             switch (ZZ = ZZ.type) {
-               case GZ:
-               case yZ:
-               case pZ:
-               case CZ:
-               case KZ:
-                 return ZZ;
-               default:
-                 switch (ZZ = ZZ && ZZ.$$typeof) {
-                   case gZ:
-                   case NZ:
-                   case IZ:
- ... (15 more removed lines; see GitHub link above)
+       return "function" === typeof hh.isPropagationStopped ? hh.isPropagationStopped() : "undefined" !== typeof hh.cancelBubble && hh.cancelBubble
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20038-L20042` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L546) · [Before (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20038-L20042)

```diff
-   },
-   9036: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(9045)
-   },
-   8669: (ZZ, fZ, QZ) => {
+ 
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20044-L20052` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L548-L550) · [Before (L20044-L20052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20044-L20052)

```diff
-       var fZ, QZ, sZ = "";
-       if ("string" == typeof ZZ || "number" == typeof ZZ) sZ += ZZ;
-       else if ("object" == typeof ZZ)
-         if (Array.isArray(ZZ)) {
-           var GZ = ZZ.length;
-           for (fZ = 0; fZ < GZ; fZ++) ZZ[fZ] && (QZ = aZ(ZZ[fZ])) && (sZ && (sZ += " "), sZ += QZ)
-         } else
-           for (QZ in ZZ) ZZ[QZ] && (sZ && (sZ += " "), sZ += QZ);
-       return sZ
+       return hh.dataTransfer ? Array.prototype.some.call(hh.dataTransfer.types, (function(hh) {
+         return "Files" === hh || "application/x-moz-file" === hh
+       })) : !!hh.target && !!hh.target.files
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20054-L20059` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L552-L554) · [Before (L20054-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20054-L20059)

```diff
-     QZ.d(fZ, {
-       e: () => sZ
-     });
-     const sZ = function() {
-       for (var ZZ, fZ, QZ = 0, sZ = "", GZ = arguments.length; QZ < GZ; QZ++)(ZZ = arguments[QZ]) && (fZ = aZ(ZZ)) && (sZ && (sZ += " "), sZ += fZ);
-       return sZ
+ 
+     function rh(hh) {
+       hh.preventDefault()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20071-L20094` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L558-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L558-L563) · [Before (L20071-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20071-L20094)

```diff
-       var ZZ, fZ, QZ = (0, sZ.d)().unknown(void 0),
-         pZ = QZ.domain,
-         yZ = QZ.range,
-         rZ = 0,
-         NZ = 1,
-         gZ = !1,
-         IZ = 0,
-         CZ = 0,
-         KZ = .5;
- 
-       function vZ() {
-         var QZ = pZ().length,
-           aZ = NZ < rZ,
-           sZ = aZ ? NZ : rZ,
-           GZ = aZ ? rZ : NZ;
-         ZZ = (GZ - sZ) / Math.max(1, QZ - IZ + 2 * CZ), gZ && (ZZ = Math.floor(ZZ)), sZ += (GZ - sZ - ZZ * (QZ - IZ)) * KZ, fZ = ZZ * (1 - IZ), gZ && (sZ = Math.round(sZ), fZ = Math.round(fZ));
- ... (8 more removed lines; see GitHub link above)
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       return function(hh) {
+         for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
+         return bh.some((function(bh) {
+           return !yh(hh) && bh && bh.apply(void 0, [hh].concat(xh)), yh(hh)
+         }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20122-L20125` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L568) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20122-L20125)

```diff
-       var fZ = ZZ.copy;
-       return ZZ.padding = ZZ.paddingOuter, delete ZZ.paddingInner, delete ZZ.paddingOuter, ZZ.copy = function() {
-         return pZ(fZ())
-       }, ZZ
+       return "audio/*" === hh || "video/*" === hh || "image/*" === hh || "text/*" === hh || /\w+\/[-+.\w]+/g.test(hh)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20128-L20129` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L571-L572) · [Before (L20128-L20129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20128-L20129)

```diff
-     function yZ() {
-       return pZ(GZ.apply(null, arguments).paddingInner(1))
+     function Mh(hh) {
+       return /^.*\.[\w]+$/.test(hh)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20131-L20143` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L574-L586) · [Before (L20131-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20131-L20143)

```diff
-   },
-   9742: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(ZZ);
-           break;
-         default:
-           this.range(fZ).domain(ZZ)
-       }
-       return this
+     var Eh = ["children"],
+       uh = ["open"],
+       hb = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       bb = ["refKey", "onChange", "onClick"];
+ 
+     function Bb(hh) {
+       return function(hh) {
+         if (Array.isArray(hh)) return kb(hh)
+       }(hh) || function(hh) {
+         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
+       }(hh) || Vb(hh) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20147-L20192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L590-L612) · [Before (L20147-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20147-L20192)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof ZZ ? this.interpolator(ZZ) : this.range(ZZ);
-           break;
-         default:
-           this.domain(ZZ), "function" === typeof fZ ? this.interpolator(fZ) : this.range(fZ)
-       }
-       return this
-     }
-     QZ.d(fZ, {
-       e: () => sZ,
-       g: () => aZ
-     })
-   },
- ... (30 more removed lines; see GitHub link above)
+       return function(hh) {
+         if (Array.isArray(hh)) return hh
+       }(hh) || function(hh, bh) {
+         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
+         if (null == Bh) return;
+         var xh, Vh, kh = [],
+           Oh = !0,
+           vh = !1;
+         try {
+           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
+         } catch (Zh) {
+           vh = !0, Vh = Zh
+         } finally {
+           try {
+             Oh || null == Bh.return || Bh.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20197-L20202` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L616-L620) · [Before (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20197-L20202)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) ? QZ.get(sZ) : fZ
+       if (hh) {
+         if ("string" === typeof hh) return kb(hh, bh);
+         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
+         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? kb(hh, bh) : void 0
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20206-L20211` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L624-L626) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20206-L20211)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) ? QZ.get(sZ) : (QZ.set(sZ, fZ), fZ)
+       (null == bh || bh > hh.length) && (bh = hh.length);
+       for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
+       return xh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20215-L20220` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L630-L637) · [Before (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20215-L20220)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) && (fZ = QZ.get(sZ), QZ.delete(sZ)), fZ
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
+       }
+       return Bh
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20224-L20241` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L641-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L641-L647) · [Before (L20224-L20241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20224-L20241)

```diff
-       return null !== ZZ && "object" === typeof ZZ ? ZZ.valueOf() : ZZ
-     }
-     var rZ = QZ(9742);
-     const NZ = Symbol("implicit");
- 
-     function gZ() {
-       var ZZ = new aZ,
-         fZ = [],
-         QZ = [],
-         sZ = NZ;
- 
-       function GZ(aZ) {
-         let GZ = ZZ.get(aZ);
-         if (void 0 === GZ) {
-           if (sZ !== NZ) return sZ;
-           ZZ.set(aZ, GZ = fZ.push(aZ) - 1)
- ... (2 more removed lines; see GitHub link above)
+       for (var bh = 1; bh < arguments.length; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? Ob(Object(Bh), !0).forEach((function(bh) {
+           Zb(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Ob(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
+         }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20243-L20254` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L649) · [Before (L20243-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20243-L20254)

```diff
-       return GZ.domain = function(QZ) {
-         if (!arguments.length) return fZ.slice();
-         fZ = [], ZZ = new aZ;
-         for (const aZ of QZ) ZZ.has(aZ) || ZZ.set(aZ, fZ.push(aZ) - 1);
-         return GZ
-       }, GZ.range = function(ZZ) {
-         return arguments.length ? (QZ = Array.from(ZZ), GZ) : QZ.slice()
-       }, GZ.unknown = function(ZZ) {
-         return arguments.length ? (sZ = ZZ, GZ) : sZ
-       }, GZ.copy = function() {
-         return gZ(fZ, QZ).unknown(sZ)
-       }, rZ.g.apply(GZ, arguments), GZ
+       return hh
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20263-L20264` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L652-L658) · [Before (L20263-L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20263-L20264)

```diff
-     function aZ(ZZ) {
-       return "object" === typeof ZZ && "length" in ZZ ? ZZ : Array.from(ZZ)
+     function Zb(hh, bh, Bh) {
+       return bh in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : hh[bh] = Bh, hh
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20266-L20269` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L660-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L660-L667) · [Before (L20266-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20266-L20269)

```diff
-   },
-   9697: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return function() {
+ 
+     function Rb(hh, bh) {
+       if (null == hh) return {};
+       var Bh, xh, Vh = function(hh, bh) {
+         if (null == hh) return {};
+         var Bh, xh, Vh = {},
+           kh = Object.keys(hh);
+         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || (Vh[Bh] = hh[Bh]);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20273-L20284` → after: `L676-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L676-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L676-L751) · [Before (L20273-L20284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20273-L20284)

```diff
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   9699: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     const aZ = Math.PI,
-       sZ = 2 * aZ,
-       GZ = 1e-6,
-       pZ = sZ - GZ;
+     var nb = (0, xh.forwardRef)((function(hh, bh) {
+       var Bh = hh.children,
+         Vh = Tb(Rb(hh, Eh)),
+         kh = Vh.open,
+         Oh = Rb(Vh, uh);
+       return (0, xh.useImperativeHandle)(bh, (function() {
+         return {
+           open: kh
+         }
+       }), [kh]), xh.createElement(xh.Fragment, null, Bh(vb(vb({}, Oh), {}, {
+         open: kh
+       })))
+     }));
+     nb.displayName = "Dropzone";
+     var ob = {
+       disabled: !1,
+ ... (60 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L753-L792) · [Before (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20286-L20296)

```diff
-     function yZ(ZZ) {
-       this._ += ZZ[0];
-       for (let fZ = 1, QZ = ZZ.length; fZ < QZ; ++fZ) this._ += arguments[fZ] + ZZ[fZ]
-     }
-     class rZ {
-       constructor(ZZ) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ZZ ? yZ : function(ZZ) {
-           let fZ = Math.floor(ZZ);
-           if (!(fZ >= 0)) throw new Error(`invalid digits: ${ZZ}`);
-           if (fZ > 15) return yZ;
-           const QZ = 10 ** fZ;
+     function Tb() {
+       var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         bh = vb(vb({}, ob), hh),
+         Bh = bh.accept,
+         Vh = bh.disabled,
+         kh = bh.getFilesFromEvent,
+         Oh = bh.maxSize,
+         vh = bh.minSize,
+         Zh = bh.multiple,
+         Rh = bh.maxFiles,
+         nh = bh.onDragEnter,
+         oh = bh.onDragLeave,
+         Wh = bh.onDragOver,
+         Th = bh.onDrop,
+         Hh = bh.onDropAccepted,
+         th = bh.onDropRejected,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L794-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L794-L835) · [Before (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20298-L20299)

```diff
-             this._ += ZZ[0];
-             for (let fZ = 1, aZ = ZZ.length; fZ < aZ; ++fZ) this._ += Math.round(arguments[fZ] * QZ) / QZ + ZZ[fZ]
+             return Gh(hh) ? [{
+               description: "Files",
+               accept: Object.entries(hh).filter((function(hh) {
+                 var bh = Jh(hh, 2),
+                   Bh = bh[0],
+                   xh = bh[1],
+                   Vh = !0;
+                 return Ah(Bh) || (console.warn('Skipped "'.concat(Bh, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Vh = !1), Array.isArray(xh) && xh.every … [truncated]
+               })).reduce((function(hh, bh) {
+                 var Bh = Jh(bh, 2),
+                   xh = Bh[0],
+                   Vh = Bh[1];
+                 return dh(dh({}, hh), {}, Ih({}, xh, Vh))
+               }), {})
+             }] : hh
+           }(Bh)
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L837-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20301-L20372)

```diff
-         }(ZZ)
-       }
-       moveTo(ZZ, fZ) {
-         this._append`M${this._x0=this._x1=+ZZ},${this._y0=this._y1=+fZ}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(ZZ, fZ) {
-         this._append`L${this._x1=+ZZ},${this._y1=+fZ}`
-       }
-       quadraticCurveTo(ZZ, fZ, QZ, aZ) {
-         this._append`Q${+ZZ},${+fZ},${this._x1=+QZ},${this._y1=+aZ}`
-       }
-       bezierCurveTo(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         this._append`C${+ZZ},${+fZ},${+QZ},${+aZ},${this._x1=+sZ},${this._y1=+GZ}`
- ... (56 more removed lines; see GitHub link above)
+       }), [sh, uh, gh, Vb]);
+       var Ob = (0, xh.useRef)([]),
+         nb = function(hh) {
+           Fh.current && Fh.current.contains(hh.target) || (hh.preventDefault(), Ob.current = [])
+         };
+       (0, xh.useEffect)((function() {
+         return wh && (document.addEventListener("dragover", rh, !1), document.addEventListener("drop", nb, !1)),
+           function() {
+             wh && (document.removeEventListener("dragover", rh), document.removeEventListener("drop", nb))
+           }
+       }), [Fh, wh]), (0, xh.useEffect)((function() {
+         return !Vh && mh && Fh.current && Fh.current.focus(),
+           function() {}
+       }), [Fh, mh, Vh]);
+       var Tb = (0, xh.useCallback)((function(hh) {
+           Qh ? Qh(hh) : console.error(hh)
+ ... (224 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/155.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/155.js#L20384-L20388)

```diff
-       if (!ZZ) {
-         if (aZ) throw new Error(sZ);
-         var QZ = "function" === typeof fZ ? fZ() : fZ,
-           GZ = QZ ? "".concat(sZ, ": ").concat(QZ) : sZ;
-         throw new Error(GZ)
+       switch (bh.type) {
+         case "focus":
+           return vb(vb({}, hh), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return vb(vb({}, hh), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return vb(vb({}, Wb), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return vb(vb({}, hh), {}, {
+             isFileDialogActive: !1
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 710];
+ export const ids = [156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L5-L15878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L5-L15878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L5-L15878) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L4)

```diff
-   10817: (ZZ, fZ, QZ) => {
+   9792: function(hh, bh, Bh) {
+     var xh;
+     ! function() {
+       var Vh, kh = 1e9,
+         Oh = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         vh = !0,
+         Zh = "[DecimalError] ",
+         Rh = Zh + "Invalid argument: ",
+         nh = Zh + "Exponent out of range: ",
+         oh = Math.floor,
+ ... (15858 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L6` → after: `L15880-L19365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR15880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L15880-L19365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L15880-L19365) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L6)

```diff
-       default: () => KZ
+       scaleBand: () => Vh.d,
+       scaleDiverging: () => Zk,
+       scaleDivergingLog: () => Rk,
+       scaleDivergingPow: () => Wk,
+       scaleDivergingSqrt: () => Tk,
+       scaleDivergingSymlog: () => nk,
+       scaleIdentity: () => Ub,
+       scaleImplicit: () => RB.h,
+       scaleLinear: () => rb,
+       scaleLog: () => VB,
+       scaleOrdinal: () => RB.e,
+       scalePoint: () => Vh.g,
+       scalePow: () => HB,
+       scaleQuantile: () => LB,
+       scaleQuantize: () => pB,
+       scaleRadial: () => XB,
+ ... (3470 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L8` → after: `L19367-L19371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19367-L19371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19367-L19371) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(8748),
+       Vh = Bh.n(xh),
+       kh = Bh(8765),
+       Oh = Bh.n(kh),
+       vh = Bh(8776),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L10-L17` → after: `L19373-L19523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19373-L19523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19373-L19523) · [Before (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L10-L17)

```diff
-       GZ = QZ(7695),
-       pZ = QZ(1970),
-       yZ = QZ(1909),
-       rZ = QZ(1509),
-       NZ = QZ(10819),
-       gZ = QZ(7761),
-       IZ = QZ(10787),
-       CZ = QZ(1395);
+       Rh = Bh(8768),
+       nh = Bh.n(Rh),
+       oh = Bh(9009),
+       Wh = Bh.n(oh),
+       Th = function(hh) {
+         return 0 === hh ? 0 : hh > 0 ? 1 : -1
+       },
+       Hh = function(hh) {
+         return Vh()(hh) && hh.indexOf("%") === hh.length - 1
+       },
+       th = function(hh) {
+         return nh()(hh) && !Oh()(hh)
+       },
+       fh = function(hh) {
+         return Wh()(hh)
+       },
+ ... (135 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19-L42` → after: `L19525-L19533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19525-L19533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19525-L19533) · [Before (L19-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L19-L42)

```diff
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, rZ.J)(), fZ = (0, pZ.useNavigatePreserveSearch)(), {
-         label: QZ,
-         goBack: aZ
-       } = (0, gZ.l)();
-       return (0, CZ.jsxs)("div", {
-         className: sZ()("ShaderPackPublishPage AnimFadeIn", (0, GZ.n)()),
-         children: [(0, CZ.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, CZ.jsx)(yZ.b, {
-             onClick: aZ,
-             children: QZ
-           })
-         }), (0, CZ.jsx)("h1", {
- ... (8 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh) {
+       return (bh = function(hh) {
+         var bh = function(hh, bh) {
+           if ("object" != xh(hh) || !hh) return hh;
+           var Bh = hh[Symbol.toPrimitive];
+           if (void 0 !== Bh) {
+             var Vh = Bh.call(hh, bh || "default");
+             if ("object" != xh(Vh)) return Vh;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L44-L45` → after: `L19535-L19543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19535-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19535-L19543) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L44-L45)

```diff
-         })]
-       })
+           return ("string" === bh ? String : Number)(hh)
+         }(hh, "string");
+         return "symbol" == xh(bh) ? bh : bh + ""
+       }(bh)) in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : hh[bh] = Bh, hh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L48` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19633) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L48)

```diff
-   10787: (ZZ, fZ, QZ) => {
+   9024: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L50-L62` → after: `L19635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19635) · [Before (L50-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L50-L62)

```diff
-       D: () => vZ,
-       F: () => AZ,
-       G: () => SZ,
-       I: () => CZ,
-       L: () => iZ,
-       O: () => EZ,
-       S: () => tZ,
-       T: () => NZ,
-       W: () => yZ,
-       Y: () => XZ,
-       _: () => dZ,
-       ab: () => qZ,
-       cb: () => WZ,
+       C: () => Ih,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L65-L66` → after: `L19638-L19639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19638-L19639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19638-L19639) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L65-L66)

```diff
-       j: () => cZ,
-       m: () => KZ,
+       h: () => dh,
+       l: () => ih,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L68` → after: `L19641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19641) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L68)

```diff
-       t: () => gZ,
+       r: () => ah,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L73-L78` → after: `L19646-L19662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19646-L19662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19646-L19662) · [Before (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L73-L78)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(459),
-       GZ = QZ(7489),
-       pZ = QZ(7761);
-     const yZ = `${pZ.f}/publish`,
-       rZ = "/docs/shaders";
+     var xh = Bh(8776),
+       Vh = Bh.n(xh),
+       kh = Bh(9009),
+       Oh = Bh.n(kh),
+       vh = Bh(8748),
+       Zh = Bh.n(vh),
+       Rh = Bh(8853),
+       nh = Bh.n(Rh),
+       oh = Bh(8677),
+       Wh = Bh.n(oh),
+       Th = Bh(52),
+       Hh = Bh(9031),
+       th = Bh(8739),
+       fh = Bh(9043),
+       Xh = Bh(9051),
+       Kh = ["children"],
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L80-L81` → after: `L19664-L19679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19664-L19679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19664-L19679) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L80-L81)

```diff
-     function NZ(ZZ) {
-       return `${pZ.f}/${encodeURIComponent(ZZ)}`
+     function wh(hh, bh) {
+       if (null == hh) return {};
+       var Bh, xh, Vh = function(hh, bh) {
+         if (null == hh) return {};
+         var Bh = {};
+         for (var xh in hh)
+           if (Object.prototype.hasOwnProperty.call(hh, xh)) {
+             if (bh.indexOf(xh) >= 0) continue;
+             Bh[xh] = hh[xh]
+           } return Bh
+       }(hh, bh);
+       if (Object.getOwnPropertySymbols) {
+         var kh = Object.getOwnPropertySymbols(hh);
+         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || Object.prototype.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
+       }
+       return Vh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L85` → after: `L19683-L19687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19683-L19687) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L85)

```diff
-       return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
+       return lh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, lh(hh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L87-L94` → after: `L19689-L19715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19689-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19689-L19715) · [Before (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L87-L94)

```diff
-     const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       CZ = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
+     var Ch = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+         touchend: "onTouchEnd",
+         touchmove: "onTouchMove",
+         touchstart: "onTouchStart",
+         contextmenu: "onContextMenu",
+         dblclick: "onDoubleClick"
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L98` → after: `L19719-L19725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19719-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19719-L19725) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L98)

```diff
-       return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
+       var Bh = [],
+         xh = [];
+       return xh = Array.isArray(bh) ? bh.map((function(hh) {
+         return ih(hh)
+       })) : [ih(bh)], Lh(hh).forEach((function(hh) {
+         var bh = Vh()(hh, "type.displayName") || Vh()(hh, "type.name"); - 1 !== xh.indexOf(bh) && Bh.push(hh)
+       })), Bh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L101-L102` → after: `L19728-L19818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19728-L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19728-L19818) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L101-L102)

```diff
-     function vZ(ZZ) {
-       return null === ZZ ? "with" : "with" === ZZ ? "without" : null
+     function dh(hh, bh) {
+       var Bh = ph(hh, bh);
+       return Bh && Bh[0]
+     }
+     var Ih = function(hh) {
+         if (!hh || !hh.props) return !1;
+         var bh = hh.props,
+           Bh = bh.width,
+           xh = bh.height;
+         return !(!(0, th.H)(Bh) || Bh <= 0 || !(0, th.H)(xh) || xh <= 0)
+       },
+       Jh = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       Sh = function(hh) {
+         return hh && hh.type && Zh()(hh.type) && Jh.indexOf(hh.type) >= 0
+       },
+       ah = function(hh) {
+ ... (75 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L106` → after: `L19833-L19837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19833-L19837) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L106)

```diff
-       return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
+       return Oh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, Oh(hh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L110-L114` → after: `L19841-L19846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19841-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19841-L19846) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L110-L114)

```diff
-       const QZ = KZ(ZZ, fZ),
-         aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
-       return {
-         withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
-         withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L126-L137` → after: `L19852-L19858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19852-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19852-L19858) · [Before (L126-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L126-L137)

```diff
-       var fZ, QZ, sZ;
-       const pZ = ZZ.get(zZ),
-         yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
-         rZ = ZZ.get(JZ);
-       return {
-         section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
-         sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
-         withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
-         withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
-         searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
-         pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
-         banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
+       for (var bh = 1; bh < arguments.length; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? vh(Object(Bh), !0).forEach((function(bh) {
+           Rh(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : vh(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L141-L157` → after: `L19863-L19881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19863-L19881) · [Before (L141-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L141-L157)

```diff
-     function WZ(ZZ, fZ) {
-       var QZ;
-       const aZ = MZ(fZ);
-       (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), ( … [truncated]
-     }
- 
-     function SZ(ZZ) {
-       const fZ = new URLSearchParams;
-       return WZ(fZ, {
-         section: "explore",
-         sort: cZ,
-         withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
- ... (1 more removed lines; see GitHub link above)
+     function Rh(hh, bh, Bh) {
+       return (bh = function(hh) {
+         var bh = function(hh, bh) {
+           if ("object" != Oh(hh) || !hh) return hh;
+           var Bh = hh[Symbol.toPrimitive];
+           if (void 0 !== Bh) {
+             var xh = Bh.call(hh, bh || "default");
+             if ("object" != Oh(xh)) return xh;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === bh ? String : Number)(hh)
+         }(hh, "string");
+         return "symbol" == Oh(bh) ? bh : bh + ""
+       }(bh)) in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L159-L161` → after: `L19883-L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19883-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19883-L19922) · [Before (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L159-L161)

```diff
- 
-     function LZ(ZZ) {
-       return MZ(ZZ) === bZ
+     var nh = function(hh) {
+       var bh = hh.children,
+         Bh = hh.formattedGraphicalItems,
+         Oh = hh.legendWidth,
+         vh = hh.legendContent,
+         Rh = (0, kh.h)(bh, xh.d);
+       if (!Rh) return null;
+       var nh, oh = xh.d.defaultProps,
+         Wh = void 0 !== oh ? Zh(Zh({}, oh), Rh.props) : {};
+       return nh = Rh.props && Rh.props.payload ? Rh.props && Rh.props.payload : "children" === vh ? (Bh || []).reduce((function(hh, bh) {
+         var Bh = bh.item,
+           xh = bh.props,
+           Vh = xh.sectors || xh.data || [];
+         return hh.concat(Vh.map((function(hh) {
+           return {
+             type: Rh.props.iconType || Bh.props.legendType,
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L164-L165` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19934-L19935) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L164-L165)

```diff
-     function eZ(ZZ) {
-       return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
+     function vh(hh, bh, Bh) {
+       return !0 === bh ? Vh()(hh, Bh) : Oh()(bh) ? Vh()(hh, bh) : hh
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L169-L172` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19951-L19955) · [Before (L169-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L169-L172)

```diff
-       return IZ.flatMap((fZ => {
-         const QZ = KZ(ZZ, fZ);
-         return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
-       })).join(",")
+       return Oh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, Oh(hh)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L174-L178` → after: `L19957-L19958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19957-L19958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19957-L19958) · [Before (L174-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L174-L178)

```diff
-     const XZ = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
+     var vh = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       Zh = ["points", "pathLength"],
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L180-L220` → after: `L19960-L19986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19960-L19986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19960-L19986) · [Before (L180-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L180-L220)

```diff
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
-       };
- 
-     function EZ(ZZ) {
-       return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
-     }
- 
-     function tZ(ZZ, fZ, QZ, sZ) {
-       const GZ = [];
-       ZZ.isBanned && GZ.push({
-         tone: "warning",
-         text: sZ("shaderPackListing:ownerBanned"),
- ... (25 more removed lines; see GitHub link above)
+         svg: ["viewBox", "children"],
+         polygon: Zh,
+         polyline: Zh
+       },
+       nh = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       oh = function(hh, bh) {
+         if (!hh || "function" === typeof hh || "boolean" === typeof hh) return null;
+         var Bh = hh;
+         if ((0, xh.isValidElement)(hh) && (Bh = hh.props), !kh()(Bh)) return null;
+         var Vh = {};
+         return Object.keys(Bh).forEach((function(hh) {
+           nh.includes(hh) && (Vh[hh] = bh || function(bh) {
+             return Bh[hh](Bh, bh)
+           })
+         })), Vh
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L222-L227` → after: `L19988-L20003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19988-L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L19988-L20003) · [Before (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L222-L227)

```diff
-       return ZZ.listed || GZ.push({
-         tone: "info",
-         text: sZ("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), GZ
-     }
+   },
+   9039: (hh, bh) => {
+     var Bh, xh = Symbol.for("react.element"),
+       Vh = Symbol.for("react.portal"),
+       kh = Symbol.for("react.fragment"),
+       Oh = Symbol.for("react.strict_mode"),
+       vh = Symbol.for("react.profiler"),
+       Zh = Symbol.for("react.provider"),
+       Rh = Symbol.for("react.context"),
+       nh = Symbol.for("react.server_context"),
+       oh = Symbol.for("react.forward_ref"),
+       Wh = Symbol.for("react.suspense"),
+       Th = Symbol.for("react.suspense_list"),
+       Hh = Symbol.for("react.memo"),
+       th = Symbol.for("react.lazy"),
+       fh = Symbol.for("react.offscreen");
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L230` → after: `L20006-L20033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20006-L20033) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L230)

```diff
-       return Math.max(1, Math.round(ZZ / 1024))
+       if ("object" === typeof hh && null !== hh) {
+         var bh = hh.$$typeof;
+         switch (bh) {
+           case xh:
+             switch (hh = hh.type) {
+               case kh:
+               case vh:
+               case Oh:
+               case Wh:
+               case Th:
+                 return hh;
+               default:
+                 switch (hh = hh && hh.$$typeof) {
+                   case nh:
+                   case Rh:
+                   case oh:
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L232-L234` → after: `L20035-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20035-L20036) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L232-L234)

```diff
- 
-     function HZ(ZZ, fZ, QZ) {
-       return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
+     Bh = Symbol.for("react.module.reference"), bh.isFragment = function(hh) {
+       return Xh(hh) === kh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L237` → after: `L20039-L20053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20039-L20053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20039-L20053) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L237)

```diff
-   10897: (ZZ, fZ, QZ) => {
+   9031: (hh, bh, Bh) => {
+     hh.exports = Bh(9039)
+   },
+   8667: (hh, bh, Bh) => {
+     function xh(hh) {
+       var bh, Bh, Vh = "";
+       if ("string" == typeof hh || "number" == typeof hh) Vh += hh;
+       else if ("object" == typeof hh)
+         if (Array.isArray(hh)) {
+           var kh = hh.length;
+           for (bh = 0; bh < kh; bh++) hh[bh] && (Bh = xh(hh[bh])) && (Vh && (Vh += " "), Vh += Bh)
+         } else
+           for (Bh in hh) hh[Bh] && (Vh && (Vh += " "), Vh += Bh);
+       return Vh
+     }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L239-L240` → after: `L20055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20055) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L239-L240)

```diff
-       b: () => sZ,
-       c: () => GZ
+       b: () => Vh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L242-L247` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20057-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20057-L20059) · [Before (L242-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L242-L247)

```diff
-     var aZ = QZ(34);
-     const sZ = "shaderPack";
-     async function GZ() {
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+     const Vh = function() {
+       for (var hh, bh, Bh = 0, Vh = "", kh = arguments.length; Bh < kh; Bh++)(hh = arguments[Bh]) && (bh = xh(hh)) && (Vh && (Vh += " "), Vh += bh);
+       return Vh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L250` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20062) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L250)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   9745: (hh, bh, Bh) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L252-L270` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20064-L20065) · [Before (L252-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L252-L270)

```diff
-       D: () => yZ,
-       F: () => pZ,
-       I: () => aZ,
-       J: () => CZ,
-       L: () => gZ,
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
-       f: () => zZ,
-       h: () => qZ,
-       j: () => KZ,
-       l: () => nZ,
-       m: () => vZ,
-       q: () => bZ,
-       t: () => rZ,
- ... (3 more removed lines; see GitHub link above)
+       d: () => kh,
+       g: () => vh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L272-L290` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20067-L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20067-L20068) · [Before (L272-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L272-L290)

```diff
-     const aZ = ["forest", "desert", "water", "night", "cave"];
-     const sZ = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       GZ = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(9749),
+       Vh = Bh(9755);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L292-L293` → after: `L20070-L20118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20070-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20070-L20118) · [Before (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L292-L293)

```diff
-     function NZ(ZZ, fZ) {
-       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
+     function kh() {
+       var hh, bh, Bh = (0, Vh.e)().unknown(void 0),
+         Oh = Bh.domain,
+         vh = Bh.range,
+         Zh = 0,
+         Rh = 1,
+         nh = !1,
+         oh = 0,
+         Wh = 0,
+         Th = .5;
+ 
+       function Hh() {
+         var Bh = Oh().length,
+           xh = Rh < Zh,
+           Vh = xh ? Rh : Zh,
+           kh = xh ? Zh : Rh;
+ ... (33 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L300-L302` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20122-L20125) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L300-L302)

```diff
-       const fZ = ZZ,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
-       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
+       var bh = hh.copy;
+       return hh.padding = hh.paddingOuter, delete hh.paddingInner, delete hh.paddingOuter, hh.copy = function() {
+         return Oh(bh())
+       }, hh
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L306-L311` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20134-L20141) · [Before (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L306-L311)

```diff
-       return {
-         apiVersion: fZ.apiVersion,
-         name: ZZ.name,
-         author: ZZ.ownerName,
-         description: ZZ.description || null,
-         keepCircleShadows: !0 === fZ.keepCircleShadows
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(hh);
+           break;
+         default:
+           this.range(bh).domain(hh)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L317-L318` → after: `L20146-L20192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20146-L20192) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L317-L318)

```diff
-     function zZ(ZZ) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+     function Vh(hh, bh) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof hh ? this.interpolator(hh) : this.range(hh);
+           break;
+         default:
+           this.domain(hh), "function" === typeof bh ? this.interpolator(bh) : this.range(bh)
+       }
+       return this
+     }
+     Bh.d(bh, {
+       e: () => Vh,
+       g: () => xh
+     })
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L320-L321` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20194) · [Before (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L320-L321)

```diff
-     const hZ = "Screenshot generation failed.",
-       oZ = "Its screenshots couldn't be generated:";
+     Set;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L323-L325` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20196-L20202) · [Before (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L323-L325)

```diff
-     function nZ(ZZ) {
-       var fZ;
-       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
+     function Vh(hh, bh) {
+       let {
+         _intern: Bh,
+         _key: xh
+       } = hh;
+       const Vh = xh(bh);
+       return Bh.has(Vh) ? Bh.get(Vh) : bh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L329` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20206-L20211) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L329)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       let {
+         _intern: Bh,
+         _key: xh
+       } = hh;
+       const Vh = xh(bh);
+       return Bh.has(Vh) ? Bh.get(Vh) : (Bh.set(Vh, bh), bh)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L333` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20214-L20220) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L332-L333)

```diff
-     function cZ(ZZ, fZ, QZ, aZ) {
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+     function Oh(hh, bh) {
+       let {
+         _intern: Bh,
+         _key: xh
+       } = hh;
+       const Vh = xh(bh);
+       return Bh.has(Vh) && (bh = Bh.get(Vh), Bh.delete(Vh)), bh
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L336-L337` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20223-L20224) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L336-L337)

```diff
-     function bZ(ZZ, fZ, QZ, aZ) {
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+     function vh(hh) {
+       return null !== hh && "object" === typeof hh ? hh.valueOf() : hh
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L339-L341` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20226-L20227) · [Before (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L339-L341)

```diff
-   },
-   8564: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8567);
+     var Zh = Bh(9749);
+     const Rh = Symbol("implicit");
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L343` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20229-L20233) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L343)

```diff
-     function sZ() {}
+     function nh() {
+       var hh = new xh,
+         bh = [],
+         Bh = [],
+         Vh = Rh;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L345-L350` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20235-L20239) · [Before (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L345-L350)

```diff
-     function GZ() {}
-     GZ.resetWarningCache = sZ, ZZ.exports = function() {
-       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
-         if (pZ !== aZ) {
-           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw yZ.name = "Invariant Violation", yZ
+       function kh(xh) {
+         let kh = hh.get(xh);
+         if (void 0 === kh) {
+           if (Vh !== Rh) return Vh;
+           hh.set(xh, kh = bh.push(xh) - 1)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L354` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20263-L20269) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L354)

```diff
-       function fZ() {
+     function xh(hh) {
+       return "object" === typeof hh && "length" in hh ? hh : Array.from(hh)
+     }
+   },
+   9698: (hh, bh, Bh) => {
+     function xh(hh) {
+       return function() {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L384-L385` → after: `L20277-L20374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20277-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20277-L20374) · [Before (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L384-L385)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   9703: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Rh
+     });
+     const xh = Math.PI,
+       Vh = 2 * xh,
+       kh = 1e-6,
+       Oh = Vh - kh;
+ 
+     function vh(hh) {
+       this._ += hh[0];
+       for (let bh = 1, Bh = hh.length; bh < Bh; ++bh) this._ += arguments[bh] + hh[bh]
+     }
+     class Zh {
+       constructor(hh) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == hh ? vh : function(hh) {
+ ... (82 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L387-L388` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20376-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/156.js#L20376-L20390) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/156.js#L387-L388)

```diff
-   8567: ZZ => {
-     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   9562: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh
+     });
+     var xh = !0,
+       Vh = "Invariant failed";
+ 
+     function kh(hh, bh) {
+       if (!hh) {
+         if (xh) throw new Error(Vh);
+         var Bh = "function" === typeof bh ? bh() : bh,
+           kh = Bh ? "".concat(Vh, ": ").concat(Bh) : Vh;
+         throw new Error(kh)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157];
+ export const ids = [157, 714];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L79` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L42) · [Before (L4-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L79)

```diff
-   10941: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return aZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
-         return typeof ZZ
-       } : function(ZZ) {
-         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
-       }, aZ(ZZ)
-     }
-     Object.defineProperty(fZ, "__esModule", {
-       value: !0
-     }), fZ.default = void 0;
-     var sZ = IZ(QZ(1360)),
-       GZ = function(ZZ, fZ) {
-         if (!fZ && ZZ && ZZ.__esModule) return ZZ;
-         if (null === ZZ || "object" !== aZ(ZZ) && "function" !== typeof ZZ) return {
-           default: ZZ
- ... (60 more removed lines; see GitHub link above)
+   10852: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Th
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(7724),
+       Oh = Bh(1974),
+       vh = Bh(1924),
+       Zh = Bh(1467),
+       Rh = Bh(10860),
+       nh = Bh(7786),
+       oh = Bh(10815),
+       Wh = Bh(1364);
+ 
+     function Th() {
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L81-L85` → after: `L44-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L44-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L44-L111) · [Before (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L81-L85)

```diff
-         }
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var GZ, pZ = !0,
-         yZ = !1;
+         })]
+       })
+     }
+   },
+   10815: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => oh,
+       E: () => Hh,
+       H: () => Yh,
+       I: () => Lh,
+       K: () => Wh,
+       O: () => gh,
+       R: () => ah,
+       V: () => Nh,
+       Z: () => Rh,
+       _: () => vh,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L87-L88` → after: `L113-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L113-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L113-L276) · [Before (L87-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L87-L88)

```diff
-         s: function() {
-           QZ = QZ.call(ZZ)
+         withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
+         withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
+       }
+     }
+     const Xh = "section",
+       Kh = "sort",
+       mh = "filters",
+       wh = "q",
+       lh = "banned",
+       Ch = "popular",
+       ih = "strict";
+ 
+     function Yh(hh) {
+       var bh, Bh, Vh;
+       const Oh = hh.get(Xh),
+         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L90-L92` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L278-L280) · [Before (L90-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L90-L92)

```diff
-         n: function() {
-           var ZZ = QZ.next();
-           return pZ = ZZ.done, ZZ
+         large: {
+           width: 1920,
+           height: 1080
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L94-L183` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L282-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L282-L284) · [Before (L94-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L94-L183)

```diff
-         e: function(ZZ) {
-           yZ = !0, GZ = ZZ
-         },
-         f: function() {
-           try {
-             pZ || null == QZ.return || QZ.return()
-           } finally {
-             if (yZ) throw GZ
-           }
-         }
-       }
-     }
- 
-     function KZ(ZZ, fZ) {
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
- ... (74 more removed lines; see GitHub link above)
+         thumb: {
+           width: 640,
+           height: 360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L186-L469` → after: `L287-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L287-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L341) · [Before (L186-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L186-L469)

```diff
-       JZ = function(ZZ) {
-         ! function(ZZ, fZ) {
-           if ("function" !== typeof fZ && null !== fZ) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(ZZ, "prototype", {
-             value: Object.create(fZ && fZ.prototype, {
-               constructor: {
-                 value: ZZ,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), fZ && uZ(ZZ, fZ)
-         }(pZ, ZZ);
-         var fZ, QZ, aZ, GZ = qZ(pZ);
- 
- ... (268 more removed lines; see GitHub link above)
+       kh = ["popular", "updated", "newest"],
+       Oh = 3,
+       vh = 32,
+       Zh = 300;
+ 
+     function Rh(hh, bh) {
+       return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const nh = 64,
+       oh = 512,
+       Wh = 18e5;
+ 
+     function Th(hh) {
+       const bh = hh,
+         Bh = null === bh || void 0 === bh ? void 0 : bh.files;
+       return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L512-L515` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L384-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/157.js#L384-L387) · [Before (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/157.js#L512-L515)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
-   },
-   8567: ZZ => {
+   8568: (hh, bh, Bh) => {
+     hh.exports = Bh(8573)()
+   },
+   8578: hh => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L11) · [Before (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L5-L16)

```diff
-   42155: (ZZ, fZ) => {
-     var QZ = "anchor",
-       aZ = [9875],
-       sZ = "f13d",
-       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.f = fZ.b
-   },
-   11254: (ZZ, fZ) => {
+   10957: (hh, bh, Bh) => {
+     function xh(hh) {
+       return xh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, xh(hh)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L448-L449) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L20-L28)

```diff
-     var QZ = "bolt",
-       aZ = [9889, "zap"],
-       sZ = "f0e7",
-       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
+     var Ch = lh;
+     bh.default = Ch
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L451-L457) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L30-L39)

```diff
-   11350: (ZZ, fZ) => {
-     var QZ = "circle",
-       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sZ = "f111",
-       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [512, 512, aZ, sZ, GZ]
-     }, fZ.f = fZ.b
+   10954: (hh, bh, Bh) => {
+     var xh;
+     bh.e = void 0;
+     var Vh = ((xh = Bh(10957)) && xh.__esModule ? xh : {
+       default: xh
+     }).default;
+     bh.e = Vh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L459) · [Before (L41-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L41-L118)

```diff
-   42160: (ZZ, fZ) => {
-     var QZ = "cloud",
-       aZ = [9729],
-       sZ = "f0c2",
-       GZ = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     fZ.e = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.g = fZ.e
-   },
-   42165: (ZZ, fZ) => {
-     var QZ = "club",
-       aZ = [9827],
-       sZ = "f327",
-       GZ = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   10972: (hh, bh) => {
```
