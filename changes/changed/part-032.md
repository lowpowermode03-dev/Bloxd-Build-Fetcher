# Changed — Bundle Modifications Report (Part 032 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `32 / 91` (**266** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 18. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1305-L1322` → after: `L311-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L311-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L311-L366) · [Before (L1305-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1305-L1322)

```diff
-       })), [YE, kE] = (0, uE.useState)(null !== vE), [rE, Em] = (0, uE.useState)((() => ({
-         withRecord: mE.hasRecord,
-         key: null !== vE && void 0 !== vE ? vE : (0, LE.p)(mE, FE[0].badges)
-       })));
-       !rE.withRecord && mE.hasRecord && Em({
-         withRecord: !0,
-         key: null !== vE && void 0 !== vE ? vE : (0, LE.p)(mE, FE[0].badges)
-       }), (0, uE.useEffect)((() => {
-         if (null === vE) return;
-         const EE = requestAnimationFrame((() => {
-           var EE;
-           const mE = null === (EE = oE.current) || void 0 === EE ? void 0 : EE.querySelector(".AchievementCabinetBadge.Picked");
-           null === mE || void 0 === mE || mE.scrollIntoView({
-             block: window.matchMedia(fm).matches ? "start" : "nearest"
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+       }
+       number(kk) {
+         Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208 … [truncated]
+       }
+       bigint(kk) {
+         const mk = kk >= Hk && kk <= Jk;
+         if (!mk && (kk < 0n || kk > dk)) throw new Error("msgpack: a BigInt past 64 bits");
+         this.u8(mk ? 211 : 207), this.room(8), mk ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
+       }
+       string(kk) {
+         const mk = xk.encode(kk);
+         this.head(mk.length, 217, 160, 218, 219), this.room(mk.length), this.buf.set(mk, this.at), this.at += mk.length
+       }
+       head(kk, mk, Gk, Qk, hk) {
+         Gk >= 0 && kk < (160 === Gk ? 32 : 16) ? this.u8(Gk | kk) : mk !== Qk && kk < 256 ? (this.u8(mk), this.u8(kk)) : kk < 65536 ? (this.u8(Qk), this.u16(kk)) : (this.u8(hk), this.u32(kk))
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1324-L1345` → after: `L368-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L368-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L368-L387) · [Before (L1324-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1324-L1345)

```diff
-       }), []);
-       const Xm = Cm(oE, JE, fm),
-         Om = Xm.release,
-         pm = null !== AE && void 0 !== AE ? AE : rE.key,
-         lm = null === pm ? null : (0, LE.f)(GE, pm),
-         Um = (0, uE.useCallback)(((EE, mE) => {
-           Om(), PE(EE), VE(null), kE(!0), null !== mE && window.matchMedia(fm).matches && requestAnimationFrame((() => {
-             mE.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }))
-         }), [Om]),
-         Dm = FE.map((EE => {
-           let {
-             set: mE,
- ... (6 more removed lines; see GitHub link above)
+         return mk % 2 === 1 ? -(mk + 1) / 2 : mk / 2
+       }
+       float() {
+         const kk = this.take(4);
+         return this.floats().getFloat32(kk, !0)
+       }
+       double() {
+         const kk = this.take(8);
+         return this.floats().getFloat64(kk, !0)
+       }
+       str() {
+         const kk = this.size(),
+           mk = this.take(kk),
+           Gk = mk + kk;
+         if (kk <= 32) {
+           let kk = "";
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1347-L1366` → after: `L389-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L389-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L389-L418) · [Before (L1347-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1347-L1366)

```diff
-         }));
-       (0, um.h)(mE).length > 0 && Dm.push({
-         value: Wm,
-         icon: "hammer",
-         label: eE("achievements:creatorGames")
-       });
-       const qm = (0, cE.e)({
-           pages: Dm.map((EE => EE.value)),
-           bodyRef: oE,
-           innerRef: JE,
-           tabsRef: HE,
-           mountedCount: Dm.length,
-           lastMounted: null
-         }),
-         Im = EE => {
-           if (EE !== Wm) {
- ... (4 more removed lines; see GitHub link above)
+           return kk
+         }
+         return hk.decode(this.buf.subarray(mk, Gk))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(kk) {
+         const mk = this.take(kk);
+         return this.buf.slice(mk, mk + kk)
+       }
+       index(kk) {
+         const mk = this.long();
+         if (!(mk >= 0 && mk < kk)) throw new RangeError(`avro: index ${mk} of ${kk}`);
+         return mk
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1368-L1495` → after: `L420-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L420-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L420-L454) · [Before (L1368-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1368-L1495)

```diff
-           Om(), (0, OE.flushSync)((() => {
-             kE(!1)
-           })), qm.jumpTo(EE)
-         },
-         cm = QE && (0, SE.jsxs)("div", {
-           ...xE.row(),
-           ref: yE,
-           className: "AchievementCabinetShowcase",
-           children: [Array.from({
-             length: DE.c
-           }, ((EE, XE) => {
-             const uE = XE < mE.showcase.length ? (0, ZE.h)(mE, mE.showcase[XE]) : null,
-               OE = xE.slot(XE, null !== uE),
-               pE = {
-                 ...OE.props,
-                 className: lE()("AchievementCabinetShowcaseSlot", {
- ... (112 more removed lines; see GitHub link above)
+         }
+         return mk
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(kk) {
+         let mk = kk;
+         if (mk < 0 && (mk = -mk, this.long()), mk > this.buf.length - this.at) throw new RangeError(`avro: block of ${mk} items in ${this.buf.length-this.at} bytes`);
+         return mk
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const kk = this.long();
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1498` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L457) · [Before (L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1498)

```diff
-   44075: (EE, mE, XE) => {
+   43995: (kk, mk, Gk) => {
```

#### 23. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1500-L1502` → after: `L459-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L459-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L459-L484) · [Before (L1500-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1500-L1502)

```diff
-       c: () => IE,
-       f: () => CE,
-       g: () => qE
+       $: () => pk,
+       C: () => xk,
+       E: () => Tk,
+       F: () => hk,
+       H: () => Hk,
+       I: () => nk,
+       L: () => ik,
+       O: () => Lk,
+       P: () => Rk,
+       Q: () => Zk,
+       T: () => jk,
+       V: () => Ik,
+       Y: () => ek,
+       ab: () => Xk,
+       cb: () => Jk,
+       db: () => vk,
+ ... (10 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1504-L1509` → after: `L486-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L486-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L486-L683) · [Before (L1504-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1504-L1509)

```diff
-     var uE = XE(86),
-       OE = XE(1530),
-       pE = XE(1991),
-       lE = XE(44026),
-       UE = XE(41565),
-       DE = XE(1412);
+     const Qk = 2,
+       hk = 12,
+       ck = 27,
+       xk = 40,
+       Hk = 52,
+       Jk = 59,
+       dk = 63,
+       Zk = 83,
+       jk = 84,
+       Mk = 89,
+       nk = 91,
+       ek = 93,
+       Xk = 94,
+       Uk = 95,
+       gk = 97,
+       lk = 101,
+ ... (182 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1514-L1522` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L687) · [Before (L1514-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1514-L1522)

```diff
-         claiming: mE === EE,
-         failed: OE === EE,
-         send: mE => {
-           XE(EE), pE(null), mE().catch((mE => {
-             console.warn("Couldn't claim achievements", mE), pE(EE)
-           })).finally((() => {
-             XE((mE => mE === EE ? null : mE))
-           }))
-         }
+         entityName: kk.str()
```

#### 26. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1527-L1587` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L692-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L692-L693) · [Before (L1527-L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1527-L1587)

```diff
-       let {
-         badge: mE,
-         claims: XE,
-         className: uE,
-         failedClassName: CE
-       } = EE;
-       const {
-         t: IE,
-         selectedLanguage: cE
-       } = (0, OE.F)(), LE = qE(mE.key), ME = (0, lE.h)(mE);
-       return ME ? ME.here ? (0, DE.jsxs)(DE.Fragment, {
-         children: [(0, DE.jsx)(pE.o, {
-           className: uE,
-           disabled: LE.claiming,
-           onClick: () => {
-             LE.send((() => XE.claim(ME.keys)))
- ... (45 more removed lines; see GitHub link above)
+       const mk = kk.index(4);
+       return 0 === mk ? kk.str() : 1 === mk ? kk.long() : 2 === mk ? kk.bool() : Sk(kk)
```

#### 27. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1607-L1712` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L696-L699) · [Before (L1607-L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1607-L1712)

```diff
-     function LE() {
-       const {
-         t: EE
-       } = (0, lE.F)();
-       return (0, cE.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: EE("achievements:unverifiedHint"),
-         children: EE("achievements:unverified")
-       })
-     }
- 
-     function ME(EE) {
-       let {
-         snapshot: mE
-       } = EE;
-       const {
- ... (90 more removed lines; see GitHub link above)
+     function Dk(kk) {
+       return 0 === kk.index(2) ? null : function(kk) {
+         return kk.map(uk)
+       }(kk)
```

#### 28. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1714-L1773` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L701-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L701-L706) · [Before (L1714-L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1714-L1773)

```diff
-   },
-   44045: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => CE
-     });
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(41164),
-       lE = XE(1530),
-       UE = XE(1897),
-       DE = XE(41565),
-       qE = XE(1412);
- 
-     function CE(EE) {
-       let {
-         level: mE,
- ... (44 more removed lines; see GitHub link above)
+ 
+     function ak(kk) {
+       return {
+         translationKey: kk.str(),
+         params: Dk(kk)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1775-L1803` → after: `L708-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L708-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L708-L718) · [Before (L1775-L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1775-L1803)

```diff
-   },
-   44047: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => DE
-     });
-     const uE = 64;
-     var OE = XE(2032),
-       pE = XE(1448),
-       lE = XE(5342),
-       UE = XE(41578);
-     async function DE(EE) {
-       const mE = await pE.userContextManager.getCurrentUserContext(),
-         XE = [];
-       try {
-         for (let pE = 0; pE < EE.length; pE += uE) {
-           const UE = {
- ... (13 more removed lines; see GitHub link above)
+ 
+     function wk(kk) {
+       return 0 === kk.index(2) ? null : kk.str()
+     }
+ 
+     function Ek(kk) {
+       return 0 === kk.index(2) ? null : function(kk) {
+         return {
+           color: wk(kk),
+           colour: wk(kk),
+           fontSize: wk(kk)
```

#### 30. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1805-L1806` → after: `L720-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L720-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L720-L726) · [Before (L1805-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1805-L1806)

```diff
-       } finally {
-         (0, UE.invalidatePlayerAchievements)()
+       }(kk)
+     }
+ 
+     function Yk(kk) {
+       return {
+         icon: kk.str(),
+         style: Ek(kk)
```

#### 31. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1824-L1825` → after: `L731-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L731-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L731-L738) · [Before (L1824-L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1824-L1825)

```diff
-       UE = EE;
-       for (const mE of DE) mE()
+       const mk = kk.index(3);
+       return 0 === mk ? {
+         string: kk.str()
+       } : 1 === mk ? {
+         styledEntityName: Sk(kk)
+       } : {
+         styledTranslatedText: ak(kk)
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1828-L1835` → after: `L741-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L741-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L741-L758) · [Before (L1828-L1835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1828-L1835)

```diff
-     function CE() {
-       const [EE, mE] = (0, uE.useState)(UE > 0);
-       return (0, uE.useEffect)((() => {
-         const EE = () => {
-           mE(UE > 0)
-         };
-         return EE(), DE.add(EE), () => {
-           DE.delete(EE)
+     function Kk(kk) {
+       const mk = kk.index(3);
+       return 0 === mk ? null : 1 === mk ? kk.str() : kk.long()
+     }
+ 
+     function bk(kk) {
+       return 0 === kk.index(2) ? null : kk.float()
+     }
+ 
+     function tk(kk) {
+       return 0 === kk.index(2) ? null : function(kk) {
+         return {
+           color: wk(kk),
+           colour: wk(kk),
+           fontWeight: Kk(kk),
+           fontStyle: wk(kk),
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1837-L1851` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L760) · [Before (L1837-L1851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1837-L1851)

```diff
-       }), []), EE
-     }
-     async function IE(EE) {
-       qE(UE + 1);
-       try {
-         const mE = {
-             achKeys: [...EE]
-           },
-           XE = await OE.b.makeSocialApiRequest("/social/set-achievement-showcase", await pE.userContextManager.getCurrentUserContext(), mE, {
-             retries: 0
-           });
-         return (0, lE.invalidatePlayerAchievements)(), XE.achShowcase
-       } finally {
-         qE(UE - 1)
-       }
+       }(kk)
```

#### 34. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1861-L1865` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L763-L767) · [Before (L1861-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1861-L1865)

```diff
-     function OE(EE, mE) {
-       let XE = 0;
-       for (const pE in EE.unlocks) {
-         var OE;
-         (null === (OE = (0, uE.f)(pE)) || void 0 === OE ? void 0 : OE.scope) === mE && XE++
+     function Bk(kk) {
+       return {
+         str: Ok(kk),
+         style: tk(kk),
+         clickableUrl: wk(kk)
```

#### 35. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1871-L1912` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L772) · [Before (L1871-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1871-L1912)

```diff
-       const {
-         creatorSet: mE
-       } = EE, XE = [];
-       if (mE) {
-         const {
-           scope: pE,
-           name: lE
-         } = mE.game, UE = mE.achievements.map((mE => {
-           const XE = (0, uE.c)(pE, mE.id),
-             OE = Object.hasOwn(EE.unlocks, XE) ? EE.unlocks[XE] : null,
-             lE = Object.hasOwn(EE.counters, XE) ? EE.counters[XE] : 0;
-           return {
-             key: XE,
-             scope: pE,
-             id: mE.id,
-             title: mE.title,
- ... (26 more removed lines; see GitHub link above)
+       return kk.str()
```

#### 36. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1915-L1922` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L775-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L775-L776) · [Before (L1915-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1915-L1922)

```diff
-     function lE(EE, mE) {
-       const XE = (0, uE.f)(mE);
-       if (!XE || !(0, uE.e)(XE.scope)) return null;
-       const [OE] = pE(EE), lE = null !== OE && void 0 !== OE && OE.current && OE.scope === XE.scope ? OE.achievements.find((EE => EE.key === mE)) : void 0;
-       return lE ? {
-         ...lE,
-         gameName: OE.name
-       } : null
+     function Wk(kk) {
+       return kk.aj(Nk)
```

#### 37. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1936-L1964` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L779-L780) · [Before (L1936-L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1936-L1964)

```diff
-     function DE() {
-       const {
-         userContext: EE,
-         isUserContextUpdating: mE
-       } = (0, pE.d)(), [XE, DE] = (0, uE.useState)(null);
-       return (0, uE.useEffect)((() => {
-         if (mE) return;
-         let XE = !0;
-         return DE(null),
-           function(EE, mE) {
-             var XE;
-             if ((null === (XE = UE) || void 0 === XE ? void 0 : XE.userContext) === EE && mE - UE.requestedAtMs < lE) return UE.response;
-             const uE = OE.b.makeSocialApiRequest("/social/get-friends-achievements", EE, {}),
-               pE = {
-                 userContext: EE,
-                 response: uE,
- ... (13 more removed lines; see GitHub link above)
+     function Vk(kk) {
+       return 0 === kk.index(2) ? null : Wk(kk)
```

#### 38. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1968-L1973` → after: `L783-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L783-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L783-L791) · [Before (L1968-L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1968-L1973)

```diff
-     function CE(EE, mE) {
-       if (qE) return qE(mE);
-       const XE = {
-         achKey: mE
-       };
-       return OE.b.makeSocialApiRequest("/social/get-achievement-friends", EE, XE).then((EE => EE.achFriends))
+     function zk(kk) {
+       return {
+         type: kk.str(),
+         progress: kk.float(),
+         width: wk(kk),
+         height: wk(kk),
+         colours: Vk(kk),
+         backgroundColour: wk(kk)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1997-L2073` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L794) · [Before (L1997-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1997-L2073)

```diff
-     function cE(EE, mE) {
-       const [XE, lE] = (0, uE.useState)(null), UE = (0, uE.useRef)(EE);
-       (0, uE.useEffect)((() => {
-         UE.current = EE
-       }), [EE]);
-       const CE = (0, qE.c)(),
-         IE = (0, uE.useMemo)((() => {
-           var mE;
-           if (null === EE || void 0 === EE || !EE.achView || !EE.achAll) return null;
-           const uE = (null === XE || void 0 === XE ? void 0 : XE.over) === EE ? XE : null,
-             lE = null === (mE = EE.achOwnClaimable) || void 0 === mE ? void 0 : mE.filter((EE => !(null !== uE && void 0 !== uE && uE.claimed.includes(EE))));
-           let UE;
-           if (lE && EE.achOwnAll) UE = function(EE, mE, XE, uE) {
-             var lE;
-             const UE = {
-               ...mE.achClaims
- ... (61 more removed lines; see GitHub link above)
+     function Ak(kk) {
```

#### 40. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2075-L2088` → after: `L796-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L796-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L796-L910) · [Before (L2075-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L2075-L2088)

```diff
-         snapshot: IE,
-         saveShowcase: async EE => {
-           const XE = await mE.saveShowcase(EE);
-           cE((EE => ({
-             ...EE,
-             showcase: XE
-           })))
-         },
-         claims: {
-           claim: LE,
-           claimAll: () => {
-             var EE;
-             return LE(null !== (EE = null === IE || void 0 === IE ? void 0 : IE.claimable) && void 0 !== EE ? EE : [])
-           }
+         type: kk.str(),
+         action: kk.str(),
+         style: tk(kk)
+       }
+     }
+ 
+     function yk(kk) {
+       const mk = kk.index(7);
+       return 0 === mk ? {
+         string: kk.str()
+       } : 1 === mk ? {
+         entityName: Sk(kk)
+       } : 2 === mk ? {
+         translatedText: ak(kk)
+       } : 3 === mk ? {
+         styledIcon: Yk(kk)
+ ... (99 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2092-L2099` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L925) · [Before (L2092-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L2092-L2099)

```diff
-   },
-   44062: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
-     });
-     var uE = XE(86),
-       OE = XE(43993),
-       pE = XE(5164);
+     const Jm = ["playerGone", "rateLimited"];
```

#### 42. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2101-L2105` → after: `L927-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L927-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L927-L930) · [Before (L2101-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L2101-L2105)

```diff
-     function lE() {
-       const [EE, mE] = (0, uE.useState)(pE.C);
-       return (0, uE.useEffect)((() => (0, OE.c)((() => {
-         mE((0, pE.C)())
-       }))), []), EE
+     function dm(kk) {
+       return 0 === kk.index(2) ? null : function(kk) {
+         return Jm[kk.index(2)]
+       }(kk)
```

#### 43. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2107-L2171` → after: `L932-L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L932-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L932-L963) · [Before (L2107-L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L2107-L2171)

```diff
-   },
-   44073: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => OE
-     });
-     var uE = XE(86);
- 
-     function OE(EE) {
-       let {
-         pages: mE,
-         bodyRef: XE,
-         innerRef: OE,
-         tabsRef: pE,
-         mountedCount: lE,
-         lastMounted: UE,
-         placeFocused: DE
- ... (49 more removed lines; see GitHub link above)
+ 
+     function Zm(kk) {
+       return kk.float()
+     }
+ 
+     function jm(kk) {
+       return kk.aj(Zm)
+     }
+ 
+     function Mm(kk) {
+       return 0 === kk.index(2) ? null : jm(kk)
+     }
+ 
+     function nm(kk) {
+       return 0 === kk.index(2) ? null : Fk(kk)
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2173-L2174` → after: `L965-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L965-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L965-L973) · [Before (L2173-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L2173-L2174)

```diff
-       }), []);
-       const HE = (0, uE.useRef)(new Map);
+       }(kk)
+     }
+ 
+     function gm(kk) {
+       const mk = kk.index(3);
+       return 0 === mk ? null : 1 === mk ? kk.str() : ak(kk)
+     }
+ 
+     function lm(kk) {
```

#### 45. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2176-L2200` → after: `L975-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L975-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L975-L1012) · [Before (L2176-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L2176-L2200)

```diff
-         lit: AE,
-         held: CE,
-         jumpTo: EE => {
-           oE(EE), JE(EE)
-         },
-         placeHeld: TE,
-         sectionRef: EE => {
-           let mE = HE.current.get(EE);
-           return void 0 === mE && (mE = mE => {
-             mE ? qE.current.set(EE, mE) : qE.current.delete(EE)
-           }, HE.current.set(EE, mE)), mE
-         },
-         scrollerProps: {
-           onScroll: () => {
-             null === cE.current ? yE() : Math.abs(XE.current.scrollTop - LE.current) > 1 && bE()
-           },
- ... (9 more removed lines; see GitHub link above)
+         Wk: kk.str(),
+         Vk: kk.str(),
+         zk: kk.str()
+       }
+     }
+ 
+     function pm(kk) {
+       return {
+         KQ: kk.str(),
+         bQ: wk(kk),
+         tQ: wk(kk),
+         BQ: Wk(kk)
+       }
+     }
+ 
+     function qm(kk) {
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L9` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/345.js#L4-L11) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/345.js#L4-L9)

```diff
-   44092: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       AchievementsMenuBody: () => zE,
-       AchievementsTabLabel: () => TE,
-       AchievementsTabShown: () => hE,
-       default: () => bE
+   44231: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => hk,
+       g: () => lk,
+       k: () => gk,
+       l: () => Uk,
+       p: () => Xk,
+       r: () => nk
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L11-L52` → after: `L13-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L13-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/345.js#L13-L210) · [Before (L11-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/345.js#L11-L52)

```diff
-     XE(41524);
-     var uE = XE(86),
-       OE = XE(452),
-       pE = XE(1394),
-       lE = XE(1530),
-       UE = XE(2018),
-       DE = XE(43983),
-       qE = XE(43976),
-       CE = XE(44070),
-       IE = XE(44075),
-       cE = XE(44045),
-       LE = XE(44082),
-       ME = XE(44052),
-       eE = XE(41578),
-       AE = XE(44094),
-       PE = XE(38592),
- ... (26 more removed lines; see GitHub link above)
+     const Qk = 4,
+       hk = 1e4;
+     let ck = 0,
+       xk = 0,
+       Hk = 0,
+       Jk = 0,
+       dk = 0,
+       Zk = 0,
+       jk = !1;
+     const Mk = [];
+ 
+     function nk(kk) {
+       Mk.push(kk), ek()
+     }
+ 
+     function ek() {
+ ... (182 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L54-L114` → after: `L212-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L212-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/345.js#L212-L220) · [Before (L54-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/345.js#L54-L114)

```diff
-           children: LE > JE ? `${JE.toLocaleString(AE)}+` : LE.toLocaleString(AE)
-         })]
-       })
-     }
-     const yE = {
-       claim: async EE => {
-         if (!DE.achievementClientState.claim(EE)) throw new Error("The claim request wasn't sent");
-         (0, eE.invalidatePlayerAchievements)()
-       },
-       claimAll: async () => {
-         if (!DE.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, eE.invalidatePlayerAchievements)()
-       }
-     };
- 
-     function bE() {
- ... (45 more removed lines; see GitHub link above)
+           hk = createImageBitmap(mk, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: Gk
+           });
+         xk = null === Qk ? 0 : performance.now(), ck = await hk
+       } catch (Hk) {
+         throw new Xk("decode", null !== mk && void 0 !== mk ? mk : `${kk.byteLength} bytes`, {
+           cause: Hk
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L116-L178` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/345.js#L222-L231) · [Before (L116-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/345.js#L116-L178)

```diff
-       })
-     }
- 
-     function hE(EE) {
-       let {
-         children: mE
-       } = EE;
-       const {
-         hidden: XE
-       } = (0, qE.g)();
-       return !0 === XE ? null : (0, oE.jsx)(oE.Fragment, {
-         children: mE
-       })
-     }
-     async function jE(EE) {
-       if (!DE.achievementClientState.setShowcase(EE)) throw new Error("The showcase request wasn't sent")
- ... (47 more removed lines; see GitHub link above)
+       }
+       if (null !== Qk) try {
+         Qk({
+           url: mk,
+           bytes: kk.byteLength,
+           width: ck.width,
+           height: ck.height,
+           startMs: hk,
+           returnedMs: xk,
+           resolvedMs: performance.now()
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L180-L189` → after: `L233-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L233-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/345.js#L233-L256) · [Before (L180-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/345.js#L180-L189)

```diff
-       })
-     }
-   },
-   44094: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => UE,
-       f: () => lE,
-       g: () => pE
-     });
-     const uE = 5e3;
+       } catch (Jk) {
+         console.warn("an image decode listener threw", Jk)
+       }
+       return ck
+     }
+     async function Ck(kk, mk, Gk) {
+       const Qk = URL.createObjectURL(new Blob([kk.slice()], {
+         type: "image/png"
+       }));
+       try {
+         const kk = new Image;
+         return kk.src = Qk, await kk.decode(), await createImageBitmap(kk, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: Gk
+         })
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L191-L204` → after: `L258-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L258-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/345.js#L258-L455) · [Before (L191-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/345.js#L191-L204)

```diff
- 
-     function pE(EE) {
-       OE = {
-         key: EE,
-         atMs: performance.now()
-       }
-     }
- 
-     function lE() {
-       return OE && performance.now() - OE.atMs < uE ? OE.key : null
-     }
- 
-     function UE() {
-       OE = null
+     const Pk = new Map;
+     let Lk = 1;
+     const ik = new Map;
+     const Ik = new Map,
+       Tk = new Map;
+     let vk = null;
+ 
+     function Sk(kk) {
+       var mk;
+       if (Rk = kk, null !== kk) {
+         null === (mk = kk.cV) || void 0 === mk || mk.call(kk, ak);
+         for (const [mk, Gk] of Pk) uk(kk, mk, Gk);
+         Pk.clear()
+       }
+     }
+ 
+ ... (182 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L16` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/346.js#L4-L9) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/346.js#L4-L16)

```diff
-   44098: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       BloxdInformation: () => LE
-     });
-     var uE = XE(1530),
-       OE = XE(86),
-       pE = XE(129),
-       lE = XE(1991),
-       UE = XE(848),
-       DE = XE(1897),
-       qE = XE(1412);
-     const CE = (0, OE.lazy)((() => Promise.all([XE.e(178), XE.e(700)]).then((() => XE(10019))))),
-       IE = (0, OE.lazy)((() => XE.e(181).then((() => XE(10036)))));
+   44169: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+     });
+     var Qk = Gk(1858),
+       hk = Gk(862);
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L19-L81` → after: `L12-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L12-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/346.js#L12-L101) · [Before (L19-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/346.js#L19-L81)

```diff
-       return (0, qE.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, qE.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, qE.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, qE.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, qE.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, qE.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (47 more removed lines; see GitHub link above)
+       return Date.now() - performance.now()
+     }
+     class xk {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = ck(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const mk of kk) this.viewChanges.push([mk.time, mk.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+           const kk = performance.now();
+           this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, kk - this.lastTimerMs), this.lastTimerMs = kk
+         }, this.onBlur = () => {
+           this.focused = !1, this.blurred = !0
+         }, this.onFocus = () => {
+           this.focused = !0
+         }, this.onLifecycle = () => {
+           this.resumed = !0
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L84-L151` → after: `L104-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L104-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/346.js#L104-L215) · [Before (L84-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/346.js#L84-L151)

```diff
-       const {
-         t: EE
-       } = (0, uE.F)(), [mE, XE] = (0, OE.useState)("partnersAndCredits"), LE = {
-         partnersAndCredits: {
-           title: pE.featureFlags.usePartnerLinks ? EE("homePage:partnersAndCredits") : EE("homePage:credits"),
-           content: (0, qE.jsxs)(qE.Fragment, {
-             children: [(0, qE.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: pE.featureFlags.usePartnerLinks ? EE("homePage:partnersAndCredits") : EE("homePage:credits")
-             }), pE.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: EE("homePage:bloxdIngameRules"),
-           content: (0, qE.jsxs)(qE.Fragment, {
-             children: [(0, qE.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       Qk = performance.now()
+     }
+ 
+     function ck(kk, mk) {
+       return mk - Qk <= kk
+     }
+   },
+   44162: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Qk
+     });
+     const Qk = {
+       stop: () => Qk,
+       fade: () => Qk,
+       rate: () => Qk,
+       getVolume: () => 0,
+ ... (96 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/347.js#L4-L146) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/347.js#L4)

```diff
-   44107: (EE, mE, XE) => {
+   44317: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Mk,
+       h: () => Jk,
+       i: () => Zk
+     });
+     var Qk = Gk(2581),
+       hk = Gk(1544),
+       ck = Gk(43995),
+       xk = Gk(44002),
+       Hk = Gk(44010);
+     const Jk = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(kk) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L6-L7` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/347.js#L148) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/347.js#L6-L7)

```diff
-       blankPhotoCode: () => DE,
-       reportBlankPhoto: () => qE
+       packetTapSource: () => Mk
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L9-L24` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L150-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/347.js#L150-L274) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/347.js#L9-L24)

```diff
-     var uE = XE(2433),
-       OE = XE(1661),
-       pE = XE(129),
-       lE = XE(992),
-       UE = XE(6894);
- 
-     function DE(EE, mE, XE, uE, OE) {
-       return `${EE}-${mE}-${null===XE?"noloss":XE>=uE?"loss_photo":`loss_${(0,UE.h)(uE-XE)}`}-${OE}`
-     }
- 
-     function qE(EE, mE, XE, UE) {
-       var qE, CE;
-       const IE = (0, pE.getOperatingSystem)(),
-         cE = "ios" === IE ? `ios_${(0,lE.c)()}` : IE,
-         LE = DE(null !== (qE = null === (CE = (0, OE.fb)().gameRender()) || void 0 === CE ? void 0 : CE.renderer) && void 0 !== qE ? qE : "unknown", cE, UE, XE, mE);
-       (0, uE.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${EE} times on ${(0,pE.getBrowserName)()}, then ${mE}`), LE)
+     var Qk = Gk(2600),
+       hk = Gk(43969),
+       ck = Gk(7773),
+       xk = Gk(44317),
+       Hk = Gk(41787),
+       Jk = Gk(19),
+       dk = (Gk(1724), Gk(42333), Gk(7786));
+ 
+     function Zk(kk) {
+       const mk = kk.host(),
+         Gk = [],
+         Qk = [NaN, NaN, NaN];
+       let ck = Number.MAX_SAFE_INTEGER,
+         xk = !1;
+       if (null !== mk && void 0 !== mk && mk.isCoreRunning)
+         if (mk.api.readPosition(mk.api.localId, Qk)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/348.js#L4)

```diff
-   44749: (EE, mE, XE) => {
+   44373: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L6-L12` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/348.js#L6-L9) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/348.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => bE,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => eE,
-       chromiumMajorOf: () => oE,
-       pageGpuClass: () => JE,
-       resetStaleWebGpuOff: () => yE,
-       scheduleWebGpuOffReset: () => hE,
-       webGpuOffResetSkip: () => PE
+       iconPackKib: () => Mk,
+       loadIconPack: () => Jk,
+       packedBlockTexture: () => Zk,
+       packedItemSprite: () => jk
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L14-L41` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/348.js#L11-L15) · [Before (L14-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/348.js#L14-L41)

```diff
-     var uE = XE(452),
-       OE = XE(2280),
-       pE = XE(974),
-       lE = XE(129),
-       UE = XE(848),
-       DE = XE(817),
-       qE = XE(826),
-       CE = XE(51),
-       IE = XE(803),
-       cE = XE(1081),
-       LE = XE(1074),
-       ME = XE(41268);
-     const eE = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
- ... (12 more removed lines; see GitHub link above)
+     let Qk = null,
+       hk = null,
+       ck = null;
+     const xk = new Map,
+       Hk = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L43-L69` → after: `L17-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L17-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/348.js#L17-L55) · [Before (L43-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/348.js#L43-L69)

```diff
-     function PE(EE) {
-       if (EE.override()) return "override";
-       if (EE.heldBack()) return "webgl_holdback";
-       const mE = EE.os();
-       if ("ios" === mE) return "ios";
-       if ("windows" === mE) {
-         const mE = EE.chromiumMajor();
-         if (null !== mE && mE <= AE) return "win_old_chromium"
-       }
-       if (!0 === EE.stored(IE.J)) return "intel_gen9";
-       const XE = EE.stored(IE.K);
-       if (!0 === XE || EE.oldIntelSeen()) return "old_intel";
-       const uE = EE.stored(IE.F);
-       if ("string" === typeof uE || !0 === uE) return "gpu_class_verdict";
-       if (!0 === EE.stored(IE.Q)) return "webgl_family";
-       const OE = EE.gpuClass();
- ... (11 more removed lines; see GitHub link above)
+     function Jk() {
+       const kk = "static/media/iconpack.9b4697e6c1340f86.bin";
+       return ck ??= (async () => {
+         const mk = await fetch(`${Gk.p}${kk}`, {
+           priority: "low"
+         });
+         if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
+         const ck = await mk.blob(),
+           xk = new DataView(await ck.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           Hk = JSON.parse(await ck.slice(4, 4 + xk).text());
+         let Jk = 4 + xk;
+         const dk = kk => {
+             const mk = new Map;
+             for (const [Gk, Qk] of kk) mk.set(Gk, {
+               start: Jk,
+               end: Jk + Qk
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L73-L85` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/348.js#L59-L63) · [Before (L73-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/348.js#L73-L85)

```diff
-       const XE = null === mE || void 0 === mE ? void 0 : mE.find((EE => {
-         let {
-           brand: mE
-         } = EE;
-         return "Chromium" === mE
-       }));
-       if (void 0 !== XE) {
-         const EE = Number.parseInt(XE.version, 10);
-         return Number.isFinite(EE) ? EE : null
-       }
-       if (/\b(Firefox|FxiOS|Edge)\//.test(EE)) return null;
-       const uE = /\bChrome\/(\d+)/.exec(EE);
-       return null === uE ? null : Number.parseInt(uE[1], 10)
+       return dk("blocks", kk, mk)
+     }
+ 
+     function jk(kk, mk) {
+       return dk("items", kk, mk)
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L89-L154` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/348.js#L67) · [Before (L89-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/348.js#L89-L154)

```diff
-       var EE;
-       const mE = (0, DE.j)();
-       return "windows" === (0, lE.getOperatingSystem)() ? null === mE ? null : (0, pE.s)(mE) : (0, pE.p)(null !== (EE = null === mE || void 0 === mE ? void 0 : mE.vendor) && void 0 !== EE ? EE : "")
-     }
-     const TE = 2592e6;
- 
-     function yE() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, ME.Q)(),
-           heldBack: () => cE.f,
-           os: lE.getOperatingSystem,
-           chromiumMajor: () => {
-             var EE;
-             const mE = null === (EE = navigator.userAgentData) || void 0 === EE ? void 0 : EE.brands;
-             return oE(navigator.userAgent, mE)
-           },
- ... (50 more removed lines; see GitHub link above)
+       return null === Qk ? 0 : Math.round(Qk.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/349.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/349.js#L4-L6)

```diff
-   53621: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => uE
+   44511: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => tm
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L9-L63` → after: `L1990-L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1990-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/349.js#L1990-L2202) · [Before (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/349.js#L9-L63)

```diff
-       welcome: XE.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: XE.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: XE.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: XE.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: XE.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: XE.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: XE.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: XE.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: XE.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: XE.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: XE.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: XE.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: XE.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: XE.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: XE.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: XE.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         saveShowcase: Hk.e,
+         claim: xk.b
+       },
+       jk = {
+         achAll: !0
+       };
+ 
+     function Mk(kk, mk) {
+       const [Gk, xk] = (0, Qk.useState)(null), Hk = (0, Qk.useRef)(kk);
+       (0, Qk.useEffect)((() => {
+         Hk.current = kk
+       }), [kk]);
+       const Zk = (0, dk.c)(),
+         jk = (0, Qk.useMemo)((() => {
+           var mk;
+           if (null === kk || void 0 === kk || !kk.achView || !kk.achAll) return null;
+ ... (197 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   53982: (EE, mE, XE) => {
+   44547: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L96` → after: `L11-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L11-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L11-L46) · [Before (L8-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L8-L96)

```diff
-     var uE = XE(53986),
-       OE = XE(54032),
-       pE = XE(54034),
-       lE = XE(86),
-       UE = XE(105),
-       DE = XE(54054),
-       qE = XE(54063),
-       CE = XE(7807),
-       IE = XE(54067),
-       cE = XE(2599),
-       LE = XE(54076),
-       ME = XE(54087),
-       eE = XE.n(ME),
-       AE = XE(54040),
-       PE = XE(54045),
-       oE = XE(2001),
- ... (73 more removed lines; see GitHub link above)
+     Gk(41897);
+     var Qk = Gk(68),
+       hk = Gk(439),
+       ck = Gk(1298),
+       xk = Gk(1424),
+       Hk = Gk(1935),
+       Jk = Gk(44422),
+       dk = Gk(44413),
+       Zk = Gk(44511),
+       jk = Gk(44527),
+       Mk = Gk(44487),
+       nk = Gk(44534),
+       ek = Gk(44497),
+       Xk = Gk(41951),
+       Uk = Gk(44551),
+       gk = Gk(38941),
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L98-L116` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L48-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L48-L56) · [Before (L98-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L98-L116)

```diff
-         }
-       }
-       const OE = new QE.B,
-         pE = [];
-       for (const lE of XE) pE.push({
-         bias: 1,
-         deco: lE.decoration,
-         from: lE.pos,
-         to: lE.pos
-       });
-       for (const lE of uE) pE.push({
-         bias: 0,
-         deco: lE.decoration,
-         from: lE.from,
-         to: lE.to
-       });
- ... (3 more removed lines; see GitHub link above)
+         }), nk > 0 && (0, lk.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": ck("achievements:toClaim", {
+             count: nk.toLocaleString(Uk)
+           }),
+           children: nk > pk ? `${pk.toLocaleString(Uk)}+` : nk.toLocaleString(Uk)
+         })]
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L118-L152` → after: `L58-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L58-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L58-L61) · [Before (L118-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L118-L152)

```diff
-     const kE = QE.I.define({
-       create: () => ({
-         cursors: new Map,
-         DX: SE.b.none
-       }),
-       update(EE, mE) {
-         let XE = EE.cursors,
-           uE = !1;
-         if (mE.docChanged) {
-           const EE = new Map;
-           for (const [uE, OE] of XE) EE.set(uE, {
-             ...OE,
-             anchor: mE.changes.mapPos(OE.anchor, 1),
-             head: mE.changes.mapPos(OE.head, 1)
-           });
-           XE = EE, uE = !0
- ... (19 more removed lines; see GitHub link above)
+     const Ck = {
+       claim: async kk => {
+         if (!Jk.achievementClientState.claim(kk)) throw new Error("The claim request wasn't sent");
+         (0, Xk.invalidatePlayerAchievements)()
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L154-L211` → after: `L63-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L63-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L63-L67) · [Before (L154-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L154-L211)

```diff
-       provide: EE => SE.f.DX.from(EE, (EE => EE.DX))
-     });
-     const rE = QE.H.define(),
-       ZE = SE.b.mark({
-         class: "CodeInsertFlash"
-       }),
-       dE = QE.I.define({
-         create: () => SE.b.none,
-         update(EE, mE) {
-           let XE = EE.map(mE.changes);
-           for (const uE of mE.effects) uE.is(rE) && (XE = uE.value ? SE.b.set(ZE.range(uE.value.from, uE.value.to)) : SE.b.none);
-           return XE
-         },
-         provide: EE => SE.f.DX.from(EE)
-       }),
-       aE = QE.I.define({
- ... (42 more removed lines; see GitHub link above)
+       claimAll: async () => {
+         if (!Jk.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, Xk.invalidatePlayerAchievements)()
+       }
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L213-L214` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L69-L71) · [Before (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L213-L214)

```diff
-     function pm(EE, mE) {
-       const XE = (0, lE.useRef)(null);
+     function Rk() {
+       const kk = (0, dk.d)(),
+         mk = !0 === kk.hidden;
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L216-L217` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L73) · [Before (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L216-L217)

```diff
-         var EE;
-         (null === (EE = XE.current) || void 0 === EE ? void 0 : EE.path) !== mE && (XE.current = null)
+         mk && ck.f.openPage(hk.p.SETTINGS)
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L219-L366` → after: `L75-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L75-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L75-L94) · [Before (L219-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L219-L366)

```diff
-       const uE = EE => {
-         var uE;
-         const OE = XE.current;
-         if (null === EE || void 0 === EE || !EE.dom.isConnected || !OE || OE.path !== mE) return;
-         XE.current = null;
-         const {
-           II: lE
-         } = OE;
-         if (lE && null !== lE.text && performance.now() - lE.at < Om) {
-           const mE = function(EE, mE) {
-             if (EE === mE) return null;
-             const XE = Math.min(EE.length, mE.length);
-             let uE = 0;
-             for (; uE < XE && EE[uE] === mE[uE];) uE++;
-             let OE = 0;
-             for (; OE < XE - uE && EE[EE.length - 1 - OE] === mE[mE.length - 1 - OE];) OE++;
- ... (132 more removed lines; see GitHub link above)
+       const Gk = (0, dk.e)(),
+         xk = (0, nk.f)(),
+         [Jk] = (0, Qk.useState)(Uk.i);
+       (0, Qk.useEffect)((() => {
+         (0, Hk.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, Uk.e)()
+       }), []);
+       const Zk = (0, Xk.usePlayerAchievements)(Gk ? null : ek.h),
+         jk = (0, ek.j)("loaded" === Zk.status ? Zk.response : null, ek.d);
+       return Gk || null !== jk.snapshot ? (0, lk.jsx)(Ik, {
+         snapshot: Gk ? kk : jk.snapshot,
+         canChange: Gk,
+         saveShowcase: Gk ? ik : jk.saveShowcase,
+         claims: Gk ? Ck : jk.claims,
+         friends: xk,
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L392` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L99) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L392)

```diff
-         agoMs: XE
+         failed: mk
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L396-L446` → after: `L102-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L102-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L102-L115) · [Before (L396-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L396-L446)

```diff
-         unit: uE,
-         count: OE
-       } = em(XE);
-       return mE("s" === uE ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
-         count: String(OE)
-       })
-     }
- 
-     function ym(EE, mE) {
-       let {
-         errors: XE
-       } = EE;
-       return 1 === XE ? mE("codeEditorConsole:activityErrorsOne") : mE("codeEditorConsole:activityErrors", {
-         count: String(XE)
-       })
-     }
- ... (35 more removed lines; see GitHub link above)
+         t: Gk
+       } = (0, xk.F)();
+       return (0, lk.jsx)(gk.d, {
+         className: "AchievementsMenu",
+         children: (0, lk.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, lk.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: mk && (0, lk.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: Gk("achievements:loadFailed")
+             })
+           })
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L480-L481` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L121) · [Before (L480-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L480-L481)

```diff
-         source: XE,
-         now: uE
+         children: mk
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L484-L540` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L124-L127) · [Before (L484-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L484-L540)

```diff
-         activity: OE,
-         runs: pE
-       } = XE.getState();
-       return null === OE || "notStarted" === (null === (mE = (0, qm.f)(pE)) || void 0 === mE ? void 0 : mE.verdict) ? null : function(EE, mE) {
-         const XE = Math.max(1, EE.windowMs / 1e3);
-         return EE.callbacks.filter((EE => {
-           let {
-             callback: mE
-           } = EE;
-           return mE !== Im.g
-         })).map((EE => {
-           let {
-             callback: uE,
-             runs: OE,
-             recentRuns: pE,
-             errors: lE,
- ... (41 more removed lines; see GitHub link above)
+         hidden: Gk
+       } = (0, dk.d)();
+       return !0 === Gk ? null : (0, lk.jsx)(lk.Fragment, {
+         children: mk
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L543-L567` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L130-L131) · [Before (L543-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L543-L567)

```diff
-     class Bm extends SE.o {
-       constructor(EE, mE) {
-         super(), this.text = EE, this.className = mE
-       }
-       eq(EE) {
-         return EE.text === this.text && EE.className === this.className
-       }
-       toDOM() {
-         const EE = document.createElement("span");
-         return EE.className = this.className, EE.textContent = this.text, EE
-       }
-     }
-     class fm extends SE.o {
-       constructor(EE, mE) {
-         super(), this.title = EE, this.text = mE
-       }
- ... (9 more removed lines; see GitHub link above)
+     async function ik(kk) {
+       if (!Jk.achievementClientState.setShowcase(kk)) throw new Error("The showcase request wasn't sent")
```

#### 14. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L572-L574` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L136-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L136-L142) · [Before (L572-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L572-L574)

```diff
-         state: mE,
-         fresh: XE,
-         errors: uE
+         snapshot: mk,
+         canChange: Gk,
+         saveShowcase: Qk = (Gk ? ik : null),
+         claims: hk = (Gk ? Ck : null),
+         friends: ck,
+         openOnKey: Hk = null,
+         tabsInMenuBar: Jk = !0
```

#### 15. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L934-L1455` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L145-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L145-L150) · [Before (L934-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L934-L1455)

```diff
-         index: pE
-       } = OE[0];
-       return {
-         line: EE.slice(0, pE).split("\n").length,
-         index: pE,
-         end: pE + OE[0][0].length
-       }
-     }
- 
-     function CX(EE, mE) {
-       var XE;
-       return null === (XE = qX(EE, mE)) || void 0 === XE ? void 0 : XE.line
-     }
- 
-     function IX(EE, mE) {
-       const XE = qX(EE.code, mE);
- ... (506 more removed lines; see GitHub link above)
+         t: nk
+       } = (0, xk.F)(), ek = {
+         claims: hk,
+         saveShowcase: Qk,
+         rarities: (0, dk.c)(),
+         friends: ck
```

#### 16. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1457-L1511` → after: `L152-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L152-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L152-L180) · [Before (L1457-L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L1457-L1511)

```diff
- 
-     function GX(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- 
-       function XE(EE, mE) {
-         let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const uE = [];
-         for (const OE of EE) {
-           let EE;
-           EE = "punctuation" === OE.kind ? wX.text : "parameterName" === OE.kind ? wX.parameterName : mE, uE.push({
-             str: OE.text,
-             style: {
-               color: EE,
-               opacity: XE ? .5 : void 0
-             }
-           })
- ... (39 more removed lines; see GitHub link above)
+       return (0, lk.jsx)(gk.d, {
+         className: "AchievementsMenu",
+         children: (0, lk.jsxs)("div", {
+           className: "AchievementsMenuInner",
+           children: [(0, lk.jsxs)("div", {
+             className: "AchievementsMenuHeader",
+             children: [(0, lk.jsx)(Mk.d, {
+               level: mk.level,
+               wide: !0
+             }), hk && (0, lk.jsx)(jk.b, {
+               snapshot: mk,
+               claims: hk,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !mk.hasRecord && (0, lk.jsx)("span", {
+               className: "AchievementsMenuNotice",
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1515-L1553` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L193-L195) · [Before (L1515-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L1515-L1553)

```diff
-       return mE => {
-         const XE = document.createElement("div");
-         XE.className = "CodeEditorTooltip";
-         let uE = !1;
-         return queueMicrotask((() => {
-           uE || (UE.render((0, xX.jsx)(cE.c, {
-             text: EE
-           }), XE), mE.requestMeasure())
-         })), {
-           dom: XE,
-           destroy() {
-             uE = !0, queueMicrotask((() => {
-               UE.unmountComponentAtNode(XE)
-             }))
-           }
-         }
- ... (23 more removed lines; see GitHub link above)
+       hk = {
+         key: kk,
+         atMs: performance.now()
```

#### 18. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1557-L1619` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L199-L200) · [Before (L1557-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L1557-L1619)

```diff
-     function Eu(EE, mE) {
-       return (XE, uE, OE) => {
-         const pE = EE.languageService.getQuickInfoAtPosition(mE, uE);
-         if (!pE) return [];
-         const lE = pE.textSpan.start,
-           UE = pE.textSpan.start + pE.textSpan.length;
-         if (uE < lE || uE >= UE) return [];
-         if (pE.kind === eE().ScriptElementKind.memberFunctionElement || pE.kind === eE().ScriptElementKind.variableElement && "declare" === pE.kindModifiers) {
-           const EE = pE.displayParts.findIndex((EE => "space" === EE.kind)); - 1 !== EE && (pE.displayParts = pE.displayParts.slice(EE));
-           const mE = {
-               prefixDisplayParts: [],
-               parameters: [],
-               suffixDisplayParts: [],
-               documentation: []
-             },
-             XE = pE.displayParts.findIndex((EE => "punctuation" === EE.kind && "(" === EE.text)); - 1 !== XE && (mE.prefixDisplayParts = pE.displayParts.slice(0, XE + 1), pE.displayParts = pE.displayParts.slice(XE + 1));
- ... (47 more removed lines; see GitHub link above)
+     function xk() {
+       return hk && performance.now() - hk.atMs < Qk ? hk.key : null
```

#### 19. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1648-L2088` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/350.js#L203-L204) · [Before (L1648-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/350.js#L1648-L2088)

```diff
-     function Ou(EE) {
-       let {
-         isLobbyCode: mE,
-         code: XE,
-         onChange: UE,
-         canEditCode: cE,
-         setTemporaryMessage: ME,
-         onEscape: hE,
-         showTooltips: VE,
-         lightMode: YE,
-         collabState: rE,
-         onRemoteDocChange: ZE,
-         files: dE,
-         activePath: aE,
-         pluginName: Em,
-         pluginFile: mm,
- ... (425 more removed lines; see GitHub link above)
+     function Hk() {
+       hk = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L13455` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L4-L75) · [Before (L4-L13455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L4-L13455)

```diff
-   53986: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => Bm,
-       f: () => hm,
-       j: () => om,
-       m: () => DE,
-       q: () => fm,
-       r: () => qE,
-       s: () => cm
-     });
-     var uE = XE(53995),
-       OE = XE(54004),
-       pE = XE(54020);
-     class lE {
-       constructor(EE, mE, XE, uE) {
-         this.state = EE, this.pos = mE, this.explicit = XE, this.view = uE, this.abortListeners = [], this.abortOnDocChange = !1
- ... (13436 more removed lines; see GitHub link above)
+   44554: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       BloxdInformation: () => nk
+     });
+     var Qk = Gk(1424),
+       hk = Gk(68),
+       ck = Gk(110),
+       xk = Gk(1913),
+       Hk = Gk(822),
+       Jk = Gk(1807),
+       dk = Gk(1322);
+     const Zk = (0, hk.lazy)((() => Promise.all([Gk.e(190), Gk.e(707)]).then((() => Gk(10262))))),
+       jk = (0, hk.lazy)((() => Gk.e(193).then((() => Gk(10279)))));
+ 
+     function Mk() {
+       return (0, dk.jsxs)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L13457-L13779` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L77-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L77-L80) · [Before (L13457-L13779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L13457-L13779)

```diff
-         })), mE)))
-       }
-     }
-     const Ol = uE.I.define({
-         create: () => [],
-         update(EE, mE) {
-           for (let XE of mE.effects) XE.is(pl) ? EE = [XE.value].concat(EE) : XE.is(ll) && (EE = EE.filter((EE => EE != XE.value)));
-           return EE
-         },
-         provide: EE => Xl.computeN([EE], (mE => mE.field(EE)))
-       }),
-       pl = uE.H.define(),
-       ll = uE.H.define();
-     class Ul extends uE.F {
-       compare(EE) {
-         return this == EE || this.constructor == EE.constructor && this.eq(EE)
- ... (307 more removed lines; see GitHub link above)
+         }), (0, dk.jsx)("p", {
+           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
+         })]
+       })
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L13797-L15362` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L84-L93) · [Before (L13797-L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L13797-L15362)

```diff
-       return sl
-     }
-   },
-   54025: (EE, mE, XE) => {
-     XE.d(mE, {
-       A: () => fE,
-       D: () => ME,
-       e: () => uE,
-       i: () => LE,
-       m: () => lE,
-       n: () => CE,
-       r: () => qE,
-       u: () => BE,
-       w: () => KE
-     });
-     const uE = 1024;
- ... (1550 more removed lines; see GitHub link above)
+       const {
+         t: kk
+       } = (0, Qk.F)(), [mk, Gk] = (0, hk.useState)("partnersAndCredits"), nk = {
+         partnersAndCredits: {
+           title: ck.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits"),
+           content: (0, dk.jsxs)(dk.Fragment, {
+             children: [(0, dk.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: ck.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits")
+             }), ck.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L15551-L15718` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L96-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L96-L102) · [Before (L15551-L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L15551-L15718)

```diff
-         toJSON: EE => ({
-           done: EE.done.map((EE => EE.toJSON())),
-           undone: EE.undone.map((EE => EE.toJSON()))
-         }),
-         fromJSON: EE => new NE(EE.done.map(SE.fromJSON), EE.undone.map(SE.fromJSON))
-       });
- 
-     function HE(EE, mE) {
-       return function(XE) {
-         let {
-           state: uE,
-           dispatch: OE
-         } = XE;
-         if (!mE && uE.readOnly) return !1;
-         let pE = uE.field(bE, !1);
-         if (!pE) return !1;
- ... (152 more removed lines; see GitHub link above)
+         bloxdIngameRules: {
+           title: kk("homePage:bloxdIngameRules"),
+           content: (0, dk.jsxs)(dk.Fragment, {
+             children: [(0, dk.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: kk("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L15720-L16195` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L104-L109) · [Before (L15720-L16195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L15720-L16195)

```diff
-         }
-         return null
-       }
-     }
-     NE.empty = new NE(RE, RE);
-     const FE = [{
-       key: "Mod-z",
-       run: hE,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: jE,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
- ... (460 more removed lines; see GitHub link above)
+         },
+         privacyPolicy: {
+           title: kk("homePage:privacyPolicy"),
+           content: (0, dk.jsx)(hk.Suspense, {
+             fallback: null,
+             children: (0, dk.jsx)(Zk, {})
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L16197-L16216` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L111-L116) · [Before (L16197-L16216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L16197-L16216)

```diff
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       Nm = EE => {
-         let {
-           state: mE,
-           dispatch: XE
-         } = EE;
-         return !mE.readOnly && (XE(mE.update(Wm(mE, ((EE, XE) => {
-           let uE = /^\s*/.exec(EE.text)[0];
-           if (!uE) return;
-           let OE = (0, lE.U)(uE, mE.tabSize),
-             pE = 0,
-             UE = (0, DE.O)(mE, Math.max(0, OE - (0, DE.G)(mE)));
-           for (; pE < uE.length && pE < UE.length && uE.charCodeAt(pE) == UE.charCodeAt(pE);) pE++;
- ... (4 more removed lines; see GitHub link above)
+         },
+         termsOfService: {
+           title: kk("homePage:termsOfService"),
+           content: (0, dk.jsx)(hk.Suspense, {
+             fallback: null,
+             children: (0, dk.jsx)(jk, {})
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L16328-L16404` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L119-L121) · [Before (L16328-L16404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L16328-L16404)

```diff
-         preventDefault: !0
-       }, {
-         key: "Mod-[",
-         run: Nm
-       }, {
-         key: "Mod-]",
-         run: xm
-       }, {
-         key: "Mod-Alt-\\",
-         run: EE => {
-           let {
-             state: mE,
-             dispatch: XE
-           } = EE;
-           if (mE.readOnly) return !1;
-           let uE = Object.create(null),
- ... (61 more removed lines; see GitHub link above)
+         securityExploitBounties: {
+           title: kk("homePage:securityExploitBounties"),
+           content: (0, dk.jsx)(Mk, {})
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L16661-L16677` → after: `L124-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L124-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L124-L142) · [Before (L16661-L16677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L16661-L16677)

```diff
-     var Gm = XE(54040),
-       nm = XE(53986),
-       Vm = XE(54045),
-       Ym = function(EE) {
-         void 0 === EE && (EE = {});
-         var {
-           crosshairCursor: mE = !1
-         } = EE, XE = [];
-         !1 !== EE.closeBracketsKeymap && (XE = XE.concat(nm.f)), !1 !== EE.defaultKeymap && (XE = XE.concat(Fm)), !1 !== EE.searchKeymap && (XE = XE.concat(Gm.k)), !1 !== EE.historyKeymap && (XE = XE.concat(FE)), !1 !== EE.foldKeymap && (XE = XE.concat(DE.B)), !1 !== EE.completio … [truncated]
-         var uE = [];
-         return !1 !== EE.lineNumbers && uE.push((0, UE.R)()), !1 !== EE.highlightActiveLineGutter && uE.push((0, UE.G)()), !1 !== EE.highlightSpecialChars && uE.push((0, UE.I)()), !1 !== EE.history && uE.push(function() {
-           let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return [bE, yE.of(EE), UE.f.domEventHandlers({
-             beforeinput(EE, mE) {
-               let XE = "historyUndo" == EE.inputType ? hE : "historyRedo" == EE.inputType ? jE : null;
-               return !!XE && (EE.preventDefault(), XE(mE))
- ... (1 more removed lines; see GitHub link above)
+       return (0, dk.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, dk.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(nk).map((Qk => (0, dk.jsx)(xk.ab, {
+             active: mk === Qk,
+             onClick: () => {
+               Gk(Qk)
+             },
+             children: kk(nk[Qk].title)
+           }, Qk))), ck.featureFlags.usePartnerLinks && (0, dk.jsx)(dk.Fragment, {
+             children: (0, dk.jsxs)(xk.ab, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, dk.jsx)(Jk.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L16679-L17227` → after: `L144-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L144-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/351.js#L144-L151) · [Before (L16679-L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/351.js#L16679-L17227)

```diff
-         }()), !1 !== EE.foldGutter && uE.push((0, DE.x)()), !1 !== EE.drawSelection && uE.push((0, UE.s)()), !1 !== EE.dropCursor && uE.push((0, UE.t)()), !1 !== EE.allowMultipleSelections && uE.push(lE.o.allowMultipleSelections.of(!0)), !1 !== EE.indentOnInput && uE.push((0, DE. … [truncated]
-           fallback: !0
-         })), !1 !== EE.bracketMatching && uE.push((0, DE.k)()), !1 !== EE.closeBrackets && uE.push((0, nm.j)()), !1 !== EE.autocompletion && uE.push((0, nm.c)()), !1 !== EE.rectangularSelection && uE.push((0, UE.Z)()), !1 !== mE && uE.push((0, UE.p)()), !1 !== EE.highlightActiveL … [truncated]
-       },
-       km = XE(54028);
-     const rm = "#e5c07b",
-       Zm = "#e06c75",
-       dm = "#56b6c2",
-       am = "#ffffff",
-       tm = "#abb2bf",
-       EX = "#7d8799",
-       mX = "#61afef",
-       XX = "#98c379",
-       uX = "#d19a66",
-       OX = "#c678dd",
-       pX = "#21252b",
- ... (533 more removed lines; see GitHub link above)
+         }), (0, dk.jsx)("div", {
+           className: "BloxdInformationContentWrapper",
+           children: nk[mk].content
+         }), (0, dk.jsxs)("div", {
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", Hk.siteUsed, " | SubSiteUsed: ", Hk.subsiteUsed]
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/352.js#L4-L7) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/352.js#L4-L28)

```diff
-   53995: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => om,
-       g: () => RE,
-       ChangeSet: () => BE,
-       i: () => im,
-       m: () => wE,
-       o: () => fm,
-       s: () => nE,
-       v: () => sE,
-       x: () => Om,
-       E: () => wm,
-       B: () => Gm,
-       F: () => gm,
-       H: () => ym,
-       I: () => aE,
- ... (9 more removed lines; see GitHub link above)
+   44558: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       blankPhotoCode: () => Jk,
+       reportBlankPhoto: () => dk
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L30-L31` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/352.js#L9-L13) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/352.js#L30-L31)

```diff
-     let uE = [],
-       OE = [];
+     var Qk = Gk(2349),
+       hk = Gk(1553),
+       ck = Gk(110),
+       xk = Gk(952),
+       Hk = Gk(6835);
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L33-L2136` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/352.js#L15-L16) · [Before (L33-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/352.js#L33-L2136)

```diff
-     function pE(EE) {
-       if (EE < 768) return !1;
-       for (let mE = 0, XE = uE.length;;) {
-         let pE = mE + XE >> 1;
-         if (EE < uE[pE]) XE = pE;
-         else {
-           if (!(EE >= OE[pE])) return !0;
-           mE = pE + 1
-         }
-         if (mE == XE) return !1
-       }
-     }
- 
-     function lE(EE) {
-       return EE >= 127462 && EE <= 127487
-     }(() => {
- ... (2088 more removed lines; see GitHub link above)
+     function Jk(kk, mk, Gk, Qk, hk) {
+       return `${kk}-${mk}-${null===Gk?"noloss":Gk>=Qk?"loss_photo":`loss_${(0,Hk.j)(Qk-Gk)}`}-${hk}`
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2140-L2145` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/352.js#L20-L24) · [Before (L2140-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/352.js#L2140-L2145)

```diff
-       for (let OE = 0, pE = 0;;) {
-         if (pE >= mE) return OE;
-         if (OE == EE.length) break;
-         pE += 9 == EE.charCodeAt(OE) ? XE - pE % XE : 1, OE = jE(EE, OE)
-       }
-       return !0 === uE ? -1 : EE.length
+       var dk, Zk;
+       const jk = (0, ck.getOperatingSystem)(),
+         Mk = "ios" === jk ? `ios_${(0,xk.b)()}` : jk,
+         nk = Jk(null !== (dk = null === (Zk = (0, hk.Z)().gameRender()) || void 0 === Zk ? void 0 : Zk.renderer) && void 0 !== dk ? dk : "unknown", Mk, Hk, Gk, mk);
+       (0, Qk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,ck.getBrowserName)()}, then ${mk}`), nk)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/353.js#L4-L12) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/353.js#L4-L6)

```diff
-   54067: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => uE
+   45180: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       RESET_AFTER_PICK_MS: () => Rk,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => Xk,
+       chromiumMajorOf: () => lk,
+       pageGpuClass: () => pk,
+       resetStaleWebGpuOff: () => Ck,
+       scheduleWebGpuOffReset: () => Lk,
+       webGpuOffResetSkip: () => gk
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L7448` → after: `L14-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L14-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/353.js#L14-L155) · [Before (L8-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/353.js#L8-L7448)

```diff
-     const uE = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7425 more removed lines; see GitHub link above)
+     var Qk = Gk(439),
+       hk = Gk(2194),
+       ck = Gk(939),
+       xk = Gk(110),
+       Hk = Gk(822),
+       Jk = Gk(799),
+       dk = Gk(802),
+       Zk = Gk(39),
+       jk = Gk(787),
+       Mk = Gk(1024),
+       nk = Gk(1015),
+       ek = Gk(41625);
+     const Xk = {
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+ ... (126 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/354.js#L4-L6) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/354.js#L4-L16)

```diff
-   54076: (EE, mE, XE) => {
-     function uE() {
-       return uE = Object.assign ? Object.assign.bind() : function(EE) {
-         for (var mE = 1; mE < arguments.length; mE++) {
-           var XE = arguments[mE];
-           for (var uE in XE)({}).hasOwnProperty.call(XE, uE) && (EE[uE] = XE[uE])
-         }
-         return EE
-       }, uE.apply(null, arguments)
-     }
-     XE.d(mE, {
-       c: () => cE,
-       g: () => UE
+   54243: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Qk
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L18-L229` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/354.js#L8-L63) · [Before (L18-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/354.js#L18-L229)

```diff
-     var OE = !1;
-     try {
-       OE = "undefined" !== typeof localStorage
-     } catch (ME) {}
-     var pE = "undefined" !== typeof process,
-       lE = OE && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || pE && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(EE) {
-         return ""
-       };
- ... (196 more removed lines; see GitHub link above)
+     const Qk = {
+       welcome: Gk.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Gk.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Gk.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Gk.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Gk.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Gk.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Gk.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Gk.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Gk.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Gk.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Gk.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Gk.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Gk.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Gk.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Gk.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L125586` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/355.js#L4-L68) · [Before (L4-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/355.js#L4-L125586)

```diff
-   54087: (EE, mE, XE) => {
-     var uE = "/index.js",
-       OE = {};
-     (EE => {
-       var mE = Object.defineProperty,
-         OE = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (EE, XE) => {
-           for (var uE in XE) mE(EE, uE, {
-             get: XE[uE],
-             enumerable: !0
-           })
-         }),
-         pE = {};
-       OE(pE, {
-         ANONYMOUS: () => r3,
-         AccessFlags: () => Dp,
-         AssertionLevel: () => TX,
- ... (125567 more removed lines; see GitHub link above)
+   54533: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       harnessPackFiles: () => xk,
+       harnessPresetPack: () => Hk
+     });
+     const Qk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function hk(kk) {
+       return [{
+         path: "pack.wgsl",
+         source: (await kk).default
+       }]
+     }
+     const ck = {
+       water: () => hk(Promise.resolve().then((function() {
+         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw kk.code = "MODULE_NOT_FOUND", kk
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/356.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/356.js#L4-L6)

```diff
-   54382: (EE, mE, XE) => {
-     XE.d(mE, {
-       collectImportedWorldCodePluginNames: () => qE
+   54535: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       checkShaderPackPreset: () => hk,
+       parseShaderPack: () => ck
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L11` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/356.js#L9) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/356.js#L8-L11)

```diff
-     var uE = XE(4243),
-       OE = XE(42124),
-       pE = XE(54087),
-       lE = XE.n(pE);
+     var Qk = Gk(5861);
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L14-L37` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/356.js#L12-L15) · [Before (L14-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/356.js#L14-L37)

```diff
-       return lE().isImportDeclaration(EE) && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
-         const mE = EE.importClause;
-         if (!mE) return !0;
-         if (mE.isTypeOnly) return !1;
-         const XE = mE.namedBindings;
-         return !(XE && !lE().isNamespaceImport(XE)) || !!mE.name || XE.elements.some((EE => !EE.isTypeOnly))
-       }(EE) || lE().isExportDeclaration(EE) && EE.moduleSpecifier && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
-         return !EE.isTypeOnly && (!EE.exportClause || !lE().isNamedExports(EE.exportClause) || 0 === EE.exportClause.elements.length || EE.exportClause.elements.some((EE => !EE.isTypeOnly)))
-       }(EE) ? EE.moduleSpecifier.text : lE().isImportEqualsDeclaration(EE) && !EE.isTypeOnly && lE().isExternalModuleReference(EE.moduleReference) && EE.moduleReference.expression && lE().isStringLiteral(EE.moduleReference.expression) ? EE.moduleReference.expression.text : lE().i … [truncated]
-     }
- 
-     function DE(EE, mE, XE) {
-       if (!mE.startsWith("./") && !mE.startsWith("../")) return;
-       const OE = ((EE.includes("/") ? EE.slice(0, EE.lastIndexOf("/") + 1) : "") + mE).split("/"),
-         pE = [];
-       for (const uE of OE)
- ... (8 more removed lines; see GitHub link above)
+       if (!kk.has("shaderPackPreset")) return;
+       if (null === (0, Qk.w)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Qk.b.join(", ")}`);
+       const mk = (0, Qk.k)(kk);
+       if (void 0 !== mk) throw new Error(`shaderPackPreset= runs its own pack: drop ${mk}`)
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L41-L61` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/356.js#L19-L24) · [Before (L41-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/356.js#L41-L61)

```diff
-       const mE = new Set,
-         XE = (0, OE.c)(EE);
-       if (!XE) return [];
-       const uE = [XE],
-         pE = new Set;
-       for (; uE.length > 0;) {
-         const XE = uE.pop();
-         if (!XE || pE.has(XE)) continue;
-         pE.add(XE);
-         const qE = lE().createSourceFile(XE, EE[XE], lE().ScriptTarget.Latest, !1),
-           CE = qE => {
-             const IE = UE(qE),
-               cE = IE ? (0, OE.r)(IE) : null;
-             if (cE) mE.add(cE);
-             else if (IE) {
-               const mE = DE(XE, IE, EE);
- ... (5 more removed lines; see GitHub link above)
+       var mk;
+       const Gk = kk.get("shaderPackUrl"),
+         hk = null !== (mk = kk.get("shaderPackMode")) && void 0 !== mk ? mk : "strict";
+       if (null === Gk) {
+         if (kk.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L63` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/356.js#L26-L35) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/356.js#L63)

```diff
-       return [...mE].sort()
+       if ("lite" !== kk.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(kk) {
+           return "strict" === kk || "allow" === kk
+         }(hk)) throw new Error(`Unknown shaderPackMode "${hk}" - use strict or allow`);
+       const ck = (0, Qk.o)(kk);
+       if (void 0 !== ck) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${ck.trim()}`);
+       return {
+         url: Gk,
+         mode: hk
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L65-L79` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/356.js#L37) · [Before (L65-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/356.js#L65-L79)

```diff
-   },
-   54129: EE => {
-     function mE(EE) {
-       var mE = new Error("Cannot find module '" + EE + "'");
-       throw mE.code = "MODULE_NOT_FOUND", mE
-     }
-     mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
-   },
-   54118: () => {},
-   54103: () => {},
-   54136: () => {},
-   54114: () => {},
-   54107: () => {},
-   54094: () => {},
-   54123: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   54160: (EE, mE, XE) => {
+   54573: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L11` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L8-L19) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L8-L11)

```diff
-     var uE = XE(86),
-       OE = XE(7771),
-       pE = XE(2306),
-       lE = XE(1392),
+     var Qk = Gk(54582),
+       hk = Gk(54614),
+       ck = Gk(54623),
+       xk = Gk(68),
+       Hk = Gk(87),
+       Jk = Gk(54637),
+       dk = Gk(54639),
+       Zk = Gk(7756),
+       jk = Gk(54641),
+       Mk = Gk(2548),
+       nk = Gk(54650),
+       ek = Gk(54669),
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L13-L19` → after: `L21-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L21-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L21-L173) · [Before (L13-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L13-L19)

```diff
-       DE = XE(1991),
-       qE = XE(1530),
-       CE = XE(7741),
-       IE = XE(7804),
-       cE = XE(7755),
-       LE = XE(7763),
-       ME = XE(1412);
+       Uk = Gk(54626),
+       gk = Gk(54629),
+       lk = Gk(1922),
+       pk = Gk(42524),
+       qk = Gk(767),
+       Ck = Gk(4243),
+       Rk = Gk(41571),
+       Pk = Gk(1905),
+       Lk = Gk(745),
+       ik = Gk(1473),
+       Ik = Gk(54717),
+       Tk = Gk(54586),
+       vk = Gk(54588),
+       Sk = Gk(2579),
+       uk = Gk(3433),
+       Dk = Gk(27),
+ ... (137 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L22` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L176) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L22)

```diff
-       return EE.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       return kk.field(sk)
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L26-L37` → after: `L362-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L362-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L362-L589) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L26-L37)

```diff
-       const mE = [];
-       for (const pE of EE.split("\n")) {
-         const EE = pE.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
-         EE && mE.push({
-           indent: EE[1].replace(/\t/g, "  ").length,
-           marker: EE[2],
-           content: EE[3]
-         })
-       }
-       let XE = "";
-       const uE = [],
-         OE = "-" !== mE[0].marker ? "ol" : "ul";
+       return kk >= 10 ? 5 * Math.round(kk / 5) : Math.max(1, Math.round(kk))
+     }
+ 
+     function Xm(kk) {
+       return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
+     }
+ 
+     function Um(kk) {
+       const mk = Math.floor(kk / 1e3);
+       return mk < 60 ? {
+         unit: "s",
+         count: mk
+       } : {
+         unit: "min",
+         count: Math.floor(mk / 60)
+       }
+ ... (212 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L39-L40` → after: `L591-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L591-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L591-L627) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L39-L40)

```diff
-           indent: pE,
-           content: lE
+           callback: dk,
+           from: Zk,
+           to: jk
+         }
+         of
+         function(kk, mk, Gk) {
+           const Qk = new Map;
+           for (let hk = kk.topNode.firstChild; null !== hk; hk = hk.nextSibling)
+             for (const kk of jm(hk, mk)) {
+               const ck = mk(kk.from, kk.to);
+               Gk.has(ck) && (Qk.delete(ck), Qk.set(ck, {
+                 callback: ck,
+                 from: hk.from,
+                 to: hk.to
+               }))
+             }
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L46-L47` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L630) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L46-L47)

```diff
-       for (; uE.length > 0;) XE += `</${OE}>`, uE.pop(), uE.length > 0 && (XE += "</li>");
-       return XE
+       return vk.b.set(Jk, !0)
```

#### 8. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L49` → after: `L632-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L632-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L632-L794) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L49)

```diff
-     CE.d.registerLanguage("javascript", cE.c), CE.d.registerLanguage("typescript", LE.b);
+ 
+     function Km(kk) {
+       return Tk.G.define({
+         create: mk => Om(mk, kk),
+         update: (mk, Gk) => Gk.state.field(Sm) !== Gk.startState.field(Sm, !1) || Gk.docChanged || (0, Kk.jb)(Gk.state) !== (0, Kk.jb)(Gk.startState) ? Om(Gk.state, kk) : mk,
+         provide: kk => vk.d.uG.from(kk)
+       })
+     }
+     var bm = Gk(54611);
+     const tm = "#e45649",
+       Bm = "#383a42",
+       Nm = "#696c77",
+       Wm = "#986801",
+       Vm = "#e5e5e6",
+       zm = "#fafafa",
+       Am = "#eaeaeb",
+ ... (147 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L52-L53` → after: `L797-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L797-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L797-L852) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L52-L53)

```diff
-       const XE = eE(EE).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${mE}" title="${XE}" aria-label="${XE}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return [GG, ck.r.fromClass(class {
+         constructor(kk) {
+           this.view = kk, this.onDown = kk => {
+             const mk = kk.target instanceof Element && null !== kk.target.closest(".cm-tooltip");
+             0 !== kk.button || mk || this.view.state.field(GG) || this.view.dispatch({
+               effects: mG.of(!0)
+             })
+           }, this.onUp = () => {
+             this.view.state.field(GG) && this.view.dispatch({
+               effects: mG.of(!1)
+             })
+           }, kk.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
+         }
+         destroy() {
+           this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L58-L60` → after: `L883-L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L883-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L883-L886) · [Before (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L58-L60)

```diff
-         uE = EE.toLowerCase(),
-         OE = mE.toLowerCase();
-       let pE = 0;
+         Gk = new Map,
+         Qk = [];
+       let hk = 1,
+         ck = 0;
```

#### 11. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L62-L95` → after: `L888-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L888-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L888-L918) · [Before (L62-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L62-L95)

```diff
-         const lE = uE.indexOf(OE, pE);
-         if (-1 === lE) {
-           XE.push(EE.slice(pE));
-           break
-         }
-         lE > pE && XE.push(EE.slice(pE, lE)), XE.push((0, ME.jsx)("mark", {
-           className: "DocsHighlight",
-           children: EE.slice(lE, lE + mE.length)
-         }, lE)), pE = lE + mE.length
-       }
-       return XE
-     }
-     var JE = XE(1897),
-       TE = XE(1865),
-       yE = XE(38560),
-       bE = XE(38564);
- ... (18 more removed lines; see GitHub link above)
+         const Hk = kk[ck];
+         if ("\n" === Hk) hk++, ck++;
+         else if ("/" === Hk && "/" === kk[ck + 1]) ck = kk.indexOf("\n", ck), ck = -1 === ck ? kk.length : ck;
+         else if ("/" === Hk && "*" === kk[ck + 1]) {
+           const mk = kk.indexOf("*/", ck + 2),
+             Gk = -1 === mk ? kk.length : mk + 2;
+           hk += kk.slice(ck, Gk).split("\n").length - 1, ck = Gk
+         } else if ("'" === Hk || '"' === Hk || "`" === Hk) {
+           const {
+             end: mk
+           } = JG(kk, ck);
+           hk += kk.slice(ck, mk).split("\n").length - 1, ck = mk
+         } else if ("{" === Hk) Qk.push(ck++);
+         else if ("}" === Hk) {
+           const kk = Qk.pop();
+           void 0 !== kk && Gk.set(kk, ck), ck++
+ ... (15 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L97-L99` → after: `L920-L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L920-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L920-L1108) · [Before (L97-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L97-L99)

```diff
-       },
-       hE = (0, uE.memo)((function(EE) {
-         var mE, XE, lE, cE, LE, hE, jE;
+       }
+       return {
+         code: kk,
+         logCalls: mk,
+         closingBrace: Gk
+       }
+     }
+ 
+     function ZG(kk, mk) {
+       const Gk = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Qk=mk,Qk.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var Qk;
+       const hk = [...kk.matchAll(Gk)];
+       if (1 !== hk.length) return;
+       const {
+         index: ck
+       } = hk[0];
+ ... (173 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L101-L103` → after: `L1110-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1110-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1110-L1114) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L101-L103)

```diff
-           popOutDocs: zE,
-           hideDocs: QE,
-           tutorialEnabled: SE
+           line: mk,
+           kind: Gk,
+           anchor: Qk,
+           count: hk,
+           text: ck
```

#### 14. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L105-L133` → after: `L1116-L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1116-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1116-L1155) · [Before (L105-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L105-L133)

```diff
-         const [iE, sE] = (0, uE.useState)(OE.b[0].id), RE = (0, uE.useRef)(null), BE = (0, uE.useRef)(null), [fE, KE] = (0, uE.useState)(""), [gE, WE] = (0, uE.useState)(0), [xE, NE] = (0, uE.useState)(null), [FE, wE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(160), nE = … [truncated]
-         (0, uE.useEffect)((() => {
-           ZE && fE.length > 0 && (KE(""), rE((EE => EE + 1)))
-         }), [ZE, fE]);
-         const dE = fE.length > 0,
-           aE = (0, uE.useMemo)((() => function(EE) {
-             if (!EE) return [];
-             const mE = EE.toLowerCase(),
-               XE = [];
-             for (const uE of OE.b) {
-               const EE = uE.content.toLowerCase();
-               let OE = 0,
-                 pE = -1,
-                 lE = 0,
-                 UE = EE.indexOf(mE, lE);
-               for (; - 1 !== UE;) - 1 === pE && (pE = UE), OE++, lE = UE + mE.length, UE = EE.indexOf(mE, lE);
- ... (13 more removed lines; see GitHub link above)
+         return [mk, Gk, Qk, hk, ck]
+       })))
+     }
+     class vG extends vk.k {
+       constructor(kk, mk) {
+         super(), this.note = kk, this.toggle = mk
+       }
+       eq(kk) {
+         const [mk, Gk] = [this.note, kk.note];
+         return mk.line === Gk.line && mk.kind === Gk.kind && mk.anchor === Gk.anchor && mk.text === Gk.text && mk.count === Gk.count && mk.stale === Gk.stale
+       }
+       toDOM() {
+         const {
+           note: kk
+         } = this, mk = document.createElement("span");
+         mk.className = `cm-codeNoteChip cm-codeNote-${kk.kind}`, mk.classList.toggle("cm-codeNoteSomewhere", "callback" === kk.anchor), mk.classList.toggle("cm-codeNoteStale", kk.stale), mk.setAttribute("role", "button"), mk.title = kk.text;
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L135-L138` → after: `L1157-L1177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1157-L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1157-L1177) · [Before (L135-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L135-L138)

```diff
-             t: Em
-           } = (0, qE.F)(),
-           mm = Em("codeEditor:copySnippet"),
-           Xm = (0, uE.useMemo)((() => tE ? function(EE, mE, XE, uE) {
+             note: mk
+           } = this;
+         return kk.className = mk ? `cm-codeNoteDot cm-codeNote-${mk.kind}` : "cm-codeNoteDot", kk.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === mk || void 0 === mk ? void 0 : mk.anchor)), kk.classList.toggle("cm-codeNoteStale", !0 === (null === mk || void 0 == … [truncated]
+       }
+     }
+ 
+     function uG(kk, mk, Gk) {
+       var Qk;
+       if (!mk.errors && !mk.logs) return [];
+       const hk = null !== (Qk = PG.get(Gk)) && void 0 !== Qk ? Qk : new Map;
+       PG.set(Gk, hk);
+       const ck = Tk.G.define({
+           create(Qk) {
+             const ck = Gk.getState(),
+               xk = eG(ck),
+               Hk = hk.get(kk),
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L140-L170` → after: `L1179-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1179-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1179-L1194) · [Before (L140-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L140-L170)

```diff
-             OE = OE.replace(/\r\n/g, "\n");
-             const pE = [];
-             OE = OE.replace(/```(\w*)\n([\s\S]*?)```/g, ((EE, mE, uE) => {
-               const OE = pE.length;
-               let lE = eE(uE);
-               try {
-                 lE = CE.d.highlight(uE.trimEnd(), {
-                   language: mE
-                 }).value
-               } catch (UE) {
-                 console.warn("Could not highlight documentation code block", UE)
-               }
-               return pE.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${mE}"><code>${lE}</code></pre>${PE(XE,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${OE}\0`
-             })), OE = OE.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((mE, uE, OE) => {
-               const lE = pE.length,
-                 UE = 2 === uE.length ? OE.replace(/^ (.*) $/, "$1") : OE;
- ... (15 more removed lines; see GitHub link above)
+             Hk && Hk.runKey === xk && (dk = Hk.changes.apply(Hk.ran).eq(Qk.doc) ? Hk : {
+               ...Jk,
+               lostEdits: !0
+             });
+             const Zk = null === xk ? [] : lG(ck, kk, dk.ran.toString(), mk),
+               jk = {
+                 runKey: xk,
+                 ran: dk.ran,
+                 changes: dk.changes,
+                 lostEdits: dk.lostEdits,
+                 notes: Zk,
+                 openLine: null
+               };
+             return {
+               ...jk,
+               placed: IG(kk, jk, Qk.doc)
```

#### 17. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L172-L251` → after: `L1196-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1196-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1196-L1250) · [Before (L172-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L172-L251)

```diff
-             return OE
-           }(tE.id, tE.content, mm, dE ? fE : void 0) : ""), [tE, mm, dE, fE]);
-         (0, uE.useEffect)((() => {
-           const EE = BE.current;
-           if (!EE) return;
-           const mE = EE => {
-             var mE, XE, uE, OE, pE;
-             const lE = null === (mE = (XE = EE.target).closest) || void 0 === mE ? void 0 : mE.call(XE, ".DocsCopyButton");
-             if (!lE) return;
-             EE.preventDefault(), EE.stopPropagation();
-             const UE = null !== (uE = null === (OE = lE.parentElement) || void 0 === OE || null === (pE = OE.querySelector("code")) || void 0 === pE ? void 0 : pE.textContent) && void 0 !== uE ? uE : "";
-             navigator.clipboard.writeText(UE.trimEnd()).then((() => {
-               lE.classList.add("Copied"), setTimeout((() => {
-                 lE.classList.remove("Copied")
-               }), 1500)
-             })).catch((EE => {
- ... (64 more removed lines; see GitHub link above)
+           },
+           update(mk, Gk) {
+             let Qk = mk;
+             Gk.docChanged && (Qk = {
+               ...Qk,
+               changes: Qk.changes.compose(Gk.changes)
+             });
+             for (const kk of Gk.effects)
+               if (kk.is(LG)) {
+                 const {
+                   runKey: mk,
+                   notes: hk
+                 } = kk.value, ck = mk !== Qk.runKey;
+                 ck && null !== Qk.runKey && (Qk = {
+                   ...Qk,
+                   ran: Gk.state.doc,
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L253-L255` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1252-L1253) · [Before (L253-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L253-L255)

```diff
-               if (!nE.current || !RE.current) return;
-               const mE = RE.current.getBoundingClientRect().left;
-               vE(Dm(EE.clientX - mE))
+               const Qk = mk.field(ck).placed.find((mk => mk.line === kk));
+               Qk && Gk.show(Qk)
```

#### 19. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L257-L267` → after: `L1255-L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1255-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1255-L1259) · [Before (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L257-L267)

```diff
-           return window.addEventListener("mousemove", mE), window.addEventListener("mouseup", qm), () => {
-             window.removeEventListener("mousemove", mE), window.removeEventListener("mouseup", qm), null === EE || void 0 === EE || EE.classList.remove("DocsSidebarResizing")
-           }
-         }), [Dm, qm]);
-         const Im = (0, uE.useCallback)((EE => {
-           if (EE) {
-             const [mE, XE] = EE.slice(1).split("-");
-             XE && (VE.current = {
-               docId: mE,
-               subsection: XE
-             }), mE && lm(mE)
+           return Qk(mk.state), {
+             dom: Gk.dom,
+             update: kk => {
+               Qk(kk.state)
+             }
```

#### 20. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L269-L280` → after: `L1261-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1261-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1261-L1271) · [Before (L269-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L269-L280)

```diff
-         }), [lm]);
-         (0, uE.useEffect)((() => {
-           const EE = VE.current;
-           EE && iE === EE.docId && (setTimeout((() => {
-             Um(EE.subsection)
-           }), 0), VE.current = null)
-         })), (0, uE.useEffect)((() => {
-           if (!BE.current) return;
-           BE.current.querySelectorAll("a.DocsAnchor").forEach((EE => {
-             EE.addEventListener("click", (mE => {
-               mE.preventDefault(), Im(EE.dataset.id)
-             }))
+         }, xk.set(kk, mk)), mk
+       }
+       const Jk = vk.h.fromClass(class {
+         constructor(kk) {
+           this.view = kk, this.uG = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = kk => {
+             const mk = this.view.state.field(ck).openLine;
+             this.view.dispatch({
+               effects: iG.of(mk === kk ? null : kk)
+             })
+           }, this.uG = this.chips(), this.unsubscribe = Gk.subscribe((() => {
+             this.schedule()
```

#### 21. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L282-L308` → after: `L1273-L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1273-L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1273-L1391) · [Before (L282-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L282-L308)

```diff
-         }), [iE, Im]);
-         const cm = Object.values(HE).find((EE => (null === EE || void 0 === EE ? void 0 : EE.pageStep) === YE));
-         return (0, ME.jsx)(yE.f, {
-           tutorial: "docsOverview",
-           step: null !== (hE = null === cm || void 0 === cm ? void 0 : cm.pageStep) && void 0 !== hE ? hE : "docsPanel",
-           text: Em(null !== (jE = null === cm || void 0 === cm ? void 0 : cm.pageText) && void 0 !== jE ? jE : "codeEditor:tutorialDocsPanel"),
-           enabled: SE,
-           placement: "left",
-           onPrevious: cm ? void 0 : QE,
-           children: (0, ME.jsxs)("div", {
-             className: "DocsPanel",
-             ref: RE,
-             children: [(0, ME.jsx)("div", {
-               className: "DocsPanelHeader",
-               "data-panel-drag": !0,
-               children: (0, ME.jsx)("span", {
- ... (11 more removed lines; see GitHub link above)
+         }
+         update(mk) {
+           const Gk = mk.state.field(ck);
+           (mk.docChanged || mk.viewportChanged || mk.startState.field(ck) !== Gk) && (this.uG = this.chips()), mk.docChanged && this.schedule(), hk.set(kk, Gk)
+         }
+         destroy() {
+           var kk;
+           window.clearTimeout(null !== (kk = this.timer) && void 0 !== kk ? kk : void 0), this.unsubscribe()
+         }
+         chips() {
+           const {
+             state: kk
+           } = this.view, mk = [... function(kk, mk, Gk) {
+             const Qk = kk.filter(mk).sort(((kk, mk) => gG(mk) - gG(kk) || kk.line - mk.line));
+             return new Set(Qk.slice(0, Gk))
+           }(kk.field(ck).placed, (mk => {
+ ... (103 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L310-L324` → after: `L1393-L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1393-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1393-L1398) · [Before (L310-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L310-L324)

```diff
-                 children: [(0, ME.jsx)(pE.e, {
-                   className: "DocsSearch",
-                   placeholderText: "\ud83d\udd0e Search docs...",
-                   onValueChange: EE => {
-                     KE(EE), WE(0), NE(0)
-                   }
-                 }, kE), (0, ME.jsx)("div", {
-                   className: "DocsNavList",
-                   children: dE ? aE.map((EE => (0, ME.jsxs)("div", {
-                     className: UE()("DocsNavItem", "SearchResult", {
-                       Active: EE.doc.id === (null === tE || void 0 === tE ? void 0 : tE.id)
-                     }),
-                     "data-pad-focusable": !0,
-                     onClick: () => {
-                       lm(EE.doc.id)
+                 apply: kk => {
+                   kk.dispatch({
+                     changes: {
+                       from: Mk,
+                       to: nk,
+                       insert: ek
```

#### 23. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L326-L389` → after: `L1400-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1400-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1400-L1402) · [Before (L326-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L326-L389)

```diff
-                     children: [(0, ME.jsxs)("div", {
-                       className: "SearchResultTitle",
-                       children: [EE.doc.title, (0, ME.jsx)("span", {
-                         className: "SearchResultCount",
-                         children: EE.matchCount
-                       })]
-                     }), (0, ME.jsx)("div", {
-                       className: "SearchResultSnippet",
-                       children: oE(EE.snippet, fE)
-                     })]
-                   }, EE.doc.id))) : OE.b.map((EE => {
-                     const mE = (0, ME.jsxs)("div", {
-                         className: UE()("DocsNavItem", {
-                           Active: EE.id === (null === tE || void 0 === tE ? void 0 : tE.id)
-                         }),
-                         "data-pad-focusable": !0,
- ... (48 more removed lines; see GitHub link above)
+                     selection: {
+                       anchor: Mk + ek.length
+                     }
```

#### 24. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L391-L423` → after: `L1404-L1471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1404-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1404-L1471) · [Before (L391-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L391-L423)

```diff
-                 })]
-               }), (0, ME.jsx)("div", {
-                 className: "DocsSidebarResizeHandle",
-                 onMouseDown: Cm
-               }), (0, ME.jsxs)("div", {
-                 className: "DocsContentWrapper",
-                 children: [dE && um > 0 && (0, ME.jsxs)("div", {
-                   className: "DocsMatchNav",
-                   children: [(0, ME.jsxs)("span", {
-                     className: "DocsMatchNavLabel",
-                     children: [gE + 1, " / ", um]
-                   }), (0, ME.jsx)("button", {
-                     className: "DocsMatchNavButton",
-                     onClick: () => {
-                       pm(-1)
-                     },
- ... (17 more removed lines; see GitHub link above)
+                 }
+               };
+             return wG.set(lk, {
+               details: gk,
+               whenVisible: Jk,
+               knownType: Qk,
+               typeKey: `${Gk.name}\0${null!==(dk=Gk.source)&&void 0!==dk?dk:""}`
+             }), lk
+           }))
+         }
+       }
+     }
+     const YG = {
+       position: 80,
+       render(kk) {
+         const mk = wG.get(kk);
+ ... (52 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L425-L426` → after: `L1473-L2089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1473-L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/357.js#L1473-L2089) · [Before (L425-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/357.js#L425-L426)

```diff
-         })
-       }))
+         }
+         return Qk
+       }
+       const Qk = [];
+       if (Qk.push(...Gk(kk.prefixDisplayParts, BG.text)), kk.parameters.length > 0) {
+         Qk.push("\n");
+         for (let hk = 0; hk < kk.parameters.length; hk++) {
+           const ck = kk.parameters[hk];
+           Qk.push("\t"), Qk.push(...Gk(ck.displayParts, BG.parameter, null !== mk && hk !== mk)), Qk.push("\n")
+         }
+       }
+       return Qk.push(...Gk(kk.suffixDisplayParts, BG.suffix)), kk.documentation && (Qk.push("\n\n"), Qk.push(...Gk(kk.documentation, BG.docs))), Qk
+     }
+     var WG = function(kk) {
+       return kk[kk.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", kk[kk.DuplicateIdentifier = 2300] = "DuplicateIdentifier", kk
+     }(WG || {});
+ ... (601 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L6` → after: `L4-L13593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4-L13593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L4-L13593) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L4-L6)

```diff
-   54367: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       handleLobbyPromoMessage: () => CE
+   54582: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => wm,
+       f: () => Lm,
+       j: () => pm,
+       l: () => Jk,
+       p: () => Em,
+       s: () => dk,
+       w: () => nm
+     });
+     var Qk = Gk(54586),
+       hk = Gk(54588),
+       ck = Gk(54607);
+     class xk {
+       constructor(kk, mk, Gk, Qk) {
+         this.state = kk, this.pos = mk, this.explicit = Gk, this.view = Qk, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (13574 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15-L18` → after: `L13597-L15809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R13597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L13597-L15809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L13597-L15809) · [Before (L15-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L15-L18)

```diff
-       null !== (0, OE.k)(EE) && (0, lE.v)(uE.y, {
-         maxAgeMs: UE
-       }).catch((() => null)).then((EE => {
-         null !== EE && pE.gameBridge.send("setLobbyPromoShown", EE)
+       return Array.isArray(kk) ? kk : [kk]
+     }
+ 
+     function gx(kk, mk, Gk) {
+       for (; kk.value && kk.from <= Gk;) kk.from == Gk && mk.push(kk.value), kk.next()
+     }
+     class lx {
+       constructor(kk, mk, Gk) {
+         this.gutter = kk, this.height = Gk, this.i = 0, this.cursor = Qk.w.iter(kk.markers, mk.from)
+       }
+       addElement(kk, mk, Gk) {
+         let {
+           gutter: Qk
+         } = this, hk = (mk.top - this.height) / kk.scaleY, ck = mk.height / kk.scaleY;
+         if (this.i == Qk.elements.length) {
+           let mk = new qx(kk, ck, hk, Gk);
+ ... (2197 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L21` → after: `L15812-L15966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R15812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L15812-L15966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L15812-L15966) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L21)

```diff
-     let qE = !1;
+     const mm = kk => km(kk, !1),
+       Gm = kk => km(kk, !0);
+ 
+     function Qm(kk) {
+       let mk, Gk = kk.scrollDOM.clientHeight < kk.scrollDOM.scrollHeight - 2,
+         Qk = 0,
+         hk = 0;
+       if (Gk) {
+         for (let mk of kk.state.facet(Hk.d.scrollMargins)) {
+           let Gk = mk(kk);
+           (null === Gk || void 0 === Gk ? void 0 : Gk.top) && (Qk = Math.max(null === Gk || void 0 === Gk ? void 0 : Gk.top, Qk)), (null === Gk || void 0 === Gk ? void 0 : Gk.bottom) && (hk = Math.max(null === Gk || void 0 === Gk ? void 0 : Gk.bottom, hk))
+         }
+         mk = kk.scrollDOM.clientHeight - Qk - hk
+       } else mk = (kk.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: Qk,
+ ... (139 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L24-L26` → after: `L15969-L15974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R15969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L15969-L15974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L15969-L15974) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L24-L26)

```diff
-       EE === OE.c ? DE(mE) : EE === OE.f ? function(EE) {
-         const mE = (0, OE.k)(EE);
-         null !== mE && (qE = !0, XE.e(252).then((() => XE(65196))).then((EE => {
+       if (kk.state.readOnly) return !1;
+       let Gk = "delete.selection",
+         {
+           state: Qk
+         } = kk,
+         hk = Qk.changeByRange((Qk => {
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L28` → after: `L15976-L15977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R15976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L15976-L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L15976-L15977) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L28)

```diff
-             openLobbyPromoPopup: XE
+             from: hk,
+             to: ck
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L30-L34` → after: `L15979-L16121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R15979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L15979-L16121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L15979-L16121) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L30-L34)

```diff
-           XE(mE.pack)
-         })).catch((EE => {
-           console.error("Lobby promo popup failed to load", EE)
-         })))
-       }(mE) : EE === OE.b && qE && XE.e(252).then((() => XE(65196))).then((EE => {
+           if (hk == ck) {
+             let xk = mk(Qk);
+             xk < hk ? (Gk = "delete.backward", xk = im(kk, xk, !1)) : xk > hk && (Gk = "delete.forward", xk = im(kk, xk, !0)), hk = Math.min(hk, xk), ck = Math.max(ck, xk)
+           } else hk = im(kk, hk, !1), ck = im(kk, ck, !0);
+           return hk == ck ? {
+             range: Qk
+           } : {
+             changes: {
+               from: hk,
+               to: ck
+             },
+             range: xk.k.cursor(hk, hk < Qk.head ? -1 : 1)
+           }
+         }));
+       return !hk.changes.empty && (kk.dispatch(Qk.update(hk, {
+         scrollIntoView: !0,
+ ... (127 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L36` → after: `L16123-L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R16123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L16123-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L16123-L16124) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L36)

```diff
-           closeLobbyPromoPopup: mE
+           state: Gk,
+           dispatch: Qk
```

#### 8. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L38-L40` → after: `L16126-L16184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R16126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L16126-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/358.js#L16126-L16184) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/358.js#L38-L40)

```diff
-         mE()
-       })).catch((EE => {
-         console.error("Lobby promo popup failed to load", EE)
+         if (Gk.readOnly) return !1;
+         let hk = Gk.changeByRange((mk => {
+           let {
+             from: Qk,
+             to: hk
+           } = mk, ck = Gk.doc.lineAt(Qk), Hk = !kk && Qk == hk && function(kk, mk) {
+             if (/\(\)|\[\]|\{\}/.test(kk.sliceDoc(mk - 1, mk + 1))) return {
+               from: mk,
+               to: mk
+             };
+             let Gk, Qk = (0, Jk.jb)(kk).resolveInner(mk),
+               hk = Qk.childBefore(mk),
+               ck = Qk.childAfter(mk);
+             return hk && ck && hk.to <= mk && ck.from >= mk && (Gk = hk.type.prop(dk.h.closedBy)) && Gk.indexOf(ck.name) > -1 && kk.doc.lineAt(hk.to).from == kk.doc.lineAt(ck.from).from && !/\S/.test(kk.sliceDoc(hk.to, ck.from)) ? {
+               from: hk.to,
+               to: ck.from
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/359.js#L4-L28) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/359.js#L4-L6)

```diff
-   54369: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       openSeasonPassRewardsCreditedPopup: () => lE
+   54586: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => pm,
+       c: () => Dk,
+       ChangeSet: () => ak,
+       g: () => um,
+       k: () => Bk,
+       l: () => Em,
+       o: () => Vk,
+       p: () => uk,
+       q: () => cm,
+       w: () => Nm,
+       u: () => Wm,
+       y: () => Om,
+       C: () => om,
+       G: () => sk,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L20` → after: `L30-L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L30-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/359.js#L30-L1495) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/359.js#L8-L20)

```diff
-     var uE = XE(1850),
-       OE = XE(1859),
-       pE = XE(1412);
- 
-     function lE(EE) {
-       uE.NotificationProvider.showCustomPopup({
-         body: mE => (0, pE.jsx)(OE.k, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: mE
+     let Qk = [],
+       hk = [];
+ 
+     function ck(kk) {
+       if (kk < 768) return !1;
+       for (let mk = 0, Gk = Qk.length;;) {
+         let ck = mk + Gk >> 1;
+         if (kk < Qk[ck]) Gk = ck;
+         else {
+           if (!(kk >= hk[ck])) return !0;
+           mk = ck + 1
+         }
+         if (mk == Gk) return !1
+       }
+     }
+ 
+ ... (1450 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L22-L36` → after: `L1497-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR1497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L1497-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/359.js#L1497-L2145) · [Before (L22-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/359.js#L22-L36)

```diff
-           children: (0, pE.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: EE.map((EE => {
-               let {
-                 name: mE,
-                 amount: XE
-               } = EE;
-               return (0, pE.jsx)("li", {
-                 children: `+${XE.toLocaleString()} ${mE}`
-               }, mE)
-             }))
-           })
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
+           range: Bk.cursor(mk.from + kk.length)
+         })))
+       }
+       changeByRange(kk) {
+         let mk = this.selection,
+           Gk = kk(mk.RM[0]),
+           Qk = this.changes(Gk.changes),
+           hk = [Gk.range],
+           ck = Sm(Gk.effects);
+         for (let xk = 1; xk < mk.RM.length; xk++) {
+           let Gk = kk(mk.RM[xk]),
+             Hk = this.changes(Gk.changes),
+             Jk = Hk.map(Qk);
+           for (let kk = 0; kk < xk; kk++) hk[kk] = hk[kk].map(Jk);
+           let dk = Qk.mapDesc(Hk, !0);
+           hk.push(Gk.range.map(dk)), Qk = Qk.compose(Jk), ck = om.mapEffects(ck, Jk).concat(om.mapEffects(Sm(Gk.effects), dk))
+ ... (633 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   54387: (EE, mE, XE) => {
+   54641: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/360.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/360.js#L6)

```diff
-       ensureLocalBloxdTypes: () => PE
+       d: () => Qk
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L108` → after: `L8-L7448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/360.js#L8-L7448) · [Before (L8-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/360.js#L8-L108)

```diff
-     var uE = XE(7807),
-       OE = XE(54067),
-       pE = XE(54063),
-       lE = XE(42113),
-       UE = XE(42124),
-       DE = XE(42130);
-     const qE = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function CE(EE) {
-       return EE.replace(/^\//, "")
-     }
- 
-     function IE(EE) {
- ... (85 more removed lines; see GitHub link above)
+     const Qk = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (7425 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/361.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/361.js#L4)

```diff
-   54424: (EE, mE, XE) => {
+   54650: (kk, mk, Gk) => {
+     function Qk() {
+       return Qk = Object.assign ? Object.assign.bind() : function(kk) {
+         for (var mk = 1; mk < arguments.length; mk++) {
+           var Gk = arguments[mk];
+           for (var Qk in Gk)({}).hasOwnProperty.call(Gk, Qk) && (kk[Qk] = Gk[Qk])
+         }
+         return kk
+       }, Qk.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/361.js#L15-L16) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/361.js#L6)

```diff
-       b: () => qE
+       e: () => Mk,
+       f: () => Hk
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L57` → after: `L18-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L18-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/361.js#L18-L76) · [Before (L8-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/361.js#L8-L57)

```diff
-     var uE = XE(43025),
-       OE = XE(43048),
-       pE = XE(43020),
-       lE = XE(43034),
-       UE = XE(43110);
-     class DE {
-       constructor(EE, mE, XE, uE) {
-         this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
-       }
-     }
-     class qE {
-       static _NearestPow2Floor(EE) {
-         return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(EE) {
-         if (!EE.isCube) return null;
- ... (34 more removed lines; see GitHub link above)
+     var hk = !1;
+     try {
+       hk = "undefined" !== typeof localStorage
+     } catch (ek) {}
+     var ck = "undefined" !== typeof process,
+       xk = hk && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ck && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(kk) {
+         return ""
+       };
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L59` → after: `L78-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L78-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/361.js#L78-L158) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/361.js#L59)

```diff
-             EE(this.ConvertCubeMapToSphericalPolynomial(cE))
+           return Xk
+         }(kk, mk, xk, Gk, ck),
+         Jk = Hk.languageServiceHost,
+         dk = Hk.updateFile,
+         jk = Hk.deleteFile,
+         Mk = Gk.createLanguageService(Jk),
+         ek = Mk.getCompilerOptionsDiagnostics();
+       if (ek.length) {
+         var Xk = nk(kk, hk, Gk);
+         throw new Error(Gk.formatDiagnostics(ek, Xk.compilerHost))
+       }
+       return {
+         name: "vfs",
+         sys: kk,
+         languageService: Mk,
+         getSourceFile: function(kk) {
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L61-L84` → after: `L160-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L160-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/361.js#L160-L218) · [Before (L61-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/361.js#L61-L84)

```diff
-         }))
-       }
-       static _AreaElement(EE, mE) {
-         return Math.atan2(EE * mE, Math.sqrt(EE * EE + mE * mE + 1))
-       }
-       static _DownsampleFace(EE, mE, XE, uE) {
-         const OE = EE instanceof Float32Array ? EE : Float32Array.from(EE),
-           pE = XE * XE * uE,
-           lE = new Float32Array(pE),
-           UE = mE / XE,
-           DE = 1 / (UE * UE);
-         for (let CE = 0; CE < XE; CE++) {
-           const EE = Math.floor(CE * UE),
-             pE = Math.floor((CE + 1) * UE);
-           for (let qE = 0; qE < XE; qE++) {
-             const IE = Math.floor(qE * UE),
- ... (8 more removed lines; see GitHub link above)
+         })),
+         exit: function() {
+           return Jk("exit")
+         },
+         fileExists: dk("fileExists", (function(mk) {
+           return kk.has(mk) || kk.has(jk(mk))
+         })),
+         getCurrentDirectory: function() {
+           return "/"
+         },
+         getDirectories: function() {
+           return []
+         },
+         getExecutingFilePath: function() {
+           return Jk("getExecutingFilePath")
+         },
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L86-L429` → after: `L220-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L220-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/361.js#L220-L230) · [Before (L86-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/361.js#L86-L429)

```diff
-         }
-         if (EE instanceof Float32Array) return lE;
-         const qE = new(0, EE.constructor)(pE);
-         for (let CE = 0; CE < pE; CE++) qE[CE] = lE[CE] + .5 | 0;
-         return qE
-       }
-       static ConvertCubeMapToSphericalPolynomial(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const XE = mE > 0 ? this._NearestPow2Floor(mE) : 0;
-         if (XE > 0 && EE.size > XE) {
-           const mE = 5 === EE.format ? 4 : 3,
-             uE = ["right", "left", "up", "down", "front", "back"],
-             OE = {};
-           for (const pE of uE) OE[pE] = this._DownsampleFace(EE[pE], EE.size, XE, mE);
-           EE = {
-             ...EE,
- ... (328 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(mk) {
+           var Gk = hk.has(mk.fileName);
+           return kk.writeFile(mk.fileName, mk.text), hk.set(mk.fileName, mk), Gk
+         },
+         deleteFile: function(mk) {
+           var Gk = hk.has(mk.fileName);
+           return hk.delete(mk.fileName), kk.deleteFile(mk.fileName), Gk
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L2)

```diff
- export const ids = [361, 362];
+ export const ids = [362];
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L18` → after: `L4-L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L4-L2289) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L4-L18)

```diff
-   54439: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       _DDSTextureLoader: () => pE
-     });
-     var uE = XE(43020),
-       OE = XE(54415);
-     class pE {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(EE, mE, XE, pE) {
-         const lE = mE.LJ();
-         let UE, DE = !1,
-           qE = 1e3;
-         if (Array.isArray(EE))
+   54669: (kk, mk, Gk) => {
+     var Qk = "/index.js",
+       hk = {};
+     (kk => {
+       var mk = Object.defineProperty,
+         hk = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (kk, Gk) => {
+           for (var Qk in Gk) mk(kk, Qk, {
+             get: Gk[Qk],
+             enumerable: !0
+           })
+         }),
+         ck = {};
+       hk(ck, {
+         ANONYMOUS: () => A6,
+         AccessFlags: () => Jc,
+         AssertionLevel: () => CG,
+ ... (2270 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L21-L24` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2337) · [Before (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L21-L24)

```diff
-             UE = OE.DDSTools.GetDDSInfo(XE), mE.width = UE.width, mE.height = UE.height, DE = (UE.isRGB || UE.isLuminance || UE.mipmapCount > 1) && mE.generateMipMaps, lE._unpackFlipY(UE.isCompressed), OE.DDSTools.UploadDDSLevels(lE, mE, XE, UE, DE, 6, -1, uE), UE.isFourCC || 1 ! … [truncated]
-           } else {
-             const pE = EE;
-             UE = OE.DDSTools.GetDDSInfo(pE), mE.width = UE.width, mE.height = UE.height, XE && (UE.sphericalPolynomial = new uE.h), DE = (UE.isRGB || UE.isLuminance || UE.mipmapCount > 1) && mE.generateMipMaps, lE._unpackFlipY(UE.isCompressed), OE.DDSTools.UploadDDSLevels(lE, mE, … [truncated]
+             if (mk(Gk, Qk)) return Gk
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34-L84` → after: `L2340-L2395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2340-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2340-L2395) · [Before (L34-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L34-L84)

```diff
-       loadData(EE, mE, XE) {
-         const uE = OE.DDSTools.GetDDSInfo(EE),
-           pE = (uE.isRGB || uE.isLuminance || uE.mipmapCount > 1) && mE.generateMipMaps && Math.max(uE.width, uE.height) >> uE.mipmapCount - 1 === 1;
-         XE(uE.width, uE.height, pE, uE.isFourCC, (() => {
-           OE.DDSTools.UploadDDSLevels(mE.LJ(), mE, EE, uE, pE, 1)
-         }))
-       }
-     }
-   },
-   54424: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => qE
-     });
-     var uE = XE(43025),
-       OE = XE(43048),
-       pE = XE(43020),
- ... (35 more removed lines; see GitHub link above)
+ 
+       function Ck(kk, mk, Gk) {
+         if (void 0 !== kk)
+           for (let Qk = Gk ?? kk.length - 1; Qk >= 0; Qk--) {
+             const Gk = kk[Qk];
+             if (mk(Gk, Qk)) return Gk
+           }
+       }
+ 
+       function Rk(kk, mk, Gk) {
+         if (void 0 === kk) return -1;
+         for (let Qk = Gk ?? 0; Qk < kk.length; Qk++)
+           if (mk(kk[Qk], Qk)) return Qk;
+         return -1
+       }
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L86-L100` → after: `L2397-L2406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2397-L2406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2397-L2406) · [Before (L86-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L86-L100)

```diff
-             const cE = {
-               size: IE,
-               right: pE,
-               left: OE,
-               up: lE,
-               down: DE,
-               front: qE,
-               back: CE,
-               format: 5,
-               type: OE instanceof Float32Array ? 1 : 0,
-               gammaSpace: ME
-             };
-             EE(this.ConvertCubeMapToSphericalPolynomial(cE))
-           }))
-         }))
+             return hk
+           }
+         }
+         return kk
+       }
+ 
+       function vk(kk, mk) {
+         let Gk = 0;
+         for (let Qk = 0; Qk < kk.length; Qk++) mk(kk[Qk], Qk, kk) && (kk[Gk] = kk[Qk], Gk++);
+         kk.length = Gk
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L102-L103` → after: `L2408-L2410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2408-L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2408-L2410) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L102-L103)

```diff
-       static _AreaElement(EE, mE) {
-         return Math.atan2(EE * mE, Math.sqrt(EE * EE + mE * mE + 1))
+ 
+       function Sk(kk) {
+         kk.length = 0
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L105-L122` → after: `L2412-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2412-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2412-L2434) · [Before (L105-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L105-L122)

```diff
-       static _DownsampleFace(EE, mE, XE, uE) {
-         const OE = EE instanceof Float32Array ? EE : Float32Array.from(EE),
-           pE = XE * XE * uE,
-           lE = new Float32Array(pE),
-           UE = mE / XE,
-           DE = 1 / (UE * UE);
-         for (let CE = 0; CE < XE; CE++) {
-           const EE = Math.floor(CE * UE),
-             pE = Math.floor((CE + 1) * UE);
-           for (let qE = 0; qE < XE; qE++) {
-             const IE = Math.floor(qE * UE),
-               cE = Math.floor((qE + 1) * UE),
-               LE = (CE * XE + qE) * uE;
-             for (let XE = 0; XE < uE; XE++) {
-               let UE = 0;
-               for (let lE = EE; lE < pE; lE++)
- ... (2 more removed lines; see GitHub link above)
+ 
+       function uk(kk, mk) {
+         let Gk;
+         if (void 0 !== kk) {
+           Gk = [];
+           for (let Qk = 0; Qk < kk.length; Qk++) Gk.push(mk(kk[Qk], Qk))
+         }
+         return Gk
+       }
+ 
+       function* Dk(kk, mk) {
+         for (const Gk of kk) yield mk(Gk)
+       }
+ 
+       function ak(kk, mk) {
+         if (void 0 !== kk)
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L131-L142` → after: `L2448-L2482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2448-L2482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2448-L2482) · [Before (L131-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L131-L142)

```diff
-       static ConvertCubeMapToSphericalPolynomial(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const XE = mE > 0 ? this._NearestPow2Floor(mE) : 0;
-         if (XE > 0 && EE.size > XE) {
-           const mE = 5 === EE.format ? 4 : 3,
-             uE = ["right", "left", "up", "down", "front", "back"],
-             OE = {};
-           for (const pE of uE) OE[pE] = this._DownsampleFace(EE[pE], EE.size, XE, mE);
-           EE = {
-             ...EE,
-             ...OE,
-             size: XE
+ 
+       function Ek(kk, mk) {
+         let Gk;
+         if (void 0 !== kk)
+           for (let Qk = 0; Qk < kk.length; Qk++) {
+             const hk = mk(kk[Qk], Qk);
+             hk && (Gk = hG(hk) ? jm(Gk, hk) : Jm(Gk, hk))
+           }
+         return Gk ?? dk
+       }
+ 
+       function Yk(kk, mk) {
+         const Gk = [];
+         if (void 0 !== kk)
+           for (let Qk = 0; Qk < kk.length; Qk++) {
+             const hk = mk(kk[Qk], Qk);
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L145-L223` → after: `L2494-L2539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2494-L2539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2494-L2539) · [Before (L145-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L145-L223)

```diff
-         const uE = new pE.d;
-         let DE = 0;
-         const qE = 2 / EE.size,
-           CE = qE,
-           IE = .5 * qE,
-           cE = IE - 1;
-         for (let pE = 0; pE < 6; pE++) {
-           const mE = this._FileFaces[pE],
-             XE = EE[mE.name];
-           let LE = cE;
-           const ME = 5 === EE.format ? 4 : 3;
-           for (let pE = 0; pE < EE.size; pE++) {
-             let eE = cE;
-             for (let CE = 0; CE < EE.size; CE++) {
-               const cE = mE.worldAxisForFileX.scale(eE).add(mE.worldAxisForFileY.scale(LE)).add(mE.worldAxisForNormal);
-               cE.normalize();
- ... (63 more removed lines; see GitHub link above)
+         return Gk
+       }
+ 
+       function tk(kk, mk) {
+         const Gk = [];
+         if (void 0 !== kk)
+           for (let Qk = 0; Qk < kk.length; Qk++) {
+             const hk = mk(kk[Qk], Qk);
+             void 0 !== hk && Gk.push(hk)
+           }
+         return Gk
+       }
+ 
+       function* Bk(kk, mk) {
+         for (const Gk of kk) {
+           const kk = mk(Gk);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L225-L227` → after: `L2541-L2543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2541-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2541-L2543) · [Before (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L225-L227)

```diff
-             if (2 === pE) {
-               lE = 1;
-               break
+             if (Hk < Jk) {
+               const mk = Gk(kk.slice(Hk, Jk), ck, Hk, Jk);
+               mk && Qk.push(mk), Hk = Jk
```

#### 11. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L230-L240` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2548-L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2548-L2564) · [Before (L230-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L230-L240)

```diff
-         return {
-           width: mE[4],
-           height: mE[3],
-           mipmapCount: uE,
-           isFourCC: 4 === (4 & mE[20]),
-           isRGB: 64 === (64 & mE[20]),
-           isLuminance: (mE[20] & DE) === DE,
-           isCube: 512 === (512 & mE[28]),
-           isCompressed: OE === CE || OE === IE || OE === cE,
-           dxgiFormat: pE,
-           textureType: lE
+         return Qk
+       }
+ 
+       function Ak(kk, mk) {
+         if (void 0 === kk) return;
+         const Gk = new Map;
+         return kk.forEach(((kk, Qk) => {
+           const [hk, ck] = mk(Qk, kk);
+           Gk.set(hk, ck)
+         })), Gk
+       }
+ 
+       function yk(kk, mk) {
+         if (void 0 !== kk) {
+           if (void 0 === mk) return kk.length > 0;
+           for (let Gk = 0; Gk < kk.length; Gk++)
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L243-L251` → after: `L2568-L2579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2568-L2579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2568-L2579) · [Before (L243-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L243-L251)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
-         const UE = new Float32Array(uE),
-           DE = new Uint16Array(OE, XE);
-         let qE = 0;
-         for (let CE = 0; CE < mE; CE++)
-           for (let mE = 0; mE < EE; mE++) {
-             const XE = 4 * (mE + CE * EE);
-             UE[qE] = (0, lE.b)(DE[XE]), UE[qE + 1] = (0, lE.b)(DE[XE + 1]), UE[qE + 2] = (0, lE.b)(DE[XE + 2]), ME.StoreLODInAlphaChannel ? UE[qE + 3] = pE : UE[qE + 3] = (0, lE.b)(DE[XE + 3]), qE += 4
-           }
+ 
+       function Fk(kk, mk, Gk) {
+         let Qk;
+         for (let hk = 0; hk < kk.length; hk++) mk(kk[hk]) ? Qk = void 0 === Qk ? hk : Qk : void 0 !== Qk && (Gk(Qk, hk), Qk = void 0);
+         void 0 !== Qk && Gk(Qk, kk.length)
+       }
+ 
+       function fk(kk, mk) {
+         return void 0 === mk || 0 === mk.length ? kk : void 0 === kk || 0 === kk.length ? mk : [...kk, ...mk]
+       }
+ 
+       function rk(kk, mk) {
```

#### 13. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L254-L263` → after: `L2582-L2605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2582-L2605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2582-L2605) · [Before (L254-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L254-L263)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
-         if (ME.StoreLODInAlphaChannel) {
-           const UE = new Uint16Array(uE),
-             DE = new Uint16Array(OE, XE);
-           let qE = 0;
-           for (let XE = 0; XE < mE; XE++)
-             for (let mE = 0; mE < EE; mE++) {
-               const uE = 4 * (mE + XE * EE);
-               UE[qE] = DE[uE], UE[qE + 1] = DE[uE + 1], UE[qE + 2] = DE[uE + 2], UE[qE + 3] = (0, lE.f)(pE), qE += 4
-             }
+ 
+       function sk(kk) {
+         return kk.map(rk)
+       }
+ 
+       function km(kk, mk, Gk) {
+         const Qk = sk(kk);
+         ! function(kk, mk, Gk) {
+           mk.sort(((mk, Qk) => Gk(kk[mk], kk[Qk]) || iG(mk, Qk)))
+         }(kk, Qk, Gk);
+         let hk = kk[Qk[0]];
+         const ck = [Qk[0]];
+         for (let xk = 1; xk < Qk.length; xk++) {
+           const Gk = Qk[xk],
+             Hk = kk[Gk];
+           mk(hk, Hk) || (ck.push(Gk), hk = Hk)
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L266` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2625) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L266)

```diff
-         return new Uint16Array(OE, XE, uE)
+         return !!hk && (kk.splice(ck, 0, mk), !0)
```

#### 15. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L268-L276` → after: `L2627-L2640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2627-L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2627-L2640) · [Before (L268-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L268-L276)

```diff
-       static _GetFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
-         if (ME.StoreLODInAlphaChannel) {
-           const lE = new Float32Array(uE),
-             UE = new Float32Array(OE, XE);
-           let DE = 0;
-           for (let XE = 0; XE < mE; XE++)
-             for (let mE = 0; mE < EE; mE++) {
-               const uE = 4 * (mE + XE * EE);
-               lE[DE] = UE[uE], lE[DE + 1] = UE[uE + 1], lE[DE + 2] = UE[uE + 2], lE[DE + 3] = pE, DE += 4
+ 
+       function hm(kk, mk, Gk) {
+         return function(kk, mk) {
+           if (0 === kk.length) return dk;
+           let Gk = kk[0];
+           const Qk = [Gk];
+           for (let hk = 1; hk < kk.length; hk++) {
+             const ck = kk[hk];
+             switch (mk(ck, Gk)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return pQ.fail("Array is unsorted.")
```

#### 16. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L279-L280` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2645) · [Before (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L279-L280)

```diff
-         }
-         return new Float32Array(OE, XE, uE)
+         }(em(kk, mk), Gk ?? mk ?? DG)
```

#### 17. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L282-L288` → after: `L2647-L2654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2647-L2654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2647-L2654) · [Before (L282-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L282-L288)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(EE, mE, XE, uE, OE, pE) {
-         const UE = new Uint16Array(uE),
-           DE = new Float32Array(OE, XE);
-         let qE = 0;
-         for (let CE = 0; CE < mE; CE++)
-           for (let mE = 0; mE < EE; mE++) UE[qE] = (0, lE.f)(DE[qE]), UE[qE + 1] = (0, lE.f)(DE[qE + 1]), UE[qE + 2] = (0, lE.f)(DE[qE + 2]), ME.StoreLODInAlphaChannel ? UE[qE + 3] = (0, lE.f)(pE) : UE[qE + 3] = (0, lE.f)(DE[qE + 3]), qE += 4;
-         return UE
+ 
+       function cm(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oG;
+         if (void 0 === kk || void 0 === mk) return kk === mk;
+         if (kk.length !== mk.length) return !1;
+         for (let Qk = 0; Qk < kk.length; Qk++)
+           if (!Gk(kk[Qk], mk[Qk], Qk)) return !1;
+         return !0
```

#### 18. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L290-L297` → after: `L2656-L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2656-L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2656-L2662) · [Before (L290-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L290-L297)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(EE, mE, XE, OE, pE, lE) {
-         const UE = new Uint8Array(OE),
-           DE = new Float32Array(pE, XE);
-         let qE = 0;
-         for (let CE = 0; CE < mE; CE++)
-           for (let mE = 0; mE < EE; mE++) {
-             const XE = 4 * (mE + CE * EE);
-             UE[qE] = 255 * (0, uE.c)(DE[XE]), UE[qE + 1] = 255 * (0, uE.c)(DE[XE + 1]), UE[qE + 2] = 255 * (0, uE.c)(DE[XE + 2]), ME.StoreLODInAlphaChannel ? UE[qE + 3] = lE : UE[qE + 3] = 255 * (0, uE.c)(DE[XE + 3]), qE += 4
+ 
+       function xm(kk) {
+         let mk;
+         if (void 0 !== kk)
+           for (let Gk = 0; Gk < kk.length; Gk++) {
+             const Qk = kk[Gk];
+             (mk ?? !Qk) && (mk ?? (mk = kk.slice(0, Gk)), Qk && mk.push(Qk))
```

#### 19. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L299` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2664) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L299)

```diff
-         return UE
+         return mk ?? kk
```

#### 20. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L301-L308` → after: `L2666-L2679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2666-L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2666-L2679) · [Before (L301-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L301-L308)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(EE, mE, XE, OE, pE, UE) {
-         const DE = new Uint8Array(OE),
-           qE = new Uint16Array(pE, XE);
-         let CE = 0;
-         for (let IE = 0; IE < mE; IE++)
-           for (let mE = 0; mE < EE; mE++) {
-             const XE = 4 * (mE + IE * EE);
-             DE[CE] = 255 * (0, uE.c)((0, lE.b)(qE[XE])), DE[CE + 1] = 255 * (0, uE.c)((0, lE.b)(qE[XE + 1])), DE[CE + 2] = 255 * (0, uE.c)((0, lE.b)(qE[XE + 2])), ME.StoreLODInAlphaChannel ? DE[CE + 3] = UE : DE[CE + 3] = 255 * (0, uE.c)((0, lE.b)(qE[XE + 3])), CE += 4
+ 
+       function Hm(kk, mk, Gk) {
+         if (!mk || !kk || 0 === mk.length || 0 === kk.length) return mk;
+         const Qk = [];
+         kk: for (let hk = 0, ck = 0; ck < mk.length; ck++) {
+           ck > 0 && pQ.assertGreaterThanOrEqual(Gk(mk[ck], mk[ck - 1]), 0);
+           mk: for (const xk = hk; hk < kk.length; hk++) switch (hk > xk && pQ.assertGreaterThanOrEqual(Gk(kk[hk], kk[hk - 1]), 0), Gk(mk[ck], kk[hk])) {
+             case -1:
+               Qk.push(mk[ck]);
+               continue kk;
+             case 0:
+               continue kk;
+             case 1:
+               continue mk
```

#### 21. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L312-L320` → after: `L2684-L2701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2684-L2701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2684-L2701) · [Before (L312-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L312-L320)

```diff
-       static _GetRGBAArrayBuffer(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         const qE = new Uint8Array(uE),
-           CE = new Uint8Array(OE, XE);
-         let IE = 0;
-         for (let cE = 0; cE < mE; cE++)
-           for (let mE = 0; mE < EE; mE++) {
-             const XE = 4 * (mE + cE * EE);
-             qE[IE] = CE[XE + pE], qE[IE + 1] = CE[XE + lE], qE[IE + 2] = CE[XE + UE], qE[IE + 3] = CE[XE + DE], IE += 4
-           }
+ 
+       function Jm(kk, mk) {
+         return void 0 === mk ? kk : void 0 === kk ? [mk] : (kk.push(mk), kk)
+       }
+ 
+       function dm(kk, mk) {
+         return void 0 === kk ? mk : void 0 === mk ? kk : hG(kk) ? hG(mk) ? fk(kk, mk) : Jm(kk, mk) : hG(mk) ? Jm(mk, kk) : [kk, mk]
+       }
+ 
+       function Zm(kk, mk) {
+         return mk < 0 ? kk.length + mk : mk
+       }
+ 
+       function jm(kk, mk, Gk, Qk) {
+         if (void 0 === mk || 0 === mk.length) return kk;
+         if (void 0 === kk) return mk.slice(Gk, Qk);
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L323-L324` → after: `L2704-L2706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2704-L2706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2704-L2706) · [Before (L323-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(EE) {
-         return 0 === EE || 255 === EE || -16777216 === EE ? 0 : 1 + ME._ExtractLongWordOrder(EE >> 8)
+ 
+       function Mm(kk, mk, Gk) {
+         return !Lk(kk, mk, Gk) && (kk.push(mk), !0)
```

#### 23. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L326-L333` → after: `L2708-L2792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2708-L2792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2708-L2792) · [Before (L326-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(EE, mE, XE, uE, OE, pE, lE, UE) {
-         const DE = new Uint8Array(uE),
-           qE = new Uint8Array(OE, XE);
-         let CE = 0;
-         for (let IE = 0; IE < mE; IE++)
-           for (let mE = 0; mE < EE; mE++) {
-             const XE = 3 * (mE + IE * EE);
-             DE[CE] = qE[XE + pE], DE[CE + 1] = qE[XE + lE], DE[CE + 2] = qE[XE + UE], CE += 3
+ 
+       function nm(kk, mk, Gk) {
+         return void 0 !== kk ? (Mm(kk, mk, Gk), kk) : [mk]
+       }
+ 
+       function em(kk, mk) {
+         return 0 === kk.length ? dk : kk.slice().sort(mk)
+       }
+ 
+       function* Xm(kk) {
+         for (let mk = kk.length - 1; mk >= 0; mk--) yield kk[mk]
+       }
+ 
+       function Um(kk, mk, Gk, Qk) {
+         for (; Gk < Qk;) {
+           if (kk[Gk] !== mk[Gk]) return !1;
+ ... (69 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L335` → after: `L2794-L2795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2794-L2795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2794-L2795) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L335)

```diff
-         return DE
+         }
+         return ~ck
```

#### 25. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L337-L344` → after: `L2797-L2806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2797-L2806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2797-L2806) · [Before (L337-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L337-L344)

```diff
-       static _GetLuminanceArrayBuffer(EE, mE, XE, uE, OE) {
-         const pE = new Uint8Array(uE),
-           lE = new Uint8Array(OE, XE);
-         let UE = 0;
-         for (let DE = 0; DE < mE; DE++)
-           for (let mE = 0; mE < EE; mE++) {
-             const XE = mE + DE * EE;
-             pE[UE] = lE[XE], UE++
+ 
+       function um(kk, mk, Gk, Qk, hk) {
+         if (kk && kk.length > 0) {
+           const ck = kk.length;
+           if (ck > 0) {
+             let xk = void 0 === Qk || Qk < 0 ? 0 : Qk;
+             const Hk = void 0 === hk || xk + hk > ck - 1 ? ck - 1 : xk + hk;
+             let Jk;
+             for (arguments.length <= 2 ? (Jk = kk[xk], xk++) : Jk = Gk; xk <= Hk;) Jk = mk(Jk, kk[xk], xk), xk++;
+             return Jk
```

#### 26. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L348-L390` → after: `L2811-L122891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2811-L122891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L2811-L122891) · [Before (L348-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L348-L390)

```diff
-       static UploadDDSLevels(EE, mE, XE, uE, lE, DE) {
-         let qE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           eE = arguments.length > 7 ? arguments[7] : void 0,
-           AE = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           PE = null;
-         uE.sphericalPolynomial && (PE = []);
-         const oE = !!EE.getCaps().s3tc;
-         mE.generateMipMaps = lE;
-         const JE = new Int32Array(XE.buffer, XE.byteOffset, 31);
-         let TE, yE, bE, HE, hE, jE, zE, QE = 0,
-           SE = 0,
-           iE = 1;
-         if (542327876 !== JE[0]) return void OE.d.Error("Invalid magic number in DDS header");
-         if (!uE.isFourCC && !uE.isRGB && !uE.isLuminance) return void OE.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (uE.isCompressed && !oE) return void OE.d.Error("Compressed textures are not supported on this platform.");
-         let sE = JE[22];
- ... (27 more removed lines; see GitHub link above)
+       var Dm = Object.prototype.hasOwnProperty;
+ 
+       function am(kk, mk) {
+         return Dm.call(kk, mk)
+       }
+ 
+       function wm(kk, mk) {
+         return Dm.call(kk, mk) ? kk[mk] : void 0
+       }
+ 
+       function Em(kk) {
+         const mk = [];
+         for (const Gk in kk) Dm.call(kk, Gk) && mk.push(Gk);
+         return mk
+       }
+ 
+ ... (120065 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L392-L393` → after: `L122893-L124107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R122893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L122893-L124107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L122893-L124107) · [Before (L392-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L392-L393)

```diff
-               case 88:
-                 uE.isRGB = !0, uE.isFourCC = !1, sE = 32, EE = !0
+               case qCk:
+                 this.event({
+                   projectName: kk.data.project.getProjectName()
+                 }, kk.eventName);
+                 break;
+               case CCk:
+               case iCk:
+               case ICk:
+               case TCk:
+                 this.event(kk.data, kk.eventName);
+                 break;
+               case oCk:
+                 this.event({
+                   triggerFile: kk.data.triggerFile,
+                   configFile: kk.data.configFileName,
+                   diagnostics: uk(kk.data.diagnostics, (kk => vok(kk, !0)))
+ ... (1199 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L397-L398` → after: `L124110-L124817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R124110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L124110-L124817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L124110-L124817) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L397-L398)

```diff
-           default:
-             return void OE.d.Error(["Unsupported FourCC code:", (BE = TE, String.fromCharCode(255 & BE, BE >> 8 & 255, BE >> 16 & 255, BE >> 24 & 255))])
+           getDiagnostics(kk, mk, Gk) {
+             this.suppressDiagnosticEvents || Gk.length > 0 && this.updateErrorCheck(kk, Gk, mk)
+           }
+           change(kk) {
+             const mk = this.projectService.getScriptInfo(kk.file);
+             pQ.assert(!!mk), mk.textStorage.switchToScriptVersionCache();
+             const Gk = mk.lineOffsetToPosition(kk.line, kk.offset),
+               Qk = mk.lineOffsetToPosition(kk.endLine, kk.endOffset);
+             Gk >= 0 && (this.changeSeq++, this.projectService.applyChangesToFile(mk, Vk({
+               span: {
+                 start: Gk,
+                 length: Qk - Gk
+               },
+               aJ: kk.insertString
+             })))
+           }
+ ... (692 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L400-L440` → after: `L124819-L124862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R124819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L124819-L124862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L124819-L124862) · [Before (L400-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L400-L440)

```diff
-         var BE;
-         const fE = ME._ExtractLongWordOrder(JE[23]),
-           KE = ME._ExtractLongWordOrder(JE[24]),
-           gE = ME._ExtractLongWordOrder(JE[25]),
-           WE = ME._ExtractLongWordOrder(JE[26]);
-         RE && (SE = EE._getRGBABufferInternalSizedFormat(uE.textureType)), jE = 1, JE[2] & UE && !1 !== lE && (jE = Math.max(1, JE[7]));
-         const xE = eE || 0,
-           NE = EE.getCaps();
-         for (let OE = xE; OE < DE; OE++) {
-           for (yE = JE[4], bE = JE[3], zE = 0; zE < jE; ++zE) {
-             if (-1 === qE || qE === zE) {
-               const pE = -1 === qE ? zE : 0;
-               if (!uE.isCompressed && uE.isFourCC) {
-                 mE.format = 5, QE = yE * bE * 4;
-                 let uE = null;
-                 if (EE._badOS || EE._badDesktopOS || !NE.textureHalfFloat && !NE.textureFloat) 128 === sE ? (uE = ME._GetFloatAsUIntRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, pE), PE && 0 == pE && PE.push(ME._GetFloatRGBAArrayBuffer(yE, bE, XE.byteOffset + HE, QE, … [truncated]
- ... (25 more removed lines; see GitHub link above)
+       }
+ 
+       function rok(kk, mk) {
+         return {
+           start: mk.positionToLineOffset(kk.start),
+           end: mk.positionToLineOffset(FJ(kk))
+         }
+       }
+ 
+       function sok(kk, mk, Gk) {
+         const Qk = rok(kk, Gk),
+           hk = mk && rok(mk, Gk);
+         return hk ? {
+           ...Qk,
+           contextStart: hk.start,
+           contextEnd: hk.end
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L442-L445` → after: `L124864-L124922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R124864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L124864-L124922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L124864-L124922) · [Before (L442-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L442-L445)

```diff
-                 uE && EE._uploadDataToTextureDirectly(mE, uE, OE, pE)
-               } else if (uE.isRGB) mE.type = 0, 24 === sE ? (mE.format = 4, QE = yE * bE * 3, hE = ME._GetRGBArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer, fE, KE, gE), EE._uploadDataToTextureDirectly(mE, hE, OE, pE)) : (mE.format = 5, QE = yE * bE * 4, hE = ME._GetRGBAAr … [truncated]
-               else if (uE.isLuminance) {
-                 const uE = EE._getUnpackAlignement(),
+             return kk
+           }(kk, mk, Qk),
+           {
+             line: ck,
+             character: xk
+           } = QJ(sH(hk), Gk);
+         return {
+           line: ck + 1,
+           offset: xk + 1
+         }
+       }
+ 
+       function GRk(kk, mk, Gk) {
+         let {
+           fileName: Qk,
+           textSpan: hk,
+ ... (43 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L447-L465` → after: `L124924-L125584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R124924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L124924-L125584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L124924-L125584) · [Before (L447-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L447-L465)

```diff
-                 QE = Math.floor((yE + uE - 1) / uE) * uE * (bE - 1) + lE, hE = ME._GetLuminanceArrayBuffer(yE, bE, XE.byteOffset + HE, QE, XE.buffer), mE.format = 1, mE.type = 0, EE._uploadDataToTextureDirectly(mE, hE, OE, pE)
-               } else QE = Math.max(4, yE) / 4 * Math.max(4, bE) / 4 * iE, hE = new Uint8Array(XE.buffer, XE.byteOffset + HE, QE), mE.type = 0, EE._uploadCompressedDataToTextureDirectly(mE, SE, yE, bE, hE, OE, pE)
-             }
-             HE += sE ? yE * bE * (sE / 8) : QE, yE *= .5, bE *= .5, yE = Math.max(1, yE), bE = Math.max(1, bE)
-           }
-           if (void 0 !== eE) break
-         }
-         PE && PE.length > 0 ? uE.sphericalPolynomial = pE.b.ConvertCubeMapToSphericalPolynomial({
-           size: JE[4],
-           right: PE[0],
-           left: PE[1],
-           up: PE[2],
-           down: PE[3],
-           front: PE[4],
-           back: PE[5],
-           format: 5,
- ... (3 more removed lines; see GitHub link above)
+                 for (let ck = 1; ck < Gk.length; ck++) kk[ck - 1] = new MRk(Gk[ck]);
+                 let Qk = this.startPath.length - 2;
+                 for (; Qk >= 0;) {
+                   const Gk = this.startPath[Qk];
+                   kk = Gk.insertAt(mk, kk), Qk--, mk = Gk
+                 }
+                 let hk = kk.length;
+                 for (; hk > 0;) {
+                   const mk = new jRk;
+                   mk.add(this.lineIndex.root), kk = mk.insertAt(this.lineIndex.root, kk), hk = kk.length, this.lineIndex.root = mk
+                 }
+                 this.lineIndex.root.updateCounts()
+               } else
+                 for (let xk = this.startPath.length - 2; xk >= 0; xk--) this.startPath[xk].updateCounts();
+             else {
+               this.startPath[this.startPath.length - 2].remove(ck);
+ ... (645 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L467-L468` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R125586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/362.js#L125586) · [Before (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/362.js#L467-L468)

```diff
-     }
-     ME.StoreLODInAlphaChannel = !1
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L4-L6)

```diff
-   54454: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       _ENVTextureLoader: () => tE
+   54954: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       collectImportedWorldCodePluginNames: () => dk
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L1420` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L8-L11) · [Before (L8-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L8-L1420)

```diff
-     var uE = XE(42989),
-       OE = XE(43025),
-       pE = XE(43048),
-       lE = XE(43020),
-       UE = XE(42868),
-       DE = XE(43068),
-       qE = (XE(43160), XE(43073)),
-       CE = XE(43187),
-       IE = XE(42877),
-       cE = XE(42896),
-       LE = XE(43078),
-       ME = XE(43094),
-       eE = XE(43063),
-       AE = XE(42947),
-       PE = XE(54463);
-     let oE = (() => {
- ... (1397 more removed lines; see GitHub link above)
+     var Qk = Gk(4243),
+       hk = Gk(42535),
+       ck = Gk(54669),
+       xk = Gk.n(ck);
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1423-L1468` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L14-L22) · [Before (L1423-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L1423-L1468)

```diff
-       const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
-       let XE = 0;
-       for (let lE = 0; lE < NE.length; lE++)
-         if (mE.getUint8(XE++) !== NE[lE]) return yE.d.Error("Not a babylon environment map"), null;
-       let uE, OE = "";
-       for (; uE = mE.getUint8(XE++);) OE += String.fromCharCode(uE);
-       let pE = JSON.parse(OE);
-       return pE = wE(pE), pE.binaryDataPosition = XE, pE.specular && (pE.specular.lodGenerationScale = pE.specular.lodGenerationScale || .8), pE
-     }
- 
-     function wE(EE) {
-       if (EE.version > 2) throw new Error(`Unsupported babylon environment map version "${EE.version}". Latest supported version is "2".`);
-       return 2 === EE.version ? EE : EE = {
-         ...EE,
-         version: 2,
-         imageType: xE
- ... (30 more removed lines; see GitHub link above)
+       return xk().isImportDeclaration(kk) && xk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
+         const mk = kk.importClause;
+         if (!mk) return !0;
+         if (mk.isTypeOnly) return !1;
+         const Gk = mk.namedBindings;
+         return !(Gk && !xk().isNamespaceImport(Gk)) || !!mk.name || Gk.elements.some((kk => !kk.isTypeOnly))
+       }(kk) || xk().isExportDeclaration(kk) && kk.moduleSpecifier && xk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
+         return !kk.isTypeOnly && (!kk.exportClause || !xk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
+       }(kk) ? kk.moduleSpecifier.text : xk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && xk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && xk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : xk().i … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1472-L1579` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L26-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L26-L31) · [Before (L1472-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L1472-L1579)

```diff
-       const uE = (XE = wE(XE)).specular;
-       if (!uE) return Promise.resolve([]);
-       EE._lodGenerationScale = uE.lodGenerationScale;
-       const pE = [],
-         lE = GE(mE, XE);
-       pE.push(YE(EE, lE, XE.imageType));
-       const UE = XE.irradiance?.irradianceTexture;
-       if (UE) {
-         const uE = vE(mE, XE);
-         let lE = null;
-         XE.irradiance?.irradianceTexture?.dominantDirection && (lE = OE.s.FromArray(XE.irradiance.irradianceTexture.dominantDirection)), pE.push(kE(EE, uE, UE.size, XE.imageType, lE))
-       }
-       return Promise.all(pE)
-     }
-     async function VE(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
-       return await new Promise(((IE, cE) => {
- ... (92 more removed lines; see GitHub link above)
+       if (!mk.startsWith("./") && !mk.startsWith("../")) return;
+       const hk = ((kk.includes("/") ? kk.slice(0, kk.lastIndexOf("/") + 1) : "") + mk).split("/"),
+         ck = [];
+       for (const Qk of hk)
+         if ("" !== Qk && "." !== Qk)
+           if (".." !== Qk) ck.push(Qk);
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1581-L1615` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L33-L37) · [Before (L1581-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L1581-L1615)

```diff
-             const mE = new Image;
-             mE.src = DE, qE = new Promise(((OE, pE) => {
-               mE.onload = () => {
-                 VE(mE, CE, IE, LE, DE, uE, XE, cE, eE, ME, EE).then((() => OE())).catch((EE => {
-                   pE(EE)
-                 }))
-               }, mE.onerror = EE => {
-                 pE(EE)
-               }
-             }))
-           }
-           JE.push(qE)
-         }
-       if (await Promise.all(JE), mE.length < qE) {
-         let XE;
-         const uE = Math.pow(2, qE - 1 - mE.length),
- ... (19 more removed lines; see GitHub link above)
+             if (0 === ck.length) return;
+             ck.pop()
+           } const xk = ck.join("/");
+       for (const Hk of [xk, `${xk}.ts`, `${xk}.js`])
+         if (Hk in Gk && !(0, Qk.i)(Hk)) return Hk
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1618-L1989` → after: `L40-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L40-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L40-L57) · [Before (L1618-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L1618-L1989)

```diff
-     function ZE(EE, mE) {
-       const XE = (mE = wE(mE)).irradiance;
-       if (!XE) return;
-       const uE = new lE.h;
-       OE.s.FromArrayToRef(XE.x, 0, uE.x), OE.s.FromArrayToRef(XE.y, 0, uE.y), OE.s.FromArrayToRef(XE.z, 0, uE.z), OE.s.FromArrayToRef(XE.xx, 0, uE.xx), OE.s.FromArrayToRef(XE.yy, 0, uE.yy), OE.s.FromArrayToRef(XE.zz, 0, uE.zz), OE.s.FromArrayToRef(XE.yz, 0, uE.yz), OE.s.FromArray … [truncated]
-     }
-     var dE = XE(54424);
-     let aE = !1;
-     class tE {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(EE, mE, XE, uE, OE) {
-         if (Array.isArray(EE)) return;
-         const pE = FE(EE);
-         if (pE) {
- ... (356 more removed lines; see GitHub link above)
+     function dk(kk) {
+       const mk = new Set,
+         Gk = (0, hk.c)(kk);
+       if (!Gk) return [];
+       const Qk = [Gk],
+         ck = new Set;
+       for (; Qk.length > 0;) {
+         const Gk = Qk.pop();
+         if (!Gk || ck.has(Gk)) continue;
+         ck.add(Gk);
+         const dk = xk().createSourceFile(Gk, kk[Gk], xk().ScriptTarget.Latest, !1),
+           Zk = dk => {
+             const jk = Hk(dk),
+               Mk = jk ? (0, hk.n)(jk) : null;
+             if (Mk) mk.add(Mk);
+             else if (jk) {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1991-L1995` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L59-L61) · [Before (L1991-L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L1991-L1995)

```diff
-             LE += CE
-           }
-         }
-         const LE = 6 * (4 * Math.PI) / 6 / DE;
-         return uE.scaleInPlace(LE), uE.convertIncidentRadianceToIrradiance(), uE.convertIrradianceToLambertianRadiance(), pE.h.FromHarmonics(uE)
+             xk().forEachChild(dk, Zk)
+           };
+         Zk(dk)
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2000-L2146` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L66-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L66-L69) · [Before (L2000-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L2000-L2146)

```diff
-   54467: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       Dispose: () => oE,
-       DumpData: () => PE,
-       DumpDataAsync: () => AE,
-       DumpFramebuffer: () => eE,
-       DumpTools: () => JE,
-       EncodeImageAsync: () => ME,
-       RegisterDumpTools: () => yE
-     });
-     var uE = XE(43073),
-       OE = XE(54463),
-       pE = XE(43166),
-       lE = XE(43048),
-       UE = XE(42884),
-       DE = XE(42898),
- ... (131 more removed lines; see GitHub link above)
+   54705: kk => {
+     function mk(kk) {
+       var mk = new Error("Cannot find module '" + kk + "'");
+       throw mk.code = "MODULE_NOT_FOUND", mk
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2148` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L71-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/363.js#L71-L79) · [Before (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/363.js#L2148)

```diff
-   }
+     mk.keys = () => [], mk.resolve = mk, mk.id = 54705, kk.exports = mk
+   },
+   54697: () => {},
+   54681: () => {},
+   54713: () => {},
+   54694: () => {},
+   54688: () => {},
+   54676: () => {},
+   54699: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L4)

```diff
-   54433: (EE, mE, XE) => {
+   54727: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L6)

```diff
-       _IESTextureLoader: () => UE
+       default: () => Lk
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L8` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L8-L19) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L8)

```diff
-     var uE = XE(43048);
+     var Qk = Gk(68),
+       hk = Gk(7710),
+       ck = Gk(2214),
+       xk = Gk(1291),
+       Hk = Gk.n(xk),
+       Jk = Gk(1913),
+       dk = Gk(1424),
+       Zk = Gk(7690),
+       jk = Gk(7747),
+       Mk = Gk(7702),
+       nk = Gk(7708),
+       ek = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L11` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L22) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L11)

```diff
-       return EE.split(" ").filter((EE => "" !== EE)).map((EE => parseFloat(EE)))
+       return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L14-L17` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L25-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L25-L33) · [Before (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L14-L17)

```diff
-     function pE(EE, mE, XE) {
-       for (; XE.length !== mE;) {
-         const mE = OE(EE.lines[EE.index++]);
-         XE.push(...mE)
+     function Uk(kk) {
+       const mk = [];
+       for (const ck of kk.split("\n")) {
+         const kk = ck.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         kk && mk.push({
+           indent: kk[1].replace(/\t/g, "  ").length,
+           marker: kk[2],
+           content: kk[3]
+         })
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L21-L30` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L56-L64) · [Before (L21-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L21-L30)

```diff
-     function lE(EE, mE, XE) {
-       let OE = 0,
-         pE = 0,
-         lE = 0,
-         UE = 0,
-         DE = 0,
-         qE = 0;
-       for (let uE = 0; uE < EE.numberOfHorizontalAngles - 1; uE++)
-         if (XE < EE.horizontalAngles[uE + 1] || uE === EE.numberOfHorizontalAngles - 2) {
-           pE = uE, lE = EE.horizontalAngles[uE], UE = EE.horizontalAngles[uE + 1];
+     function lk(kk, mk) {
+       const Gk = [],
+         Qk = kk.toLowerCase(),
+         hk = mk.toLowerCase();
+       let ck = 0;
+       for (; ck < kk.length;) {
+         const xk = Qk.indexOf(hk, ck);
+         if (-1 === xk) {
+           Gk.push(kk.slice(ck));
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L32-L44` → after: `L66-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L66-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L66-L72) · [Before (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L32-L44)

```diff
-         } for (let uE = 0; uE < EE.numberOfVerticalAngles - 1; uE++)
-         if (mE < EE.verticalAngles[uE + 1] || uE === EE.numberOfVerticalAngles - 2) {
-           OE = uE, DE = EE.verticalAngles[uE], qE = EE.verticalAngles[uE + 1];
-           break
-         } const CE = UE - lE,
-         IE = qE - DE;
-       if (0 === IE) return 0;
-       const cE = 0 === CE ? 0 : (XE - lE) / CE,
-         LE = (mE - DE) / IE,
-         ME = 0 === CE ? pE : pE + 1,
-         eE = (0, uE.h)(EE.candelaValues[pE][OE], EE.candelaValues[ME][OE], cE),
-         AE = (0, uE.h)(EE.candelaValues[pE][OE + 1], EE.candelaValues[ME][OE + 1], cE);
-       return (0, uE.h)(eE, AE, LE)
+         }
+         xk > ck && Gk.push(kk.slice(ck, xk)), Gk.push((0, ek.jsx)("mark", {
+           className: "DocsHighlight",
+           children: kk.slice(xk, xk + mk.length)
+         }, xk)), ck = xk + mk.length
+       }
+       return Gk
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L46-L65` → after: `L74-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L74-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L74-L255) · [Before (L46-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L46-L65)

```diff
-     class UE {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".ies not supported in Cube."
-       }
-       loadData(EE, mE, XE) {
-         const uE = function(EE) {
-           const mE = {
-               lines: new TextDecoder("utf-8").decode(EE).split("\n"),
-               index: 0
-             },
-             XE = {
-               version: mE.lines[0],
-               candelaValues: [],
- ... (4 more removed lines; see GitHub link above)
+     var pk = Gk(1807),
+       qk = Gk(1770),
+       Ck = Gk(38892),
+       Rk = Gk(38899);
+     const Pk = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (166 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L67-L88` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L257-L258) · [Before (L67-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L67-L88)

```diff
-           for (mE.index = 1; mE.lines.length > 0 && !mE.lines[mE.index].includes("TILT=");) mE.index++;
-           mE.lines[mE.index].includes("INCLUDE"), mE.index++;
-           const uE = OE(mE.lines[mE.index++]);
-           XE.numberOfLights = uE[0], XE.lumensPerLamp = uE[1], XE.numberOfVerticalAngles = uE[3], XE.numberOfHorizontalAngles = uE[4], XE.photometricType = uE[5], XE.unitsType = uE[6], XE.width = uE[7], XE.length = uE[8], XE.height = uE[9], mE.index++;
-           for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++) XE.candelaValues[OE] = [];
-           pE(mE, XE.numberOfVerticalAngles, XE.verticalAngles), pE(mE, XE.numberOfHorizontalAngles, XE.horizontalAngles);
-           for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++) pE(mE, XE.numberOfVerticalAngles, XE.candelaValues[OE]);
-           let UE = -1;
-           for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++)
-             for (let EE = 0; EE < XE.numberOfVerticalAngles; EE++) UE = Math.max(UE, XE.candelaValues[OE][EE]);
-           if (UE > 0)
-             for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++)
-               for (let EE = 0; EE < XE.numberOfVerticalAngles; EE++) XE.candelaValues[OE][EE] /= UE;
-           const DE = 180,
-             qE = 360,
-             CE = new Float32Array(64800),
- ... (6 more removed lines; see GitHub link above)
+           return window.addEventListener("mousemove", mk), window.addEventListener("mouseup", Zm), () => {
+             window.removeEventListener("mousemove", mk), window.removeEventListener("mouseup", Zm), null === kk || void 0 === kk || kk.classList.remove("DocsSidebarResizing")
```

#### 10. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L90-L93` → after: `L260-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L260-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L260-L267) · [Before (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L90-L93)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: CE
+         }), [dm, Zm]);
+         const Mm = (0, Qk.useCallback)((kk => {
+           if (kk) {
+             const [mk, Gk] = kk.slice(1).split("-");
+             Gk && (zk.current = {
+               docId: mk,
+               subsection: Gk
+             }), mk && Hm(mk)
```

#### 11. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L95-L101` → after: `L269-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L269-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/364.js#L269-L426) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/364.js#L95-L101)

```diff
-         }(new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength));
-         XE(uE.width, uE.height, !!mE.useMipMaps, !1, (() => {
-           const EE = mE.LJ();
-           mE.type = 1, mE.format = 6, mE._gammaSpace = !1, EE._uploadDataToTextureDirectly(mE, uE.data)
-         }))
-       }
-     }
+         }), [Hm]);
+         (0, Qk.useEffect)((() => {
+           const kk = zk.current;
+           kk && Sk === kk.docId && (setTimeout((() => {
+             Jm(kk.subsection)
+           }), 0), zk.current = null)
+         })), (0, Qk.useEffect)((() => {
+           if (!ak.current) return;
+           ak.current.querySelectorAll("a.DocsAnchor").forEach((kk => {
+             kk.addEventListener("click", (mk => {
+               mk.preventDefault(), Mm(kk.dataset.id)
+             }))
+           }))
+         }), [Sk, Mm]);
+         const nm = Object.values(Pk).find((kk => (null === kk || void 0 === kk ? void 0 : kk.pageStep) === Ak));
+         return (0, ek.jsx)(Ck.e, {
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/365.js#L4)

```diff
-   54445: (EE, mE, XE) => {
+   54927: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/365.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/365.js#L6)

```diff
-       _BasisTextureLoader: () => oE
+       handleLobbyPromoMessage: () => Zk
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/365.js#L8-L12) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/365.js#L8-L11)

```diff
-     var uE, OE = XE(43166),
-       pE = XE(42898),
-       lE = XE(54449),
-       UE = XE(42868);
+     var Qk = Gk(1698),
+       hk = Gk(42502),
+       ck = Gk(2579),
+       xk = Gk(1655);
+     const Hk = 6e5;
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13-L23` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/365.js#L14-L21) · [Before (L13-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/365.js#L13-L23)

```diff
-     function DE() {
-       const EE = 0,
-         mE = 1,
-         XE = 2,
-         uE = 3,
-         OE = 6,
-         pE = 8,
-         lE = 9,
-         UE = 10,
-         DE = 14;
-       let qE = null;
+     function Jk(kk) {
+       null !== (0, hk.l)(kk) && (0, xk.x)(Qk.H, {
+         maxAgeMs: Hk
+       }).catch((() => null)).then((kk => {
+         null !== kk && ck.gameBridge.send("setLobbyPromoShown", kk)
+       }))
+     }
+     let dk = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L25-L181` → after: `L23-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L23-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/365.js#L23-L40) · [Before (L25-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/365.js#L25-L181)

```diff
-       function CE(EE, mE, XE, uE, OE) {
-         const pE = EE.getImageTranscodedSizeInBytes(mE, XE, uE);
-         let lE = new Uint8Array(pE);
-         if (!EE.transcodeImage(lE, mE, XE, uE, 1, 0)) return null;
-         if (OE) {
-           lE = function(EE, mE, XE, uE) {
-             const OE = new Uint16Array(4),
-               pE = new Uint16Array(XE * uE),
-               lE = XE / 4,
-               UE = uE / 4;
-             for (let DE = 0; DE < UE; DE++)
-               for (let uE = 0; uE < lE; uE++) {
-                 const UE = mE + 8 * (DE * lE + uE);
-                 OE[0] = EE[UE] | EE[UE + 1] << 8, OE[1] = EE[UE + 2] | EE[UE + 3] << 8, OE[2] = (2 * (31 & OE[0]) + 1 * (31 & OE[1])) / 3 | (2 * (2016 & OE[0]) + 1 * (2016 & OE[1])) / 3 & 2016 | (2 * (63488 & OE[0]) + 1 * (63488 & OE[1])) / 3 & 63488, OE[3] = (2 * (31 & OE[1]) +  … [truncated]
-                 for (let mE = 0; mE < 4; mE++) {
-                   const lE = EE[UE + 4 + mE];
- ... (141 more removed lines; see GitHub link above)
+     function Zk(kk, mk) {
+       kk === hk.e ? Jk(mk) : kk === hk.i ? function(kk) {
+         const mk = (0, hk.l)(kk);
+         null !== mk && (dk = !0, Gk.e(262).then((() => Gk(66103))).then((kk => {
+           let {
+             openLobbyPromoPopup: Gk
+           } = kk;
+           Gk(mk.pack)
+         })).catch((kk => {
+           console.error("Lobby promo popup failed to load", kk)
+         })))
+       }(mk) : kk === hk.c && dk && Gk.e(262).then((() => Gk(66103))).then((kk => {
+         let {
+           closeLobbyPromoPopup: mk
+         } = kk;
+         mk()
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   54449: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => JE
+   54936: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       openSeasonPassRewardsCreditedPopup: () => xk
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L45` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/366.js#L8-L10) · [Before (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/366.js#L8-L45)

```diff
-     var uE = XE(43073),
-       OE = XE(43078),
-       pE = XE(42877),
-       lE = XE(43025),
-       UE = XE(43068),
-       DE = XE(43063),
-       qE = XE(42929),
-       CE = XE(42941),
-       IE = XE(43183),
-       cE = XE(43258),
-       LE = XE(43134);
- 
-     function ME(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const uE = mE.width,
-         OE = mE.height;
- ... (22 more removed lines; see GitHub link above)
+     var Qk = Gk(1757),
+       hk = Gk(1762),
+       ck = Gk(1322);
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L48-L53` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/366.js#L13-L36) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/366.js#L48-L53)

```diff
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const uE = EE.getInternalTexture();
-       if (!uE) return null;
-       const OE = EE._readPixelsSync(mE, XE);
-       return OE ? ME(OE, EE.getSize(), uE.invertY) : null
+       Qk.NotificationProvider.showCustomPopup({
+         body: mk => (0, ck.jsx)(hk.k, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: mk
+           },
+           children: (0, ck.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: kk.map((kk => {
+               let {
+                 name: mk,
+                 amount: Gk
+               } = kk;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/367.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/367.js#L4-L6)

```diff
-   54470: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       _HDRTextureLoader: () => CE
+   54960: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       ensureLocalBloxdTypes: () => gk
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L8-L29` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/367.js#L8-L42) · [Before (L8-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/367.js#L8-L29)

```diff
-     var uE = XE(43025);
-     class OE {
-       static ConvertPanoramaToCubemap(EE, mE, XE, uE) {
-         let OE, pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!EE) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (EE.length != mE * XE * 3) {
-           if (EE.length != mE * XE * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           OE = 4
-         } else OE = 3;
-         return {
-           front: this.CreateCubemapTexture(uE, this.FACE_FRONT, EE, mE, XE, pE, lE, OE),
-           back: this.CreateCubemapTexture(uE, this.FACE_BACK, EE, mE, XE, pE, lE, OE),
-           left: this.CreateCubemapTexture(uE, this.FACE_LEFT, EE, mE, XE, pE, lE, OE),
-           right: this.CreateCubemapTexture(uE, this.FACE_RIGHT, EE, mE, XE, pE, lE, OE),
-           up: this.CreateCubemapTexture(uE, this.FACE_UP, EE, mE, XE, pE, lE, OE),
- ... (6 more removed lines; see GitHub link above)
+     var Qk = Gk(7756),
+       hk = Gk(54641),
+       ck = Gk(54639),
+       xk = Gk(42524),
+       Hk = Gk(42535),
+       Jk = Gk(42550);
+     const dk = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function Zk(kk) {
+       return kk.replace(/^\//, "")
+     }
+ 
+     function jk(kk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L31-L54` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L44-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/367.js#L44-L59) · [Before (L31-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/367.js#L31-L54)

```diff
-       static CreateCubemapTexture(EE, mE, XE, uE, OE, pE, lE, UE) {
-         const DE = new ArrayBuffer(EE * EE * 4 * 3),
-           qE = new Float32Array(DE),
-           CE = pE ? Math.max(1, Math.round(uE / 4 / EE)) : 1,
-           IE = 1 / CE,
-           cE = IE * IE,
-           LE = mE[1].subtract(mE[0]).scale(IE / EE),
-           ME = mE[3].subtract(mE[2]).scale(IE / EE),
-           eE = 1 / EE;
-         let AE = 0;
-         for (let PE = 0; PE < EE; PE++)
-           for (let pE = 0; pE < CE; pE++) {
-             let pE = mE[0],
-               DE = mE[2];
-             for (let mE = 0; mE < EE; mE++)
-               for (let IE = 0; IE < CE; IE++) {
- ... (8 more removed lines; see GitHub link above)
+       return Gk
+     }
+     async function Xk(kk, mk, Gk) {
+       const Qk = jk(mk),
+         hk = await (0, Jk.g)(kk, Qk);
+       if (!hk) return;
+       const ck = new Set([Mk(mk), "package.json"]);
+       if (Gk)
+         for (const Jk of Object.keys(mk.files)) ck.add(Jk);
+       const xk = await ek(hk),
+         Hk = new Set;
+       for (const jk of xk) {
+         if (ck.has(jk)) continue;
+         await (0, Jk.A)(kk, `${Qk}/${jk}`);
+         const mk = jk.split("/");
+         for (let kk = 1; kk < mk.length; kk++) Hk.add(mk.slice(0, kk).join("/"))
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L56-L73` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/367.js#L61-L66) · [Before (L56-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/367.js#L56-L73)

```diff
-       static CalcProjectionSpherical(EE, mE, XE, uE, OE, pE) {
-         let lE = Math.atan2(EE.z, EE.x);
-         const UE = Math.acos(EE.y);
-         for (; lE < -Math.PI;) lE += 2 * Math.PI;
-         for (; lE > Math.PI;) lE -= 2 * Math.PI;
-         let DE = lE / Math.PI;
-         const qE = UE / Math.PI;
-         DE = .5 * DE + .5;
-         let CE = Math.round(DE * XE);
-         CE < 0 ? CE = 0 : CE >= XE && (CE = XE - 1);
-         let IE = Math.round(qE * uE);
-         IE < 0 ? IE = 0 : IE >= uE && (IE = uE - 1);
-         const cE = pE ? uE - IE - 1 : IE;
-         return {
-           r: mE[cE * XE * OE + CE * OE + 0],
-           g: mE[cE * XE * OE + CE * OE + 1],
- ... (2 more removed lines; see GitHub link above)
+       const dk = [...Hk].sort(((kk, mk) => mk.split("/").length - kk.split("/").length));
+       for (const jk of dk) try {
+         await (0, Jk.A)(kk, `${Qk}/${jk}`)
+       } catch (Zk) {
+         if (Zk instanceof DOMException && "InvalidModificationError" === Zk.name) continue;
+         throw Zk
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L77-L80` → after: `L70-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L70-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/367.js#L70-L94) · [Before (L77-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/367.js#L77-L80)

```diff
-     function pE(EE, mE, XE, uE, OE, pE) {
-       OE > 0 ? (OE = function(EE, mE) {
-         return mE > 1023 ? EE * Math.pow(2, 1023) * Math.pow(2, mE - 1023) : mE < -1074 ? EE * Math.pow(2, -1074) * Math.pow(2, mE + 1074) : EE * Math.pow(2, mE)
-       }(1, OE - 136), EE[pE + 0] = mE * OE, EE[pE + 1] = XE * OE, EE[pE + 2] = uE * OE) : (EE[pE + 0] = 0, EE[pE + 1] = 0, EE[pE + 2] = 0)
+     function Uk(kk) {
+       const mk = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Qk of Object.values(xk.f)) mk[Qk.specifier] = [`.${Qk.typesVfsPath}`];
+       const Gk = [];
+       for (const Qk of kk)
+         for (const kk of Object.keys(Qk.files)) Gk.push(Zk((0, Hk.r)(Qk.name, kk)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L82-L171` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/367.js#L96-L107) · [Before (L82-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/367.js#L82-L171)

```diff
- 
-     function lE(EE, mE) {
-       let XE, uE = "";
-       for (let OE = mE; OE < EE.length - mE && (XE = String.fromCharCode(EE[OE]), "\n" != XE); OE++) uE += XE;
-       return uE
-     }
- 
-     function UE(EE) {
-       let mE = lE(EE, 0);
-       if ("#" != mE[0] || "?" != mE[1]) throw "Bad HDR Format.";
-       let XE = !1,
-         uE = !1,
-         OE = 0;
-       do {
-         OE += mE.length + 1, mE = lE(EE, OE), "FORMAT=32-bit_rle_rgbe" == mE ? uE = !0 : 0 == mE.length && (XE = !0)
-       } while (!XE);
- ... (74 more removed lines; see GitHub link above)
+     async function gk(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const Gk = new Set(mk.map((kk => kk.name))),
+         Mk = Object.values(xk.f).flatMap((mk => {
+           const Qk = Zk(mk.typesVfsPath),
+             hk = `${jk(mk)}/package.json`;
+           return [...Gk.has(mk.name) ? Object.entries(mk.files).map((Gk => {
+             let [Qk, hk] = Gk;
+             return (0, Jk.I)(kk, Zk((0, Hk.r)(mk.name, Qk)), hk)
+           })) : [], (0, Jk.I)(kk, Qk, mk.types), (0, Jk.I)(kk, hk, nk(mk))]
+         }));
+       await Promise.all([(0, Jk.I)(kk, "node_modules/@bloxd/index.d.ts", Qk.default), (0, Jk.I)(kk, "node_modules/@bloxd/globals.d.ts", ck.d), (0, Jk.I)(kk, "node_modules/@bloxd/lib.d.ts", hk.d), (0, Jk.I)(kk, "node_modules/@bloxd/package.json", dk), (0, Jk.I)(kk, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L4-L6)

```diff
-   54475: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       _KTXTextureLoader: () => eE
+   54987: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => dk
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L8-L12) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L8)

```diff
-     var uE = XE(42898);
+     var Qk = Gk(43497),
+       hk = Gk(43515),
+       ck = Gk(43493),
+       xk = Gk(43506),
+       Hk = Gk(43579);
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L10-L46` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L14-L15) · [Before (L10-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L10-L46)

```diff
-       constructor(EE, mE) {
-         if (this.data = EE, this.isInvalid = !1, !OE.IsValid(EE)) return this.isInvalid = !0, void uE.d.Error("texture missing KTX identifier");
-         const XE = Uint32Array.BYTES_PER_ELEMENT,
-           pE = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * XE),
-           lE = 67305985 === pE.getUint32(0, !0);
-         return this.glType = pE.getUint32(1 * XE, lE), this.glTypeSize = pE.getUint32(2 * XE, lE), this.glFormat = pE.getUint32(3 * XE, lE), this.glInternalFormat = pE.getUint32(4 * XE, lE), this.glBaseInternalFormat = pE.getUint32(5 * XE, lE), this.pixelWidth = pE.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(EE, mE) {
-         switch (this.loadType) {
-           case OE.COMPRESSED_2D:
-             this._upload2DCompressedLevels(EE, mE);
-           case OE.TEX_2D:
-           case OE.COMPRESSED_3D:
-           case OE.TEX_3D:
-         }
-       }
- ... (21 more removed lines; see GitHub link above)
+       constructor(kk, mk, Gk, Qk) {
+         this.name = kk, this.worldAxisForNormal = mk, this.worldAxisForFileX = Gk, this.worldAxisForFileY = Qk
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L51-L75` → after: `L19-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L19-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L19-L59) · [Before (L51-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L51-L75)

```diff
-       constructor(EE) {
-         this._pendingActions = new Array, this._workerInfos = EE.map((EE => ({
-           workerPromise: Promise.resolve(EE),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const EE of this._workerInfos) EE.workerPromise.then((EE => {
-           EE.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(EE) {
-         this._executeOnIdleWorker(EE) || this._pendingActions.push(EE)
-       }
-       _executeOnIdleWorker(EE) {
- ... (9 more removed lines; see GitHub link above)
+       static _NearestPow2Floor(kk) {
+         return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(kk) {
+         if (!kk.isCube) return null;
+         kk.xGk()?.rU().flushFramebuffer();
+         const mk = kk.getSize().width,
+           Gk = kk._sphericalPolynomialTargetSize,
+           Qk = Gk > 0 ? this._NearestPow2Floor(Gk) : 0,
+           hk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
+           ck = Qk > 0 && Qk < mk && hk,
+           xk = ck ? Math.max(0, Math.round(Math.log2(mk / Qk))) : 0,
+           Hk = ck ? Math.max(1, Math.floor(mk / Math.pow(2, xk))) : mk,
+           Jk = kk.readPixels(0, xk, void 0, !1),
+           dk = kk.readPixels(1, xk, void 0, !1);
+         let Zk, jk;
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L80-L116` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L145-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L145-L156) · [Before (L80-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L80-L116)

```diff
-     class lE extends pE {
-       constructor(EE, mE) {
-         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lE.DefaultOptions;
-         super([]), this._maxWorkers = EE, this._createWorkerAsync = mE, this._options = XE
-       }
-       push(EE) {
-         if (!this._executeOnIdleWorker(EE))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const mE = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(mE), this._execute(mE, EE)
-           } else this._pendingActions.push(EE)
-       }
-       _execute(EE, mE) {
- ... (21 more removed lines; see GitHub link above)
+     dk._FileFaces = [new Jk("right", new Qk.m(1, 0, 0), new Qk.m(0, 0, -1), new Qk.m(0, -1, 0)), new Jk("left", new Qk.m(-1, 0, 0), new Qk.m(0, 0, 1), new Qk.m(0, -1, 0)), new Jk("up", new Qk.m(0, 1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, 1)), new Jk("down", new Qk.m(0, -1, 0), ne … [truncated]
+   },
+   54983: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       DDSTools: () => ek
+     });
+     var Qk = Gk(43515),
+       hk = Gk(43376),
+       ck = Gk(54987),
+       xk = Gk(43612);
+     const Hk = 131072,
+       Jk = 131072;
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L119-L164` → after: `L159-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L159-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L159-L164) · [Before (L119-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L119-L164)

```diff
-       let mE;
-       "undefined" === typeof EE && "undefined" !== typeof KTX2DECODER && (EE = KTX2DECODER), onmessage = XE => {
-         if (XE.data) switch (XE.data.action) {
-           case "init": {
-             const uE = XE.data.urls;
-             uE && (uE.jsDecoderModule && "undefined" === typeof EE && (importScripts(uE.jsDecoderModule), EE = KTX2DECODER), IE(uE)), XE.data.wasmBinaries && IE(void 0, {
-               ...XE.data.wasmBinaries,
-               jsDecoderModule: EE
-             }), mE = new EE.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             EE.KTX2Decoder.DefaultDecoderOptions = XE.data.options;
-             break;
- ... (30 more removed lines; see GitHub link above)
+       return kk.charCodeAt(0) + (kk.charCodeAt(1) << 8) + (kk.charCodeAt(2) << 16) + (kk.charCodeAt(3) << 24)
+     }
+     const Zk = dk("DXT1"),
+       jk = dk("DXT3"),
+       Mk = dk("DXT5"),
+       nk = dk("DX10");
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L166-L284` → after: `L166-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L166-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L166-L357) · [Before (L166-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L166-L284)

```diff
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(EE) {
-         if (LE._WorkerPoolPromise || LE._DecoderModulePromise) return;
-         const mE = {
-           wasmBaseUrl: CE.g.ScriptBaseUrl,
-           jsDecoderModule: CE.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: CE.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: CE.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
- ... (103 more removed lines; see GitHub link above)
+       static GetDDSInfo(kk) {
+         const mk = new Int32Array(kk.buffer, kk.byteOffset, 31),
+           Gk = new Int32Array(kk.buffer, kk.byteOffset, 35);
+         let Qk = 1;
+         mk[2] & Hk && (Qk = Math.max(1, mk[7]));
+         const hk = mk[21],
+           ck = hk === nk ? Gk[32] : 0;
+         let xk = 0;
+         switch (hk) {
+           case 113:
+             xk = 2;
+             break;
+           case 116:
+             xk = 1;
+             break;
+           case nk:
+ ... (176 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L286-L301` → after: `L359-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L359-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L359-L426) · [Before (L286-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L286-L301)

```diff
-             mE.format = EE.transcodedFormat, uE = !1
-         }
-         if (mE._gammaSpace = EE.isInGammaSpace, mE.generateMipMaps = EE.mipmaps.length > 1, mE.width = EE.mipmaps[0].width, mE.height = EE.mipmaps[0].height, EE.errors) throw new Error("KTX2 container - could not transcode the data. " + EE.errors);
-         for (let OE = 0; OE < EE.mipmaps.length; ++OE) {
-           const XE = EE.mipmaps[OE];
-           if (!XE || !XE.data) throw new Error("KTX2 container - could not transcode one of the image");
-           uE ? (mE.width = XE.width, mE.height = XE.height, this._engine._uploadDataToTextureDirectly(mE, XE.data, 0, OE, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(mE, EE.transcodedFormat, XE.width, XE.height, XE.data, 0, OE)
-         }
-         mE._extension = ".ktx2", mE.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(EE) {
-         if (EE.byteLength >= 12) {
-           const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
-           if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 50 === mE[5] && 48 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
-         }
-         return !1
+             return void hk.c.Error(["Unsupported FourCC code:", (ak = qk, String.fromCharCode(255 & ak, ak >> 8 & 255, ak >> 16 & 255, ak >> 24 & 255))])
+         }
+         var ak;
+         const wk = ek._ExtractLongWordOrder(pk[23]),
+           Ek = ek._ExtractLongWordOrder(pk[24]),
+           Yk = ek._ExtractLongWordOrder(pk[25]),
+           Ok = ek._ExtractLongWordOrder(pk[26]);
+         Dk && (vk = kk._getRGBABufferInternalSizedFormat(Qk.textureType)), ik = 1, pk[2] & Hk && !1 !== xk && (ik = Math.max(1, pk[7]));
+         const Kk = Xk || 0,
+           bk = kk.getCaps();
+         for (let hk = Kk; hk < Jk; hk++) {
+           for (Ck = pk[4], Rk = pk[3], Ik = 0; Ik < ik; ++Ik) {
+             if (-1 === dk || dk === Ik) {
+               const ck = -1 === dk ? Ik : 0;
+               if (!Qk.isCompressed && Qk.isFourCC) {
+                 mk.format = 5, Tk = Ck * Rk * 4;
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L304-L452` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/368.js#L429) · [Before (L304-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/368.js#L304-L452)

```diff
- 
-     function ME(EE) {
-       switch (EE) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (133 more removed lines; see GitHub link above)
+     ek.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L2)

```diff
- export const ids = [369];
+ export const ids = [368, 369];
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L4)

```diff
-   54477: (EE, mE, XE) => {
+   54996: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L6)

```diff
-       _TGATextureLoader: () => UE
+       _DDSTextureLoader: () => ck
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L8-L195) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L8)

```diff
-     var uE = XE(42898);
+     var Qk = Gk(43493),
+       hk = Gk(54983);
+     class ck {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(kk, mk, Gk, ck) {
+         const xk = mk.rU();
+         let Hk, Jk = !1,
+           dk = 1e3;
+         if (Array.isArray(kk))
+           for (let Qk = 0; Qk < kk.length; Qk++) {
+             const Gk = kk[Qk];
+             Hk = hk.DDSTools.GetDDSInfo(Gk), mk.width = Hk.width, mk.height = Hk.height, Jk = (Hk.isRGB || Hk.isLuminance || Hk.mipmapCount > 1) && mk.generateMipMaps, xk._unpackFlipY(Hk.isCompressed), hk.DDSTools.UploadDDSLevels(xk, mk, Gk, Hk, Jk, 6, -1, Qk), Hk.isFourCC || 1 ! … [truncated]
+           } else {
+             const ck = kk;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L11-L24` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L198) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L11-L24)

```diff
-       let mE = 0;
-       return {
-         id_length: EE[mE++],
-         colormap_type: EE[mE++],
-         image_type: EE[mE++],
-         colormap_index: EE[mE++] | EE[mE++] << 8,
-         colormap_length: EE[mE++] | EE[mE++] << 8,
-         colormap_size: EE[mE++],
-         origin: [EE[mE++] | EE[mE++] << 8, EE[mE++] | EE[mE++] << 8],
-         width: EE[mE++] | EE[mE++] << 8,
-         height: EE[mE++] | EE[mE++] << 8,
-         pixel_size: EE[mE++],
-         flags: EE[17]
-       }
+       return kk.charCodeAt(0) + (kk.charCodeAt(1) << 8) + (kk.charCodeAt(2) << 16) + (kk.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L26-L85` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L200-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L200-L466) · [Before (L26-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L26-L85)

```diff
- 
-     function pE(EE, mE) {
-       if (mE.length < 19) return void uE.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let XE = 18;
-       const pE = OE(mE);
-       if (pE.id_length + XE > mE.length) return void uE.d.Error("Unable to load TGA file - Not enough data");
-       XE += pE.id_length;
-       let UE, DE = !1,
-         qE = !1,
-         CE = !1;
-       switch (pE.image_type) {
-         case 9:
-           DE = !0;
-         case 1:
-           qE = !0;
-           break;
- ... (44 more removed lines; see GitHub link above)
+     const Zk = dk("DXT1"),
+       jk = dk("DXT3"),
+       Mk = dk("DXT5"),
+       nk = dk("DX10");
+     class ek {
+       static GetDDSInfo(kk) {
+         const mk = new Int32Array(kk.buffer, kk.byteOffset, 31),
+           Gk = new Int32Array(kk.buffer, kk.byteOffset, 35);
+         let Qk = 1;
+         mk[2] & Hk && (Qk = Math.max(1, mk[7]));
+         const hk = mk[21],
+           ck = hk === nk ? Gk[32] : 0;
+         let xk = 0;
+         switch (hk) {
+           case 113:
+             xk = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L87-L172` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/369.js#L468) · [Before (L87-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/369.js#L87-L172)

```diff
-     const lE = {
-       GetTGAHeader: OE,
-       UploadContent: pE,
-       _getImageData8bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         const qE = XE,
-           CE = mE,
-           IE = EE.width,
-           cE = EE.height;
-         let LE, ME, eE, AE = 0;
-         const PE = new Uint8Array(IE * cE * 4);
-         for (eE = uE; eE !== pE; eE += OE)
-           for (ME = lE; ME !== DE; ME += UE, AE++) LE = qE[AE], PE[4 * (ME + IE * eE) + 3] = 255, PE[4 * (ME + IE * eE) + 2] = CE[3 * LE + 0], PE[4 * (ME + IE * eE) + 1] = CE[3 * LE + 1], PE[4 * (ME + IE * eE) + 0] = CE[3 * LE + 2];
-         return PE
-       },
-       _getImageData16bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         const qE = XE,
- ... (70 more removed lines; see GitHub link above)
+     ek.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L4)

```diff
-   54479: (EE, mE, XE) => {
+   55008: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L6-L7)

```diff
-       ReadExrDataAsync: () => Im,
-       _ExrTextureLoader: () => Cm
+       _ENVTextureLoader: () => km
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L9-L99` → after: `L8-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L8-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L8-L142) · [Before (L9-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L9-L99)

```diff
-     var uE = XE(42898),
-       OE = XE(43048),
-       pE = XE(43145);
-     const lE = 4,
-       UE = 4,
-       DE = 1,
-       qE = 2,
-       CE = 8,
-       IE = 65536,
-       cE = IE >> 3,
-       LE = 14,
-       ME = 65537,
-       eE = 1 << LE,
-       AE = eE - 1,
-       PE = 59,
-       oE = 63,
- ... (75 more removed lines; see GitHub link above)
+     var Qk = Gk(43460),
+       hk = Gk(43497),
+       ck = Gk(43515),
+       xk = Gk(43493),
+       Hk = Gk(43342),
+       Jk = Gk(43529),
+       dk = (Gk(43621), Gk(43536)),
+       Zk = Gk(43642),
+       jk = Gk(43349),
+       Mk = Gk(43369),
+       nk = Gk(43545),
+       ek = Gk(43569),
+       Xk = Gk(43524),
+       Uk = Gk(43418),
+       gk = Gk(55014);
+     let lk = (() => {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L101-L105` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L144-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L144-L160) · [Before (L101-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L101-L105)

```diff
-                 pixelType: uE,
-                 pLinear: pE,
-                 xSampling: lE,
-                 ySampling: UE
-               })
+                 useShaderStore: !0,
+                 useAsPostProcess: !0,
+                 fragmentShader: Gk,
+                 engine: Mk || Hk?.xGk().rU(),
+                 uniforms: Qk,
+                 samplers: ck,
+                 uniformBuffers: Ik,
+                 defines: ek,
+                 vertexUrl: Uk,
+                 indexParameters: lk,
+                 blockCompilation: !0,
+                 shaderLanguage: Rk,
+                 extraInitializations: void 0
+               }), this.name = mk, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Hk ? (this.HGk = Hk, this._scene = Hk.xGk(), Hk.attachPostProcess(this), this._engine = this._scene.rU(), this._scene.addPostProcess(this), this.uniqueId = th … [truncated]
+               this._webGPUReady = 1 === this._shaderLanguage;
+               const mk = [];
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L107-L119` → after: `L162-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L162-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L162-L260) · [Before (L107-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L107-L119)

```diff
-             return mE.value += 1, OE
-           }(EE, mE, uE);
-         case "chromaticities":
-           return function(EE, mE) {
-             return {
-               redX: iE(EE, mE),
-               redY: iE(EE, mE),
-               greenX: iE(EE, mE),
-               greenY: iE(EE, mE),
-               blueX: iE(EE, mE),
-               blueY: iE(EE, mE),
-               whiteX: iE(EE, mE),
-               whiteY: iE(EE, mE)
+           }
+           _gatherImports() {
+             let kk = arguments.length > 1 ? arguments[1] : void 0;
+             arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? kk.push(Promise.all([Gk.e(393).then((() => Gk(66286)))])) : kk.push(Promise.all([Gk.e(394).then((() => Gk(66292)))]))
+           }
+           getClassName() {
+             return "PostProcess"
+           }
+           rU() {
+             return this._engine
+           }
+           getEffect() {
+             return this._effectWrapper.drawWrapper.effect
+           }
+           shareOutputWith(kk) {
+             return this._disposeTextures(), this._shareOutputWithPostProcess = kk, this
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L121-L132` → after: `L262-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L262-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L262-L283) · [Before (L121-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L121-L132)

```diff
-           }(EE, mE);
-         case "compression":
-           return function(EE, mE) {
-             return jE(EE, mE)
-           }(EE, mE);
-         case "box2i":
-           return function(EE, mE) {
-             return {
-               xMin: HE(EE, mE),
-               yMin: HE(EE, mE),
-               xMax: HE(EE, mE),
-               yMax: HE(EE, mE)
+             return kk
+           }
+           activate(kk) {
+             let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               Gk = arguments.length > 2 ? arguments[2] : void 0;
+             const hk = null === kk || void 0 !== kk.cameraRigMode ? kk || this.HGk : null,
+               ck = hk?.xGk() ?? kk,
+               xk = ck.rU(),
+               Hk = xk.getCaps().maxTextureSize,
+               Jk = (mk ? mk.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               dk = (mk ? mk.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let Zk = this._options.width || Jk,
+               jk = this._options.height || dk;
+             const Mk = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let nk = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L134-L165` → after: `L285-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L285-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L285-L553) · [Before (L134-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L134-L165)

```diff
-           }(EE, mE);
-         case "lineOrder":
-           return function(EE, mE) {
-             const XE = jE(EE, mE);
-             return yE[XE]
-           }(EE, mE);
-         case "float":
-           return iE(EE, mE);
-         case "v2f":
-           return function(EE, mE) {
-             return [iE(EE, mE), iE(EE, mE)]
-           }(EE, mE);
-         case "v3f":
-           return function(EE, mE) {
-             return [iE(EE, mE), iE(EE, mE), iE(EE, mE)]
-           }(EE, mE);
- ... (16 more removed lines; see GitHub link above)
+             return nk || (nk = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.dGk(Jk / Zk, dk / jk), this._engine.bindFramebuffer(nk, 0, Jk, dk, this.forceFullscreenViewport)) : (this._scaleRatio.dGk(1, 1), this._engine.bindFramebuffer(nk, 0, void 0, void 0,  … [truncated]
+           }
+           get isSupported() {
+             return this._effectWrapper.drawWrapper.effect.isSupported
+           }
+           get aspectRatio() {
+             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
+           }
+           isReady() {
+             return this._effectWrapper.isReady()
+           }
+           apply() {
+             if (!this._effectWrapper.isReady()) return null;
+             let kk;
+             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.rU().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
+           }
+ ... (253 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L167-L171` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L555-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L555-L565) · [Before (L167-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L167-L171)

```diff
-     function fE(EE) {
-       for (let mE = 1; mE < EE.length; mE++) {
-         const XE = EE[mE - 1] + EE[mE] - 128;
-         EE[mE] = XE
-       }
+     function qk() {
+       pk || (pk = !0, Uk.c.prototype.setTextureFromPostProcess = function(kk, mk, Gk) {
+         let Qk = null;
+         mk && (mk._forcedOutputTexture ? Qk = mk._forcedOutputTexture : mk._textures.data[mk._currentRenderTextureInd] && (Qk = mk._textures.data[mk._currentRenderTextureInd])), this._bindTexture(kk, Qk?.texture ?? null, Gk)
+       }, Uk.c.prototype.setTextureFromPostProcessOutput = function(kk, mk, Gk) {
+         this._bindTexture(kk, mk?._outputTexture?.texture ?? null, Gk)
+       }, Mk.c.prototype.setTextureFromPostProcess = function(kk, mk) {
+         this._engine.setTextureFromPostProcess(this._samplers[kk], mk, kk)
+       }, Mk.c.prototype.setTextureFromPostProcessOutput = function(kk, mk) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[kk], mk, kk)
+       }, (0, Xk.g)("BABYLON.PostProcess", lk))
```

#### 9. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L173-L207` → after: `L567-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L567-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L567-L577) · [Before (L173-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L173-L207)

```diff
- 
-     function KE(EE, mE) {
-       let XE = 0,
-         uE = Math.floor((EE.length + 1) / 2),
-         OE = 0;
-       const pE = EE.length - 1;
-       for (; !(OE > pE) && (mE[OE++] = EE[XE++], !(OE > pE));) mE[OE++] = EE[uE++]
-     }! function(EE) {
-       EE[EE.NO_COMPRESSION = 0] = "NO_COMPRESSION", EE[EE.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", EE[EE.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", EE[EE.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", EE[EE.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", EE[EE.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(TE || (TE = {})),
-     function(EE) {
-       EE[EE.INCREASING_Y = 0] = "INCREASING_Y", EE[EE.DECREASING_Y = 1] = "DECREASING_Y"
-     }(yE || (yE = {}));
-     const gE = 20000630;
- 
-     function WE(EE, mE) {
- ... (19 more removed lines; see GitHub link above)
+     var Ck = Gk(43376),
+       Rk = Gk(55e3),
+       Pk = Gk(43666),
+       Lk = Gk(43651),
+       ik = Gk(43678),
+       Ik = Gk(43511),
+       Tk = Gk(43411),
+       vk = Gk(43706);
+     class Sk {
+       get renderList() {
+         return this._renderList
```

#### 10. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L209-L213` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L579-L580) · [Before (L209-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L209-L213)

```diff
-       if (0 != (-5 & OE)) throw new Error("Unsupported file format");
-       return {
-         version: XE,
-         spec: pE,
-         ...lE
+       set renderList(kk) {
+         this._renderList !== kk && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), kk && (this._unObserveRenderList = (0, Ik.h)(kk, this._renderListHasChanged)), this._renderList = kk)
```

#### 11. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L215-L224` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L582-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L582-L583) · [Before (L215-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L215-L224)

```diff
-     }
-     const xE = 32768,
-       NE = 65535;
- 
-     function FE(EE, mE, XE, uE, OE) {
-       for (; XE < EE;) mE = mE << 8 | QE(uE, OE), XE += 8;
-       return {
-         l: mE >> (XE -= EE) & (1 << EE) - 1,
-         c: mE,
-         lc: XE
+       get disableImageProcessing() {
+         return this._disableImageProcessing
```

#### 12. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L226-L231` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L585-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L585-L586) · [Before (L226-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L226-L231)

```diff
-     }
- 
-     function wE(EE, mE, XE, uE) {
-       return {
-         c: EE = EE << 8 | QE(XE, uE),
-         lc: mE += 8
+       set disableImageProcessing(kk) {
+         kk !== this._disableImageProcessing && (this._disableImageProcessing = kk, this._scene.markAllMaterialsAsDirty(64))
```

#### 13. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L233-L251` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L588-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L588-L589) · [Before (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L233-L251)

```diff
-     }
- 
-     function GE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-       if (EE == mE) {
-         if (uE < 8) {
-           const EE = wE(XE, uE, OE, pE);
-           XE = EE.c, uE = EE.lc
-         }
-         let EE = XE >> (uE -= 8);
-         if (EE = new Uint8Array([EE])[0], UE.value + EE > DE) return null;
-         const mE = lE[UE.value - 1];
-         for (; EE-- > 0;) lE[UE.value++] = mE
-       } else {
-         if (!(UE.value < DE)) return null;
-         lE[UE.value++] = EE
-       }
- ... (3 more removed lines; see GitHub link above)
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 14. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L253-L283` → after: `L591-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L591-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L591-L605) · [Before (L253-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L253-L283)

```diff
-     }
-     const vE = new Array(59);
- 
-     function nE(EE, mE, XE, uE, OE, pE) {
-       const lE = mE;
-       let UE = 0,
-         DE = 0;
-       for (; uE <= OE; uE++) {
-         if (lE.value - mE.value > XE) return;
-         let qE = FE(6, UE, DE, EE, lE);
-         const CE = qE.l;
-         if (UE = qE.c, DE = qE.lc, pE[uE] = CE, CE == oE) {
-           if (lE.value - mE.value > XE) throw new Error("Error in HufUnpackEncTable");
-           qE = FE(8, UE, DE, EE, lE);
-           let CE = qE.l + JE;
-           if (UE = qE.c, DE = qE.lc, uE + CE > OE + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       set disableDepthPrePass(kk) {
+         this._disableDepthPrePass = kk, this._renderingManager.disableDepthPrePass = kk
+       }
+       get name() {
+         return this._name
+       }
+       set name(kk) {
+         if (this._name !== kk) {
+           if (this._name = kk, this._sceneUBOs)
+             for (let kk = 0; kk < this._sceneUBOs.length; ++kk) this._sceneUBOs[kk].name = `Scene ubo #${kk} for ${this.name}`;
+           if (this._scene)
+             for (let kk = 0; kk < this._renderPassIds.length; ++kk) {
+               const mk = this._renderPassIds[kk];
+               this._engine._renderPassNames[mk] = `${this._name}#${kk}`
+             }
```

#### 15. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L285-L287` → after: `L607-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L607-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L607-L706) · [Before (L285-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L285-L287)

```diff
-         for (let XE = 0; XE < ME; ++XE) {
-           const mE = EE[XE];
-           mE > 0 && (EE[XE] = mE | vE[mE]++ << 6)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(kk, mk) {
+         let Gk;
+         Gk = Array.isArray(kk) ? kk : [kk];
+         for (let Qk = 0; Qk < Gk.length; ++Qk)
+           for (let kk = 0; kk < this.options.numPasses; ++kk) {
+             let hk = Gk[Qk];
+ ... (84 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L289-L332` → after: `L708-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L708-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L708-L763) · [Before (L289-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L289-L332)

```diff
-       }(pE)
-     }
- 
-     function VE(EE) {
-       return 63 & EE
-     }
- 
-     function YE(EE) {
-       return EE >> 6
-     }
- 
-     function kE(EE, mE, XE, uE, OE, pE) {
-       const lE = XE.value,
-         UE = hE(mE, XE),
-         DE = hE(mE, XE);
-       XE.value += 4;
- ... (28 more removed lines; see GitHub link above)
+         if (this.renderListPredicate) {
+           this.renderList ? this.renderList.length = 0 : this.renderList = [];
+           const kk = this._scene.meshes;
+           for (let mk = 0; mk < kk.length; mk++) {
+             const Gk = kk[mk];
+             this.renderListPredicate(Gk) && this.renderList.push(Gk)
+           }
+         }
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(kk, mk) {
+         const Gk = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const kk = this._scene;
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L336-L360` → after: `L784-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L784-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L784-L838) · [Before (L336-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L336-L360)

```diff
-       }(CE, UE, DE, IE),
-       function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         let qE = 0,
-           CE = 0;
-         const IE = lE,
-           cE = Math.trunc(uE.value + (OE + 7) / 8);
-         for (; uE.value < cE;) {
-           let OE = wE(qE, CE, XE, uE);
-           for (qE = OE.c, CE = OE.lc; CE >= LE;) {
-             const lE = mE[qE >> CE - LE & AE];
-             if (lE.len) {
-               CE -= lE.len;
-               const EE = GE(lE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
-               EE && (qE = EE.c, CE = EE.lc)
-             } else {
-               if (!lE.p) throw new Error("hufDecode issues");
- ... (9 more removed lines; see GitHub link above)
+         return this._engine.currentRenderPassId = mk, Gk
+       }
+       _prepareRenderingManager() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Gk = this._scene;
+         let Qk, hk, ck = null;
+         const xk = this.renderList ? this.renderList : Gk.frameGraph ? Gk.meshes : Gk.getActiveMeshes().data,
+           Hk = this.renderList || Gk.frameGraph ? xk.length : Gk.getActiveMeshes().length;
+         if (this.getCustomRenderList && (ck = this.getCustomRenderList(kk, xk, Hk)), ck) Qk = ck.length, hk = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !mk && !this._engine.isWebGPU) return xk;
+           this._defaultRenderListPrepared = !0, ck = xk, Qk = Hk, hk = !this.renderList || this.forceLayerMaskCheck
+         }
+         const Jk = Gk.activeCamera,
+           dk = this.cameraForLOD ?? Jk,
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L367-L374` → after: `L845-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L845-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L845-L848) · [Before (L367-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L367-L374)

```diff
-         const ME = 8 - OE & 7;
-         for (qE >>= ME, CE -= ME; CE > 0;) {
-           const EE = mE[qE << LE - CE & AE];
-           if (!EE.len) throw new Error("HufDecode issues");
-           {
-             CE -= EE.len;
-             const mE = GE(EE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
-             mE && (qE = mE.c, CE = mE.lc)
+         if (this.enableBoundingBoxRendering && Zk && mk)
+           for (let jk = 0; jk < Zk.renderList.length; jk++) {
+             const kk = Zk.renderList.data[jk];
+             this._activeBoundingBoxes.push(kk)
```

#### 19. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L377-L379` → after: `L887-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L887-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L887-L896) · [Before (L377-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L377-L379)

```diff
-       }(CE, IE, EE, XE, qE, DE, pE, OE, {
-         value: 0
-       })
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const Gk of this._sceneUBOs) Gk.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === Sk.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Sk.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L381-L383` → after: `L898-L1358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L898-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L898-L1358) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L381-L383)

```diff
- 
-     function rE(EE) {
-       return 65535 & EE
+     Sk.REFRESHRATE_RENDER_ONCE = 0, Sk.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Sk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var uk = Gk(43401);
+     class Dk extends Rk.d {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(kk) {
+         this._objectRenderer.renderListPredicate = kk
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(kk) {
+         this._objectRenderer.renderList = kk
+       }
+       get particleSystemList() {
+ ... (445 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L387-L388` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1423-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1423-L1430) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L387-L388)

```diff
-       const mE = rE(EE);
-       return mE > 32767 ? mE - 65536 : mE
+       const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
+       let Gk = 0;
+       for (let xk = 0; xk < bk.length; xk++)
+         if (mk.getUint8(Gk++) !== bk[xk]) return Ck.c.Error("Not a babylon environment map"), null;
+       let Qk, hk = "";
+       for (; Qk = mk.getUint8(Gk++);) hk += String.fromCharCode(Qk);
+       let ck = JSON.parse(hk);
+       return ck = Bk(ck), ck.binaryDataPosition = Gk, ck.specular && (ck.specular.lodGenerationScale = ck.specular.lodGenerationScale || .8), ck
```

#### 22. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L391-L397` → after: `L1433-L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1433-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1433-L1438) · [Before (L391-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L391-L397)

```diff
-     function dE(EE, mE) {
-       const XE = ZE(EE),
-         uE = ZE(mE),
-         OE = XE + (1 & uE) + (uE >> 1);
-       return {
-         a: OE,
-         b: OE - uE
+     function Bk(kk) {
+       if (kk.version > 2) throw new Error(`Unsupported babylon environment map version "${kk.version}". Latest supported version is "2".`);
+       return 2 === kk.version ? kk : kk = {
+         ...kk,
+         version: 2,
+         imageType: Kk
```

#### 23. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L402-L407` → after: `L1443-L1452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1443-L1452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1443-L1452) · [Before (L402-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L402-L407)

```diff
-       const XE = rE(EE),
-         uE = rE(mE),
-         OE = XE - (uE >> 1) & NE;
-       return {
-         a: uE + OE - xE & NE,
-         b: OE
+       const Gk = (mk = Bk(mk)).specular;
+       let Qk = Math.log2(mk.width);
+       if (Qk = Math.round(Qk) + 1, Gk.mipmaps.length !== 6 * Qk) throw new Error(`Unsupported specular mipmaps number "${Gk.mipmaps.length}"`);
+       const hk = new Array(Qk);
+       for (let ck = 0; ck < Qk; ck++) {
+         hk[ck] = new Array(6);
+         for (let Qk = 0; Qk < 6; Qk++) {
+           const xk = Gk.mipmaps[6 * ck + Qk];
+           hk[ck][Qk] = new Uint8Array(kk.buffer, kk.byteOffset + mk.binaryDataPosition + xk.position, xk.length)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L411-L452` → after: `L1457-L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1457-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1457-L1465) · [Before (L411-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L411-L452)

```diff
-     function tE(EE, mE, XE, uE, OE, pE, lE) {
-       const UE = lE < 16384,
-         DE = XE > OE ? OE : XE;
-       let qE, CE, IE = 1;
-       for (; IE <= DE;) IE <<= 1;
-       for (IE >>= 1, qE = IE, IE >>= 1; IE >= 1;) {
-         CE = 0;
-         const lE = CE + pE * (OE - qE),
-           DE = pE * IE,
-           cE = pE * qE,
-           LE = uE * IE,
-           ME = uE * qE;
-         let eE, AE, PE, oE;
-         for (; CE <= lE; CE += cE) {
-           let OE = CE;
-           const pE = CE + uE * (XE - qE);
- ... (26 more removed lines; see GitHub link above)
+     function Wk(kk, mk) {
+       mk = Bk(mk);
+       const Gk = new Array(6),
+         Qk = mk.irradiance?.irradianceTexture;
+       if (Qk) {
+         if (6 !== Qk.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Qk.faces.length}"`);
+         for (let hk = 0; hk < 6; hk++) {
+           const ck = Qk.faces[hk];
+           Gk[hk] = new Uint8Array(kk.buffer, kk.byteOffset + mk.binaryDataPosition + ck.position, ck.length)
```

#### 25. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L459-L460` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1471-L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1471-L1484) · [Before (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L459-L460)

```diff
-     function Em(EE) {
-       return new DataView(EE.array.buffer, EE.offset.value, EE.size)
+     function Vk(kk, mk, Gk) {
+       const Qk = (Gk = Bk(Gk)).specular;
+       if (!Qk) return Promise.resolve([]);
+       kk._lodGenerationScale = Qk.lodGenerationScale;
+       const ck = [],
+         xk = Nk(mk, Gk);
+       ck.push(Ak(kk, xk, Gk.imageType));
+       const Hk = Gk.irradiance?.irradianceTexture;
+       if (Hk) {
+         const Qk = Wk(mk, Gk);
+         let xk = null;
+         Gk.irradiance?.irradianceTexture?.dominantDirection && (xk = hk.m.FromArray(Gk.irradiance.irradianceTexture.dominantDirection)), ck.push(yk(kk, Qk, Hk.size, Gk.imageType, xk))
+       }
+       return Promise.all(ck)
```

#### 26. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L462-L481` → after: `L1486-L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1486-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1486-L1502) · [Before (L462-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L462-L481)

```diff
- 
-     function mm(EE) {
-       const mE = EE.viewer.buffer.slice(EE.offset.value, EE.offset.value + EE.size),
-         XE = new Uint8Array(function(EE) {
-           let mE = EE.byteLength;
-           const XE = [];
-           let uE = 0;
-           const OE = new DataView(EE);
-           for (; mE > 0;) {
-             const EE = OE.getInt8(uE++);
-             if (EE < 0) {
-               const pE = -EE;
-               mE -= pE + 1;
-               for (let EE = 0; EE < pE; EE++) XE.push(OE.getUint8(uE++))
-             } else {
-               const pE = EE;
- ... (4 more removed lines; see GitHub link above)
+     async function zk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
+       return await new Promise(((jk, Mk) => {
+         if (Gk) {
+           const Gk = mk.createTexture(null, !0, !0, null, 1, null, (kk => {
+             Mk(kk)
+           }), kk);
+           Qk?.onEffectCreatedObservable.addOnce((Hk => {
+             Hk.executeWhenCompiled((() => {
+               Qk.externalTextureSamplerBinding = !0, Qk.onApply = Qk => {
+                 Qk._bindTexture("textureSampler", Gk), Qk.setFloat2("scale", 1, mk._features.needsInvertingBitmap && kk instanceof ImageBitmap ? -1 : 1)
+               }, mk.scenes.length && (mk.scenes[0].postProcessManager.directRender([Qk], dk, !0, ck, xk), mk.restoreDefaultFramebuffer(), Gk.dispose(), URL.revokeObjectURL(hk), jk())
+             }))
+           }))
+         } else {
+           if (mk._uploadImageToTexture(Zk, kk, ck, xk), Hk) {
+             const Gk = Jk[xk];
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L483-L486` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1504-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1504-L1506) · [Before (L483-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L483-L486)

```diff
-           return XE
-         }(mE)),
-         uE = new Uint8Array(XE.length);
-       return fE(XE), KE(XE, uE), new DataView(uE.buffer)
+           jk()
+         }
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L488-L493` → after: `L1508-L1511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1508-L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1508-L1511) · [Before (L488-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L488-L493)

```diff
- 
-     function Xm(EE) {
-       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
-         XE = fflate.unzlibSync(mE),
-         uE = new Uint8Array(XE.length);
-       return fE(XE), KE(XE, uE), new DataView(uE.buffer)
+     async function Ak(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kk;
+       const Qk = kk.rU();
+       kk.format = 5, kk.type = 0, kk.generateMipMaps = !0, kk._cachedAnisotropicFilteringLevel = null, Qk.updateTextureSamplingMode(3, kk), await Fk(kk, mk, !0, Gk), kk.isReady = !0
```

#### 29. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L495-L507` → after: `L1513-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1513-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1513-L1557) · [Before (L495-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L495-L507)

```diff
- 
-     function um(EE) {
-       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
-         XE = fflate.unzlibSync(mE),
-         uE = EE.lines * EE.channels * EE.width,
-         OE = 1 == EE.type ? new Uint16Array(uE) : new Uint32Array(uE);
-       let pE = 0,
-         lE = 0;
-       const UE = new Array(4);
-       for (let DE = 0; DE < EE.lines; DE++)
-         for (let mE = 0; mE < EE.channels; mE++) {
-           let mE = 0;
-           switch (EE.type) {
+     async function yk(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk,
+         hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const ck = kk.rU(),
+         xk = new Hk.d(ck, 5),
+         dk = new Jk.e(ck, xk);
+       kk._irradianceTexture = dk, dk._dominantDirection = hk, xk.isCube = !0, xk.format = 5, xk.type = 0, xk.generateMipMaps = !0, xk._cachedAnisotropicFilteringLevel = null, xk.generateMipMaps = !0, xk.width = Gk, xk.height = Gk, ck.updateTextureSamplingMode(3, xk), await Fk(xk, … [truncated]
+     }
+     async function Fk(kk, mk, hk) {
+       let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk;
+       if (!(0, Qk.i)(kk.width)) throw new Error("Texture size must be a power of two");
+       const dk = (0, ck.h)(kk.width) + 1,
+         Zk = kk.rU();
+       let jk = !1,
+         Mk = !1,
+         nk = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L509-L512` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1559) · [Before (L509-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L509-L512)

```diff
-               UE[0] = pE, UE[1] = UE[0] + EE.width, pE = UE[1] + EE.width;
-               for (let uE = 0; uE < EE.width; ++uE) {
-                 mE += XE[UE[0]++] << 8 | XE[UE[1]++], OE[lE] = mE, lE++
-               }
+               kk._lodTextureMid = nk;
```

#### 31. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L515-L517` → after: `L1562-L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1562-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1562-L1588) · [Before (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L515-L517)

```diff
-               UE[0] = pE, UE[1] = UE[0] + EE.width, UE[2] = UE[1] + EE.width, pE = UE[2] + EE.width;
-               for (let uE = 0; uE < EE.width; ++uE) {
-                 mE += XE[UE[0]++] << 24 | XE[UE[1]++] << 16 | XE[UE[2]++] << 8, OE[lE] = mE, lE++
+               kk._lodTextureHigh = nk
+           }
+         }
+       }
+       const pk = [];
+       for (let Gk = 0; Gk < mk.length; Gk++)
+         for (let Qk = 0; Qk < 6; Qk++) {
+           const hk = mk[Gk][Qk],
+             ck = (0, Ok.j)(hk),
+             Hk = new Blob([ck], {
+               type: xk
+             }),
+             Jk = URL.createObjectURL(Hk);
+           let dk;
+           if (Zk._features.forceBitmapOverHTMLImageElement) dk = Zk.createImageBitmap(Hk, {
+             premultiplyAlpha: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L521` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1608-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1608-L1615) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L521)

```diff
-       return new DataView(OE.buffer)
+         for (let ck = mk.length; ck < dk; ck++)
+           for (let mk = 0; mk < 6; mk++) Zk._uploadArrayBufferViewToTexture(ek?.texture || kk, Gk, mk, ck)
+       }
+       if (ek) {
+         const mk = kk._irradianceTexture;
+         kk._irradianceTexture = null, Zk._releaseTexture(kk), ek._swapAndDie(kk), kk._irradianceTexture = mk
+       }
+       nk && nk.dispose(), Mk && (kk._lodTextureHigh && kk._lodTextureHigh._texture && (kk._lodTextureHigh._texture.isReady = !0), kk._lodTextureMid && kk._lodTextureMid._texture && (kk._lodTextureMid._texture.isReady = !0), kk._lodTextureLow && kk._lodTextureLow._texture && (kk._ … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L524-L564` → after: `L1618-L1622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1618-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1618-L1622) · [Before (L524-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L524-L564)

```diff
-     function Om(EE) {
-       const mE = EE.viewer,
-         XE = {
-           value: EE.offset.value
-         },
-         uE = new Uint16Array(EE.width * EE.scanlineBlockSize * (EE.channels * EE.type)),
-         OE = new Uint8Array(cE);
-       let pE = 0;
-       const lE = new Array(EE.channels);
-       for (let qE = 0; qE < EE.channels; qE++) lE[qE] = {}, lE[qE].start = pE, lE[qE].end = lE[qE].start, lE[qE].nx = EE.width, lE[qE].ny = EE.lines, lE[qE].size = EE.type, pE += lE[qE].nx * lE[qE].ny * lE[qE].size;
-       const UE = zE(mE, XE),
-         DE = zE(mE, XE);
-       if (DE >= cE) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (UE <= DE)
-         for (let qE = 0; qE < DE - UE + 1; qE++) OE[qE + UE] = jE(mE, XE);
-       const CE = new Uint16Array(IE),
- ... (25 more removed lines; see GitHub link above)
+     function fk(kk, mk) {
+       const Gk = (mk = Bk(mk)).irradiance;
+       if (!Gk) return;
+       const Qk = new xk.d;
+       hk.m.FromArrayToRef(Gk.x, 0, Qk.x), hk.m.FromArrayToRef(Gk.y, 0, Qk.y), hk.m.FromArrayToRef(Gk.z, 0, Qk.z), hk.m.FromArrayToRef(Gk.xx, 0, Qk.xx), hk.m.FromArrayToRef(Gk.yy, 0, Qk.yy), hk.m.FromArrayToRef(Gk.zz, 0, Qk.zz), hk.m.FromArrayToRef(Gk.yz, 0, Qk.yz), hk.m.FromArray … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L566-L683` → after: `L1624-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1624-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1624-L1664) · [Before (L566-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L566-L683)

```diff
-     var pm, lm = XE(43166);
-     ! function(EE) {
-       EE[EE.Float = 0] = "Float", EE[EE.HalfFloat = 1] = "HalfFloat"
-     }(pm || (pm = {}));
-     class Um {}
-     async function Dm(EE, mE, XE, uE) {
-       const OE = {
-         size: 0,
-         viewer: mE,
-         array: new Uint8Array(mE.buffer),
-         offset: XE,
-         width: EE.dataWindow.xMax - EE.dataWindow.xMin + 1,
-         height: EE.dataWindow.yMax - EE.dataWindow.yMin + 1,
-         channels: EE.channels.length,
-         channelLineOffsets: {},
-         scanOrder: () => 0,
- ... (102 more removed lines; see GitHub link above)
+     var rk = Gk(54987);
+     let sk = !1;
+     class km {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(kk, mk, Gk, Qk, hk) {
+         if (Array.isArray(kk)) return;
+         const ck = tk(kk);
+         if (ck) {
+           mk.width = ck.width, mk.height = ck.width;
+           try {
+             sk || (sk = !0, Jk.e.prototype._sphericalPolynomialTargetSize = 0, Jk.e.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Jk.e.prototype, "sphericalPolynomial", {
+               get: function() {
+ ... (25 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L689-L715` → after: `L1667-L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1667-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1667-L1693) · [Before (L689-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L689-L715)

```diff
- 
-     function qm(EE, mE, XE, uE) {
-       const OE = {
-         value: 0
-       };
-       for (let pE = 0; pE < EE.height / EE.scanlineBlockSize; pE++) {
-         const lE = HE(XE, uE) - mE.dataWindow.yMin;
-         EE.size = hE(XE, uE), EE.lines = lE + EE.scanlineBlockSize > EE.height ? EE.height - lE : EE.scanlineBlockSize;
-         const UE = EE.size < EE.lines * EE.bytesPerLine && EE.uncompress ? EE.uncompress(EE) : Em(EE);
-         uE.value += EE.size;
-         for (let XE = 0; XE < EE.scanlineBlockSize; XE++) {
-           const uE = pE * EE.scanlineBlockSize,
-             lE = XE + EE.scanOrder(uE);
-           if (lE >= EE.height) continue;
-           const DE = XE * EE.bytesPerLine,
-             qE = (EE.height - 1 - lE) * EE.outLineWidth;
- ... (11 more removed lines; see GitHub link above)
+   },
+   55014: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => dk,
+       e: () => Zk
+     });
+     var Qk = Gk(43660),
+       hk = Gk(43731),
+       ck = Gk(43349),
+       xk = Gk(43369),
+       Hk = Gk(43768);
+     const Jk = {
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class dk {
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L720` → after: `L1855-L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1855-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1855-L1865) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L720)

```diff
-     Um.DefaultOutputType = pm.HalfFloat, Um.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     Zk.ForceGLSL = !1, Zk._CustomShaderCodeProcessing = {}
+   },
+   54987: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => dk
+     });
+     var Qk = Gk(43497),
+       hk = Gk(43515),
+       ck = Gk(43493),
+       xk = Gk(43506),
+       Hk = Gk(43579);
```

#### 37. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L722-L723` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1867-L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1867-L1868) · [Before (L722-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L722-L723)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(kk, mk, Gk, Qk) {
+         this.name = kk, this.worldAxisForNormal = mk, this.worldAxisForFileX = Gk, this.worldAxisForFileY = Qk
```

#### 38. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L725-L726` → after: `L1870-L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1870-L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1870-L1873) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L725-L726)

```diff
-       loadCubeData(EE, mE, XE, uE, OE) {
-         throw ".exr not supported in Cube."
+     }
+     class dk {
+       static _NearestPow2Floor(kk) {
+         return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
```

#### 39. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L728-L740` → after: `L1875-L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1875-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1875-L1912) · [Before (L728-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L728-L740)

```diff
-       loadData(EE, mE, XE) {
-         const OE = new DataView(EE.buffer),
-           pE = {
-             value: 0
-           },
-           lE = WE(OE, pE);
-         Dm(lE, OE, pE, Um.DefaultOutputType).then((EE => {
-           qm(EE, lE, OE, pE);
-           const uE = lE.dataWindow.xMax - lE.dataWindow.xMin + 1,
-             UE = lE.dataWindow.yMax - lE.dataWindow.yMin + 1;
-           XE(uE, UE, mE.generateMipMaps, !1, (() => {
-             const XE = mE.LJ();
-             mE.format = lE.format, mE.type = EE.textureType, mE.invertY = !1, mE._gammaSpace = !lE.linearSpace, EE.byteArray && XE._uploadDataToTextureDirectly(mE, EE.byteArray, 0, 0, void 0, !0)
+       static ConvertCubeMapTextureToSphericalPolynomial(kk) {
+         if (!kk.isCube) return null;
+         kk.xGk()?.rU().flushFramebuffer();
+         const mk = kk.getSize().width,
+           Gk = kk._sphericalPolynomialTargetSize,
+           Qk = Gk > 0 ? this._NearestPow2Floor(Gk) : 0,
+           hk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
+           ck = Qk > 0 && Qk < mk && hk,
+           xk = ck ? Math.max(0, Math.round(Math.log2(mk / Qk))) : 0,
+           Hk = ck ? Math.max(1, Math.floor(mk / Math.pow(2, xk))) : mk,
+           Jk = kk.readPixels(0, xk, void 0, !1),
+           dk = kk.readPixels(1, xk, void 0, !1);
+         let Zk, jk;
+         kk.isRenderTarget ? (Zk = kk.readPixels(3, xk, void 0, !1), jk = kk.readPixels(2, xk, void 0, !1)) : (Zk = kk.readPixels(2, xk, void 0, !1), jk = kk.readPixels(3, xk, void 0, !1));
+         const Mk = kk.readPixels(4, xk, void 0, !1),
+           nk = kk.readPixels(5, xk, void 0, !1),
+ ... (22 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L746-L765` → after: `L1916-L1995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1916-L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1916-L1995) · [Before (L746-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L746-L765)

```diff
-     }
-     async function Im(EE) {
-       const mE = new DataView(EE),
-         XE = {
-           value: 0
-         },
-         OE = WE(mE, XE);
-       try {
-         const EE = await Dm(OE, mE, XE, pm.Float);
-         return qm(EE, OE, mE, XE), EE.byteArray ? {
-           width: OE.dataWindow.xMax - OE.dataWindow.xMin + 1,
-           height: OE.dataWindow.yMax - OE.dataWindow.yMin + 1,
-           data: new Float32Array(EE.byteArray)
-         } : (uE.d.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+       static _AreaElement(kk, mk) {
+         return Math.atan2(kk * mk, Math.sqrt(kk * kk + mk * mk + 1))
+       }
+       static _DownsampleFace(kk, mk, Gk, Qk) {
+         const hk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
+           ck = Gk * Gk * Qk,
+           xk = new Float32Array(ck),
+           Hk = mk / Gk,
+           Jk = 1 / (Hk * Hk);
+         for (let Zk = 0; Zk < Gk; Zk++) {
+           const kk = Math.floor(Zk * Hk),
+             ck = Math.floor((Zk + 1) * Hk);
+           for (let dk = 0; dk < Gk; dk++) {
+             const jk = Math.floor(dk * Hk),
+               Mk = Math.floor((dk + 1) * Hk),
+               nk = (Zk * Gk + dk) * Qk;
+ ... (64 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L767-L770` → after: `L1997-L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1997-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/370.js#L1997-L2115) · [Before (L767-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/370.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+     }
+     dk._FileFaces = [new Jk("right", new Qk.m(1, 0, 0), new Qk.m(0, 0, -1), new Qk.m(0, -1, 0)), new Jk("left", new Qk.m(-1, 0, 0), new Qk.m(0, 0, 1), new Qk.m(0, -1, 0)), new Jk("up", new Qk.m(0, 1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, 1)), new Jk("down", new Qk.m(0, -1, 0), ne … [truncated]
+   },
+   55016: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       Dispose: () => lk,
+       DumpData: () => gk,
+       DumpDataAsync: () => Uk,
+       DumpFramebuffer: () => Xk,
+       DumpTools: () => pk,
+       EncodeImageAsync: () => ek,
+       RegisterDumpTools: () => Ck
+     });
+     var Qk = Gk(43536),
+       hk = Gk(55014),
+       ck = Gk(43628),
+ ... (103 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/371.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   54559: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
+   54992: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       _IESTextureLoader: () => Hk
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/371.js#L8-L11) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/371.js#L8-L14)

```diff
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimation",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+     var Qk = Gk(43515);
+ 
+     function hk(kk) {
+       return kk.split(" ").filter((kk => "" !== kk)).map((kk => parseFloat(kk)))
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L13-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/371.js#L13-L18) · [Before (L16-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/371.js#L16-L27)

```diff
-   },
-   54520: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimationDeclaration",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+ 
+     function ck(kk, mk, Gk) {
+       for (; Gk.length !== mk;) {
+         const mk = hk(kk.lines[kk.index++]);
+         Gk.push(...mk)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L20-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/371.js#L20-L44) · [Before (L29-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/371.js#L29-L40)

```diff
-   },
-   54517: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bonesDeclaration",
-       pE = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+ 
+     function xk(kk, mk, Gk) {
+       let hk = 0,
+         ck = 0,
+         xk = 0,
+         Hk = 0,
+         Jk = 0,
+         dk = 0;
+       for (let Qk = 0; Qk < kk.numberOfHorizontalAngles - 1; Qk++)
+         if (Gk < kk.horizontalAngles[Qk + 1] || Qk === kk.numberOfHorizontalAngles - 2) {
+           ck = Qk, xk = kk.horizontalAngles[Qk], Hk = kk.horizontalAngles[Qk + 1];
+           break
+         } for (let Qk = 0; Qk < kk.numberOfVerticalAngles - 1; Qk++)
+         if (mk < kk.verticalAngles[Qk + 1] || Qk === kk.numberOfVerticalAngles - 2) {
+           hk = Qk, Jk = kk.verticalAngles[Qk], dk = kk.verticalAngles[Qk + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L42-L388` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L46-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/371.js#L46-L100) · [Before (L42-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/371.js#L42-L388)

```diff
-   },
-   54550: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bonesVertex",
-       pE = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54563: (EE, mE, XE) => {
-     XE.d(mE, {
- ... (331 more removed lines; see GitHub link above)
+     class Hk {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(kk, mk, Gk) {
+         const Qk = function(kk) {
+           const mk = {
+               lines: new TextDecoder("utf-8").decode(kk).split("\n"),
+               index: 0
+             },
+             Gk = {
+               version: mk.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/372.js#L4) · [Before (L4-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/372.js#L4-L135)

```diff
-   54601: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "clipPlaneFragment",
-       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54588: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => lE
- ... (116 more removed lines; see GitHub link above)
+   54998: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L137` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/372.js#L6) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/372.js#L137)

```diff
-       defaultPixelShader: () => Vm
+       _BasisTextureLoader: () => lk
```
